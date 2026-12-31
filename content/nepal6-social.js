/* NEPAL CLASS 6 SOCIAL STUDIES AND HUMAN VALUES, a whole school year: 32 weeks, five lessons in every week.
   Follows the nine units of Nepal's Class 6 book. Census figures are from the 2078 BS census.
   Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(106,'social'), {R,pick,shuf,num,how} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:h});
const n = (t,a,steps,h,pic,f) => how(num(t,a,steps,pic,f),h);
/* pairs [English, Nepali, [answer, answer in Nepali]] asked one way */
const pairs = (L,e,k,pic) => () => { const [a,x,y] = shuf(L); return q([e(a[0]),k(a[1])],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };
/* which of three things happened first: [year, English, Nepali] */
const first = L => () => { const p = shuf(L).slice(0,3).sort((a,b) => a[0]-b[0]); return q(['Which one happened first?','सबैभन्दा पहिले कुन भयो?'],[p[0][1],p[0][2]],[[p[1][1],p[1][2]],[p[2][1],p[2][2]]],p.map(x => [`${x[0]} BS: ${x[1]}`,`वि.सं. ${x[0]}: ${x[2]}`]),'calendar') };

COURSE[106].social = [
/* ---- first term ---- */
wk('Society and community ~ समाज र समुदाय','A community shares something: a place, language, work or interest. ~ समुदायमा ठाउँ, भाषा, काम वा रुचि साझा हुन्छ।','people-hugging',{s:`
Which community shares a place? ~ ठाउँ साझा हुने समुदाय कुन हो? | People of one ward ~ एउटै वडाका बासिन्दा, A village by a river ~ नदी किनारको गाउँ | They live near each other. ~ उनीहरू नजिक बस्छन्।
Which community shares work? ~ पेसा साझा हुने समुदाय कुन हो? | Farmers’ group ~ किसान समूह, Teachers’ union ~ शिक्षक सङ्गठन, Fishers of a lake ~ तालका माझी | They do the same job. ~ उनीहरू एउटै काम गर्छन्।
Which community shares an interest? ~ रुचि साझा हुने समुदाय कुन हो? | Chess club ~ बुद्धिचाल क्लब, Reading group ~ पठन समूह, Football fans ~ फुटबलका समर्थक | They like the same thing. ~ उनीहरूलाई एउटै कुरा मन पर्छ।`,f:`
What is the smallest unit of society? ~ समाजको सबैभन्दा सानो एकाइ कुन हो? |house| Family ~ परिवार | District ~ जिल्ला | Country ~ देश
Which one is a base of society? ~ समाज निर्माणको आधार कुन हो? || Shared rules and help ~ साझा नियम र सहयोग | One rich person ~ एक धनी मानिस | A high wall ~ अग्लो पर्खाल
Early people first lived by... ~ आदिमानव सुरुमा केले बाँच्थे? |bow-and-arrow| Hunting and gathering ~ सिकार र सङ्कलन | Trade ~ व्यापार | Factories ~ कारखाना
What made people settle in one place? ~ मानिस एकै ठाउँमा किन बस्न थाले? |sheaf-of-rice| Farming ~ खेती | Cinema ~ चलचित्र | Aeroplanes ~ हवाईजहाज
Why do people live in a society? ~ मानिस समाजमा किन बस्छन्? || They need each other ~ एकअर्काको सहयोग चाहिन्छ | It is a game ~ खेल हो | To hide ~ लुक्न
Different groups living together in peace is... ~ फरक समुदाय मिलेर बस्नु के हो? || Social harmony ~ सामाजिक सद्भाव | Conflict ~ द्वन्द्व | Census ~ जनगणना`}),
wk('Rural municipality and municipality ~ गाउँपालिका र नगरपालिका','Ward, municipality, province, country. ~ वडा, पालिका, प्रदेश, देश।','classical-building',{f:`
How many local governments does Nepal have? ~ नेपालमा कति स्थानीय तह छन्? || 753 | 77 | 7
How many rural municipalities are there? ~ गाउँपालिका कति छन्? || 460 | 276 | 6
How many metropolitan cities are there? ~ महानगरपालिका कति छन्? || 6 | 11 | 77
How many districts are there? ~ जिल्ला कति छन्? || 77 | 75 | 753
How many provinces are there? ~ प्रदेश कति छन्? || 7 | 5 | 14
Who heads a rural municipality? ~ गाउँपालिकाको प्रमुखलाई के भनिन्छ? || Chairperson ~ अध्यक्ष | Mayor ~ मेयर | Minister ~ मन्त्री
Who heads a municipality? ~ नगरपालिकाको प्रमुखलाई के भनिन्छ? || Mayor ~ मेयर (प्रमुख) | Governor ~ प्रदेश प्रमुख | Principal ~ प्रधानाध्यापक
Who heads a ward? ~ वडाको नेतृत्व कसले गर्छ? || Ward chairperson ~ वडाध्यक्ष | Mayor ~ मेयर | Judge ~ न्यायाधीश
For how many years are local leaders elected? ~ स्थानीय प्रतिनिधि कति वर्षका लागि चुनिन्छन्? |ballot-box-with-ballot| 5 | 1 | 10
How many members does a ward committee have? ~ वडा समितिमा कति जना सदस्य हुन्छन्? || 5 | 2 | 15
Where do you register a birth? ~ जन्मदर्ता कहाँ गरिन्छ? |baby| Ward office ~ वडा कार्यालय | Bank ~ बैंक | Police post ~ प्रहरी चौकी
Who settles small local disputes? ~ स्थानीय साना विवाद कसले मिलाउँछ? |balance-scale| Judicial committee ~ न्यायिक समिति | Airport ~ विमानस्थल | Post office ~ हुलाक
Which one is a local government job? ~ स्थानीय सरकारको काम कुन हो? || Running basic schools ~ आधारभूत विद्यालय चलाउनु | Printing money ~ नोट छाप्नु | Foreign treaties ~ विदेशी सन्धि`}),
wk('Development and infrastructure ~ विकास र पूर्वाधार','Roads, power, water, health, schools, communication. ~ सडक, विद्युत्, पानी, स्वास्थ्य, शिक्षा, सञ्चार।','building-construction',{s:`
Which one is transport infrastructure? ~ यातायातको पूर्वाधार कुन हो? | Bridge ~ पुल, Highway ~ राजमार्ग, Airport ~ विमानस्थल | It helps people and goods move. ~ यसले मानिस र सामान ओसार्न मद्दत गर्छ।
Which one is social infrastructure? ~ सामाजिक पूर्वाधार कुन हो? | School ~ विद्यालय, Hospital ~ अस्पताल, Drinking water ~ खानेपानी | It makes life healthy and skilled. ~ यसले जीवन स्वस्थ र सक्षम बनाउँछ।
Which one is communication infrastructure? ~ सञ्चारको पूर्वाधार कुन हो? | Telephone tower ~ टेलिफोन टावर, Radio station ~ रेडियो स्टेसन, Internet cable ~ इन्टरनेट केबल | It carries messages. ~ यसले सन्देश पुर्‍याउँछ।`,f:`
Which is the longest highway of Nepal? ~ नेपालको सबैभन्दा लामो राजमार्ग कुन हो? |motorway| Mahendra Highway ~ महेन्द्र राजमार्ग | Araniko Highway ~ अरनिको राजमार्ग | Prithvi Highway ~ पृथ्वी राजमार्ग
Which highway joins Kathmandu and Pokhara? ~ काठमाडौँ र पोखरा जोड्ने राजमार्ग कुन हो? |bus| Prithvi Highway ~ पृथ्वी राजमार्ग | Mahendra Highway ~ महेन्द्र राजमार्ग | Araniko Highway ~ अरनिको राजमार्ग
Who should decide what a village needs? ~ गाउँलाई के चाहिन्छ भन्ने कसले तय गर्नुपर्छ? || The people together ~ सबै मिलेर | One contractor ~ एक ठेकेदारले | Tourists ~ पर्यटकले
Development that saves resources for the future is... ~ भविष्यका लागि स्रोत जोगाउने विकास के हो? || Sustainable ~ दिगो विकास | Quick ~ छिटो विकास | Costly ~ महँगो विकास
A new road is planned through a forest. First... ~ वनबाट बाटो लैजाने योजना छ। पहिले के गर्ने? |evergreen-tree| Study its harm ~ असरको अध्ययन | Cut all trees ~ सबै रूख काट्ने | Ask no one ~ कसैलाई नसोध्ने`}),
wk('Self-discipline and behaviour ~ आत्मअनुशासन र सामाजिक व्यवहार','I follow the rule because it is right, not from fear. ~ डरले होइन, ठिक भएकाले नियम मान्छु।','star',{s:`
Which one shows self-discipline? ~ आत्मअनुशासन देखाउने काम कुन हो? | Studying without being told ~ नभनी पढ्नु, Going to bed on time ~ समयमा सुत्नु, Stopping a game to help at home ~ खेल रोकेर घरको काम सघाउनु | You guide yourself. ~ आफैँले आफूलाई चलाइन्छ।
Which one shows poor self-control? ~ आत्मनियन्त्रण नभएको काम कुन हो? | Playing on the phone all night ~ रातभरि फोन खेल्नु, Shouting when you lose ~ हार्दा कराउनु, Spending all your money at once ~ सबै पैसा एकैचोटि सक्नु | You let a wish win. ~ इच्छाले जित्न दिइन्छ।`,f:`
No teacher is in the room. A disciplined class... ~ कोठामा शिक्षक हुनुहुन्न। अनुशासित कक्षाले के गर्छ? |school| Works quietly ~ शान्त भई काम गर्छ | Fights ~ झगडा गर्छ | Runs away ~ भाग्छ
You promised to meet at four. You should be there... ~ चार बजे भेट्ने वाचा गर्‍यौ। कहिले पुग्ने? |alarm-clock| By four ~ चार बजेसम्म | At five ~ पाँच बजे | Never ~ कहिल्यै होइन
Helping without wanting a reward is... ~ फल नचाही सघाउनु के हो? || Selfless service ~ निःस्वार्थ सेवा | Trade ~ व्यापार | Duty tax ~ कर
A blind man is at the crossing. You... ~ दृष्टिविहीन व्यक्ति बाटो काट्न खोज्दै छन्। के गर्ने? || Ask, then help ~ सोधेर सघाउने | Push them ~ धकेल्ने | Watch ~ हेरेर बस्ने
A friend says no to your idea. You... ~ साथीले तिम्रो विचार मानेन। के गर्ने? || Listen to the reason ~ कारण सुन्ने | Stop talking for ever ~ बोल्नै छोड्ने | Shout ~ कराउने
Being able to feel what others feel is... ~ अरूको भावना बुझ्नुलाई के भनिन्छ? |red-heart| Empathy ~ समानुभूति | Pride ~ घमन्ड | Envy ~ ईर्ष्या
Which plan builds a good habit? ~ राम्रो बानी कसरी बस्छ? |calendar| A little every day ~ दिनदिनै थोरै थोरै | Once a year ~ वर्षमा एक पटक | Only when told ~ अह्राउँदा मात्र`}),
wk('Our festivals ~ हाम्रा चाडपर्व','Festivals carry our stories, food, song and unity. ~ चाडले कथा, खाना, गीत र एकता बोक्छ।','diya-lamp',{m:[pairs([['Chhath','छठ',['The sun is worshipped in water','पानीमा उभिएर सूर्यको पूजा']],['Janai Purnima','जनै पूर्णिमा',['A sacred thread and kwati','डोरो र क्वाँटी']],['Buddha Jayanti','बुद्ध जयन्ती',['Birthday of Gautama Buddha','गौतम बुद्धको जन्मदिन']],['Losar','ल्होसार',['New year with prayer flags','लुङ्दरसहित नयाँ वर्ष']],['Eid','इद',['End of a month of fasting','एक महिने रोजाको अन्त्य']],['Christmas','क्रिसमस',['Birthday of Jesus','येसुको जन्मदिन']],['Gai Jatra','गाईजात्रा',['Remembering those who died','दिवङ्गतको सम्झना']],['Maghi','माघी',['Tharu new year','थारू समुदायको नयाँ वर्ष']],['Sama Chakeva','सामा चकेवा',['Clay birds, sisters and brothers','माटाका चरा र दाजुबहिनी']]],a=>`${a}: what belongs to it?`,a=>`${a}सँग के मिल्छ?`,'diya-lamp')],f:`
On which day of Dashain do elders give tika? ~ दसैँको टीका कुन दिन सुरु हुन्छ? || Vijaya Dashami ~ विजया दशमी | Ghatasthapana ~ घटस्थापना | Fulpati ~ फूलपाती
On which day is jamara planted? ~ जमरा कुन दिन राखिन्छ? |seedling| Ghatasthapana ~ घटस्थापना | Fulpati ~ फूलपाती | Vijaya Dashami ~ विजया दशमी
What harms the good name of festivals? ~ चाडको गरिमा केले घटाउँछ? || Drinking, betting, showing off ~ मदिरा, जुवा, देखासिकी | Singing ~ गाउनु | Meeting relatives ~ आफन्त भेट्नु
How should we join another community’s festival? ~ अर्को समुदायको चाडमा कसरी सहभागी हुने? || With respect ~ सम्मानसाथ | By teasing ~ जिस्क्याएर | By stopping it ~ रोकेर`}),
wk('National pride and heritage ~ राष्ट्रिय गौरव र सम्पदा','UNESCO lists our heritage for the whole world. ~ युनेस्कोले हाम्रा सम्पदालाई विश्वसूचीमा राखेको छ।','flag-nepal',{s:`
Which one is a natural heritage site? ~ प्राकृतिक सम्पदा कुन हो? | Chitwan National Park ~ चितवन राष्ट्रिय निकुञ्ज, Sagarmatha National Park ~ सगरमाथा राष्ट्रिय निकुञ्ज | Nature made it. ~ यो प्रकृतिले बनाएको हो।
Which one is a cultural heritage site? ~ सांस्कृतिक सम्पदा कुन हो? | Swayambhu ~ स्वयम्भू, Pashupati ~ पशुपति, Lumbini ~ लुम्बिनी, Patan Durbar Square ~ पाटन दरबार क्षेत्र | People made it. ~ यो मानिसले बनाएको हो।
Which one is living culture, not a building? ~ भवन नभई जीवित संस्कृति कुन हो? | Folk songs ~ लोकगीत, Mother tongues ~ मातृभाषा, Jatras ~ जात्रा | We keep it by doing it. ~ यो अभ्यास गरेर जोगिन्छ।`,f:`
What do the sun and moon on our flag hope for? ~ झन्डाका चन्द्र र सूर्यले के कामना गर्छन्? |flag-nepal| A nation as lasting as they are ~ देश उनीहरू जस्तै अमर रहोस् | Rain ~ वर्षा | Good crops ~ राम्रो बाली
What is Nepal’s national bird? ~ नेपालको राष्ट्रिय चरा कुन हो? |bird| Danphe ~ डाँफे | Crow ~ काग | Peacock ~ मयूर
What is Nepal’s national animal? ~ नेपालको राष्ट्रिय जनावर कुन हो? |cow| Cow ~ गाई | Tiger ~ बाघ | Yak ~ याक
What is Nepal’s national flower? ~ नेपालको राष्ट्रिय फूल कुन हो? |hibiscus| Rhododendron ~ लालीगुराँस | Marigold ~ सयपत्री | Lotus ~ कमल
What is the height of Sagarmatha now given as? ~ सगरमाथाको पछिल्लो मान्य उचाइ कति हो? |snow-capped-mountain| 8848.86 m ~ 8848.86 मि. | 7848 m ~ 7848 मि. | 9848 m ~ 9848 मि.
Which emperor put up a pillar at Lumbini? ~ लुम्बिनीमा स्तम्भ कुन सम्राट्ले राखे? || Ashoka ~ अशोक | Akbar ~ अकबर | Jayasthiti Malla ~ जयस्थिति मल्ल
How can a student protect heritage? ~ विद्यार्थीले सम्पदा कसरी जोगाउन सक्छन्? || Do not write on walls ~ भित्तामा नलेखेर | Take a piece home ~ टुक्रा घर लगेर | Climb statues ~ मूर्ति चढेर`}),
wk('National personalities ~ राष्ट्रिय व्यक्तित्व','What did they do, and what can I learn? ~ उनले के गरे र म के सिक्छु?','trophy',{m:[pairs([['Araniko','अरनिको',['Pagoda building in China','चीनमा प्यागोडा कला']],['Bhrikuti','भृकुटी',['Took Buddhism to Tibet','तिब्बतमा बौद्ध धर्म']],['Laxmi Prasad Devkota','लक्ष्मीप्रसाद देवकोटा',['Muna Madan','मुनामदन']],['Yogmaya Neupane','योगमाया न्यौपाने',['Speaking out against injustice','अन्यायविरुद्ध आवाज']],['Motiram Bhatta','मोतीराम भट्ट',['Made Bhanubhakta’s work known','भानुभक्तका कृति चिनाए']],['Falgunanda','फाल्गुनन्द',['Reform among the Kirat','किराँत समाजको सुधार']],['Bhimsen Thapa','भीमसेन थापा',['Prime minister who built Dharahara','धरहरा बनाउने मुख्तियार']],['Pasang Lhamu Sherpa','पासाङ ल्हामु शेर्पा',['First Nepali woman on Everest','सगरमाथा चढ्ने पहिलो नेपाली महिला']]],a=>`What is ${a} remembered for?`,a=>`${a}लाई केका लागि सम्झिन्छ?`,'trophy')],f:`
Who is called Mahakavi, the great poet? ~ महाकवि भनेर कसलाई चिनिन्छ? || Laxmi Prasad Devkota ~ लक्ष्मीप्रसाद देवकोटा | Araniko ~ अरनिको | Bhimsen Thapa ~ भीमसेन थापा
Who is called Adikavi, the first poet? ~ आदिकवि भनेर कसलाई चिनिन्छ? || Bhanubhakta Acharya ~ भानुभक्त आचार्य | Motiram Bhatta ~ मोतीराम भट्ट | Falgunanda ~ फाल्गुनन्द
Who first climbed Everest with Edmund Hillary in 1953? ~ सन् 1953 मा हिलारीसँग सगरमाथा कसले चढे? |mountain| Tenzing Norgay ~ तेन्जिङ नोर्गे | Pasang Lhamu ~ पासाङ ल्हामु | Babu Chiri ~ बाबु छिरी
Buddha was born as a prince named... ~ बुद्धको बाल्यकालको नाम के थियो? || Siddhartha ~ सिद्धार्थ | Ashoka ~ अशोक | Janak ~ जनक`}),
wk('Child clubs and Scouts ~ बाल क्लब र स्काउट','Meet, plan, act, look back. ~ भेट, योजना, काम, समीक्षा।','camping',{f:`
What is the Scout motto? ~ स्काउटको मूलमन्त्र के हो? |camping| Be prepared ~ तयार रहौँ | Be first ~ पहिलो बनौँ | Be quiet ~ चुप रहौँ
Who started the Scout movement? ~ स्काउट आन्दोलन कसले सुरु गरे? || Baden-Powell ~ बेडेन पावेल | Thomas Edison ~ थोमस एडिसन | Tenzing Norgay ~ तेन्जिङ नोर्गे
What do Scouts learn at camp? ~ शिविरमा स्काउटले के सिक्छन्? |camping| Knots, first aid, teamwork ~ गाँठो, प्राथमिक उपचार, सहकार्य | Betting ~ बाजी | Sleeping late ~ ढिलो सुत्न
Who leads a child club? ~ बाल क्लबको नेतृत्व कसले गर्छ? || Children themselves ~ बालबालिका आफैँले | The police ~ प्रहरीले | A shop ~ पसलले
What should a child club work for? ~ बाल क्लबले केका लागि काम गर्छ? || Children’s rights and skills ~ बाल अधिकार र सिप | Party votes ~ दलको मत | Making profit ~ नाफा कमाउन
How should a club choose its leader? ~ क्लबले नेता कसरी छान्नुपर्छ? |ballot-box-with-ballot| By a fair vote ~ निष्पक्ष मतदानले | By fighting ~ लडेर | By age only ~ उमेरले मात्र
What are the notes of a meeting called? ~ बैठकमा लेखिने निर्णयलाई के भनिन्छ? || Minutes ~ माइन्युट | Seconds ~ सेकेन्ड | Bills ~ बिल
A child club can stop a child marriage by... ~ बाल क्लबले बालविवाह रोक्न के गर्न सक्छ? || Telling the ward or police ~ वडा वा प्रहरीलाई भन्न | Dancing at it ~ त्यहाँ नाच्न | Keeping quiet ~ चुप बस्न
Junior Red Cross teaches... ~ जुनियर रेडक्रसले के सिकाउँछ? || First aid and kindness ~ प्राथमिक उपचार र सेवा | Flying ~ उड्न | Mining ~ खानी खन्न
Which activity suits a child club? ~ बाल क्लबलाई सुहाउने काम कुन हो? || Wall magazine ~ भित्ते पत्रिका | Heavy labour ~ गह्रौँ श्रम | Selling tobacco ~ सुर्ती बेच्नु
A Scout’s good turn each day means... ~ स्काउटको “दिनको एक भलाइ” भनेको के हो? || One helpful act daily ~ दिनको एक सहयोग | One turn on a swing ~ पिङको एक पालो | One lap ~ एक फन्को
Children must balance club work with... ~ क्लबको कामसँग के मिलाउनुपर्छ? |books| Study and rest ~ पढाइ र आराम | Only games ~ खेल मात्र | Nothing ~ केही पनि होइन`}),
wk('Citizens and democracy ~ नागरिक र लोकतन्त्र','People choose, laws are equal, all may speak. ~ जनताले छान्छन्, कानुन बराबर हुन्छ, सबै बोल्न पाउँछन्।','ballot-box-with-ballot',{s:`
Which one belongs to democracy? ~ लोकतन्त्रको विशेषता कुन हो? | Regular elections ~ आवधिक निर्वाचन, Free press ~ स्वतन्त्र प्रेस, Equal law for all ~ सबैलाई बराबर कानुन | People hold the power. ~ शक्ति जनतामा हुन्छ।
Which one goes against democracy? ~ लोकतन्त्रविपरीत कुन हो? | One person decides all ~ एकै जनाले सबै निर्णय गर्नु, Jailing people for speaking ~ बोलेकै कारण थुन्नु, Buying votes ~ मत किन्नु | People lose their voice. ~ जनताको आवाज दबिन्छ।`,f:`
At what age do you get a citizenship card? ~ नागरिकता कति वर्षमा पाइन्छ? || 16 | 10 | 25
At what age can you vote? ~ मतदान कति वर्षमा गर्न पाइन्छ? |ballot-box-with-ballot| 18 | 16 | 21
Where do you get a citizenship card? ~ नागरिकता कहाँबाट पाइन्छ? || District administration office ~ जिल्ला प्रशासन कार्यालय | School ~ विद्यालय | Bank ~ बैंक
The highest law of a country is its... ~ देशको मूल कानुनलाई के भनिन्छ? |scroll| Constitution ~ संविधान | Newspaper ~ पत्रिका | Diary ~ डायरी
Which one is a citizen’s duty? ~ नागरिकको कर्तव्य कुन हो? || Obeying the law ~ कानुन मान्नु | Free food ~ निःशुल्क खाना | Holidays ~ बिदा
In a class vote, more hands go up for plan A. The others should... ~ कक्षामा योजना क ले बढी मत पायो। अरूले के गर्ने? |raised-hand| Accept and help ~ स्वीकार गरी सघाउने | Quit ~ छोड्ने | Tear the plan ~ योजना च्यात्ने
In a democracy, the smaller side should still be... ~ लोकतन्त्रमा अल्पमतलाई के गर्नुपर्छ? || Heard and respected ~ सुन्ने र सम्मान गर्ने | Silenced ~ चुप लगाउने | Fined ~ जरिवाना गर्ने`}),
wk('Children’s rights, duties and rules ~ बाल अधिकार, कर्तव्य र नियम','To live, to be protected, to grow, to take part. ~ बाँच्न, संरक्षण पाउन, विकास गर्न, सहभागी हुन।','books',{s:`
Which one is the right to survive? ~ बाँच्न पाउने अधिकार कुन हो? | Food ~ खाना पाउनु, Vaccines ~ खोप पाउनु, Clean water ~ सफा पानी पाउनु | It keeps a child alive and well. ~ यसले बालबालिकालाई स्वस्थ राख्छ।
Which one is the right to protection? ~ संरक्षण पाउने अधिकार कुन हो? | No child labour ~ बालश्रम नगराइनु, No beating ~ कुटपिट नगरिनु, No child marriage ~ बालविवाह नगराइनु | It keeps a child safe from harm. ~ यसले हानिबाट जोगाउँछ।
Which one is the right to grow? ~ विकास गर्न पाउने अधिकार कुन हो? | School ~ पढ्न पाउनु, Play ~ खेल्न पाउनु, Rest ~ आराम पाउनु | It helps a child learn and grow. ~ यसले सिक्न र बढ्न मद्दत गर्छ।
Which one is the right to take part? ~ सहभागिताको अधिकार कुन हो? | Giving your opinion ~ विचार राख्न पाउनु, Joining a child club ~ बाल क्लबमा बस्न पाउनु | A child’s voice counts. ~ बालबालिकाको आवाज सुनिन्छ।
Which one is a child’s duty? ~ बालबालिकाको कर्तव्य कुन हो? | Studying well ~ राम्ररी पढ्नु, Respecting parents ~ आमाबुबाको आदर गर्नु, Caring for school things ~ विद्यालयको सामान जोगाउनु | It is what we give back. ~ यो हामीले गर्नुपर्ने काम हो।`,f:`
Who is called a child in Nepal’s law? ~ नेपालको कानुनमा बालबालिका भन्नाले को बुझिन्छ? || Under 18 ~ 18 वर्षमुनिका | Under 10 ~ 10 वर्षमुनिका | Under 25 ~ 25 वर्षमुनिका
What is the child helpline number? ~ बाल हेल्पलाइनको नम्बर कति हो? |telephone-receiver| 1098 | 101 | 103
In which year did the UN agree on children’s rights? ~ राष्ट्रसङ्घले बाल अधिकार महासन्धि कुन सालमा पारित गर्‍यो? || 1989 | 1945 | 2015
A rule that is unfair should be... ~ अन्यायपूर्ण नियमलाई के गर्नुपर्छ? || Changed through talk ~ छलफल गरी बदल्नुपर्छ | Kept for ever ~ सधैँ राख्नुपर्छ | Broken in secret ~ लुकेर तोड्नुपर्छ`}),
back('First term look back ~ पहिलो त्रैमासिक दोहोर्‍याऔँ',1,10,'star'),
/* ---- second term ---- */
wk('Our security and traffic rules ~ सुरक्षा र ट्राफिक नियम','Red stop, yellow get ready, green go. ~ रातो रोक, पहेँलो तयार, हरियो जाऊ।','vertical-traffic-light',{s:`
Which one is a rule for people walking? ~ पैदलयात्रीको नियम कुन हो? | Use the zebra crossing ~ जेब्रा क्रसिङ प्रयोग गर्नु, Use the sky bridge ~ आकाशे पुल चढ्नु, Walk on the footpath ~ पेटीमा हिँड्नु | It keeps walkers safe. ~ यसले पैदलयात्रीलाई जोगाउँछ।
Which one is a rule for drivers? ~ चालकको नियम कुन हो? | Carry a licence ~ सवारी अनुमतिपत्र बोक्नु, Do not drink and drive ~ मदिरा खाई नहाँक्नु, Keep to the speed limit ~ गतिसीमा मान्नु | It stops crashes. ~ यसले दुर्घटना रोक्छ।
Which one is a rule for passengers? ~ यात्रुको नियम कुन हो? | Do not lean out ~ झ्यालबाट टाउको ननिकाल्नु, Wait until the bus stops ~ बस रोकिएपछि ओर्लनु | It keeps riders safe. ~ यसले यात्रुलाई जोगाउँछ।`,f:`
Which sign shape usually gives a warning? ~ सावधानी जनाउने सङ्केत प्रायः कस्तो हुन्छ? |warning| Triangle ~ त्रिकोण | Circle ~ गोलो | Star ~ तारा
Which sign shape usually gives an order? ~ आदेश जनाउने सङ्केत प्रायः कस्तो हुन्छ? |no-entry| Circle ~ गोलो | Triangle ~ त्रिकोण | Star ~ तारा
Who must wear a helmet on a motorbike? ~ मोटरसाइकलमा हेल्मेट कसले लगाउनुपर्छ? || Rider and passenger ~ चालक र पछाडि बस्ने | No one ~ कसैले होइन | Only children ~ बालबालिकाले मात्र
A stranger online asks for your photo. You... ~ अनलाइनमा अपरिचितले फोटो माग्यो। के गर्ने? |mobile-phone| Refuse and tell an adult ~ नदिने र ठुलालाई भन्ने | Send it ~ पठाउने | Send two ~ दुई ओटा पठाउने
Which office sends the police patrol? ~ गस्ती गर्ने निकाय कुन हो? |police-car| Nepal Police ~ नेपाल प्रहरी | Post office ~ हुलाक | Bank ~ बैंक`}),
wk('Social problems and evils ~ सामाजिक समस्या र कुरीति','Name it, know its cause, stop it. ~ चिन, कारण थाहा पाऊ, रोक।','cross-mark',{m:[pairs([['Dowry','दाइजो',['Demanding wealth at marriage','बिहेमा धन माग्नु']],['Chhaupadi','छाउपडी',['Sending women to a hut in periods','महिनावारीमा गोठमा राख्नु']],['Untouchability','छुवाछुत',['Treating people as low by caste','जातका आधारमा हेप्नु']],['Child marriage','बालविवाह',['Marrying before the legal age','कानुनी उमेर नपुगी बिहे']],['Human trafficking','मानव बेचबिखन',['Tricking and selling people','मानिसलाई ठगेर बेच्नु']],['Witch accusation','बोक्सीको आरोप',['Blaming a woman for illness','बिरामीको दोष महिलालाई दिनु']]],a=>`What is this: ${a.toLowerCase()}?`,a=>`${a} भनेको के हो?`)],f:`
Which one is a social problem? ~ सामाजिक समस्या कुन हो? || Unemployment ~ बेरोजगारी | A festival ~ चाड | A library ~ पुस्तकालय
Someone offers a girl a high-paying job far away, in secret. It may be... ~ लुकीछिपी टाढा धेरै तलबको काम दिन्छु भन्दा के हुन सक्छ? |warning| Trafficking ~ बेचबिखन | A scholarship ~ छात्रवृत्ति | A prize ~ पुरस्कार
Untouchability in Nepal is... ~ नेपालमा छुवाछुत के हो? || Punished by law ~ कानुनले दण्डनीय | Allowed at home ~ घरमा गर्न मिल्ने | A good custom ~ राम्रो चलन
Menstruation is... ~ महिनावारी के हो? || A natural, healthy process ~ प्राकृतिक र स्वस्थ प्रक्रिया | A sin ~ पाप | An illness ~ रोग
What is the legal age for marriage in Nepal? ~ नेपालमा बिहे गर्ने कानुनी उमेर कति हो? || 20 | 16 | 12
Who is hurt by superstition? ~ अन्धविश्वासले कसलाई हानि गर्छ? || The whole society ~ पूरै समाजलाई | No one ~ कसैलाई होइन | Only birds ~ चरालाई मात्र`}),
wk('Causes and solutions ~ कारण र समाधान','School, law, work and open talk change a society. ~ शिक्षा, कानुन, रोजगारी र खुला कुराले समाज बदल्छ।','light-bulb',{s:`
Which one is a cause of social problems? ~ सामाजिक समस्याको कारण कुन हो? | Lack of education ~ अशिक्षा, Poverty ~ गरिबी, Superstition ~ अन्धविश्वास | It lets problems grow. ~ यसले समस्या बढाउँछ।
Which one is a solution to social problems? ~ सामाजिक समस्याको समाधान कुन हो? | Education for all ~ सबैलाई शिक्षा, Strong laws ~ कडा कानुन, Awareness drama ~ सचेतना नाटक, Jobs ~ रोजगारी | It weakens the problem. ~ यसले समस्या घटाउँछ।`,f:`
What can a family do to end dowry? ~ दाइजो हटाउन परिवारले के गर्न सक्छ? || Refuse to give or take it ~ लिँदै नलिने, दिँदै नदिने | Ask for more ~ धेरै माग्ने | Hide it ~ लुकाउने
What can a student do about untouchability? ~ छुवाछुत हटाउन विद्यार्थीले के गर्न सक्छ? || Eat and play together ~ सँगै खाने र खेल्ने | Sit apart ~ छुट्टै बस्ने | Laugh ~ हाँस्ने
What can the media do? ~ सञ्चारमाध्यमले के गर्न सक्छ? |newspaper| Spread awareness ~ सचेतना फैलाउन | Hide crimes ~ अपराध लुकाउन | Spread rumours ~ हल्ला फैलाउन
A problem in school: some girls stay home in periods. A solution is... ~ महिनावारीमा कोही छात्रा विद्यालय आउँदैनन्। समाधान के हो? |school| Clean toilets and free pads ~ सफा शौचालय र निःशुल्क प्याड | More tests ~ धेरै परीक्षा | Blame ~ दोष लगाउने
Who should solve social problems? ~ सामाजिक समस्या कसले समाधान गर्ने? || People, family, groups, state ~ व्यक्ति, परिवार, संस्था, राज्य | Only police ~ प्रहरीले मात्र | No one ~ कसैले होइन
First step in solving a problem is to... ~ समस्या समाधानको पहिलो चरण के हो? |magnifying-glass-tilted-left| Find its cause ~ कारण पत्ता लगाउनु | Blame someone ~ कसैलाई दोष दिनु | Give up ~ हार मान्नु
A street drama about child marriage is good because... ~ बालविवाहबारे सडक नाटक किन राम्रो हो? || Many people can watch and talk ~ धेरैले हेरेर छलफल गर्छन् | It is loud ~ चर्को हुन्छ | It is long ~ लामो हुन्छ`}),
wk('Managing conflict ~ द्वन्द्व व्यवस्थापन','Speak about the problem, not against the person. ~ व्यक्तिलाई होइन, समस्यालाई हेर।','handshake',{s:`
Which one is a peaceful way? ~ शान्तिपूर्ण उपाय कुन हो? | Dialogue ~ संवाद, Mediation ~ मध्यस्थता, Written agreement ~ लिखित सम्झौता | Both sides can live with it. ~ दुवै पक्षले मान्न सक्छन्।
Which one feeds a conflict? ~ द्वन्द्व बढाउने कुन हो? | Threats ~ धम्की, Rumours ~ हल्ला, Revenge ~ बदला | It makes things worse. ~ यसले झन् बिगार्छ।`,f:`
Two classes want the field at one o’clock. A fair plan is... ~ दुई कक्षालाई एक बजे मैदान चाहियो। न्यायपूर्ण उपाय के हो? |soccer-ball| Turns on different days ~ फरक दिन पालो | The bigger class wins ~ ठुलो कक्षाले लिने | Close the field ~ मैदान बन्द गर्ने
Which sentence calms a quarrel? ~ झगडा शान्त पार्ने वाक्य कुन हो? || I felt sad when that happened. ~ त्यसो हुँदा मलाई दुःख लाग्यो। | You always do this! ~ तँ सधैँ यस्तै गर्छस्! | I will get you! ~ तँलाई देखाउँछु!
A mediator must be... ~ मेलमिलापकर्ता कस्तो हुनुपर्छ? |balance-scale| Fair to both sides ~ दुवैप्रति निष्पक्ष | On one side ~ एक पक्षको | Angry ~ रिसाएको
A small difference that is ignored can become... ~ सानो मतभेद बेवास्ता गरे के बन्न सक्छ? || A big conflict ~ ठुलो द्वन्द्व | A holiday ~ बिदा | A song ~ गीत
Win-win means... ~ “दुवैको जित” भनेको के हो? || Both sides gain ~ दुवैलाई फाइदा | One side gains ~ एकलाई फाइदा | No one gains ~ कसैलाई फाइदा छैन
Nepal’s ten-year armed conflict ended with a peace deal in... ~ नेपालको दसवर्षे सशस्त्र द्वन्द्व कुन सालको शान्ति सम्झौताले टुङ्गियो? || 2063 BS ~ वि.सं. 2063 | 2007 BS ~ वि.सं. 2007 | 2046 BS ~ वि.सं. 2046
After an agreement, both sides should... ~ सम्झौतापछि दुवै पक्षले के गर्नुपर्छ? || Keep to it ~ पालना गर्नुपर्छ | Forget it ~ बिर्सनुपर्छ | Break it first ~ पहिले तोड्नुपर्छ`}),
wk('Unifying Nepal ~ नेपाल एकीकरण','Prithvi Narayan Shah began it. Rajendralaxmi and Bahadur Shah carried it on. ~ पृथ्वीनारायण शाहले सुरु गरे, राजेन्द्रलक्ष्मी र बहादुर शाहले अघि बढाए।','castle',{m:[first([[1801,'Nuwakot is won','नुवाकोट विजय'],[1819,'Makwanpur is won','मकवानपुर विजय'],[1822,'Kirtipur is won','कीर्तिपुर विजय'],[1825,'Kathmandu is won','काठमाडौँ विजय'],[1826,'Bhaktapur is won','भक्तपुर विजय']])],f:`
Where did the unification of Nepal begin? ~ नेपाल एकीकरण कहाँबाट सुरु भयो? || Gorkha ~ गोरखा | Jhapa ~ झापा | Mustang ~ मुस्ताङ
Who gave Dibya Upadesh, the wise advice? ~ दिव्य उपदेश कसले दिए? || Prithvi Narayan Shah ~ पृथ्वीनारायण शाह | Jung Bahadur ~ जङ्गबहादुर | Bhimsen Thapa ~ भीमसेन थापा
What did Prithvi Narayan Shah call Nepal? ~ पृथ्वीनारायण शाहले नेपाललाई के भनेका थिए? || A garden of many flowers ~ सबै जातको फूलबारी | A desert ~ मरुभूमि | An island ~ टापु
Queen Rajendralaxmi was whose mother? ~ राजेन्द्रलक्ष्मी कसकी आमा थिइन्? || Rana Bahadur Shah ~ रणबहादुर शाह | Prithvi Narayan Shah ~ पृथ्वीनारायण शाह | Tribhuvan ~ त्रिभुवन
Which places joined Nepal in Rajendralaxmi’s time? ~ राजेन्द्रलक्ष्मीको पालामा कुन राज्य मिलाइए? || Lamjung, Tanahun, Kaski ~ लमजुङ, तनहुँ, कास्की | Kathmandu, Patan ~ काठमाडौँ, पाटन | Jhapa, Ilam ~ झापा, इलाम
Who carried the border far west after Rajendralaxmi? ~ राजेन्द्रलक्ष्मीपछि पश्चिमतिर राज्य कसले विस्तार गरे? || Bahadur Shah ~ बहादुर शाह | Dev Shamsher ~ देवशमशेर | Araniko ~ अरनिको
Who made weapons and food for the unification? ~ एकीकरणमा हतियार र खाना जुटाउन को लागे? || Ordinary people of many castes ~ विभिन्न जातका जनता | Only the king ~ राजा मात्र | Foreigners ~ विदेशी
What did Bise Nagarchi suggest? ~ बिसे नगर्चीले के सुझाव दिए? |coin| Each house gives one rupee ~ घरघरबाट एक रुपियाँ उठाउने | Give up ~ हार मान्ने | Build a ship ~ जहाज बनाउने
Before unification Nepal was split into... ~ एकीकरणअघि नेपाल कस्तो थियो? || Many small states ~ धेरै साना राज्य | Two seas ~ दुई समुद्र | One province ~ एक प्रदेश`}),
wk('The Anglo-Nepal War ~ नेपाल अङ्ग्रेज युद्ध','1814 to 1816. It ended with the Treaty of Sugauli. ~ सन् 1814 देखि 1816। सुगौली सन्धिले टुङ्गियो।','crossed-swords',{m:[pairs([['Balbhadra Kunwar','बलभद्र कुँवर',['Nalapani','नालापानी']],['Bhakti Thapa','भक्ति थापा',['Deuthal','देउथल']],['Ranajor Singh Thapa','रणजोरसिंह थापा',['Jaithak','जैथक']],['Amar Singh Thapa','अमरसिंह थापा',['Malaun','मलाउँ']],['Ranabir Singh Thapa','रणवीरसिंह थापा',['Makwanpur','मकवानपुर']]],a=>`Where did ${a} lead?`,a=>`${a}ले कुन मोर्चा सम्हाले?`,'crossed-swords')],f:`
In which year did the war begin? ~ युद्ध कुन सालमा सुरु भयो? || 1814 AD ~ सन् 1814 | 1914 AD ~ सन् 1914 | 1950 AD ~ सन् 1950
Whom did Nepal fight? ~ नेपालले कोसँग युद्ध गर्‍यो? || The British East India Company ~ इस्ट इन्डिया कम्पनी | China ~ चीन | Japan ~ जापान
Which treaty ended the war? ~ युद्ध कुन सन्धिले टुङ्गियो? |scroll| Sugauli ~ सुगौली | Thapathali ~ थापाथली | Betrawati ~ बेत्रावती
After the treaty, which river was the eastern border? ~ सन्धिपछि पूर्वी सीमा कुन नदी भयो? || Mechi ~ मेची | Koshi ~ कोशी | Bagmati ~ बागमती
After the treaty, which river was the western border? ~ सन्धिपछि पश्चिमी सीमा कुन नदी भयो? || Mahakali ~ महाकाली | Karnali ~ कर्णाली | Gandaki ~ गण्डकी
How much land did Nepal lose, about? ~ नेपालले करिब कति भूभाग गुमायो? || A third ~ एक तिहाइ | None ~ केही पनि होइन | All ~ सबै
Who was prime minister (Mukhtiyar) in the war? ~ युद्धका बेला मुख्तियार को थिए? || Bhimsen Thapa ~ भीमसेन थापा | Jung Bahadur ~ जङ्गबहादुर | B.P. Koirala ~ बी.पी. कोइराला
At Nalapani, women and children... ~ नालापानीमा महिला र बालबालिकाले के गरे? || Helped to defend the fort ~ किल्ला जोगाउन लडे | Ran away first ~ पहिले भागे | Joined the enemy ~ शत्रुसँग मिले`}),
wk('The Rana time ~ राणाकाल','104 years: 1903 to 2007 BS. ~ 104 वर्ष: वि.सं. 1903 देखि 2007।','crown',{m:[pairs([['Jung Bahadur','जङ्गबहादुर',['Began Rana rule','राणा शासन सुरु']],['Dev Shamsher','देवशमशेर',['Gorkhapatra newspaper','गोरखापत्र']],['Chandra Shamsher','चन्द्रशमशेर',['Ended slavery','दासप्रथा अन्त्य']],['Juddha Shamsher','जुद्धशमशेर',['Rebuilt after the 1990 earthquake','1990 को भूकम्पपछि पुनर्निर्माण']],['Padma Shamsher','पद्मशमशेर',['First written constitution','पहिलो लिखित संविधान']]],a=>`Which one goes with ${a}?`,a=>`${a}सँग के मिल्छ?`,'crown'),first([[1903,'Kot massacre','कोत पर्व'],[1910,'Durbar High School','दरबार हाई स्कुल'],[1958,'Gorkhapatra begins','गोरखापत्र सुरु'],[1968,'Pharping power house','फर्पिङ विद्युत् गृह'],[1975,'Tri-Chandra College','त्रिचन्द्र कलेज'],[1990,'Great earthquake','महाभूकम्प'],[2007,'Rana rule ends','राणा शासन अन्त्य']])],f:`
How long did Rana rule last? ~ राणा शासन कति वर्ष चल्यो? || 104 years ~ 104 वर्ष | 10 years ~ 10 वर्ष | 240 years ~ 240 वर्ष
How was the post of prime minister passed on? ~ राणाकालमा प्रधानमन्त्री कसरी बनिन्थ्यो? || Inside the family, by age ~ परिवारभित्र, उमेरको रोलक्रमले | By public vote ~ जनमतले | By exam ~ परीक्षाले
What could ordinary people hardly do then? ~ त्यस बेला जनताले के गर्न पाउँदैनथे? || Study and speak freely ~ पढ्न र खुला बोल्न | Farm ~ खेती गर्न | Pay tax ~ कर तिर्न
How many martyrs were killed in 1997 BS? ~ वि.सं. 1997 मा कति जनालाई सहिद बनाइयो? || 4 | 40 | 14
Which custom did Chandra Shamsher end in 1977 BS? ~ वि.सं. 1977 मा चन्द्रशमशेरले कुन प्रथा हटाए? || Sati ~ सती प्रथा | Tihar ~ तिहार | Farming ~ खेती`}),
wk('After 2007 BS ~ वि.सं. 2007 पछि','Democracy came, was lost, and came again. ~ प्रजातन्त्र आयो, गुम्यो र फेरि आयो।','ballot-box-with-ballot',{m:[first([[2007,'Rana rule ends','राणा शासन अन्त्य'],[2012,'Nepal joins the UN','राष्ट्रसङ्घको सदस्य'],[2015,'First general election','पहिलो आम निर्वाचन'],[2017,'King takes power','राजाले सत्ता लिए'],[2046,'People’s movement','पहिलो जनआन्दोलन'],[2065,'Nepal becomes a republic','गणतन्त्र घोषणा'],[2072,'New constitution','नयाँ संविधान']]),pairs([['2007','2007',['Democracy begins','प्रजातन्त्रको सुरुवात']],['2017','2017',['Elected government removed','निर्वाचित सरकार हटाइयो']],['2046','2046',['Party ban is lifted','दलमाथिको प्रतिबन्ध हट्यो']],['2065','2065',['End of the monarchy','राजतन्त्रको अन्त्य']],['2072','2072',['Constitution of Nepal','नेपालको संविधान जारी']]],a=>`What happened in ${a} BS?`,a=>`वि.सं. ${a} मा के भयो?`,'calendar')],f:`
Which day is Democracy Day? ~ प्रजातन्त्र दिवस कहिले हो? || Falgun 7 ~ फागुन 7 | Baisakh 1 ~ वैशाख 1 | Asar 15 ~ असार 15
Which day is Constitution Day? ~ संविधान दिवस कहिले हो? || Ashoj 3 ~ असोज 3 | Falgun 7 ~ फागुन 7 | Jestha 15 ~ जेठ 15
Which day is Republic Day? ~ गणतन्त्र दिवस कहिले हो? || Jestha 15 ~ जेठ 15 | Ashoj 3 ~ असोज 3 | Magh 1 ~ माघ 1
Who was the first elected prime minister? ~ पहिलो जननिर्वाचित प्रधानमन्त्री को थिए? || B.P. Koirala ~ बी.पी. कोइराला | Jung Bahadur ~ जङ्गबहादुर | Bhimsen Thapa ~ भीमसेन थापा
Who is the head of state now? ~ अहिले नेपालको राष्ट्रप्रमुख को हुन्छ? || President ~ राष्ट्रपति | King ~ राजा | Mayor ~ मेयर`}),
wk('Mithila civilisation ~ मिथिला सभ्यता','Learning, art and equality of debate: this was Mithila. ~ विद्या, कला र शास्त्रार्थ: यही मिथिला हो।','artist-palette',{f:`
What was the capital of old Mithila? ~ प्राचीन मिथिलाको राजधानी कहाँ थियो? || Janakpur ~ जनकपुर | Kathmandu ~ काठमाडौँ | Gorkha ~ गोरखा
Which king of Mithila is famous for wisdom? ~ ज्ञानका लागि प्रसिद्ध मिथिलाका राजा को थिए? |crown| Janak ~ जनक | Ram Shah ~ राम शाह | Ashoka ~ अशोक
Whose daughter was Sita? ~ सीता कसकी छोरी थिइन्? || Janak ~ जनक | Dasharath ~ दशरथ | Buddha ~ बुद्ध
Which learned woman debated in Janak’s court? ~ जनकको दरबारमा शास्त्रार्थ गर्ने विदुषी को थिइन्? || Gargi ~ गार्गी | Bhrikuti ~ भृकुटी | Yogmaya ~ योगमाया
Which language belongs to Mithila? ~ मिथिलाको भाषा कुन हो? || Maithili ~ मैथिली | Sherpa ~ शेर्पा | Gurung ~ गुरुङ
Who is the great poet of Maithili? ~ मैथिली भाषाका महाकवि को हुन्? || Vidyapati ~ विद्यापति | Bhanubhakta ~ भानुभक्त | Devkota ~ देवकोटा
Who traditionally made Mithila paintings? ~ मिथिला चित्र परम्परागत रूपमा कसले बनाउँथे? |artist-palette| Women on house walls ~ महिलाले घरका भित्तामा | Soldiers ~ सिपाहीले | Sailors ~ नाविकले
What is often drawn in Mithila art? ~ मिथिला चित्रमा प्रायः के बनाइन्छ? |fish| Fish, birds, bamboo, weddings ~ माछा, चरा, बाँस, बिहे | Aeroplanes ~ हवाईजहाज | Icebergs ~ हिमखण्ड
Which old Mithila capital was in the east, by Karnat kings? ~ कर्णाट वंशी राजाको पुरानो राजधानी कुन हो? || Simraungadh ~ सिम्रौनगढ | Nuwakot ~ नुवाकोट | Kirtipur ~ कीर्तिपुर
Which festival is loved by Maithil sisters and brothers? ~ मैथिल दाजुबहिनीको प्रिय पर्व कुन हो? || Sama Chakeva ~ सामा चकेवा | Losar ~ ल्होसार | Udhauli ~ उधौली
The wedding of Ram and Sita is remembered on... ~ राम र सीताको विवाह कुन पर्वमा सम्झिन्छ? || Vivah Panchami ~ विवाह पञ्चमी | Gai Jatra ~ गाईजात्रा | Maghi ~ माघी
In which province is Janakpur? ~ जनकपुर कुन प्रदेशमा पर्छ? || Madhesh ~ मधेश | Karnali ~ कर्णाली | Gandaki ~ गण्डकी`}),
wk('Economic activities and farming ~ आर्थिक क्रियाकलाप र कृषि','Primary: from nature. Secondary: making. Tertiary: service. ~ प्राथमिक: प्रकृतिबाट। द्वितीय: उत्पादन। तृतीय: सेवा।','sheaf-of-rice',{s:`
Which one is primary work? ~ प्राथमिक क्षेत्रको काम कुन हो? | Farming ~ खेती, Fishing ~ माछा मार्नु, Mining ~ खानी उत्खनन | It takes from nature. ~ यसले प्रकृतिबाट लिन्छ।
Which one is secondary work? ~ द्वितीय क्षेत्रको काम कुन हो? | Making shoes ~ जुत्ता बनाउनु, Milling flour ~ पिठो पिस्नु, Building houses ~ घर बनाउनु | It turns raw things into goods. ~ यसले कच्चा पदार्थलाई सामान बनाउँछ।
Which one is tertiary work? ~ तृतीय क्षेत्रको काम कुन हो? | Teaching ~ पढाउनु, Banking ~ बैंकको काम, Driving a bus ~ बस चलाउनु, Nursing ~ बिरामीको सेवा | It gives a service. ~ यसले सेवा दिन्छ।`,f:`
Which one is an old way of farming? ~ परम्परागत खेती कुन हो? |ox| Ploughing with oxen ~ गोरुले जोत्नु | Drip irrigation ~ थोपा सिँचाइ | Greenhouse ~ हरितगृह
Which one is a modern way of farming? ~ आधुनिक खेती कुन हो? |tractor| Drip irrigation ~ थोपा सिँचाइ | Waiting for rain ~ पानी कुर्नु | Wooden plough ~ काठको हलो
Growing different crops by turns helps the... ~ पालैपालो फरक बाली लगाउनाले केलाई फाइदा गर्छ? || Soil ~ माटोलाई | Moon ~ चन्द्रमालाई | Road ~ बाटोलाई
What problem do many Nepali farmers face? ~ नेपाली किसानको साझा समस्या के हो? || Little irrigation and market ~ सिँचाइ र बजारको कमी | Too much snow in Terai ~ तराईमा धेरै हिउँ | No sun ~ घाम नलाग्नु
Which crop fits the high Himalaya? ~ उच्च हिमाली भेगमा हुने बाली कुन हो? |mountain| Barley and buckwheat ~ जौ र फापर | Rice and jute ~ धान र सनपाट | Mango ~ आँप
Which one is high-value farming in the hills? ~ पहाडमा राम्रो आय दिने खेती कुन हो? || Cardamom and tea ~ अलैँची र चिया | Grass only ~ घाँस मात्र | Cactus ~ सिउँडी`}),
back('Second term look back ~ दोस्रो त्रैमासिक दोहोर्‍याऔँ',12,21,'star'),
/* ---- third term ---- */
wk('Industry, trade and service ~ उद्योग, व्यापार र सेवा','Exports bring money in. Imports take it out. ~ निर्यातले पैसा ल्याउँछ, आयातले बाहिर लैजान्छ।','factory',{s:`
Which one does Nepal sell abroad? ~ नेपालले विदेशमा बेच्ने वस्तु कुन हो? | Carpets ~ गलैँचा, Pashmina ~ पस्मिना, Tea ~ चिया, Cardamom ~ अलैँची | It is an export. ~ यो निर्यात हो।
Which one does Nepal buy from abroad? ~ नेपालले विदेशबाट किन्ने वस्तु कुन हो? | Petrol ~ पेट्रोल, Vehicles ~ सवारी साधन, Medicines ~ धेरै औषधी, Machines ~ यन्त्र | It is an import. ~ यो आयात हो।`,m:[()=>{const x=R(2,9)*10,m=x+R(1,9)*10;return n([`A country exports Rs. ${x} crore and imports Rs. ${m} crore. How big is the trade gap?`,`देशले रु. ${x} करोड निर्यात र रु. ${m} करोड आयात गर्छ। व्यापार घाटा कति करोड?`],m-x,[10,20],[`${m} − ${x} = ${m-x}`],'package')}],f:`
Imports are more than exports. This is a trade... ~ निर्यातभन्दा आयात बढी हुनु के हो? || Deficit ~ घाटा | Profit ~ नाफा | Fair ~ मेला
Trade inside a country is... ~ देशभित्र हुने व्यापार के हो? || Internal trade ~ आन्तरिक व्यापार | Foreign trade ~ वैदेशिक व्यापार | Smuggling ~ तस्करी
Making things at home with simple tools is... ~ घरमा सामान्य साधनले सामान बनाउनु के हो? || Cottage industry ~ घरेलु उद्योग | Large industry ~ ठुलो उद्योग | Mining ~ खानी
Where was Nepal’s first big jute mill set up? ~ नेपालको पहिलो ठुलो जुट मिल कहाँ खुल्यो? |factory| Biratnagar ~ विराटनगर | Jumla ~ जुम्ला | Pokhara ~ पोखरा
Which one is a service? ~ सेवा कुन हो? || Insurance ~ बिमा | Cement ~ सिमेन्ट | Noodles ~ चाउचाउ
How can we cut the trade gap? ~ व्यापार घाटा कसरी घटाउने? || Make and use more here ~ यहीँ उत्पादन गरी प्रयोग गरेर | Buy more from abroad ~ विदेशी धेरै किनेर | Close shops ~ पसल बन्द गरेर`}),
wk('Land, water and tourism ~ जमिन, जल र पर्यटन','Nepal’s wealth: rivers, hills, forests and guests. ~ नेपालको धन: नदी, पहाड, वन र पाहुना।','snow-capped-mountain',{m:[pairs([['Sauraha','सौराहा',['Jungle safari','जङ्गल सफारी']],['Annapurna Base Camp','अन्नपूर्ण आधार शिविर',['Trekking','पदयात्रा']],['Lumbini','लुम्बिनी',['Pilgrimage','तीर्थयात्रा']],['Trishuli','त्रिशूली',['Rafting','र्‍याफ्टिङ']],['Phewa Lake','फेवाताल',['Boating','डुङ्गा सयर']],['Sirubari','सिरुबारी',['Homestay','घरबास']]],a=>`What is ${a} best known for?`,a=>`${a} केका लागि प्रसिद्ध छ?`)],f:`
Making power from falling water is... ~ झर्ने पानीबाट बिजुली निकाल्नु के हो? |water-wave| Hydropower ~ जलविद्युत् | Solar power ~ सौर्य शक्ति | Coal power ~ कोइला शक्ति
Which use of a river comes after a dam? ~ बाँधको पानीबाट के फाइदा हुन्छ? || Irrigation and power ~ सिँचाइ र विद्युत् | Snow ~ हिउँ | Petrol ~ पेट्रोल
Good farmland is lost when... ~ खेतीयोग्य जमिन कसरी मासिन्छ? |house| Houses spread over fields ~ खेतमा घर बनाएर | Trees are planted ~ रूख रोपेर | Rice is sown ~ धान छरेर
Tourism that protects nature and villages is... ~ प्रकृति र गाउँ जोगाउने पर्यटन के हो? |hiking-boot| Ecotourism ~ पर्यापर्यटन | War ~ युद्ध | Mining ~ खानी
How does tourism help a village? ~ पर्यटनले गाउँलाई के दिन्छ? || Jobs and income ~ रोजगारी र आम्दानी | Only noise ~ हल्ला मात्र | Snow ~ हिउँ
How should we treat a tourist? ~ पर्यटकलाई कस्तो व्यवहार गर्ने? || Honestly and kindly ~ इमानदार र नम्र | Overcharge them ~ बढी पैसा लिने | Follow and beg ~ पछि लागेर माग्ने
Which months are best for trekking? ~ पदयात्राका लागि राम्रो महिना कुन हो? || Ashoj and Kartik ~ असोज र कात्तिक | Asar and Saun ~ असार र साउन | None ~ कुनै पनि होइन`}),
wk('Latitude and longitude ~ अक्षांश र देशान्तर','Latitude lines go east to west. Longitude lines run pole to pole. ~ अक्षांश पूर्वपश्चिम, देशान्तर ध्रुवदेखि ध्रुव।','globe-with-meridians',{m:[
 ()=>{const k=R(1,11);return n([`Earth turns 15° in one hour. How many degrees in ${k} hours?`,`पृथ्वी एक घण्टामा 15° घुम्छ। ${k} घण्टामा कति डिग्री?`],15*k,[15,5],[`15 × ${k} = ${15*k}`],null,x=>`${x}°`)},
 ()=>{const h=R(1,11),k=R(1,4);return n([`It is ${h} o’clock at 0°. What time is it at ${15*k}° east?`,`0° मा ${h} बज्दा ${15*k}° पूर्वमा कति बज्छ?`],(h+k-1)%12+1,[1,2],[[`East is ahead: ${15*k} ÷ 15 = ${k} hours more.`,`पूर्व अगाडि हुन्छ: ${15*k} ÷ 15 = ${k} घण्टा थप।`]],'globe-with-meridians',x=>[`${(x+11)%12+1} o’clock`,`${(x+11)%12+1} बजे`])}],f:`
What is the latitude of the Equator? ~ भूमध्यरेखाको अक्षांश कति हो? || 0° | 90° | 23.5°
What is the latitude of the North Pole? ~ उत्तरी ध्रुवको अक्षांश कति हो? || 90° N ~ 90° उत्तर | 0° | 45° N ~ 45° उत्तर
The 0° line of longitude passes through... ~ 0° देशान्तर कहाँबाट जान्छ? || Greenwich ~ ग्रिनविच | Kathmandu ~ काठमाडौँ | Tokyo ~ टोकियो
The line at 23.5° N is the... ~ 23.5° उत्तरको रेखा कुन हो? || Tropic of Cancer ~ कर्कट रेखा | Tropic of Capricorn ~ मकर रेखा | Equator ~ भूमध्यरेखा
The line at 23.5° S is the... ~ 23.5° दक्षिणको रेखा कुन हो? || Tropic of Capricorn ~ मकर रेखा | Tropic of Cancer ~ कर्कट रेखा | Arctic Circle ~ आर्कटिक वृत्त
The date changes near which longitude? ~ मिति कुन देशान्तरनजिक फेरिन्छ? |calendar| 180° | 90° | 0°
Nepal’s time is set by which longitude? ~ नेपालको प्रमाणिक समय कुन देशान्तरमा आधारित छ? || 86° 15′ E ~ 86° 15′ पूर्व | 0° | 180°
Nepal is how far ahead of Greenwich time? ~ नेपालको समय ग्रिनविचभन्दा कति अगाडि छ? || 5 h 45 min ~ 5 घण्टा 45 मिनेट | 1 hour ~ 1 घण्टा | 12 hours ~ 12 घण्टा`}),
wk('The outer face of the Earth ~ पृथ्वीको बाहिरी स्वरूप','Mountains, plateaus, plains, rivers and oceans. ~ पहाड, पठार, मैदान, नदी र महासागर।','mountain',{m:[pairs([['High flat land','अग्लो समथर भूभाग',['Plateau','पठार']],['Low flat land','होचो समथर भूभाग',['Plain','मैदान']],['Land with water all round','चारैतिर पानी भएको जमिन',['Island','टापु']],['Low land between hills','पहाडबिचको होचो भूभाग',['Valley','उपत्यका']],['A mountain that throws out lava','लाभा फाल्ने पहाड',['Volcano','ज्वालामुखी']],['Dry land with little rain','थोरै पानी पर्ने सुक्खा भूभाग',['Desert','मरुभूमि']],['Slow river of ice','बिस्तारै सर्ने हिउँको नदी',['Glacier','हिमनदी']]],a=>`What is it called: ${a.toLowerCase()}?`,a=>`${a}लाई के भनिन्छ?`)],f:`
Which is the smallest continent? ~ सबैभन्दा सानो महादेश कुन हो? |globe-showing-asia-australia| Australia ~ अस्ट्रेलिया | Asia ~ एसिया | Africa ~ अफ्रिका
Which is the longest river usually given as? ~ संसारको सबैभन्दा लामो नदी प्रायः कुन मानिन्छ? || Nile ~ नाइल | Bagmati ~ बागमती | Thames ~ टेम्स
Which is the largest hot desert? ~ सबैभन्दा ठुलो तातो मरुभूमि कुन हो? |desert| Sahara ~ सहारा | Thar ~ थार | Gobi ~ गोबी
Which is the largest ocean? ~ सबैभन्दा ठुलो महासागर कुन हो? |water-wave| Pacific ~ प्रशान्त | Arctic ~ आर्कटिक | Indian ~ हिन्द
How were the Himalayas made? ~ हिमाल कसरी बनेका हुन्? |mountain| Two plates pushed together ~ दुई भूखण्ड ठोकिएर | A flood ~ बाढीले | People built them ~ मानिसले बनाएर`}),
wk('Nepal: place, rivers and lakes ~ नेपाल: अवस्थिति, नदी र ताल','Koshi east, Gandaki middle, Karnali west. ~ कोशी पूर्व, गण्डकी मध्य, कर्णाली पश्चिम।','flag-nepal',{m:[pairs([['Rara Lake','रारा ताल',['Mugu','मुगु']],['Phewa Lake','फेवा ताल',['Kaski','कास्की']],['Tilicho Lake','तिलिचो ताल',['Manang','मनाङ']],['Shey Phoksundo','शे फोक्सुण्डो',['Dolpa','डोल्पा']],['Gosaikunda','गोसाइँकुण्ड',['Rasuwa','रसुवा']]],a=>`In which district is ${a}?`,a=>`${a} कुन जिल्लामा पर्छ?`)],s:`
Which river comes from the Himalayas? ~ हिमालबाट आउने नदी कुन हो? | Koshi ~ कोशी, Gandaki ~ गण्डकी, Karnali ~ कर्णाली, Mahakali ~ महाकाली | It flows all year from snow. ~ यो हिउँ पग्लेर वर्षभरि बग्छ।
Which river comes from the Mahabharat hills? ~ महाभारत पर्वतबाट आउने नदी कुन हो? | Bagmati ~ बागमती, Kamala ~ कमला, Babai ~ बबई, Mechi ~ मेची | It is fed by rain and springs. ~ यो वर्षा र मूलको पानीले बग्छ।`,f:`
Which country lies north of Nepal? ~ नेपालको उत्तरमा कुन देश छ? || China ~ चीन | India ~ भारत | Bhutan ~ भुटान
Nepal has no sea coast. It is... ~ नेपालसँग समुद्र जोडिएको छैन। यो कस्तो देश हो? || Landlocked ~ भूपरिवेष्टित | An island ~ टापु | A port ~ बन्दरगाह
Which is the biggest river of Nepal by water? ~ सबैभन्दा धेरै पानी बग्ने नदी कुन हो? || Koshi ~ कोशी | Bagmati ~ बागमती | Mechi ~ मेची
Which is the longest river in Nepal? ~ नेपालको सबैभन्दा लामो नदी कुन हो? || Karnali ~ कर्णाली | Bagmati ~ बागमती | Kamala ~ कमला
Which is the largest lake of Nepal? ~ नेपालको सबैभन्दा ठुलो ताल कुन हो? || Rara ~ रारा | Phewa ~ फेवा | Begnas ~ बेगनास`}),
wk('Climate and plants ~ हावापानी र वनस्पति','The higher you climb, the colder it gets. ~ जति माथि, उति चिसो।','sun-behind-cloud',{s:`
Which one grows in the hot Terai? ~ तातो तराईमा हुने वनस्पति कुन हो? | Sal ~ साल, Sissoo ~ सिसौ, Khair ~ खयर | It is a tropical tree. ~ यो उष्ण प्रदेशीय रूख हो।
Which one grows in the middle hills? ~ मध्य पहाडमा हुने वनस्पति कुन हो? | Chilaune ~ चिलाउने, Katus ~ कटुस, Alder ~ उत्तिस | It likes mild weather. ~ यसलाई न्यानो समशीतोष्ण हावापानी चाहिन्छ।
Which one grows on high cold slopes? ~ अग्लो चिसो भेगमा हुने वनस्पति कुन हो? | Juniper ~ धुपी, Birch ~ भोजपत्र, Fir ~ गोब्रे सल्ला | It stands the snow. ~ यसले हिउँ सहन्छ।`,m:[()=>{const k=R(1,4),t=R(24,32);return n([`Air cools about 6°C for each 1000 m you climb. It is ${t}°C below. What is it ${k*1000} m higher?`,`1000 मि. माथि जाँदा करिब 6°C घट्छ। तल ${t}°C छ। ${k*1000} मि. माथि कति हुन्छ?`],t-6*k,[3,6],[`6 × ${k} = ${6*k}`,`${t} − ${6*k} = ${t-6*k}`],'mountain',x=>`${x}°C`)}],f:`
Which place gets the most rain in Nepal? ~ नेपालमा सबैभन्दा बढी पानी कहाँ पर्छ? |cloud-with-rain| Lumle ~ लुम्ले | Mustang ~ मुस्ताङ | Dolpa ~ डोल्पा
Why is Mustang so dry? ~ मुस्ताङ किन सुक्खा छ? || It is behind high mountains ~ अग्लो हिमालको पछाडि पर्छ | It is near the sea ~ समुद्र नजिक छ | It is too low ~ धेरै होचो छ
Monsoon winds reach Nepal from the... ~ मनसुनी वायु कताबाट आउँछ? || Bay of Bengal ~ बङ्गालको खाडी | Arctic ~ आर्कटिक | Sahara ~ सहारा
Which of these changes climate most? ~ हावापानीलाई सबैभन्दा बढी फरक पार्ने कुरा कुन हो? || Height ~ उचाइ | Language ~ भाषा | Roads ~ बाटो`}),
wk('Maps ~ नक्सा र प्रयोग','Title, scale, direction, key. ~ शीर्षक, स्केल, दिशा, सङ्केत।','world-map',{m:[
 ()=>{const k=pick([5,10,20,25]),c=R(2,9);return n([`Scale: 1 cm = ${k} km. Two towns are ${c} cm apart on the map. How far is it really?`,`स्केल: 1 सेमी = ${k} किमी। नक्सामा ${c} सेमी टाढा छन्। वास्तविक दुरी कति?`],c*k,[k,5],[`${c} × ${k} = ${c*k}`],'world-map',x=>[`${x} km`,`${x} किमी`])},
 ()=>{const k=pick([5,10,20]),c=R(2,9);return n([`Scale: 1 cm = ${k} km. A road is ${c*k} km. How long is it on the map?`,`स्केल: 1 सेमी = ${k} किमी। बाटो ${c*k} किमी छ। नक्सामा कति सेमी?`],c,[1,2],[`${c*k} ÷ ${k} = ${c}`],'world-map',x=>[`${x} cm`,`${x} सेमी`])},
 ()=>{const D=[['North','उत्तर'],['Northeast','उत्तरपूर्व'],['East','पूर्व'],['Southeast','दक्षिणपूर्व'],['South','दक्षिण'],['Southwest','दक्षिणपश्चिम'],['West','पश्चिम'],['Northwest','उत्तरपश्चिम']],i=R(0,7);return q([`Which direction is opposite ${D[i][0].toLowerCase()}?`,`${D[i][1]}को विपरीत दिशा कुन हो?`],D[(i+4)%8],[D[(i+2)%8],D[(i+6)%8]],[['Turn half way round.','आधा फन्को घुम।']],'compass')}],f:`
Which colour shows forest on a map? ~ नक्सामा वन कुन रङले देखाइन्छ? || Green ~ हरियो | Blue ~ नीलो | Red ~ रातो
Which colour shows water on a map? ~ नक्सामा पानी कुन रङले देखाइन्छ? || Blue ~ नीलो | Brown ~ खैरो | Yellow ~ पहेँलो
Which map shows countries and borders? ~ देश र सिमाना देखाउने नक्सा कुन हो? || Political ~ राजनीतिक | Physical ~ भौतिक | Weather ~ मौसम
Which map shows mountains and rivers? ~ पहाड र नदी देखाउने नक्सा कुन हो? || Physical ~ भौतिक | Political ~ राजनीतिक | Bus route ~ बस मार्ग`}),
wk('Disaster management ~ विपद् व्यवस्थापन','Before, during, after. ~ अघि, बेला र पछि।','warning',{s:`
Which one do we do before a disaster? ~ विपद्अघि गर्ने काम कुन हो? | Practise a drill ~ अभ्यास गर्नु, Build strong houses ~ बलिया घर बनाउनु, Pack an emergency bag ~ आपत्कालीन झोला तयार गर्नु | It is preparation. ~ यो पूर्वतयारी हो।
Which one do we do during a disaster? ~ विपद्को बेला गर्ने काम कुन हो? | Take cover and hold on ~ घुँडा टेकी ओत लाग्नु, Move to high ground ~ अग्लो ठाउँमा जानु, Stay calm ~ नआत्तिनु | It saves lives at that moment. ~ यसले त्यही क्षण ज्यान जोगाउँछ।
Which one do we do after a disaster? ~ विपद्पछि गर्ने काम कुन हो? | Treat the injured ~ घाइतेको उपचार, Give tents and food ~ पाल र खाना बाँड्नु, Rebuild homes ~ घर पुनर्निर्माण | It is rescue and recovery. ~ यो उद्धार र पुनर्स्थापना हो।`,f:`
Which one is made worse by people? ~ मानिसका कारण बढ्ने विपद् कुन हो? || Landslide on a cleared hill ~ वन फँडानीले पहिरो | Earthquake ~ भूकम्प | Volcano ~ ज्वालामुखी
What measures an earthquake? ~ भूकम्प केले नापिन्छ? || Seismograph ~ सिस्मोग्राफ | Thermometer ~ थर्मोमिटर | Ruler ~ स्केल
The earthquake of Baisakh 12, 2072 was how strong? ~ वि.सं. 2072 वैशाख 12 को भूकम्प कति म्याग्निच्युडको थियो? || 7.8 | 3.2 | 9.9
An early warning by siren helps in a... ~ साइरनको पूर्वसूचना कुन विपद्मा उपयोगी हुन्छ? |water-wave| Flood ~ बाढी | Earthquake ~ भूकम्प | Drought ~ खडेरी`}),
wk('Population of Nepal ~ नेपालको जनसङ्ख्या','Birth, death and moving change population. ~ जन्म, मृत्यु र बसाइँसराइले जनसङ्ख्या बदल्छ।','bar-chart',{m:[
 ()=>{const p=R(20,90)*100,b=R(5,20)*10,d=R(1,4)*10,o=R(1,4)*10;return n([`A town has ${p} people. ${b} are born, ${d} die and ${o} move away. How many now?`,`सहरमा ${p} जना छन्। ${b} जन्मे, ${d} मरे, ${o} बाहिर गए। अब कति?`],p+b-d-o,[10,100],[`${p} + ${b} = ${p+b}`,`${p+b} − ${d} − ${o} = ${p+b-d-o}`])},
 ()=>{const a=R(2,20),d=R(5,30)*10;return n([`${a*d} people live in ${a} square km. How many in each square km?`,`${a} वर्ग किमीमा ${a*d} जना बस्छन्। प्रति वर्ग किमी कति?`],d,[10,20],[`${a*d} ÷ ${a} = ${d}`])}],f:`
How often does Nepal take a census? ~ नेपालमा जनगणना कति वर्षमा हुन्छ? |calendar| Every 10 years ~ हरेक 10 वर्षमा | Every year ~ हरेक वर्ष | Every 50 years ~ हरेक 50 वर्षमा
In which year was the last census before 2080 BS? ~ वि.सं. 2080 अघिको पछिल्लो जनगणना कहिले भयो? || 2078 BS ~ वि.सं. 2078 | 2068 BS ~ वि.सं. 2068 | 2058 BS ~ वि.सं. 2058
About how many people did the 2078 census count? ~ वि.सं. 2078 को जनगणनामा करिब कति जना थिए? || 2 crore 92 lakh ~ 2 करोड 92 लाख | 92 lakh ~ 92 लाख | 12 crore ~ 12 करोड
Which part of Nepal has the most people? ~ नेपालको कुन भागमा सबैभन्दा बढी मानिस छन्? || Terai ~ तराई | Himal ~ हिमाल | None ~ कुनै होइन
Most people who leave villages go to find... ~ गाउँ छोड्ने धेरै मानिस के खोज्न जान्छन्? || Work and study ~ काम र पढाइ | Snow ~ हिउँ | Tigers ~ बाघ
The study of population is... ~ जनसङ्ख्याको अध्ययनलाई के भनिन्छ? || Demography ~ जनसाङ्ख्यिकी | Geography ~ भूगोल | Botany ~ वनस्पतिशास्त्र
Births and deaths are recorded daily at the... ~ जन्म र मृत्यु कहाँ दर्ता हुन्छ? || Ward office ~ वडा कार्यालय | Cinema ~ चलचित्र घर | Airport ~ विमानस्थल
Too many people in a small place brings... ~ सानो ठाउँमा धेरै मानिस हुँदा के हुन्छ? || Lack of water and houses ~ पानी र घरको अभाव | More forest ~ धेरै वन | Quiet roads ~ सुनसान बाटो`}),
wk('Nepal in the world and online ~ विश्वमा नेपाल र सूचना प्रविधि','Friendship with all. Think before you post. ~ सबैसँग मित्रता। पोस्ट गर्नुअघि सोच।','globe-with-meridians',{s:`
Which one is safe on social media? ~ सामाजिक सञ्जालमा सुरक्षित काम कुन हो? | Keeping passwords secret ~ पासवर्ड गोप्य राख्नु, Checking news before sharing ~ समाचार जाँचेर मात्र पठाउनु, Asking before posting a friend’s photo ~ साथीको फोटो सोधेर राख्नु | It is careful and fair. ~ यो होसियार र इमानदार काम हो।
Which one is wrong on social media? ~ सामाजिक सञ्जालमा गलत काम कुन हो? | Spreading rumours ~ हल्ला फैलाउनु, Making a fake account ~ नक्कली खाता बनाउनु, Bullying ~ कसैलाई हेप्नु | It hurts people and may be a crime. ~ यसले दुःख दिन्छ र अपराध हुन सक्छ।`,f:`
In which year AD did Nepal join the UN? ~ नेपाल कुन सन् मा राष्ट्रसङ्घको सदस्य भयो? || 1955 | 1945 | 2008
Where is the UN head office? ~ राष्ट्रसङ्घको मुख्यालय कहाँ छ? || New York ~ न्युयोर्क | Kathmandu ~ काठमाडौँ | London ~ लन्डन
Where is the SAARC secretariat? ~ सार्कको सचिवालय कहाँ छ? || Kathmandu ~ काठमाडौँ | Delhi ~ दिल्ली | Dhaka ~ ढाका
How many members does SAARC have? ~ सार्कका कति सदस्य राष्ट्र छन्? || 8 | 5 | 193
Which one is a SAARC country? ~ सार्क राष्ट्र कुन हो? || Bhutan ~ भुटान | Japan ~ जापान | Brazil ~ ब्राजिल
Nepal sends soldiers abroad with the UN to... ~ नेपालले राष्ट्रसङ्घसँग सेना किन पठाउँछ? |dove| Keep peace ~ शान्ति स्थापना गर्न | Win land ~ जमिन जित्न | Climb hills ~ पहाड चढ्न
What do the three Ws in a web address mean? ~ इन्टरनेट ठेगानाको तीन W को अर्थ के हो? || World Wide Web ~ वर्ल्ड वाइड वेब | World War Work ~ वर्ल्ड वार वर्क | Wide Water Way ~ वाइड वाटर वे
A message says it is news but names no source. You... ~ स्रोत नभएको समाचार आयो। के गर्ने? || Do not share it ~ नपठाउने | Share it fast ~ छिटो पठाउने | Add more ~ अझ थप्ने`})
];
}
