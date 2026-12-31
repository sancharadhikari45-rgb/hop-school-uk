/* NEPAL CLASS 4 SOCIAL STUDIES AND HUMAN VALUES, a whole school year: 32 weeks, five lessons in every week.
   Follows the seven units of Nepal's Class 4 book. Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(104,'social'), {R,pick,shuf} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:h});
const PROV = [['Koshi','कोशी','Biratnagar','विराटनगर'],['Madhesh','मधेश','Janakpur','जनकपुर'],['Bagmati','बागमती','Hetauda','हेटौँडा'],['Gandaki','गण्डकी','Pokhara','पोखरा'],['Lumbini','लुम्बिनी','Deukhuri','देउखुरी'],['Karnali','कर्णाली','Birendranagar','वीरेन्द्रनगर'],['Sudurpashchim','सुदूरपश्चिम','Godawari','गोदावरी']];

COURSE[104].social = [
/* ---- first term ---- */
wk('My neighbours ~ मेरा छिमेकी','Good neighbours help and share. ~ असल छिमेकी मद्दत गर्छन् र बाँड्छन्।','houses',{s:`
What does a good neighbour do? ~ असल छिमेकीले के गर्छ? | Helps when you are ill ~ बिरामी पर्दा मद्दत गर्छ, Shares food ~ खाना बाँड्छ, Keeps the lane clean ~ बाटो सफा राख्छ, Says namaste ~ नमस्ते भन्छ | It makes life happy for all. ~ यसले सबैलाई खुसी बनाउँछ।
What should a neighbour not do? ~ छिमेकीले के गर्नु हुँदैन? | Play loud music at night ~ राति ठुलो आवाजमा गीत बजाउनु, Throw rubbish on your land ~ अर्काको जग्गामा फोहोर फाल्नु, Quarrel over small things ~ सानो कुरामा झगडा गर्नु | It makes others sad. ~ यसले अरूलाई दुःख दिन्छ।`,f:`
Who are neighbours? ~ छिमेकी भनेका को हुन्? |houses| People who live near us ~ नजिक बस्ने मानिस | People on TV ~ टेलिभिजनका मानिस | People abroad ~ विदेशका मानिस
Your neighbour’s house is on fire. What do you do? ~ छिमेकीको घरमा आगो लाग्यो। के गर्ने? |fire| Shout for help ~ गुहार मागेर ठुलालाई बोलाउने | Go to sleep ~ सुत्ने | Watch and laugh ~ हेरेर हाँस्ने
Your ball breaks a neighbour’s window. What do you do? ~ बलले छिमेकीको झ्याल फुट्यो। के गर्ने? |window| Say sorry ~ माफी माग्ने | Run away ~ भाग्ने | Blame a friend ~ साथीलाई दोष दिने
People living in one place make a... ~ एकै ठाउँका मानिस मिलेर के बन्छ? |busts-in-silhouette| Community ~ समुदाय | Mountain ~ पहाड | River ~ नदी
Many hands make a road quickly. This is... ~ धेरै जना मिलेर बाटो छिटो बनाए। यो के हो? |handshake| Cooperation ~ सहयोग | Quarrel ~ झगडा | Race ~ दौड`}),
wk('Work in our community ~ समुदायका पेसा','Every honest job is good. ~ इमान्दार काम सबै राम्रा हुन्।','construction-worker',{m:[()=>{const J=[['Farmer','किसान','grows food','अन्न फलाउने'],['Teacher','शिक्षक','teaches children','विद्यार्थी पढाउने'],['Nurse','नर्स','cares for sick people','बिरामीको हेरचाह गर्ने'],['Tailor','दर्जी','sews clothes','लुगा सिउने'],['Carpenter','सिकर्मी','makes wooden things','काठका सामान बनाउने'],['Mason','डकर्मी','builds walls','गारो लगाउने'],['Plumber','प्लम्बर','mends water pipes','पानीको पाइप मर्मत गर्ने'],['Driver','चालक','drives a bus','बस चलाउने'],['Barber','हजाम','cuts hair','कपाल काट्ने'],['Potter','कुमाले','makes clay pots','माटाका भाँडा बनाउने'],['Police officer','प्रहरी','keeps us safe','सुरक्षा दिने'],['Electrician','इलेक्ट्रिसियन','mends electric wires','बिजुलीको तार मर्मत गर्ने']],[a,x,y]=shuf(J);return q([`Who ${a[2]}?`,`${a[3]} को हो?`],[a[0],a[1]],[[x[0],x[1]],[y[0],y[1]]],[[`A ${a[0].toLowerCase()} ${a[2]}.`,`${a[1]}: ${a[3]}।`]])}],f:`
Is any honest job small? ~ के कुनै इमान्दार काम सानो हुन्छ? || No, respect all work ~ हुँदैन, सबैको सम्मान गर | Yes ~ हुन्छ | Only farming ~ खेती मात्र हुन्छ
How do we thank the person who sweeps the road? ~ बाटो बढार्नेलाई कसरी धन्यवाद दिने? |broom| Do not drop rubbish ~ फोहोर नफालेर | Drop more rubbish ~ फोहोर थपेर | Look away ~ नहेरेर`}),
wk('Respect our elders ~ ठुलाको आदर','Listen, help and speak softly. ~ सुन, मद्दत गर र नरम बोल।','old-woman',{s:`
How can you help grandparents? ~ हजुरबुबा हजुरआमालाई कसरी मद्दत गर्ने? | Bring them water ~ पानी ल्याइदिएर, Hold their hand on stairs ~ भर्‍याङमा हात समाएर, Read them the news ~ समाचार पढिदिएर | Small help means a lot. ~ सानो मद्दतको पनि ठुलो अर्थ हुन्छ।
What can we learn from elders? ~ ठुलाबाट के सिक्न सकिन्छ? | Old stories ~ पुराना कथा, Songs of our village ~ गाउँका गीत, How things were made ~ सामान बनाउने तरिका | They have seen many years. ~ उनीहरूले धेरै वर्ष देखेका छन्।`,f:`
An old man stands in the bus. What do you do? ~ बसमा वृद्ध उभिनुभएको छ। के गर्ने? |bus| Give him your seat ~ सिट दिने | Pretend to sleep ~ सुतेको बहाना गर्ने | Laugh ~ हाँस्ने
How do we greet elders? ~ ठुलालाई कसरी अभिवादन गर्ने? |folded-hands| Namaste ~ नमस्ते गर्ने | Shouting ~ चिच्याउने | Turning away ~ फर्किने
An elder is talking. What do you do? ~ ठुलो मान्छे बोल्दै हुनुहुन्छ। के गर्ने? |ear| Listen till the end ~ अन्त्यसम्म सुन्ने | Cut in ~ बिचमा बोल्ने | Walk off ~ हिँड्ने
What is inspiration? ~ प्रेरणा भनेको के हो? |light-bulb| A push to do good things ~ राम्रो काम गर्ने हौसला | A kind of food ~ एक प्रकारको खाना | A bad dream ~ नराम्रो सपना
Who gets a monthly allowance from the government of Nepal? ~ नेपालमा राज्यले भत्ता कसलाई दिन्छ? |old-man| Senior citizens ~ ज्येष्ठ नागरिक | Tourists ~ पर्यटक | Shops ~ पसल
Grandmother forgot her glasses. What do you do? ~ हजुरआमाले चस्मा बिर्सनुभयो। के गर्ने? |glasses| Bring them ~ ल्याइदिने | Hide them ~ लुकाउने | Tease her ~ जिस्क्याउने`}),
wk('Tools for work ~ पेसाका सामग्री','Each job has its own tools. ~ हरेक पेसाका आफ्नै औजार हुन्छन्।','hammer-and-wrench',{s:`
Which tool does a farmer use? ~ किसानको औजार कुन हो? | Plough ~ हलो, Sickle ~ हँसिया, Spade ~ कोदालो | It is for the field. ~ यो खेतमा काम लाग्छ।
Which tool does a carpenter use? ~ सिकर्मीको औजार कुन हो? | Saw ~ करौँती, Plane for wood ~ रन्दा, Chisel ~ छिनो | It is for wood. ~ यो काठका लागि हो।
Which tool does a tailor use? ~ दर्जीको सामग्री कुन हो? | Needle ~ सियो, Sewing machine ~ सिलाइ मेसिन, Thread ~ धागो | It is for cloth. ~ यो कपडाका लागि हो।
Which tool does a doctor use? ~ डाक्टरको सामग्री कुन हो? | Stethoscope ~ स्टेथोस्कोप, Syringe ~ सुई, Thermometer ~ थर्मोमिटर | It helps to check health. ~ यसले स्वास्थ्य जाँच्न मद्दत गर्छ।
Which tool does a teacher use most? ~ शिक्षकले धेरै प्रयोग गर्ने सामग्री कुन हो? | Whiteboard ~ सेतो पाटी, Textbook ~ पाठ्यपुस्तक | It helps to teach. ~ यसले पढाउन मद्दत गर्छ।`}),
wk('Good habits ~ असल बानी','Forgive, thank, share and tell the truth. ~ माफ गर, धन्यवाद भन, बाँड र साँचो बोल।','smiling-face-with-halo',{s:`
Which one is a good habit? ~ असल बानी कुन हो? | Saying thank you ~ धन्यवाद भन्नु, Telling the truth ~ साँचो बोल्नु, Being on time ~ समयमा पुग्नु, Forgiving a friend ~ साथीलाई माफ गर्नु, Waiting your turn ~ पालो पर्खनु | Good habits win trust. ~ असल बानीले विश्वास दिलाउँछ।
Which one is a bad habit? ~ खराब बानी कुन हो? | Telling lies ~ झुटो बोल्नु, Pushing in a line ~ लाइन मिच्नु, Teasing others ~ अरूलाई जिस्क्याउनु, Breaking a promise ~ वाचा तोड्नु, Taking without asking ~ नसोधी लिनु | It hurts others. ~ यसले अरूलाई दुःख दिन्छ।`,f:`
Your friend says sorry and means it. What do you do? ~ साथीले मनैदेखि माफी माग्यो। के गर्ने? |handshake| Forgive ~ माफ गर्ने | Hit back ~ कुट्ने | Never talk again ~ कहिल्यै नबोल्ने
What does forgiving mean? ~ क्षमा भनेको के हो? || Letting anger go ~ रिस त्याग्नु | Taking revenge ~ बदला लिनु | Forgetting homework ~ गृहकार्य बिर्सनु
You feel very angry. What helps? ~ धेरै रिस उठ्यो। के गर्दा राम्रो हुन्छ? |face-exhaling| Take slow breaths ~ बिस्तारै सास फेर्ने | Throw things ~ सामान फाल्ने | Shout ~ चिच्याउने`}),
wk('Languages and ways of life ~ भाषा र जीवनशैली','Nepal has more than 120 languages. Respect them all. ~ नेपालमा 120 भन्दा बढी भाषा छन्। सबैको सम्मान गर।','speech-balloon',{s:`
Which one is a language of Nepal? ~ नेपालमा बोलिने भाषा कुन हो? | Maithili ~ मैथिली, Tharu ~ थारु, Tamang ~ तामाङ, Nepal Bhasa ~ नेपाल भाषा, Limbu ~ लिम्बु | Many people speak it at home. ~ धेरैले यो घरमा बोल्छन्।
Which one is a food of Nepal? ~ नेपालको परिकार कुन हो? | Dhido ~ ढिँडो, Gundruk ~ गुन्द्रुक, Yomari ~ योमरी, Dal bhat ~ दालभात | It is made in many homes. ~ यो धेरै घरमा पाक्छ।
Which one is a dress of Nepal? ~ नेपालको पोसाक कुन हो? | Daura suruwal ~ दौरा सुरुवाल, Gunyu cholo ~ गुन्यू चोलो, Dhaka topi ~ ढाका टोपी | People wear it with pride. ~ मानिस यो गर्वले लगाउँछन्।`,f:`
Your friend speaks another language at home. What do you do? ~ साथीको घरको भाषा अर्कै छ। के गर्ने? || Learn a few words ~ केही शब्द सिक्ने | Laugh ~ हाँस्ने | Stop talking ~ बोल्न छोड्ने
Which language do offices all over Nepal use? ~ नेपालभर सरकारी काममा कुन भाषा चल्छ? || Nepali ~ नेपाली | French ~ फ्रेन्च | Spanish ~ स्पेनिस
Why do people in the Himal wear thick clothes? ~ हिमालका मानिसले किन बाक्लो लुगा लगाउँछन्? |coat| It is cold ~ जाडो हुन्छ | It is hot ~ गर्मी हुन्छ | It rains fire ~ आगो बर्सन्छ`}),
wk('Festivals together ~ मिलेर मनाउने चाडपर्व','We join in each other’s festivals. ~ हामी एकअर्काका चाडमा सहभागी हुन्छौँ।','diya-lamp',{m:[()=>{const F=[['Dashain','दसैँ','elders put tika and jamara','ठुलाले टीका र जमरा लगाइदिने'],['Tihar','तिहार','we light lamps and sing deusi bhailo','दियो बालेर देउसी भैलो खेलिने'],['Chhath','छठ','people pray to the sun by water','पानीछेउ सूर्यको पूजा गरिने'],['Holi','होली','people play with colours','रङ खेलिने'],['Buddha Jayanti','बुद्ध जयन्ती','we remember the birth of Buddha','बुद्धको जन्म सम्झने'],['Eid','इद','Muslims pray and share sweets after a month of fasting','महिनाभरि रोजा बसेपछि मुस्लिमले मनाउने'],['Christmas','क्रिसमस','Christians remember the birth of Jesus','येसुको जन्म सम्झने'],['Maghi','माघी','Tharu people welcome their new year','थारु समुदायले नयाँ वर्ष मनाउने'],['Lhosar','ल्होसार','Tamang, Sherpa and Gurung people welcome a new year','तामाङ, शेर्पा र गुरुङले नयाँ वर्ष मनाउने'],['Teej','तीज','women fast, sing and dance','महिलाले व्रत बसी नाच्ने गाउने']],[a,x,y]=shuf(F);return q([`At which festival do ${a[2]}?`,`${a[3]} चाड कुन हो?`],[a[0],a[1]],[[x[0],x[1]],[y[0],y[1]]],[[`${a[0]}: ${a[2]}.`,`${a[1]}: ${a[3]}।`]])}],f:`
A friend invites you to another religion’s festival. What do you do? ~ साथीले अर्को धर्मको चाडमा बोलायो। के गर्ने? || Go and be respectful ~ आदर गरी सहभागी हुने | Make fun ~ खिसी गर्ने | Say it is bad ~ नराम्रो भन्ने
Which one is a wise way to enjoy festivals? ~ चाड मनाउने राम्रो तरिका कुन हो? || Spend only what you can ~ क्षमताअनुसार खर्च गर्ने | Take big loans ~ ठुलो ऋण लिने | Burst crackers in crowds ~ भिडमा पटाका पड्काउने
What do festivals bring? ~ चाडपर्वले के बढाउँछ? |handshake| Unity ~ एकता | Illness ~ रोग | Fear ~ डर`}),
wk('My birthplace ~ मेरो जन्मस्थान','Ward, municipality, district, province, country. ~ वडा, पालिका, जिल्ला, प्रदेश, देश।','round-pushpin',{m:[()=>{const L=[['Ward','वडा'],['Municipality','पालिका'],['District','जिल्ला'],['Province','प्रदेश'],['Country','देश']],s=[...L.keys()].sort(()=>R(0,1)-.5).slice(0,3).sort((a,b)=>a-b),g=R(0,1);return q(g?['Which one is the biggest?','सबैभन्दा ठुलो एकाइ कुन हो?']:['Which one is the smallest?','सबैभन्दा सानो एकाइ कुन हो?'],L[s[g?2:0]],s.filter((_,i)=>i!==(g?2:0)).map(i=>L[i]),[['Ward, municipality, district, province, country.','वडा, पालिका, जिल्ला, प्रदेश, देश।']])}],f:`
How many districts are there in Nepal? ~ नेपालमा कति जिल्ला छन्? |world-map| 77 | 7 | 753
How many provinces are there in Nepal? ~ नेपालमा कति प्रदेश छन्? |world-map| 7 | 14 | 77
How many local levels are there in Nepal? ~ नेपालमा कति स्थानीय तह छन्? |houses| 753 | 77 | 7
Where do you get a birth certificate? ~ जन्मदर्ता कहाँ हुन्छ? |page-facing-up| Ward office ~ वडा कार्यालय | Shop ~ पसल | Cinema ~ चलचित्र घर
What should you know about your birthplace? ~ जन्मस्थानबारे के जान्नुपर्छ? || Its name and special things ~ नाम र विशेषता | Only its shops ~ पसल मात्र | Nothing ~ केही पनि
How can you help your birthplace? ~ जन्मस्थानलाई कसरी मद्दत गर्ने? || Keep it clean ~ सफा राखेर | Leave rubbish ~ फोहोर छोडेर | Cut trees ~ रूख काटेर`}),
wk('National heroes ~ राष्ट्रिय व्यक्तित्व','They worked for Nepal and its people. ~ उनीहरूले नेपाल र जनताका लागि काम गरे।','trophy',{m:[()=>{const H=[['Prithvi Narayan Shah','पृथ्वीनारायण शाह','joined small states to make Nepal','ससाना राज्य जोडी नेपाल एकीकरण गर्ने'],['Gautama Buddha','गौतम बुद्ध','was born in Lumbini and taught peace','लुम्बिनीमा जन्मी शान्तिको सन्देश दिने'],['Araniko','अरनिको','took the pagoda style to China','प्यागोडा शैली चीन पुर्‍याउने'],['Bhanubhakta Acharya','भानुभक्त आचार्य','wrote the Ramayana in Nepali','नेपालीमा रामायण लेख्ने'],['Pasang Lhamu Sherpa','पासाङ ल्हामु शेर्पा','was the first Nepali woman on Everest','सगरमाथा चढ्ने पहिलो नेपाली महिला'],['Amar Singh Thapa','अमरसिंह थापा','fought bravely for Nepal’s borders','नेपालको सिमानाका लागि वीरतापूर्वक लड्ने'],['Bhrikuti','भृकुटी','took Buddhism to Tibet','तिब्बतमा बौद्ध धर्म पुर्‍याउने'],['Phalgunanda','फाल्गुनन्द','taught Kirati people against bad customs','किरात समाजका खराब चलन सुधार्ने'],['Ram Shah','राम शाह','was known for justice in Gorkha','न्यायका लागि चिनिने गोरखाका राजा'],['Shankhadhar Sakhwa','शङ्खधर साख्वा','started Nepal Sambat','नेपाल संवत् चलाउने'],['Bal Bhadra Kunwar','बलभद्र कुँवर','fought at Nalapani','नालापानीको युद्ध लड्ने']],[a,x,y]=shuf(H);return q([`Who ${a[2]}?`,`${a[3]} को हुन्?`],[a[0],a[1]],[[x[0],x[1]],[y[0],y[1]]],[[`${a[0]} ${a[2]}.`,`${a[1]}: ${a[3]}।`]])}],f:`
What makes a person great? ~ मानिस केले महान् बन्छ? || Good work for others ~ अरूका लागि गरेको राम्रो काम | Costly clothes ~ महँगो लुगा | Loud voice ~ ठुलो आवाज
How can you be like them? ~ उनीहरू जस्तै कसरी बन्ने? || Work hard and help ~ मिहिनेत र सेवा गरेर | Sleep all day ~ दिनभरि सुतेर | Tell lies ~ झुटो बोलेर`}),
wk('Our safety ~ हाम्रो सुरक्षा','Know whom to call: police 100, fire 101, ambulance 102. ~ थाहा पाऊ: प्रहरी 100, दमकल 101, एम्बुलेन्स 102।','police-car',{f:`
What is the police number in Nepal? ~ नेपालमा प्रहरीको नम्बर कति हो? |police-car| 100 | 101 | 102
What is the fire service number in Nepal? ~ नेपालमा दमकलको नम्बर कति हो? |fire-engine| 101 | 100 | 103
What is the ambulance number in Nepal? ~ नेपालमा एम्बुलेन्सको नम्बर कति हो? |ambulance| 102 | 101 | 100
What is the child helpline number in Nepal? ~ नेपालमा बाल हेल्पलाइनको नम्बर कति हो? |telephone| 1098 | 100 | 55
Where should you walk on the road? ~ सडकमा कहाँ हिँड्नुपर्छ? || Footpath ~ पेटीमा | Middle ~ बिचमा | Behind a truck ~ ट्रकपछाडि
Where do we cross the road? ~ सडक कहाँबाट काट्ने? |children-crossing| Zebra crossing ~ जेब्रा क्रसिङ | A sharp bend ~ घुम्ती | Between buses ~ बसको बिचबाट
Red light for walkers means... ~ पैदल यात्रुलाई रातो बत्तीको अर्थ के हो? |vertical-traffic-light| Stop ~ रोकिने | Run ~ दौडने | Dance ~ नाच्ने
A stranger offers you sweets and a ride. What do you do? ~ अपरिचितले मिठाई र सवारी दिन खोज्यो। के गर्ने? |candy| Say no and tell an adult ~ नाइँ भनेर ठुलालाई भन्ने | Go along ~ सँगै जाने | Give your address ~ ठेगाना दिने
Someone touches you in a way you do not like. What do you do? ~ कसैले मन नपर्ने गरी छोयो। के गर्ने? |stop-sign| Say no and tell someone you trust ~ नाइँ भनी विश्वासिलोलाई भन्ने | Keep quiet ~ चुप बस्ने | Blame yourself ~ आफूलाई दोष दिने
Who keeps law and order? ~ शान्ति सुरक्षा कसले कायम गर्छ? |police-officer| Police ~ प्रहरी | Tailor ~ दर्जी | Baker ~ बेकर
Who guards the border of Nepal? ~ नेपालको सिमाना कसले हेर्छ? || Armed Police Force ~ सशस्त्र प्रहरी बल | Teachers ~ शिक्षक | Traffic lights ~ ट्राफिक बत्ती
You are lost in a fair. Whom do you ask? ~ मेलामा हरायौ। कसलाई भन्ने? |ferris-wheel| A police officer ~ प्रहरीलाई | Nobody ~ कसैलाई पनि भन्दिनँ | Any car driver ~ जुनसुकै गाडी चालकलाई`}),
back('First term look back ~ पहिलो त्रैमासिक दोहोर्‍याऔँ',1,10,'star'),
/* ---- second term ---- */
wk('Rights and duties ~ अधिकार र कर्तव्य','A right is what you get. A duty is what you do. ~ पाउने कुरा अधिकार हो। गर्नुपर्ने काम कर्तव्य हो।','scroll',{s:`
Which one is a right of every child? ~ हरेक बालबालिकाको अधिकार कुन हो? | Free basic education ~ निःशुल्क आधारभूत शिक्षा, A name and birth certificate ~ नाम र जन्मदर्ता, Health care ~ स्वास्थ्य सेवा, Play and rest ~ खेल र आराम, Care from family ~ परिवारको स्याहार | Every child must get it. ~ हरेक बालबालिकाले यो पाउनुपर्छ।
Which one is a duty of a child? ~ बालबालिकाको कर्तव्य कुन हो? | Studying well ~ मन लगाएर पढ्नु, Respecting others ~ अरूको आदर गर्नु, Keeping the class clean ~ कक्षा सफा राख्नु, Helping at home ~ घरमा सघाउनु, Following rules ~ नियम पालना गर्नु | We should do it ourselves. ~ यो हामी आफैँले गर्नुपर्छ।`,f:`
Can a child be sent to work instead of school? ~ के बालबालिकालाई विद्यालयको सट्टा काममा पठाउन मिल्छ? || No, it is against the law ~ मिल्दैन, कानुनविपरीत हो | Yes ~ मिल्छ | On Sundays ~ आइतबार मिल्छ
What is the main law of Nepal called? ~ नेपालको मूल कानुनलाई के भनिन्छ? |open-book| Constitution ~ संविधान | Novel ~ उपन्यास | Timetable ~ समयतालिका`}),
wk('Children take part ~ बाल सहभागिता','A child club lets children share ideas. ~ बाल क्लबले बालबालिकालाई विचार राख्न दिन्छ।','raising-hands',{s:`
What can a child club do? ~ बाल क्लबले के गर्न सक्छ? | Run a quiz ~ हाजिरीजवाफ गराउन, Plant trees ~ रूख रोप्न, Clean the school ~ विद्यालय सफा गर्न, Tell the teacher our ideas ~ शिक्षकलाई विचार सुनाउन | Children do it together. ~ बालबालिका मिलेर यो गर्छन्।
What is not a job for a child club? ~ बाल क्लबको काम कुन होइन? | Driving buses ~ बस चलाउनु, Giving medicine ~ औषधी दिनु, Punishing children ~ बालबालिकालाई सजाय दिनु | It is not a child’s job. ~ यो बालबालिकाको काम होइन।`,f:`
How does a class choose its monitor fairly? ~ कक्षाको मनिटर कसरी ठिक तरिकाले छान्ने? |ballot-box-with-ballot| By voting ~ मतदान गरेर | By shouting ~ चिच्याएर | By fighting ~ झगडा गरेर
Two ideas are different. What do we do? ~ दुई विचार फरक भए। के गर्ने? || Talk and agree ~ छलफल गरी सहमति गर्ने | Quarrel ~ झगडा गर्ने | Give up ~ छोड्ने
A shy friend wants to speak. What do you do? ~ लजाउने साथी बोल्न चाहन्छ। के गर्ने? || Give them time ~ समय दिने | Talk over them ~ बिचमै बोल्ने | Laugh ~ हाँस्ने
At what age can you vote in Nepal? ~ नेपालमा कति वर्षमा मतदान गर्न पाइन्छ? |ballot-box-with-ballot| 18 | 10 | 40
How does a good leader act? ~ असल नेताले के गर्छ? || Listens to all ~ सबैको कुरा सुन्छ | Listens to no one ~ कसैको सुन्दैन | Shouts ~ चिच्याउँछ`}),
wk('Natural resources ~ प्राकृतिक स्रोत','Use them with care. Save some for tomorrow. ~ जोगाएर चलाऊ। भोलिलाई पनि राख।','deciduous-tree',{s:`
Which one is a natural resource? ~ प्राकृतिक स्रोत कुन हो? | Forest ~ वन, River ~ नदी, Soil ~ माटो, Minerals ~ खनिज | Nature gives it to us. ~ यो प्रकृतिले दिएको हो।
Which one is made by people? ~ मानिसले बनाएको कुन हो? | Bridge ~ पुल, Road ~ सडक, House ~ घर, Bus ~ बस | People built it. ~ मानिसले यो बनाए।`,f:`
Why is Nepal rich in water? ~ नेपाल पानीमा किन धनी छ? |snow-capped-mountain| Snow and many rivers ~ हिउँ र धेरै नदी | It has a sea ~ समुद्र छ | It has no hills ~ पहाड छैन
How do we save forests? ~ वन कसरी जोगाउने? |deciduous-tree| Plant two when one is cut ~ एउटा काटे दुई ओटा रोपेर | Set fires ~ आगो लगाएर | Cut all trees ~ सबै रूख काटेर
Local people care for a forest together. It is a... ~ स्थानीय मानिसले मिलेर जोगाएको वनलाई के भनिन्छ? || Community forest ~ सामुदायिक वन | Zoo ~ चिडियाखाना | Factory ~ कारखाना
What do we get from forests? ~ वनबाट के पाइन्छ? || Wood, herbs and clean air ~ काठ, जडीबुटी र सफा हावा | Petrol ~ पेट्रोल | Phones ~ फोन
Which herb of the Himal is very costly? ~ हिमालमा पाइने महँगो जडीबुटी कुन हो? || Yarsagumba ~ यार्सागुम्बा | Grass ~ घाँस | Potato ~ आलु`}),
wk('Our heritage ~ हाम्रा सम्पदा','Look after temples, stupas, dances and songs. ~ मन्दिर, स्तुपा, नाच र गीत जोगाऊ।','hindu-temple',{m:[()=>{const H=[['Pashupatinath','पशुपतिनाथ','Kathmandu','काठमाडौँ'],['Janaki Temple','जानकी मन्दिर','Janakpur','जनकपुर'],['Maya Devi Temple','मायादेवी मन्दिर','Lumbini','लुम्बिनी'],['Nyatapola','न्यातपोल','Bhaktapur','भक्तपुर'],['Krishna Mandir','कृष्ण मन्दिर','Patan','पाटन'],['Manakamana','मनकामना','Gorkha','गोरखा'],['Muktinath','मुक्तिनाथ','Mustang','मुस्ताङ'],['Pathibhara','पाथीभरा','Taplejung','ताप्लेजुङ']],[a,x,y]=shuf(H);return q([`Where is ${a[0]}?`,`${a[1]} कहाँ छ?`],[a[2],a[3]],[[x[2],x[3]],[y[2],y[3]]],[[`${a[0]} is in ${a[2]}.`,`${a[1]} ${a[3]}मा छ।`]],'hindu-temple')}],f:`
Which one is a living culture? ~ अमूर्त सम्पदा कुन हो? |musical-notes| Folk song ~ लोकगीत | Stone temple ~ ढुङ्गाको मन्दिर | Old bridge ~ पुरानो पुल
How do we care for old temples? ~ पुराना मन्दिर कसरी जोगाउने? || Do not write on the walls ~ भित्तामा नलेखेर | Take a brick home ~ इँटा घर लगेर | Climb the roof ~ छानामा चढेर
Who made our heritage? ~ हाम्रा सम्पदा कसले बनाए? || Our ancestors ~ हाम्रा पुर्खाले | Robots ~ रोबोटले | Birds ~ चराले
Which one is both a natural and World Heritage place? ~ प्राकृतिक विश्व सम्पदा कुन हो? |national-park| Chitwan National Park ~ चितवन राष्ट्रिय निकुञ्ज | Janaki Temple ~ जानकी मन्दिर | Nyatapola ~ न्यातपोल`}),
wk('Everyone is equal ~ सबै समान','No one is big or small by birth. ~ जन्मले कोही ठुलो वा सानो हुँदैन।','balance-scale',{s:`
Which one is equal treatment? ~ समान व्यवहार कुन हो? | Girls and boys both go to school ~ छोरा छोरी दुवै विद्यालय जानु, Everyone gets a turn ~ सबैले पालो पाउनु, Same pay for same work ~ समान कामको समान ज्याला, All eat together ~ सबै सँगै बसेर खानु | Everyone gets the same respect. ~ सबैले उस्तै आदर पाउँछन्।
Which one is unfair? ~ भेदभाव कुन हो? | Only sons get milk ~ छोरालाई मात्र दुध दिनु, Leaving a friend out for their name ~ थर हेरी साथीलाई छुट्याउनु, Laughing at a disabled friend ~ अपाङ्गता भएको साथीलाई हाँस्नु, Only rich children may play ~ धनीका छोराछोरीले मात्र खेल्न पाउनु | It hurts and it is wrong. ~ यसले दुःख दिन्छ र यो गलत हो।`,f:`
Who can cook and clean at home? ~ घरको काम कसले गर्न सक्छ? |broom| Everyone ~ सबैले | Only girls ~ छोरीले मात्र | Only boys ~ छोराले मात्र
Is treating people badly for their caste allowed? ~ के जातका आधारमा भेदभाव गर्न पाइन्छ? || No, it is a crime ~ पाइँदैन, यो अपराध हो | Yes ~ पाइन्छ | In villages ~ गाउँमा पाइन्छ
A friend uses a wheelchair. What does the school need? ~ साथी ह्वीलचेयर चलाउँछ। विद्यालयमा के चाहिन्छ? |manual-wheelchair| A ramp ~ र्‍याम्प | More stairs ~ धेरै भर्‍याङ | A locked gate ~ बन्द ढोका
A friend cannot hear well. How do you talk? ~ साथीले राम्ररी सुन्दैन। कसरी कुरा गर्ने? |ear-with-hearing-aid| Face them and use signs ~ अगाडि बसी इसारा गरेर | Turn your back ~ पछाडि फर्केर | Do not talk ~ नबोलेर`}),
wk('Offices that serve us ~ सेवा दिने निकाय','Each office gives one kind of help. ~ हरेक निकायले एक खालको सेवा दिन्छ।','classical-building',{m:[()=>{const O=[['Health post','स्वास्थ्य चौकी','vaccines and check-ups','खोप र स्वास्थ्य जाँच'],['Post office','हुलाक कार्यालय','sending letters','चिठी पठाउन'],['Bank','बैङ्क','keeping money safe','पैसा सुरक्षित राख्न'],['School','विद्यालय','learning','पढ्न'],['Police station','प्रहरी चौकी','reporting a theft','चोरीको उजुरी दिन'],['Ward office','वडा कार्यालय','birth registration','जन्मदर्ता गर्न'],['Fire station','दमकल केन्द्र','putting out fires','आगो निभाउन'],['Library','पुस्तकालय','borrowing books','किताब सापट लिन'],['Electricity office','विद्युत् कार्यालय','paying the light bill','बत्तीको बिल तिर्न'],['Court','अदालत','justice','न्याय पाउन'],['Water supply office','खानेपानी कार्यालय','tap water problems','धाराको समस्या बताउन'],['Transport office','यातायात कार्यालय','a driving licence','सवारी चालक अनुमतिपत्र लिन']],[a,x,y]=shuf(O);return q([`Where do we go for ${a[2]}?`,`${a[3]} कहाँ जाने?`],[a[0],a[1]],[[x[0],x[1]],[y[0],y[1]]],[[`${a[0]}: ${a[2]}.`,`${a[1]}: ${a[3]}।`]])}],f:`
How should we behave in an office? ~ कार्यालयमा कसरी बस्ने? || Wait in line ~ लाइनमा पर्खने | Push ahead ~ अगाडि घुस्ने | Shout ~ चिच्याउने
Who pays for roads and schools? ~ सडक र विद्यालय बनाउने पैसा कहाँबाट आउँछ? |money-bag| People’s taxes ~ जनताको करबाट | The moon ~ चन्द्रमाबाट | Trees ~ रूखबाट`}),
wk('A good society ~ असल समाज','In a good society people are safe, equal and helpful. ~ असल समाजमा सबै सुरक्षित, समान र सहयोगी हुन्छन्।','houses',{s:`
What do you see in a good society? ~ असल समाजमा के हुन्छ? | Children in school ~ बालबालिका विद्यालयमा, Clean lanes ~ सफा बाटा, Neighbours who help ~ सहयोगी छिमेकी, Safe roads ~ सुरक्षित सडक | It makes life good for all. ~ यसले सबैको जीवन राम्रो बनाउँछ।
Which one is a social problem? ~ सामाजिक समस्या कुन हो? | Child marriage ~ बालविवाह, Dowry ~ दाइजो, Child labour ~ बालश्रम, Drug abuse ~ लागु पदार्थ सेवन, Theft ~ चोरी | It harms people. ~ यसले मानिसलाई हानि गर्छ।`,f:`
From what age can people marry by law in Nepal? ~ नेपालको कानुनमा कति वर्षपछि बिहे गर्न पाइन्छ? || 20 | 12 | 15
You hear a child marriage is planned. What do you do? ~ बालविवाह हुन लागेको थाहा पायौ। के गर्ने? |telephone| Tell a teacher or call 1098 ~ शिक्षकलाई भन्ने वा 1098 मा फोन गर्ने | Keep silent ~ चुप बस्ने | Dance there ~ त्यहाँ नाच्ने
What is the best way to end bad customs? ~ खराब चलन हटाउने राम्रो उपाय कुन हो? |school| Education ~ शिक्षा | Fighting ~ झगडा | Hiding ~ लुक्ने`}),
wk('Solving problems ~ समस्याको समाधान','Find the cause. Talk. Choose the best way. ~ कारण खोज। कुरा गर। राम्रो उपाय छान।','puzzle-piece',{f:`
What do you do first to solve a problem? ~ समस्या समाधान गर्न पहिले के गर्ने? |magnifying-glass-tilted-left| Find the cause ~ कारण खोज्ने | Blame someone ~ कसैलाई दोष दिने | Run away ~ भाग्ने
Rubbish is all over the village. What is a good plan? ~ गाउँभरि फोहोर छ। राम्रो योजना कुन हो? |wastebasket| Put bins and clean together ~ भाँडो राखी मिलेर सफा गर्ने | Burn plastic ~ प्लास्टिक बाल्ने | Throw it in the river ~ नदीमा फाल्ने
The village tap is broken. Whom do you tell? ~ गाउँको धारो बिग्रियो। कसलाई भन्ने? |potable-water| Ward office ~ वडा कार्यालयलाई | Cinema ~ चलचित्र घरलाई | Nobody ~ कसैलाई होइन
Friends fight over a ball. What is fair? ~ साथीहरू बलका लागि झगडा गर्दै छन्। के ठिक हो? |soccer-ball| Take turns ~ पालैपालो खेल्ने | Hide the ball ~ बल लुकाउने | Hit them ~ कुट्ने
Someone offers you a cigarette. What do you say? ~ कसैले चुरोट दिन खोज्यो। के भन्ने? |no-smoking| No, thank you ~ अहँ, चाहिँदैन | Just one ~ एउटा मात्र | Give me two ~ दुई ओटा देऊ
A child in your class is bullied. What do you do? ~ कक्षामा कसैलाई हेपिएको छ। के गर्ने? || Tell a teacher and stand by them ~ शिक्षकलाई भनी साथ दिने | Join in ~ आफू पनि हेप्ने | Look away ~ नदेखेझैँ गर्ने
A friend stopped coming to school to work. What do you do? ~ साथी काम गर्न विद्यालय छोड्यो। के गर्ने? |school| Tell the teacher ~ शिक्षकलाई भन्ने | Forget it ~ बिर्सने | Leave school too ~ आफू पनि छोड्ने
Dogs on the street are hungry and ill. What helps? ~ सडकका कुकुर भोका र बिरामी छन्। के गर्दा राम्रो? |dog| Tell the municipality ~ नगरपालिकालाई भन्ने | Throw stones ~ ढुङ्गा हान्ने | Tease them ~ जिस्क्याउने
The road is dark at night. What helps? ~ राति बाटो अँध्यारो हुन्छ। के गर्दा राम्रो? |light-bulb| Street lights ~ सडक बत्ती | Loud music ~ ठुलो सङ्गीत | More holes ~ धेरै खाल्डा
Who should help to solve a village problem? ~ गाउँको समस्या कसले समाधान गर्ने? || Everyone together ~ सबै मिलेर | Only children ~ बालबालिकाले मात्र | No one ~ कसैले होइन
A rumour is spreading. What do you do? ~ हल्ला फैलिँदै छ। के गर्ने? || Check if it is true ~ साँचो हो कि जाँच्ने | Spread it more ~ अझ फैलाउने | Add to it ~ थप्ने
What ends a quarrel best? ~ झगडा कसरी सकिन्छ? |handshake| Calm talk ~ शान्त कुराकानीले | Louder voice ~ ठुलो आवाजले | A push ~ धकेलेर`}),
wk('Groups that help ~ सहयोगी संस्था','Groups of people do good work together. ~ मानिसका समूहले मिलेर राम्रो काम गर्छन्।','handshake',{m:[()=>{const G=[['Mothers’ group','आमा समूह','mothers of a village who work together','गाउँका आमाहरू मिलेर काम गर्ने समूह'],['Child club','बाल क्लब','a group run by children','बालबालिकाले चलाउने समूह'],['Red Cross','रेडक्रस','help in disasters and blood giving','प्रकोपमा सहयोग र रक्तदान गराउने संस्था'],['Cooperative','सहकारी','people save and lend money together','मिलेर बचत र ऋण दिने संस्था'],['Forest user group','वन उपभोक्ता समूह','people who look after a community forest','सामुदायिक वन जोगाउने समूह'],['Farmers’ group','कृषक समूह','farmers who share seeds and ideas','बिउ र सिप बाँड्ने किसानको समूह'],['Scouts','स्काउट','children who learn to serve and camp','सेवा र शिविर सिक्ने बालबालिकाको समूह'],['Guthi','गुठी','a Newar group that runs festivals and temples','चाड र मन्दिर हेर्ने नेवार समुदायको संस्था'],['Youth club','युवा क्लब','young people who run games and clean-ups','खेलकुद र सरसफाइ गराउने युवाको समूह'],['School management committee','विद्यालय व्यवस्थापन समिति','parents who help to run a school','विद्यालय चलाउन सघाउने समिति']],[a,x,y]=shuf(G);return q([`Which group is it: ${a[2]}?`,`${a[3]} कुन हो?`],[a[0],a[1]],[[x[0],x[1]],[y[0],y[1]]],[[`${a[0]}: ${a[2]}.`,`${a[1]}: ${a[3]}।`]])}],f:`
Working for others without pay is... ~ पैसा नलिई अरूका लागि काम गर्नुलाई के भनिन्छ? |heart-hands| Volunteering ~ स्वयंसेवा | Shopping ~ किनमेल | Stealing ~ चोरी
Why do people give blood? ~ मानिसले रगत किन दान गर्छन्? |drop-of-blood| To save lives ~ ज्यान बचाउन | To get thin ~ दुब्लाउन | For fun only ~ रमाइलोका लागि मात्र
Farmers take turns to work in each other’s fields. It is called... ~ खेतीमा पालैपालो सघाउने चलन कुन हो? |farmer| Parma ~ पर्म | Teej ~ तीज | Tax ~ कर`}),
wk('Local government ~ स्थानीय सरकार','We choose our ward chair and mayor by voting. ~ वडाध्यक्ष र मेयर हामी मतदान गरेर छान्छौँ।','ballot-box-with-ballot',{s:`
Which one is a job of local government? ~ स्थानीय सरकारको काम कुन हो? | Local roads ~ गाउँ नगरका बाटा, Village schools ~ गाउँका विद्यालय, Picking up rubbish ~ फोहोर उठाउने, Clean water taps ~ खानेपानीका धारा | It serves the people of that place. ~ यसले त्यहीँका जनताको सेवा गर्छ।
Which one is a job of the federal government? ~ सङ्घीय सरकारको काम कुन हो? | The army ~ सेना, Passports ~ राहदानी, Printing money ~ नोट छाप्ने, Talks with other countries ~ अरू देशसँग कुराकानी | It is for all of Nepal. ~ यो सम्पूर्ण नेपालका लागि हो।`,f:`
Who leads a municipality? ~ नगरपालिकाको नेतृत्व कसले गर्छ? || Mayor ~ मेयर | Pilot ~ विमान चालक | Doctor ~ डाक्टर
Who leads a rural municipality? ~ गाउँपालिकाको नेतृत्व कसले गर्छ? || Chairperson ~ अध्यक्ष | Driver ~ चालक | Judge ~ न्यायाधीश
Who leads a ward? ~ वडाको नेतृत्व कसले गर्छ? || Ward chair ~ वडाध्यक्ष | President ~ राष्ट्रपति | Teacher ~ शिक्षक
How many levels of government does Nepal have? ~ नेपालमा कति तहका सरकार छन्? || 3 | 7 | 1
Local elections come every... ~ स्थानीय निर्वाचन कति वर्षमा हुन्छ? |ballot-box-with-ballot| 5 years ~ 5 वर्ष | 1 year ~ 1 वर्ष | 20 years ~ 20 वर्ष`}),
back('Second term look back ~ दोस्रो त्रैमासिक दोहोर्‍याऔँ',12,21,'star'),
/* ---- third term ---- */
wk('My family long ago ~ मेरो परिवारको विगत','Ask your elders. They remember. ~ ठुलालाई सोध। उहाँहरूलाई सम्झना हुन्छ।','framed-picture',{m:[()=>{const L=[['your father’s father','हजुरबुबा','grandfather','बुबाको बुबा'],['your mother’s brother','मामा','maternal uncle','आमाको दाजुभाइ'],['your father’s sister','फुपू','paternal aunt','बुबाकी दिदीबहिनी'],['your mother’s mother','हजुरआमा','grandmother','आमाकी आमा'],['your grandfather’s father','जिजुबुबा','great-grandfather','हजुरबुबाको बुबा'],['your sister’s son','भान्जो','nephew','दिदीबहिनीको छोरो']],[a,x,y]=shuf(L);return q([`Who is ${a[0]}?`,`${a[3]} को हो?`],[a[2],a[1]],[[x[2],x[1]],[y[2],y[1]]],[[`${a[0][0].toUpperCase()+a[0].slice(1)} is your ${a[2]}.`,`${a[3]}: ${a[1]}।`]])}],f:`
People of our family who lived long before us are... ~ हामीभन्दा धेरै पहिलेका परिवारका मानिस को हुन्? || Ancestors ~ पुर्खा | Neighbours ~ छिमेकी | Guests ~ पाहुना
A drawing that shows who is who in a family is a... ~ परिवारका सदस्य देखाउने चित्रलाई के भनिन्छ? |deciduous-tree| Family tree ~ वंशवृक्ष | Mango tree ~ आँपको रूख | Road map ~ सडक नक्सा
What can tell us about our family’s past? ~ परिवारको विगत केले बताउँछ? |framed-picture| Old photos ~ पुराना तस्बिर | New shoes ~ नयाँ जुत्ता | Today’s lunch ~ आजको खाजा
Whom can you ask about your family’s past? ~ परिवारको विगतबारे कसलाई सोध्ने? |old-woman| Grandmother ~ हजुरआमालाई | Baby brother ~ सानो भाइलाई | A tourist ~ पर्यटकलाई
How long is a generation, about? ~ एक पुस्ता करिब कति वर्षको हुन्छ? || 25 years ~ 25 वर्ष | 2 years ~ 2 वर्ष | 200 years ~ 200 वर्ष
What do we get from our ancestors? ~ पुर्खाबाट हामीले के पायौँ? || Land, language and customs ~ जमिन, भाषा र चलन | Mobile games ~ मोबाइल खेल | Rain ~ वर्षा`}),
wk('Then and now ~ उहिले र अहिले','Many things have changed. Some good things stay. ~ धेरै कुरा बदलिए। केही राम्रा कुरा उस्तै छन्।','hourglass-done',{s:`
What did people use long ago? ~ उहिले मानिसले के प्रयोग गर्थे? | Oil lamp ~ टुकी, Water mill ~ पानीघट्ट, Dhiki ~ ढिकी, Letters by runner ~ हुलाकीले बोकेको चिठी | There was no electricity. ~ त्यतिबेला बिजुली थिएन।
What do people use now? ~ अहिले मानिसले के प्रयोग गर्छन्? | Electric bulb ~ बिजुलीको चिम, Rice mill ~ धान मिल, Mobile phone ~ मोबाइल फोन, Motorbike ~ मोटरसाइकल | New machines save time. ~ नयाँ मेसिनले समय बचाउँछन्।`,f:`
How did most people travel in old Nepal? ~ उहिले नेपालमा धेरै मानिस कसरी यात्रा गर्थे? |footprints| On foot ~ हिँडेर | By plane ~ विमानमा | By metro ~ मेट्रोमा
Which old thing tells us about the past? ~ विगतबारे बताउने वस्तु कुन हो? |amphora| Old coin ~ पुरानो सिक्का | New pen ~ नयाँ कलम | Fresh milk ~ ताजा दुध
Writing cut in stone is called... ~ ढुङ्गामा कुँदिएको लेखलाई के भनिन्छ? |rock| Stone inscription ~ शिलालेख | Newspaper ~ पत्रिका | Email ~ इमेल
What old custom is good to keep? ~ जोगाउनुपर्ने पुरानो चलन कुन हो? || Helping in groups ~ मिलेर सघाउने | Child marriage ~ बालविवाह | Untouchability ~ छुवाछुत`}),
wk('Nepal’s story ~ नेपालको कथा','Old kingdoms, one Nepal, then a republic. ~ पुराना राज्य, एकीकृत नेपाल, अनि गणतन्त्र।','flag-nepal',{f:`
Who began to join the small states into Nepal? ~ ससाना राज्य जोडेर नेपाल एकीकरण कसले सुरु गरे? |crown| Prithvi Narayan Shah ~ पृथ्वीनारायण शाह | Araniko ~ अरनिको | Bhanubhakta ~ भानुभक्त
Where was Prithvi Narayan Shah king first? ~ पृथ्वीनारायण शाह पहिले कहाँका राजा थिए? |crown| Gorkha ~ गोरखा | Jhapa ~ झापा | Dolpa ~ डोल्पा
What were Kantipur, Lalitpur and Bhaktapur? ~ कान्तिपुर, ललितपुर र भक्तपुर के थिए? |classical-building| Malla kingdoms ~ मल्ल राज्य | Rivers ~ नदी | Mountains ~ हिमाल
Who built many temples and palaces in Kathmandu Valley? ~ काठमाडौँ उपत्यकामा धेरै मन्दिर र दरबार कसले बनाए? |hindu-temple| Malla kings ~ मल्ल राजाले | Pilots ~ विमान चालकले | Tourists ~ पर्यटकले
Which family ruled Nepal as prime ministers for 104 years? ~ 104 वर्ष प्रधानमन्त्री भई शासन गर्ने वंश कुन हो? || Rana ~ राणा | Malla ~ मल्ल | Lichhavi ~ लिच्छवि
Democracy first came to Nepal in... ~ नेपालमा प्रजातन्त्र पहिलो पटक कहिले आयो? || 2007 BS ~ वि.सं. 2007 | 1825 BS ~ वि.सं. 1825 | 2072 BS ~ वि.सं. 2072
Nepal became a republic in... ~ नेपाल गणतन्त्र कहिले बन्यो? || 2065 BS ~ वि.सं. 2065 | 2007 BS ~ वि.सं. 2007 | 1990 BS ~ वि.सं. 1990
The present constitution came in... ~ अहिलेको संविधान कहिले जारी भयो? |scroll| 2072 BS ~ वि.सं. 2072 | 2015 BS ~ वि.सं. 2015 | 2047 BS ~ वि.सं. 2047
Who is the head of the country now? ~ अहिले देशको प्रमुख को हुन्छ? || President ~ राष्ट्रपति | King ~ राजा | General ~ सेनापति
What do we remember on Prithvi Jayanti? ~ पृथ्वी जयन्तीमा के सम्झिन्छौँ? || Joining of Nepal ~ नेपालको एकीकरण | A cricket match ~ क्रिकेट खेल | A flood ~ बाढी
Martyrs are people who... ~ सहिद भनेका को हुन्? || Gave their lives for the country ~ देशका लागि ज्यान दिने | Sell goods ~ सामान बेच्ने | Sing songs ~ गीत गाउने
Who were the Lichhavis? ~ लिच्छवि को थिए? || Early rulers of Nepal ~ नेपालका पुराना शासक | Football players ~ फुटबल खेलाडी | Fish ~ माछा`}),
wk('Work and income ~ काम र आम्दानी','People earn by making, growing, selling or serving. ~ मानिस बनाएर, फलाएर, बेचेर वा सेवा गरेर कमाउँछन्।','money-bag',{s:`
Which work is farming? ~ कृषि काम कुन हो? | Growing rice ~ धान खेती, Keeping goats ~ बाख्रापालन, Beekeeping ~ मौरीपालन | It uses land and animals. ~ यसमा जमिन र जनावर चाहिन्छ।
Which work is industry? ~ उद्योगको काम कुन हो? | Making carpets ~ गलैँचा बुन्नु, Making bricks ~ इँटा बनाउनु, Making noodles ~ चाउचाउ बनाउनु | It turns raw things into goods. ~ यसले कच्चा पदार्थबाट सामान बनाउँछ।
Which work is a service? ~ सेवाको काम कुन हो? | Teaching ~ पढाउनु, Driving a taxi ~ ट्याक्सी चलाउनु, Nursing ~ बिरामी हेर्नु | It helps people. ~ यसले मानिसलाई सेवा दिन्छ।`,f:`
Money that a family gets for work is... ~ कामबाट परिवारले पाउने पैसालाई के भनिन्छ? |money-bag| Income ~ आम्दानी | Spending ~ खर्च | Tax ~ कर
What do most families in Nepal’s villages do? ~ नेपालका गाउँका धेरैजसो परिवार के गर्छन्? |farmer| Farming ~ खेती | Flying planes ~ विमान उडाउने | Fishing at sea ~ समुद्रमा माछा मार्ने
How do tourists help Nepal? ~ पर्यटकले नेपाललाई कसरी मद्दत गर्छन्? |camera| They bring income and jobs ~ आम्दानी र रोजगारी ल्याउँछन् | They take mountains ~ हिमाल लैजान्छन् | They stop buses ~ बस रोक्छन्
Why is all honest work worth respect? ~ सबै इमान्दार कामको सम्मान किन गर्ने? || Everyone needs it ~ सबैलाई यो चाहिन्छ | It is easy ~ यो सजिलो छ | It is free ~ यो सित्तैँमा हुन्छ`}),
wk('What Nepal makes ~ नेपालका उत्पादन','Buying local goods helps our own people. ~ स्वदेशी सामान किने आफ्नै मानिसलाई फाइदा हुन्छ।','package',{s:`
Which one grows well in the Terai? ~ तराईमा राम्रो हुने बाली कुन हो? | Paddy ~ धान, Sugar cane ~ उखु, Jute ~ सनपाट | It needs flat warm land. ~ यसलाई समथर र न्यानो जमिन चाहिन्छ।
Which one grows well in the hills? ~ पहाडमा राम्रो हुने बाली कुन हो? | Millet ~ कोदो, Orange ~ सुन्तला, Cardamom ~ अलैँची | It likes hill weather. ~ यसलाई पहाडको हावापानी सुहाउँछ।
Which one grows in the high Himal? ~ हिमाली भेगमा हुने बाली कुन हो? | Apple of Jumla ~ जुम्लाको स्याउ, Buckwheat ~ फापर, Naked barley ~ उवा | It stands the cold. ~ यसले जाडो सहन्छ।`,f:`
Which place is famous for tea? ~ चियाका लागि प्रसिद्ध ठाउँ कुन हो? |hot-beverage| Ilam ~ इलाम | Manang ~ मनाङ | Dolpa ~ डोल्पा
Which place is famous for apples? ~ स्याउका लागि प्रसिद्ध ठाउँ कुन हो? |red-apple| Jumla ~ जुम्ला | Jhapa ~ झापा | Parsa ~ पर्सा
Which place is famous for juju dhau? ~ जुजु धौका लागि प्रसिद्ध ठाउँ कुन हो? || Bhaktapur ~ भक्तपुर | Mustang ~ मुस्ताङ | Banke ~ बाँके
Which place is famous for dhaka cloth? ~ ढाका कपडाका लागि प्रसिद्ध ठाउँ कुन हो? || Palpa ~ पाल्पा | Manang ~ मनाङ | Dolpa ~ डोल्पा
Goods sent to other countries are called... ~ अरू देशमा पठाइने सामानलाई के भनिन्छ? |ship| Exports ~ निर्यात | Imports ~ आयात | Taxes ~ कर`}),
wk('Saving and spending ~ बचत र खर्च','Needs first. Then save. Then wants. ~ पहिले आवश्यकता, अनि बचत, अनि रहर।','coin',{s:`
Which one is a need? ~ आवश्यकता कुन हो? | Food ~ खाना, Clean water ~ सफा पानी, Medicine ~ औषधी, School books ~ विद्यालयका किताब | We cannot live or learn without it. ~ यसविना बाँच्न वा पढ्न गाह्रो हुन्छ।
Which one is only a want? ~ रहर मात्र कुन हो? | Third toy car ~ तेस्रो खेलौना गाडी, Costly watch ~ महँगो घडी, Extra sweets ~ थप मिठाई, Video game ~ भिडियो गेम | It is nice, but we can live without it. ~ रमाइलो हो, तर यसविना पनि बाँच्न सकिन्छ।`,f:`
Where is saved money safe? ~ बचतको पैसा कहाँ सुरक्षित हुन्छ? |bank| Bank ~ बैङ्क | Road ~ सडक | River ~ नदी
What does being economical mean? ~ मितव्ययी हुनु भनेको के हो? || Using money and things carefully ~ पैसा र सामान जोगाएर चलाउनु | Never eating ~ कहिल्यै नखानु | Buying a lot ~ धेरै किन्नु
Which one saves money at home? ~ घरमा पैसा जोगाउने काम कुन हो? |light-bulb| Turning off lights ~ बत्ती निभाउनु | Wasting food ~ खाना फाल्नु | Leaving taps open ~ धारो खुला छोड्नु
A shirt is torn a little. What do you do? ~ कमिज अलि च्यातियो। के गर्ने? |t-shirt| Sew it ~ सिउने | Throw it ~ फाल्ने | Buy five ~ पाँच ओटा किन्ने
Spending more than you earn brings... ~ आम्दानीभन्दा धेरै खर्च गरे के हुन्छ? || Debt ~ ऋण | Savings ~ बचत | Health ~ स्वास्थ्य`}),
wk('The local market ~ स्थानीय बजार','Check the price, the date and the weight. ~ मूल्य, मिति र तौल जाँच।','convenience-store',{s:`
Which one do you buy at a fruit and vegetable shop? ~ फलफूल र तरकारी पसलमा के पाइन्छ? | Tomatoes ~ गोलभेँडा, Bananas ~ केरा, Spinach ~ पालुङ्गो | It grows on farms. ~ यो खेतबारीमा फल्छ।
Which one do you buy at a stationery shop? ~ स्टेसनरी पसलमा के पाइन्छ? | Copy ~ कापी, Pencil ~ पेन्सिल, Glue ~ गम | It is for school. ~ यो पढाइका लागि हो।
Which one do you buy at a pharmacy? ~ औषधी पसलमा के पाइन्छ? | Bandage ~ पट्टी, Cough syrup ~ खोकीको औषधी, Thermometer ~ थर्मोमिटर | It is for health. ~ यो स्वास्थ्यका लागि हो।
Which one do you buy at a hardware shop? ~ हार्डवेयर पसलमा के पाइन्छ? | Nails ~ किला, Paint ~ रङ, Hammer ~ हथौडा | It is for building. ~ यो बनाउने कामका लागि हो।`,f:`
What should you check on a food packet? ~ खानाको प्याकेटमा के हेर्नुपर्छ? |package| Expiry date ~ म्याद सकिने मिति | Colour only ~ रङ मात्र | Picture only ~ चित्र मात्र
Why do we ask for a bill? ~ बिल किन माग्ने? |receipt| It is proof of buying ~ किनेको प्रमाण हो | It is a toy ~ खेलौना हो | It is food ~ खाना हो
What should you carry to the market? ~ बजार जाँदा के बोक्ने? |shopping-bags| Cloth bag ~ कपडाको झोला | Ten plastic bags ~ दश ओटा प्लास्टिकका झोला | A bed ~ खाट
A market that comes on one fixed day each week is a... ~ हप्ताको एक दिन लाग्ने बजारलाई के भनिन्छ? || Haat bazaar ~ हाट बजार | Airport ~ विमानस्थल | Museum ~ सङ्ग्रहालय`}),
wk('Earth, our shared home ~ पृथ्वी, हाम्रो साझा घर','7 continents and 5 oceans. Nepal is in Asia. ~ 7 महादेश र 5 महासागर। नेपाल एसियामा छ।','globe-showing-asia-australia',{s:`
Which one is a continent? ~ महादेश कुन हो? | Asia ~ एसिया, Africa ~ अफ्रिका, Europe ~ युरोप, Antarctica ~ अन्टार्कटिका | It is a very big piece of land. ~ यो धेरै ठुलो भूभाग हो।
Which one is an ocean? ~ महासागर कुन हो? | Pacific ~ प्रशान्त महासागर, Indian ~ हिन्द महासागर, Atlantic ~ एट्लान्टिक महासागर, Arctic ~ आर्कटिक महासागर | It is very big salt water. ~ यो धेरै ठुलो नुनिलो जलाशय हो।`,f:`
In which continent is Nepal? ~ नेपाल कुन महादेशमा छ? |world-map| Asia ~ एसिया | Africa ~ अफ्रिका | Europe ~ युरोप
Which continent is the biggest? ~ सबैभन्दा ठुलो महादेश कुन हो? || Asia ~ एसिया | Europe ~ युरोप | Australia ~ अस्ट्रेलिया
Which ocean is the biggest? ~ सबैभन्दा ठुलो महासागर कुन हो? |water-wave| Pacific ~ प्रशान्त महासागर | Indian ~ हिन्द महासागर | Arctic ~ आर्कटिक महासागर
Is there more land or water on Earth? ~ पृथ्वीमा जमिन धेरै छ कि पानी? |globe-showing-asia-australia| Water ~ पानी | Land ~ जमिन | Both the same ~ दुवै बराबर
What shape is the Earth? ~ पृथ्वी कस्तो आकारको छ? |globe-showing-asia-australia| Nearly round ~ झन्डै गोलो | Flat ~ चेप्टो | Square ~ वर्गाकार
How can we keep Earth healthy? ~ पृथ्वीलाई कसरी स्वस्थ राख्ने? |seedling| Use less plastic ~ प्लास्टिक कम चलाएर | Burn rubbish ~ फोहोर बालेर | Cut forests ~ वन काटेर
What does reuse mean? ~ पुनः प्रयोग भनेको के हो? |recycling-symbol| Use a thing again ~ फेरि चलाउनु | Throw it away ~ फाल्नु | Break it ~ फुटाउनु`}),
wk('Reading and drawing maps ~ नक्सा हेर्ने र बनाउने','Top is north. Symbols stand for real things. ~ माथि उत्तर हुन्छ। सङ्केतले वस्तु जनाउँछ।','world-map',{m:[()=>{const D=[['north','उत्तर'],['east','पूर्व'],['south','दक्षिण'],['west','पश्चिम']],i=R(0,3),t=pick([1,2,3]),W=[,['right','दायाँ'],['round to the back','पछाडि'],['left','बायाँ']][t],a=D[(i+t)%4];return q([`You face ${D[i][0]} and turn ${W[0]}. Which way do you face?`,`${D[i][1]} फर्केर ${W[1]} मोड्यौ। अब कता फर्कियौ?`],a,shuf(D.filter(x=>x!==a)).slice(0,2),[['Go round: north, east, south, west.','क्रम: उत्तर, पूर्व, दक्षिण, पश्चिम।']],'compass')}],f:`
A small drawing of a place seen from above is a... ~ ठाउँलाई माथिबाट हेरे जस्तो सानो चित्रलाई के भनिन्छ? |world-map| Map ~ नक्सा | Story ~ कथा | Song ~ गीत
What colour is water on a map? ~ नक्सामा पानी कुन रङको हुन्छ? |world-map| Blue ~ निलो | Red ~ रातो | Black ~ कालो
What colour is a forest on a map? ~ नक्सामा वन कुन रङको हुन्छ? |world-map| Green ~ हरियो | Blue ~ निलो | Red ~ रातो
What does a map scale tell? ~ नक्साको स्केलले के बताउँछ? |straight-ruler| Real distance ~ साँचो दुरी | The time ~ समय | The price ~ मूल्य
The list that explains map symbols is the... ~ नक्साका सङ्केत बुझाउने सूचीलाई के भनिन्छ? || Key ~ सङ्केत सूची | Border ~ सिमाना | Title ~ शीर्षक
1 cm on a map is 1 km. How far is 4 cm? ~ नक्सामा 1 सेमी = 1 किमी भए 4 सेमी कति हो? || 4 km ~ 4 किमी | 1 km ~ 1 किमी | 40 km ~ 40 किमी
Which country is north of Nepal? ~ नेपालको उत्तरमा कुन देश छ? || China ~ चीन | India ~ भारत | Bhutan ~ भुटान
Which country is south of Nepal? ~ नेपालको दक्षिणमा कुन देश छ? || India ~ भारत | China ~ चीन | Japan ~ जापान`}),
wk('Nepal: land and provinces ~ नेपालको भूभाग र प्रदेश','Himal in the north, hills in the middle, Terai in the south. ~ उत्तरमा हिमाल, बिचमा पहाड, दक्षिणमा तराई।','snow-capped-mountain',{m:[()=>{const [a,x,y]=shuf(PROV);return q([`What is the capital of ${a[0]} Province?`,`${a[1]} प्रदेशको राजधानी कुन हो?`],[a[2],a[3]],[[x[2],x[3]],[y[2],y[3]]],[[`${a[0]}: ${a[2]}.`,`${a[1]}: ${a[3]}।`]],'world-map')},()=>{const [a,x,y]=shuf(PROV);return q([`${a[2]} is the capital of which province?`,`${a[3]} कुन प्रदेशको राजधानी हो?`],[a[0],a[1]],[[x[0],x[1]],[y[0],y[1]]],[[`${a[0]}: ${a[2]}.`,`${a[1]}: ${a[3]}।`]],'world-map')}],f:`
Which part of Nepal is flat and warm? ~ नेपालको समथर र न्यानो भाग कुन हो? || Terai ~ तराई | Himal ~ हिमाल | Hills ~ पहाड
Which part of Nepal has snow all year? ~ वर्षभरि हिउँ रहने भाग कुन हो? |snow-capped-mountain| Himal ~ हिमाल | Terai ~ तराई | Hills ~ पहाड
Which disaster comes most in the Terai in the rainy season? ~ वर्षामा तराईमा धेरै आउने प्रकोप कुन हो? |water-wave| Flood ~ बाढी | Avalanche ~ हिमपहिरो | Volcano ~ ज्वालामुखी
Which disaster comes in the high Himal? ~ हिमाली भेगमा आउने प्रकोप कुन हो? |snow-capped-mountain| Avalanche ~ हिमपहिरो | Heat wave ~ तातो लु | Sea wave ~ समुद्री छाल
What is the capital of Nepal? ~ नेपालको राजधानी कुन हो? |flag-nepal| Kathmandu ~ काठमाडौँ | Pokhara ~ पोखरा | Dharan ~ धरान`})
];
}
