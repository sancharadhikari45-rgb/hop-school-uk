/* NEPAL CLASS 3 HAMRO SEROFERO (science, health, society and the arts together), a whole school year: 32 weeks, five lessons in every week.
   Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(103,'sero');
COURSE[103].sero = [
/* ---- first term ---- */
wk('My family tree ~ मेरो वंश','Grandparents, then parents, then children. ~ हजुरबुबा र हजुरआमा, अनि आमाबुबा, अनि छोराछोरी।','people-hugging',{s:`
Who is a parent of my father or mother? ~ मेरा बुबा वा आमालाई जन्माउने को हो? | Grandfather ~ हजुरबुबा, Grandmother ~ हजुरआमा | Our grandparents are the parents of our parents. ~ हजुरबुबा र हजुरआमा हाम्रा आमाबुबाका आमाबुबा हुनुहुन्छ।
Who is a child of my parents? ~ मेरा आमाबुबाको सन्तान को हो? | My brother ~ मेरो भाइ, My sister ~ मेरी बहिनी, Me ~ म | We are children of the same parents. ~ हामी एउटै आमाबुबाका सन्तान हौँ।
Who is a brother or sister of my parents? ~ मेरा आमाबुबाको दाजुभाइ वा दिदीबहिनी को हो? | Uncle ~ काका, Aunt ~ फुपू, Mother’s brother ~ मामा | They grew up with my father or mother. ~ उहाँहरू बुबा वा आमासँग हुर्कनुभयो।`,f:`
Grandparents, parents, uncles and children live together. It is a... ~ हजुरबुबा, आमाबुबा, काका र बच्चा सँगै बस्छन्। यो... |houses| Joint family ~ संयुक्त परिवार हो | Nuclear family ~ एकल परिवार हो | Class ~ कक्षा हो
Only parents and their children live together. It is a... ~ आमाबुबा र छोराछोरी मात्र बस्छन्। यो... |house| Nuclear family ~ एकल परिवार हो | Joint family ~ संयुक्त परिवार हो | Village ~ गाउँ हो
Father is 35 and I am 8. How much older is he? ~ बुबा 35 वर्षको र म 8 वर्षको। बुबा कति वर्षले जेठो? || 27 years ~ 27 वर्ष | 43 years ~ 43 वर्ष | 8 years ~ 8 वर्ष | ! 35 − 8 = 27
Who can tell us about our family long ago? ~ पहिलेको परिवारको कुरा कसले सुनाउन सक्छ? |old-woman| Grandparents ~ हजुरबुबा र हजुरआमाले | A baby ~ शिशुले | A cat ~ बिरालोले
My grandfather’s father is my... ~ मेरो हजुरबुबाको बुबा मेरो को हुनुहुन्छ? |old-man| Great-grandfather ~ जिजुबुबा | Uncle ~ काका | Brother ~ दाजु
A family decision is best when... ~ परिवारको निर्णय कहिले राम्रो हुन्छ? || Everyone is heard ~ सबैको कुरा सुन्दा | Only one shouts ~ एक जना मात्र कराउँदा | Nobody knows ~ कसैलाई थाहा नहुँदा`}),
wk('Things we use at home ~ घरका सामान','Use things with care and put them back. ~ सामान जोगाएर चलाऊ र ठाउँमै राख।','house',{s:`
Which thing is used in the kitchen? ~ भान्छामा चलाउने सामान कुन हो? | Pan ~ कराही, Ladle ~ डाडु, Pressure cooker ~ प्रेसर कुकर, Plate ~ थाल | We cook or eat with it. ~ यसले पकाइन्छ वा खाइन्छ।
Which thing is used on a farm? ~ खेतीमा चलाउने सामान कुन हो? | Plough ~ हलो, Sickle ~ हँसिया, Spade ~ कोदालो | Farmers work with it. ~ यसले किसान काम गर्छन्।
Which thing is used for sleeping? ~ सुत्दा चलाउने सामान कुन हो? | Pillow ~ सिरानी, Mattress ~ डसना, Quilt ~ सिरक | It is on the bed. ~ यो ओछ्यानमा हुन्छ।`,f:`
Which thing needs electricity? ~ बिजुली चाहिने सामान कुन हो? |light-bulb| Television ~ टेलिभिजन | Broom ~ कुचो | Mat ~ गुन्द्री
What was used to carry water long ago? ~ पहिले पानी केमा बोकिन्थ्यो? |amphora| A water pot ~ गाग्रीमा | A television ~ टेलिभिजनमा | A shoe ~ जुत्तामा
A cup breaks. What do I do? ~ कप फुट्यो। म के गर्छु? || Tell a grown-up ~ ठुलालाई भन्छु | Pick it up with bare hands ~ हातैले टिप्छु | Hide it ~ लुकाउँछु
The old bucket has a hole. We can... ~ पुरानो बाल्टिनमा प्वाल पर्‍यो। हामी... |bucket| Grow a plant in it ~ त्यसमा बिरुवा रोप्न सक्छौँ | Drink from it ~ त्यसबाट पानी पिउन सक्छौँ | Wear it ~ त्यो लगाउन सक्छौँ
Before touching a switch, my hands must be... ~ स्विच छुनुअघि मेरो हात... |electric-plug| Dry ~ सुक्खा हुनुपर्छ | Wet ~ भिजेको हुनुपर्छ | Oily ~ तेल लागेको हुनुपर्छ`}),
wk('Guests and relatives ~ पाहुना र नातागोता','Greet guests, offer a seat and give water. ~ पाहुनालाई नमस्ते गर, बस्ने ठाउँ र पानी देऊ।','folded-hands',{s:`
What do I do when a guest comes? ~ पाहुना आउँदा म के गर्छु? | Say Namaste ~ नमस्ते गर्छु, Offer a seat ~ बस्ने ठाउँ दिन्छु, Bring water ~ पानी ल्याउँछु, Talk politely ~ नम्र भएर बोल्छु | It makes a guest feel welcome. ~ यसले पाहुना खुसी हुन्छन्।
What do I not do to a guest? ~ पाहुनालाई के गर्नु हुँदैन? | Shout ~ कराउनु, Open the guest’s bag ~ पाहुनाको झोला खोल्नु, Laugh at the clothes ~ लुगा हेरेर हाँस्नु | It is rude. ~ यो असभ्य व्यवहार हो।`,f:`
Who is a relative? ~ नातेदार को हो? || My uncle ~ मेरो काका | A bus driver ~ बस चालक | A shopkeeper ~ पसले
When do relatives often meet? ~ नातेदार प्रायः कहिले भेट हुन्छन्? || At Dashain ~ दसैँमा | In an exam ~ परीक्षामा | At midnight ~ मध्यरातमा
We get Dashain tika from... ~ दसैँको टीका कसबाट थाप्छौँ? || Our elders ~ आफूभन्दा ठुलाबाट | A baby ~ शिशुबाट | A doll ~ पुतलीबाट
A stranger comes when I am home alone. I... ~ म एक्लै हुँदा अपरिचित मान्छे आयो। म... |door| Keep the door closed ~ ढोका खोल्दिनँ | Let the person in ~ भित्र बोलाउँछु | Give a key ~ साँचो दिन्छु
A guest speaks another language. We... ~ पाहुना अर्कै भाषा बोल्छन्। हामी... || Listen with respect ~ आदर गरेर सुन्छौँ | Laugh ~ हाँस्छौँ | Send them away ~ फर्काइदिन्छौँ
Relatives live far away. We can... ~ नातेदार टाढा छन्। हामी... |telephone| Call them ~ फोन गर्न सक्छौँ | Forget them ~ बिर्सिन सक्छौँ | Shout from the roof ~ छानाबाट कराउन सक्छौँ
A relative is ill. We... ~ नातेदार बिरामी छन्। हामी... |face-with-thermometer| Visit and help ~ भेटेर सघाउँछौँ | Dance ~ नाच्छौँ | Hide ~ लुक्छौँ
What do we say when a guest leaves? ~ पाहुना जाँदा के भन्छौँ? || Please come again ~ फेरि आउनुहोला | Never come ~ कहिल्यै नआऊ | Good morning ~ शुभ बिहानी`}),
wk('Many languages, many festivals ~ धेरै भाषा, धेरै चाड','Nepal has more than 120 languages. ~ नेपालमा 120 भन्दा बढी भाषा बोलिन्छन्।','diya-lamp',{s:`
Which one is a language of Nepal? ~ नेपालमा बोलिने भाषा कुन हो? | Maithili ~ मैथिली, Bhojpuri ~ भोजपुरी, Tamang ~ तामाङ, Newar ~ नेवारी, Tharu ~ थारू | Many people in Nepal speak it. ~ नेपालमा धेरै मान्छे यो भाषा बोल्छन्।
Which one is a festival? ~ चाड कुन हो? | Tihar ~ तिहार, Chhath ~ छठ, Lhosar ~ ल्होसार, Eid ~ इद, Christmas ~ क्रिसमस, Udhauli ~ उधौली | People in Nepal celebrate it. ~ नेपालका मान्छेले यो मनाउँछन्।
Which one is a food? ~ खानेकुरा कुन हो? | Dhindo ~ ढिँडो, Yomari ~ योमरी, Thekua ~ ठेकुवा, Selroti ~ सेलरोटी | We eat it. ~ यो हामी खान्छौँ।`,f:`
In which festival do we honour crows, dogs and cows? ~ काग, कुकुर र गाईको पूजा कुन चाडमा हुन्छ? |dog| Tihar ~ तिहारमा | Eid ~ इदमा | Lhosar ~ ल्होसारमा
In Chhath, people worship the... ~ छठमा केको पूजा गरिन्छ? |sunrise| Sun ~ सूर्यको | Wind ~ हावाको | Bridge ~ पुलको
Friends have different religions. We... ~ साथीहरूको धर्म फरक छ। हामी... || Respect all of them ~ सबैको आदर गर्छौँ | Fight ~ झगडा गर्छौँ | Do not talk ~ बोल्दैनौँ
The language we learn first at home is our... ~ घरमा पहिले सिक्ने भाषालाई के भन्छौँ? || Mother tongue ~ मातृभाषा | Foreign language ~ विदेशी भाषा | Sign ~ चिह्न
Learning a friend’s language is... ~ साथीको भाषा सिक्नु... || A good thing ~ राम्रो कुरा हो | A crime ~ अपराध हो | Bad manners ~ नराम्रो बानी हो`}),
wk('Everyone is equal ~ सबै समान छन्','Caste, money or a disability never makes a person small. ~ जात, धन वा अपाङ्गताले कोही सानो हुँदैन।','balance-scale',{s:`
Which one treats people fairly? ~ समान व्यवहार कुन हो? | Playing with everyone ~ सबैसँग खेल्नु, Sharing one tap ~ एउटै धारो चलाउनु, Eating together ~ सँगै बसेर खानु, Giving everyone a turn ~ सबैलाई पालो दिनु | Everybody is included. ~ यसमा सबै समेटिन्छन्।
Which one is unfair? ~ अन्याय कुन हो? | Saying “do not touch me” ~ “नछोऊ” भन्नु, Laughing at a disability ~ अपाङ्गता हेरेर हाँस्नु, Sending only sons to school ~ छोरालाई मात्र पढाउनु | It hurts people and is wrong. ~ यसले चित्त दुखाउँछ र यो गलत हो।`,f:`
In Nepal, untouchability is... ~ नेपालमा छुवाछुत... |balance-scale| Against the law ~ कानुनविरुद्ध हो | A game ~ खेल हो | A good habit ~ राम्रो बानी हो
A friend uses a wheelchair. At play time we... ~ साथी ह्विलचेयर चलाउँछन्। खेल्ने बेला हामी... |wheelchair-symbol| Choose a game for all ~ सबै मिल्ने खेल रोज्छौँ | Leave the friend out ~ साथीलाई छोड्छौँ | Hide the chair ~ कुर्सी लुकाउँछौँ
A person who cannot see wants to cross. I... ~ आँखा नदेख्ने मान्छे बाटो काट्न खोज्दै छन्। म... || Ask first and then help ~ सोधेर सघाउँछु | Pull the stick ~ लट्ठी तान्छु | Laugh ~ हाँस्छु
How can we talk with a friend who cannot hear? ~ कान नसुन्ने साथीसँग कसरी कुरा गर्छौँ? |ear| With signs ~ इसाराले | By shouting ~ कराएर | We cannot ~ सकिँदैन
A white stick helps people who cannot... ~ सेतो छडी कसलाई चाहिन्छ? || See ~ आँखा नदेख्नेलाई | Hear ~ कान नसुन्नेलाई | Sing ~ गाउन नसक्नेलाई
A friend has no lunch today. I... ~ साथीसँग आज खाजा छैन। म... || Share mine ~ मेरो बाँडेर खान्छु | Laugh ~ हाँस्छु | Tell nobody and hide ~ लुकेर खान्छु
A ramp at the door helps... ~ ढोकामा भिरालो बाटो कसलाई सजिलो हुन्छ? |wheelchair-symbol| People with wheelchairs ~ ह्विलचेयर चलाउनेलाई | Only birds ~ चरालाई मात्र | Nobody ~ कसैलाई हुँदैन
Work at home should be done by... ~ घरको काम कसले गर्नुपर्छ? || Boys and girls ~ छोरा र छोरी दुवैले | Only girls ~ छोरीले मात्र | Only boys ~ छोराले मात्र`}),
wk('My rights and duties ~ मेरो अधिकार र कर्तव्य','A right is what I must get. A duty is what I must do. ~ मैले पाउनुपर्ने अधिकार हो। मैले गर्नुपर्ने कर्तव्य हो।','school',{s:`
Which one is a right of a child? ~ बच्चाको अधिकार कुन हो? | Going to school ~ विद्यालय जान पाउनु, Enough food ~ पेटभरि खान पाउनु, Time to play ~ खेल्न पाउनु, Care when ill ~ बिरामी हुँदा उपचार पाउनु, A name ~ नाम पाउनु | Every child must get it. ~ यो हरेक बच्चाले पाउनुपर्छ।
Which one is a duty of a child? ~ बच्चाको कर्तव्य कुन हो? | Respecting elders ~ ठुलाको आदर गर्नु, Studying well ~ राम्ररी पढ्नु, Keeping the class clean ~ कक्षा सफा राख्नु, Following rules ~ नियम मान्नु | I should do it. ~ यो मैले गर्नुपर्छ।`,f:`
Every child gets a paper with the name and date of birth. It is a... ~ नाम र जन्म मिति लेखिएको कागजलाई के भन्छौँ? || Birth certificate ~ जन्मदर्ता प्रमाणपत्र | Bus ticket ~ बसको टिकट | Newspaper ~ अखबार
Someone hurts a child. The child should... ~ कसैले बच्चालाई दुःख दियो भने... || Tell a trusted grown-up ~ विश्वासिलो ठुलालाई भन्नुपर्छ | Stay silent ~ चुप लाग्नुपर्छ | Run far alone ~ एक्लै टाढा भाग्नुपर्छ
The free child helpline number in Nepal is... ~ नेपालमा बाल हेल्पलाइनको नम्बर कति हो? |telephone| 1098 | 5000 | 11
Making small children work in a factory is... ~ साना बच्चालाई कारखानामा काम लगाउनु... |factory| Wrong ~ गलत हो | Fun ~ रमाइलो हो | A duty ~ कर्तव्य हो
Someone touches me in a way I do not like. I say... ~ कसैले मन नपर्ने गरी छोयो। म भन्छु... || No! And I tell a grown-up ~ हुँदैन! अनि ठुलालाई भन्छु | Nothing ~ केही भन्दिनँ | Thank you ~ धन्यवाद`}),
wk('Rules in public places ~ सार्वजनिक ठाउँका नियम','Wait in line. Do not spit or litter. ~ लाइनमा बस। नथुक र फोहोर नफाल।','no-littering',{s:`
Which one is right in a public place? ~ सार्वजनिक ठाउँमा के गर्नु ठिक हो? | Waiting in a line ~ लाइनमा बस्नु, Using the bin ~ फोहोर भाँडोमा फाल्नु, Speaking softly ~ बिस्तारै बोल्नु, Giving a seat to an old person ~ वृद्धलाई सिट दिनु | It is good for everyone. ~ यसले सबैलाई सजिलो हुन्छ।
Which one is wrong in a public place? ~ सार्वजनिक ठाउँमा के गर्नु गलत हो? | Spitting ~ थुक्नु, Writing on walls ~ भित्तामा लेख्नु, Picking the flowers ~ फूल टिप्नु, Pushing people ~ मान्छे धकेल्नु | It troubles others. ~ यसले अरूलाई दुःख हुन्छ।`,f:`
Which place belongs to everyone? ~ सबैको साझा ठाउँ कुन हो? |national-park| A park ~ उद्यान | My bedroom ~ मेरो सुत्ने कोठा | A neighbour’s kitchen ~ छिमेकीको भान्छा
In a library we... ~ पुस्तकालयमा हामी... |books| Read quietly ~ चुपचाप पढ्छौँ | Play the drum ~ ढोल बजाउँछौँ | Cook ~ पकाउँछौँ
In a hospital we should... ~ अस्पतालमा हामी... |hospital| Be quiet ~ शान्त बस्नुपर्छ | Play football ~ फुटबल खेल्नुपर्छ | Sing loudly ~ ठुलो स्वरले गाउनुपर्छ
What does this sign say? ~ यो चिह्नले के भन्छ? |no-smoking| No smoking ~ धुम्रपान निषेध | No water ~ पानी निषेध | No shoes ~ जुत्ता निषेध
What does this sign say? ~ यो चिह्नले के भन्छ? |no-littering| Do not litter ~ फोहोर नफाल | Do not walk ~ नहिँड | Do not eat ~ नखाऊ
We cross a wide road at the... ~ फराकिलो बाटो कहाँबाट काट्छौँ? || Zebra crossing ~ जेब्रा क्रसिङबाट | Sharp bend ~ घुम्तीबाट | Middle of the traffic ~ गाडीको बिचबाट
On the bus we put our hands... ~ बसमा हात कहाँ राख्छौँ? |bus| Inside ~ भित्र | Out of the window ~ झ्यालबाहिर | On the driver ~ चालकमाथि`}),
wk('My ward and municipality ~ मेरो वडा र पालिका','The ward office is the nearest government office. ~ वडा कार्यालय सबैभन्दा नजिकको सरकारी कार्यालय हो।','classical-building',{s:`
Which one is work of the ward office? ~ वडा कार्यालयको काम कुन हो? | Registering a birth ~ जन्मदर्ता गर्नु, Registering a marriage ~ विवाह दर्ता गर्नु, Mending small roads ~ साना बाटा बनाउनु | The ward office does this for us. ~ यो काम वडा कार्यालयले गर्छ।
Which one is work of a school? ~ विद्यालयको काम कुन हो? | Teaching children ~ बच्चालाई पढाउनु, Holding tests ~ परीक्षा लिनु, Running a class ~ कक्षा चलाउनु | Teachers do this. ~ यो शिक्षकले गर्छन्।
Which one is work of a hospital? ~ अस्पतालको काम कुन हो? | Treating sick people ~ बिरामीको उपचार गर्नु, Giving vaccines ~ खोप लगाउनु, Giving medicine ~ औषधी दिनु | Doctors and nurses do this. ~ यो डाक्टर र नर्सले गर्छन्।`,f:`
Who leads a ward? ~ वडाको प्रमुख को हो? || Ward chairperson ~ वडाध्यक्ष | Bus driver ~ बस चालक | Tailor ~ दर्जी
Who leads a city municipality? ~ नगरपालिकाको प्रमुख को हो? || Mayor ~ नगरप्रमुख | Pilot ~ विमान चालक | Head teacher ~ प्रधानाध्यापक
Several wards together make a... ~ धेरै वडा मिलेर के बन्छ? || Municipality ~ पालिका | Classroom ~ कक्षा | Family ~ परिवार
How many provinces does Nepal have? ~ नेपालमा कति प्रदेश छन्? |flag-nepal| 7 | 14 | 3
How do people choose their leaders? ~ जनताले नेता कसरी छान्छन्? |ballot-box-with-ballot| By voting ~ मत दिएर | By running ~ दौडेर | By singing ~ गीत गाएर
At what age can a person vote in Nepal? ~ नेपालमा कति वर्षपछि मत दिन पाइन्छ? |ballot-box-with-ballot| 18 | 5 | 50`}),
wk('Reading a map ~ नक्सा पढौँ','On a map, north is at the top. ~ नक्सामा माथि उत्तर हुन्छ।','world-map',{f:`
On a map, the top is usually... ~ नक्सामा माथि कुन दिशा हुन्छ? |world-map| North ~ उत्तर | South ~ दक्षिण | East ~ पूर्व
On a map, the bottom is... ~ नक्सामा तल कुन दिशा हुन्छ? |world-map| South ~ दक्षिण | North ~ उत्तर | West ~ पश्चिम
On a map, the right side is... ~ नक्सामा दायाँ कुन दिशा हुन्छ? |world-map| East ~ पूर्व | West ~ पश्चिम | South ~ दक्षिण
On a map, the left side is... ~ नक्सामा बायाँ कुन दिशा हुन्छ? |world-map| West ~ पश्चिम | East ~ पूर्व | North ~ उत्तर
Where does the sun rise? ~ सूर्य कुन दिशाबाट उदाउँछ? |sunrise| East ~ पूर्व | West ~ पश्चिम | North ~ उत्तर
Where does the sun set? ~ सूर्य कुन दिशामा अस्ताउँछ? |sunset| West ~ पश्चिम | East ~ पूर्व | South ~ दक्षिण
Which tool shows directions? ~ दिशा देखाउने साधन कुन हो? |compass| Compass ~ कम्पास | Clock ~ घडी | Scale ~ तराजु
Which country is north of Nepal? ~ नेपालको उत्तरमा कुन देश छ? || China ~ चीन | India ~ भारत | Japan ~ जापान
Which country is south, east and west of Nepal? ~ नेपालको दक्षिण, पूर्व र पश्चिममा कुन देश छ? || India ~ भारत | China ~ चीन | Bhutan ~ भुटान
What does blue often show on a map? ~ नक्सामा निलो रङले प्रायः के देखाउँछ? |water-wave| Water ~ पानी | Roads ~ बाटो | Houses ~ घर
Small signs on a map stand for... ~ नक्साका साना चिह्नले के जनाउँछन्? || Real places ~ साँचो ठाउँ | Songs ~ गीत | Days ~ दिन
I face the rising sun. What is behind me? ~ म उदाउँदो सूर्यतिर फर्किएँ। मेरो पछाडि कुन दिशा छ? |sunrise| West ~ पश्चिम | North ~ उत्तर | East ~ पूर्व
I face north. What is on my right hand? ~ म उत्तर फर्किएँ। मेरो दायाँ कुन दिशा छ? |compass| East ~ पूर्व | West ~ पश्चिम | South ~ दक्षिण
A map is a drawing of a place seen from... ~ नक्सा भनेको ठाउँलाई कहाँबाट हेरेको चित्र हो? || Above ~ माथिबाट | Under the ground ~ जमिनमुनिबाट | Inside a box ~ बाकसभित्रबाट
Nepal looks longer from... ~ नेपालको नक्सा कता लामो छ? |flag-nepal| East to west ~ पूर्वदेखि पश्चिम | North to south ~ उत्तरदेखि दक्षिण | Top to bottom ~ माथिदेखि तल`}),
wk('Good habits ~ राम्रा बानी','Share, wait, thank and say sorry. ~ बाँड, पर्ख, धन्यवाद देऊ र माफी माग।','handshake',{s:`
Which one is a good habit? ~ राम्रो बानी कुन हो? | Telling the truth ~ साँचो बोल्नु, Being on time ~ समयमा पुग्नु, Sharing things ~ बाँडेर चलाउनु, Saying thank you ~ धन्यवाद भन्नु | People trust and like you for it. ~ यसले सबैको विश्वास र माया पाइन्छ।
Which one is a bad habit? ~ नराम्रो बानी कुन हो? | Telling lies ~ झुटो बोल्नु, Wasting food ~ खाना फाल्नु, Teasing friends ~ साथीलाई जिस्काउनु, Taking things without asking ~ नसोधी अरूको सामान लिनु | It hurts you and others. ~ यसले आफू र अरूलाई हानि गर्छ।`,f:`
I find a purse on the road. I... ~ मैले बाटोमा पर्स भेट्टाएँ। म... |purse| Give it to a grown-up to return ~ फिर्ता गर्न ठुलालाई दिन्छु | Keep the money ~ पैसा राख्छु | Throw it ~ फाल्छु
Two friends want one swing. They... ~ दुई साथीलाई एउटै पिङ चाहियो। उनीहरू... || Take turns ~ पालैपालो खेल्छन् | Fight ~ झगडा गर्छन् | Break it ~ भाँच्छन्
I promised to help. Now I... ~ मैले सघाउँछु भनेको थिएँ। अब म... || Keep my promise ~ वचन पूरा गर्छु | Forget it ~ बिर्सिन्छु | Hide ~ लुक्छु
A friend is angry. I... ~ साथी रिसाएको छ। म... |angry-face| Talk calmly ~ शान्त भएर कुरा गर्छु | Shout more ~ झन् कराउँछु | Push ~ धकेल्छु
I made a mistake. I... ~ मबाट गल्ती भयो। म... || Say sorry ~ माफी माग्छु | Blame a friend ~ साथीलाई दोष दिन्छु | Hide it ~ लुकाउँछु
A friend helps me. I say... ~ साथीले मलाई सघायो। म भन्छु... || Thank you ~ धन्यवाद | Go away ~ जाऊ | Nothing ~ केही भन्दिनँ
Someone is speaking. I... ~ कोही बोल्दै छ। म... || Wait for my turn ~ आफ्नो पालो पर्खन्छु | Speak over them ~ बिचमै बोल्छु | Close my ears ~ कान थुन्छु`}),
back('First term look back ~ पहिलो त्रैमासिक दोहोर्‍याऔँ',1,10,'star'),
/* ---- second term ---- */
wk('What living things do ~ सजीवका लक्षण','They move, grow, eat, breathe, feel and have young ones. ~ सजीव चल्छन्, बढ्छन्, खान्छन्, सास फेर्छन्, थाहा पाउँछन् र सन्तान जन्माउँछन्।','seedling',{s:`
Which one is living? ~ सजीव कुन हो? | Fern ~ उन्यू, Ant ~ कमिला, Mango tree ~ आँपको रूख, Frog ~ भ्यागुतो, Person ~ मान्छे | It grows and breathes. ~ यो बढ्छ र सास फेर्छ।
Which one is not living? ~ निर्जीव कुन हो? | Stone ~ ढुङ्गा, Bicycle ~ साइकल, Cloud ~ बादल, Chair ~ कुर्सी | It does not breathe or eat. ~ यसले सास फेर्दैन र खाँदैन।`,f:`
A puppy becomes a big dog. This shows... ~ छाउरो ठुलो कुकुर बन्छ। यसले के देखाउँछ? |dog-face| Growth ~ वृद्धि | Sleep ~ निद्रा | Rain ~ वर्षा
A hen lays eggs and chicks come out. This is... ~ कुखुराले अन्डा पार्छ र चल्ला निस्कन्छ। यो के हो? |hatching-chick| Having young ones ~ सन्तान जन्माउनु | Breathing ~ सास फेर्नु | Eating ~ खानु
We pull our hand back from something hot. We can... ~ तातो छुँदा हात तान्छौँ। हामी... || Feel ~ थाहा पाउँछौँ | Fly ~ उड्छौँ | Melt ~ पग्लिन्छौँ
How does a fish breathe? ~ माछाले केले सास फेर्छ? |fish| With gills ~ गिलले | With lungs ~ फोक्सोले | With its tail ~ पुच्छरले
People breathe with... ~ मान्छेले केले सास फेर्छ? |lungs| Lungs ~ फोक्सोले | Gills ~ गिलले | Leaves ~ पातले
A bus moves. Is it living? ~ बस चल्छ। के यो सजीव हो? |bus| No, it does not grow ~ होइन, यो बढ्दैन | Yes, it eats ~ हो, यो खान्छ | Yes, it has babies ~ हो, यसका बच्चा हुन्छन्
A sunflower turns to the sun. Plants can... ~ सूर्यमुखी सूर्यतिर फर्कन्छ। बिरुवा... |sunflower| Sense light ~ प्रकाश थाहा पाउँछ | Talk ~ बोल्छ | Walk ~ हिँड्छ`}),
wk('Homes on land and in water ~ जमिन र पानीका बासस्थान','A habitat gives food, water and a safe place. ~ बासस्थानले खाना, पानी र सुरक्षित ठाउँ दिन्छ।','blowfish',{s:`
Which one lives only in water? ~ पानीमा मात्र बस्ने कुन हो? | Fish ~ माछा, Dolphin ~ डल्फिन, Whale ~ ह्वेल, Lotus ~ कमल | Water is its home. ~ पानी यसको घर हो।
Which one lives only on land? ~ जमिनमा मात्र बस्ने कुन हो? | Goat ~ बाख्रा, Tiger ~ बाघ, Pine tree ~ सल्लाको रूख, Rabbit ~ खरायो | Land is its home. ~ जमिन यसको घर हो।
Which one lives on land and in water? ~ जमिन र पानी दुवैमा बस्ने कुन हो? | Frog ~ भ्यागुतो, Crocodile ~ गोही, Newt ~ पानी छेपारो | It uses both homes. ~ यो दुवै ठाउँमा बस्छ।`,f:`
A camel lives in the... ~ ऊँट कहाँ बस्छ? |camel| Desert ~ मरुभूमिमा | Pond ~ पोखरीमा | Ice ~ बरफमा
A snow leopard lives in the... ~ हिउँ चितुवा कहाँ बस्छ? |snow-capped-mountain| High mountains ~ अग्ला हिमालमा | Hot plains ~ तातो मैदानमा | River ~ नदीमा
Rhinos live in the grassland of... ~ गैँडा कहाँको घाँसे मैदानमा बस्छ? |rhinoceros| Chitwan ~ चितवनको | Mustang ~ मुस्ताङको | Namche ~ नाम्चेको
A duck swims well because of its... ~ हाँस किन राम्ररी पौडिन्छ? |duck| Webbed feet ~ जालीदार खुट्टाले | Long ears ~ लामो कानले | Horns ~ सिङले
A forest is cut down. The animals... ~ जङ्गल मासियो भने जनावरको... |wood| Lose their homes ~ घर नासिन्छ | Get more food ~ खाना बढ्छ | Are happier ~ खुसी बढ्छ
What makes a polar bear warm? ~ ध्रुवीय भालुलाई केले न्यानो पार्छ? |bear| Thick fur ~ बाक्लो रौँले | Scales ~ कत्लाले | Leaves ~ पातले`}),
wk('How animals eat ~ जनावरले कसरी खान्छन्','Beaks, tongues, teeth and trunks are tools for eating. ~ चुच्चो, जिब्रो, दाँत र सुँड खाने साधन हुन्।','eagle',{s:`
Which one uses a beak to eat? ~ चुच्चोले खाने कुन हो? | Parrot ~ सुगा, Hen ~ कुखुरा, Eagle ~ चिल, Crow ~ काग | Birds eat with a beak. ~ चराले चुच्चोले खान्छन्।
Which one catches food with its tongue? ~ जिब्रोले सिकार समात्ने कुन हो? | Frog ~ भ्यागुतो, Chameleon ~ छेपारो, Pangolin ~ सालक | Its tongue is long and sticky. ~ यसको जिब्रो लामो र टाँसिने हुन्छ।
Which one sucks its food? ~ चुसेर खाने कुन हो? | Butterfly ~ पुतली, Mosquito ~ लामखुट्टे, Leech ~ जुका | It sucks liquid. ~ यसले झोल चुस्छ।`,f:`
An elephant picks up food with its... ~ हात्तीले खाना केले टिप्छ? |elephant| Trunk ~ सुँडले | Tail ~ पुच्छरले | Ear ~ कानले
A tiger tears meat with... ~ बाघले मासु केले लुछ्छ? |tiger| Sharp teeth ~ धारिला दाँतले | Flat teeth ~ चेप्टा दाँतले | A beak ~ चुच्चोले
A cow has flat teeth to... ~ गाईका चेप्टा दाँतले के गर्छन्? |cow| Grind grass ~ घाँस पिँध्छन् | Tear meat ~ मासु लुछ्छन् | Sing ~ गाउँछन्
A duck’s flat beak helps it... ~ हाँसको चेप्टो चुच्चोले के गर्छ? |duck| Scoop food from water ~ पानीबाट खाना छान्छ | Tear meat ~ मासु लुछ्छ | Dig a well ~ इनार खन्छ
A squirrel cracks nuts with its... ~ लोखर्केले ओखर केले फुटाउँछ? |chipmunk| Front teeth ~ अगाडिका दाँतले | Tail ~ पुच्छरले | Ears ~ कानले
A cow chews its food again. This is called... ~ गाईले खाना फेरि चपाउँछ। यसलाई के भन्छौँ? |cow| Chewing the cud ~ उग्राउनु | Laying eggs ~ अन्डा पार्नु | Shedding ~ काँचुली फेर्नु`}),
wk('Plants with and without flowers ~ फूल फुल्ने र नफुल्ने बिरुवा','Ferns and moss never flower. ~ उन्यू र झ्याउमा फूल फुल्दैन।','hibiscus',{s:`
Which plant has flowers? ~ फूल फुल्ने बिरुवा कुन हो? | Rose ~ गुलाफ, Mustard ~ तोरी, Mango ~ आँप, Marigold ~ सयपत्री | It makes flowers and seeds. ~ यसमा फूल र बीउ लाग्छ।
Which plant has no flowers? ~ फूल नफुल्ने बिरुवा कुन हो? | Fern ~ उन्यू, Moss ~ झ्याउ, Pine ~ सल्ला | It never makes a flower. ~ यसमा कहिल्यै फूल फुल्दैन।`,f:`
Which flower blooms at Tihar? ~ तिहारमा फुल्ने फूल कुन हो? |blossom| Marigold ~ सयपत्री | Rhododendron ~ लालीगुराँस | Lotus ~ कमल
Which flower colours the hills red in spring? ~ वसन्तमा डाँडा रातो बनाउने फूल कुन हो? |hibiscus| Rhododendron ~ लालीगुराँस | Marigold ~ सयपत्री | Mustard ~ तोरी
A flower changes into a... ~ फूल पछि के बन्छ? |cherry-blossom| Fruit ~ फल | Root ~ जरा | Stone ~ ढुङ्गा
Who carries dust from flower to flower? ~ एक फूलबाट अर्कोमा परागकण कसले लैजान्छ? |honeybee| Bee ~ मौरीले | Fish ~ माछाले | Dog ~ कुकुरले
A new plant grows from a... ~ नयाँ बिरुवा केबाट उम्रन्छ? |seedling| Seed ~ बीउबाट | Leaf dust ~ धुलोबाट | Pebble ~ गिट्टीबाट
What does a seed need to sprout? ~ बीउ उम्रन के चाहिन्छ? |droplet| Water, air and warmth ~ पानी, हावा र न्यानो | Salt and ice ~ नुन र बरफ | Paint ~ रङ
Which part takes water from the soil? ~ माटोबाट पानी कुन भागले लिन्छ? || Root ~ जराले | Flower ~ फूलले | Fruit ~ फलले
Which part makes food for the plant? ~ बिरुवाको खाना कुन भागले बनाउँछ? |leaf-fluttering-in-wind| Leaf ~ पातले | Root ~ जराले | Seed ~ बीउले`}),
wk('Plants through the year ~ ऋतु अनुसारका बिरुवा','Rice is planted in Asar. Wheat grows in winter. ~ असारमा धान रोपिन्छ। जाडोमा गहुँ बढ्छ।','sheaf-of-rice',{s:`
Which one grows well in winter? ~ जाडोमा राम्ररी फल्ने कुन हो? | Cauliflower ~ काउली, Wheat ~ गहुँ, Mustard ~ तोरी, Peas ~ केराउ | It likes the cold season. ~ यसलाई चिसो मौसम मन पर्छ।
Which one grows well in the hot and rainy season? ~ गर्मी र वर्षामा राम्ररी फल्ने कुन हो? | Rice ~ धान, Maize ~ मकै, Cucumber ~ काँक्रो, Bitter gourd ~ करेला | It likes warmth and rain. ~ यसलाई गर्मी र पानी मन पर्छ।`,f:`
In which month is rice planting day? ~ धान दिवस कुन महिनामा पर्छ? |sheaf-of-rice| Asar ~ असारमा | Poush ~ पुसमा | Falgun ~ फागुनमा
Many trees lose their leaves in... ~ धेरै रूखका पात कहिले झर्छन्? |fallen-leaf| Autumn and winter ~ शरद र जाडोमा | Rainy season ~ वर्षामा | Midsummer ~ मध्य गर्मीमा
New leaves come in... ~ नयाँ पालुवा कहिले पलाउँछ? |seedling| Spring ~ वसन्तमा | Winter ~ जाडोमा | Every night ~ हरेक रात
Ripe mangoes come in... ~ आँप कहिले पाक्छ? |mango| Summer ~ गर्मीमा | Winter ~ जाडोमा | Autumn ~ शरदमा
Oranges ripen in... ~ सुन्तला कहिले पाक्छ? |tangerine| Winter ~ जाडोमा | Summer ~ गर्मीमा | Rainy season ~ वर्षामा
When do frogs croak the most? ~ भ्यागुता धेरै कहिले कराउँछन्? |frog| Rainy season ~ वर्षामा | Winter ~ जाडोमा | Dry season ~ सुक्खा मौसममा
Bears sleep for a long time in... ~ भालु लामो समय कहिले सुत्छ? |bear| Winter ~ जाडोमा | Summer ~ गर्मीमा | Rainy season ~ वर्षामा`}),
wk('Gifts from plants and animals ~ बिरुवा र जनावरले दिने कुरा','Milk, wool and honey come from animals. ~ दुध, ऊन र मह जनावरबाट पाइन्छ।','honey-pot',{s:`
What do we get from animals? ~ जनावरबाट के पाइन्छ? | Milk ~ दुध, Wool ~ ऊन, Eggs ~ अन्डा, Honey ~ मह | An animal makes it. ~ यो जनावरले दिन्छ।
What do we get from plants? ~ बिरुवाबाट के पाइन्छ? | Cotton ~ कपास, Wood ~ काठ, Fruit ~ फल, Rice ~ चामल, Jute ~ जुट | A plant makes it. ~ यो बिरुवाले दिन्छ।`,f:`
Wool for a warm cap comes from... ~ न्यानो टोपीको ऊन केबाट आउँछ? |ewe| Sheep ~ भेडाबाट | Fish ~ माछाबाट | Hen ~ कुखुराबाट
Paper is made from... ~ कागज केबाट बन्छ? |page-facing-up| Wood and bark ~ काठ र बोक्राबाट | Milk ~ दुधबाट | Stone ~ ढुङ्गाबाट
Nepali Lokta paper is made from... ~ नेपाली कागज केबाट बन्छ? || Bark of the Lokta plant ~ लोक्ताको बोक्राबाट | Wool ~ ऊनबाट | Sand ~ बालुवाबाट
Cotton clothes come from... ~ सुतीका लुगा केबाट बन्छन्? |t-shirt| A plant ~ बिरुवाबाट | An animal ~ जनावरबाट | A rock ~ चट्टानबाट
Trees give us clean... ~ रूखले हामीलाई सफा के दिन्छ? |deciduous-tree| Air ~ हावा | Plastic ~ प्लास्टिक | Smoke ~ धुवाँ
Which plant is used as medicine? ~ औषधीमा काम लाग्ने बिरुवा कुन हो? || Tulsi ~ तुलसी | Plastic flower ~ प्लास्टिकको फूल | Moss on a wall ~ भित्ताको लेउ
Which animal helps to plough a field? ~ खेत जोत्न सघाउने जनावर कुन हो? |ox| Ox ~ गोरु | Cat ~ बिरालो | Hen ~ कुखुरा
Yaks give milk in the... ~ चौँरीले दुध कहाँ दिन्छ? |ox| Mountains ~ हिमाली भेगमा | Sea ~ समुद्रमा | Desert ~ मरुभूमिमा`}),
wk('Float or sink, melt in water or not ~ तैरिने, डुब्ने, घुल्ने, नघुल्ने','Try it in a bowl of water. ~ पानीको भाँडोमा हालेर हेर।','droplet',{s:`
Which one floats on water? ~ पानीमा तैरिने कुन हो? | A dry leaf ~ सुकेको पात, A cork ~ बोतलको काठे बिर्को, A plastic ball ~ प्लास्टिकको बल, A paper boat ~ कागजको डुङ्गा | It stays on top. ~ यो माथि नै बस्छ।
Which one sinks in water? ~ पानीमा डुब्ने कुन हो? | A stone ~ ढुङ्गा, An iron nail ~ फलामको किला, A coin ~ सिक्का, A key ~ साँचो | It goes to the bottom. ~ यो तल पुग्छ।`,f:`
Which one dissolves in water? ~ पानीमा घुल्ने कुन हो? || Salt ~ नुन | Sand ~ बालुवा | Stone ~ ढुङ्गा
Which one dissolves in tea? ~ चियामा घुल्ने कुन हो? |teacup-without-handle| Sugar ~ चिनी | A spoon ~ चम्चा | A tea leaf ~ चियापत्ती
Sand in water... ~ पानीमा बालुवा... || Does not dissolve ~ घुल्दैन | Dissolves fast ~ छिटो घुल्छ | Turns into sugar ~ चिनी बन्छ
Sugar dissolves faster in... ~ चिनी केमा छिटो घुल्छ? |teacup-without-handle| Hot water ~ तातो पानीमा | Ice ~ बरफमा | Cold oil ~ चिसो तेलमा
Oil and water... ~ तेल र पानी... || Do not mix ~ मिसिँदैनन् | Become milk ~ दुध बन्छन् | Become stone ~ ढुङ्गा बन्छन्
How do we take sand out of water? ~ पानीबाट बालुवा कसरी निकाल्छौँ? || With a cloth or filter ~ कपडा वा फिल्टरले छानेर | With a magnet ~ चुम्बकले | By adding sugar ~ चिनी हालेर
A big wooden boat floats but a small stone... ~ ठुलो काठको डुङ्गा तैरिन्छ तर सानो ढुङ्गा... |canoe| Sinks ~ डुब्छ | Flies ~ उड्छ | Melts ~ पग्लिन्छ`}),
wk('See through or not ~ आरपार देखिने र नदेखिने','Light goes through glass but not through wood. ~ सिसाबाट प्रकाश छिर्छ, काठबाट छिर्दैन।','window',{s:`
Which one can we see through? ~ आरपार देखिने कुन हो? | Clear glass ~ सफा सिसा, Clean water ~ सफा पानी, Air ~ हावा, Clear plastic ~ पारदर्शी प्लास्टिक | Light goes through it. ~ यसबाट प्रकाश छिर्छ।
Which one can we not see through? ~ आरपार नदेखिने कुन हो? | A wall ~ भित्ता, A wooden door ~ काठको ढोका, A stone ~ ढुङ्गा, A steel plate ~ स्टिलको थाल | It stops the light. ~ यसले प्रकाश रोक्छ।`,f:`
Why are windows made of glass? ~ झ्यालमा सिसा किन राखिन्छ? |window| To let light in ~ प्रकाश भित्र आउन | To make noise ~ आवाज निकाल्न | To keep it dark ~ अँध्यारो पार्न
When something stops the light, we see a... ~ कुनै वस्तुले प्रकाश रोक्दा के बन्छ? |sun| Shadow ~ छाया | Rainbow ~ इन्द्रेणी | Cloud ~ बादल
When is our shadow the longest? ~ हाम्रो छाया कहिले सबैभन्दा लामो हुन्छ? |sunrise| Morning and evening ~ बिहान र बेलुका | Noon ~ मध्याह्नमा | Midnight ~ मध्यरातमा
When is our shadow the shortest? ~ हाम्रो छाया कहिले सबैभन्दा छोटो हुन्छ? |sun| Noon ~ मध्याह्नमा | Early morning ~ बिहान सबेरै | Evening ~ बेलुका
We see our face in a... ~ आफ्नो अनुहार केमा देख्छौँ? |mirror| Mirror ~ ऐनामा | Brick ~ इँटामा | Book ~ किताबमा
Never look straight at the... ~ सिधै हेर्नु नहुने कुरा कुन हो? |sun| Sun ~ सूर्य | Tree ~ रूख | Book ~ किताब
Things that light goes through are called... ~ प्रकाश छिर्ने वस्तुलाई के भन्छौँ? |window| Transparent ~ पारदर्शी | Opaque ~ अपारदर्शी | Heavy ~ गह्रौँ
Things that stop light are called... ~ प्रकाश रोक्ने वस्तुलाई के भन्छौँ? |brick| Opaque ~ अपारदर्शी | Transparent ~ पारदर्शी | Sweet ~ गुलियो`}),
wk('Clouds, rain and wind ~ बादल, वर्षा र हावा','Water goes up as vapour, makes clouds and falls as rain. ~ पानी बाफ बनेर माथि जान्छ, बादल बन्छ र वर्षा भई झर्छ।','cloud-with-rain',{f:`
The sun heats water. The water becomes... ~ सूर्यले पानी तताउँछ। पानी के बन्छ? |sun| Vapour ~ बाफ | Sand ~ बालुवा | Wood ~ काठ
Many tiny drops in the sky make a... ~ आकाशमा धेरै साना थोपा मिलेर के बन्छ? |cloud| Cloud ~ बादल | Star ~ तारा | Kite ~ चङ्गा
Drops in a cloud get heavy. Then it... ~ बादलका थोपा गह्रौँ हुन्छन्। अनि... |cloud-with-rain| Rains ~ पानी पर्छ | Gets dark forever ~ सधैँ अँध्यारो हुन्छ | Becomes noon ~ मध्याह्न हुन्छ
In very cold places rain falls as... ~ धेरै चिसो ठाउँमा वर्षा कसरी झर्छ? |cloud-with-snow| Snow ~ हिउँ भएर | Sand ~ बालुवा भएर | Leaves ~ पात भएर
What comes first in a storm? ~ चट्याङ पर्दा पहिले के थाहा पाउँछौँ? |cloud-with-lightning| Light, then sound ~ प्रकाश, अनि आवाज | Sound, then light ~ आवाज, अनि प्रकाश | Snow, then sand ~ हिउँ, अनि बालुवा
During lightning we should be... ~ चट्याङ पर्दा हामी कहाँ बस्नुपर्छ? |high-voltage| Inside a house ~ घरभित्र | Under a tall tree ~ अग्लो रूखमुनि | In a pond ~ पोखरीमा
Wind is... ~ बतास भनेको... |wind-face| Moving air ~ चलिरहेको हावा हो | Moving stone ~ चलिरहेको ढुङ्गा हो | Cold sand ~ चिसो बालुवा हो
On a windy day we can... ~ हावा चलेको दिन हामी... |kite| Fly a kite ~ चङ्गा उडाउन सक्छौँ | Light a small lamp outside ~ बाहिर दियो बाल्न सक्छौँ | See no leaves move ~ पात नचलेको देख्छौँ
What turns in the wind to make electricity? ~ बिजुली निकाल्न हावाले के घुमाउँछ? || Wind turbine ~ पवनचक्की | Table ~ टेबुल | Book ~ किताब
A river can turn a mill called... ~ खोलाले घुमाउने मिललाई के भन्छौँ? || Water mill ~ पानीघट्ट | Clock ~ घडी | Kite ~ चङ्गा
Much electricity in Nepal comes from... ~ नेपालमा धेरै बिजुली केबाट निस्कन्छ? |light-bulb| Flowing water ~ बग्ने पानीबाट | Snowmen ~ हिउँका मान्छेबाट | Sugar ~ चिनीबाट
Colours in the sky with sun and rain make a... ~ घाम र पानी सँगै हुँदा आकाशमा के देखिन्छ? |rainbow| Rainbow ~ इन्द्रेणी | Comet ~ धूमकेतु | Road ~ बाटो
Clothes dry fastest on a day that is... ~ लुगा कस्तो दिनमा छिटो सुक्छ? |t-shirt| Sunny and windy ~ घाम र हावा चलेको | Rainy ~ पानी परेको | Foggy ~ कुहिरो लागेको
Fog is a cloud that is... ~ कुहिरो भनेको कस्तो बादल हो? |fog| Near the ground ~ जमिन नजिकको | On the moon ~ चन्द्रमाको | Under the sea ~ समुद्रमुनिको
Fast river water after heavy rain is... ~ ठुलो वर्षापछिको खोला... |water-wave| Dangerous ~ खतरनाक हुन्छ | Good for bathing ~ नुहाउन राम्रो हुन्छ | Safe to cross ~ तर्न सुरक्षित हुन्छ`}),
wk('The earth and its soil ~ पृथ्वी र माटो','The top layer of soil, with rotten leaves, feeds plants. ~ कुहिएका पात मिसिएको माथिल्लो माटोले बिरुवालाई खाना दिन्छ।','globe-showing-asia-australia',{s:`
Which one is land? ~ जमिनको भाग कुन हो? | Hill ~ पहाड, Plain ~ मैदान, Valley ~ उपत्यका, Desert ~ मरुभूमि | It is a shape of the land. ~ यो जमिनको रूप हो।
Which one is water? ~ पानीको भाग कुन हो? | Lake ~ ताल, River ~ नदी, Sea ~ समुद्र, Pond ~ पोखरी | It is filled with water. ~ यसमा पानी हुन्छ।`,f:`
What shape is the earth? ~ पृथ्वी कस्तो आकारको छ? |globe-showing-asia-australia| Round like a ball ~ बलजस्तो गोलो | Flat like a plate ~ थालजस्तो चेप्टो | Like a box ~ बाकसजस्तो
Most of the earth is covered with... ~ पृथ्वीको धेरै भाग केले ढाकेको छ? |globe-showing-asia-australia| Water ~ पानीले | Houses ~ घरले | Sand ~ बालुवाले
Which soil is best for pots and bricks? ~ भाँडा र इँटा बनाउन कुन माटो राम्रो हुन्छ? |brick| Clay ~ चिम्टाइलो माटो | Sandy soil ~ बलौटे माटो | Stones ~ ढुङ्गा
Water passes fastest through... ~ पानी कुन माटोबाट छिटो छिर्छ? |droplet| Sandy soil ~ बलौटे माटो | Clay ~ चिम्टाइलो माटो | A plastic sheet ~ प्लास्टिक
Which animal makes soil soft and good? ~ माटो मलिलो बनाउने जीव कुन हो? |worm| Earthworm ~ गँड्यौला | Crow ~ काग | Goat ~ बाख्रा
Rotten leaves in the soil make it... ~ कुहिएका पातले माटोलाई... |fallen-leaf| Good for plants ~ मलिलो बनाउँछन् | Bad for plants ~ बिगार्छन् | Into gold ~ सुन बनाउँछन्
What holds the soil on a hill? ~ डाँडाको माटो केले समात्छ? |deciduous-tree| Roots of trees ~ रूखका जराले | Kites ~ चङ्गाले | Birds ~ चराले
Trees on a hill are cut down. Then there may be a... ~ डाँडाका रूख काटिए भने के आउन सक्छ? |mountain| Landslide ~ पहिरो | Rainbow ~ इन्द्रेणी | Festival ~ चाड`}),
back('Second term look back ~ दोस्रो त्रैमासिक दोहोर्‍याऔँ',12,21,'star'),
/* ---- third term ---- */
wk('News and messages ~ सूचना र सञ्चार','Letters, radio, television and phones carry messages. ~ चिठी, रेडियो, टेलिभिजन र फोनले खबर पुर्‍याउँछन्।','newspaper',{s:`
From which one do we hear only sound? ~ आवाज मात्र सुनिने साधन कुन हो? | Radio ~ रेडियो, Loudspeaker ~ माइक | It has no picture. ~ यसमा चित्र हुँदैन।
Which one do we read on paper? ~ कागजमा पढ्ने साधन कुन हो? | Newspaper ~ पत्रिका, Letter ~ चिठी, Magazine ~ म्यागेजिन | It is printed or written. ~ यो छापिएको वा लेखिएको हुन्छ।
Which one shows moving pictures? ~ चल्ने चित्र देखिने साधन कुन हो? | Television ~ टेलिभिजन, Computer ~ कम्प्युटर, Cinema screen ~ सिनेमाको पर्दा | We watch it. ~ यो हामी हेर्छौँ।`,f:`
The fastest way to talk to a far friend is... ~ टाढाको साथीसँग छिटो कुरा गर्न... |mobile-phone| Phone ~ फोन गर्छौँ | Letter ~ चिठी लेख्छौँ | Walking ~ हिँडेर जान्छौँ
Which number calls the police in Nepal? ~ नेपालमा प्रहरीलाई कुन नम्बरमा फोन गर्छौँ? |police-car| 100 | 500 | 12
Which number calls the fire brigade in Nepal? ~ नेपालमा दमकललाई कुन नम्बरमा फोन गर्छौँ? |fire-engine| 101 | 900 | 55
Which number calls an ambulance in Nepal? ~ नेपालमा एम्बुलेन्सलाई कुन नम्बरमा फोन गर्छौँ? |ambulance| 102 | 700 | 33
Online, someone asks for my address. I... ~ इन्टरनेटमा कसैले मेरो ठेगाना माग्यो। म... |laptop| Do not give it ~ दिन्नँ | Give it ~ दिन्छु | Send my key ~ साँचो पठाउँछु
Too much screen time hurts the... ~ धेरै बेर स्क्रिन हेर्दा के दुख्छ? |television| Eyes ~ आँखा | Nails ~ नङ | Hair ~ कपाल`}),
wk('Clever farm and home ideas ~ काम सजिलो पार्ने उपाय','Compost feeds plants. Biogas cooks food. ~ कम्पोस्टले बिरुवालाई मल दिन्छ। गोबर ग्यासले खाना पाक्छ।','potted-plant',{s:`
Which one can become compost? ~ कम्पोस्ट मल बन्ने कुन हो? | Vegetable peels ~ तरकारीका बोक्रा, Dry leaves ~ सुकेका पात, Cow dung ~ गोबर, Straw ~ पराल | It rots in the soil. ~ यो माटोमा कुहिन्छ।
Which one does not rot? ~ नकुहिने कुन हो? | Plastic bag ~ प्लास्टिकको झोला, Glass bottle ~ सिसाको बोतल, Tin can ~ टिनको बट्टा | It stays for many years. ~ यो धेरै वर्षसम्म रहन्छ।`,f:`
Compost is used to... ~ कम्पोस्ट मल के गर्न चाहिन्छ? |potted-plant| Help plants grow ~ बिरुवा बढाउन | Wash clothes ~ लुगा धुन | Paint a house ~ घर रङ्गाउन
Biogas is made from... ~ गोबर ग्यास केबाट बन्छ? |cow| Animal dung ~ जनावरको गोबरबाट | Salt ~ नुनबाट | Glass ~ सिसाबाट
Biogas is used for... ~ गोबर ग्यासले के गरिन्छ? |cooking| Cooking ~ खाना पकाइन्छ | Writing ~ लेखिन्छ | Sweeping ~ बढारिन्छ
A cold store keeps vegetables... ~ शीत भण्डारले तरकारीलाई... |snowflake| Fresh for longer ~ धेरै दिन ताजा राख्छ | Hot ~ तातो राख्छ | Dirty ~ फोहोर राख्छ
Where can we keep milk so it stays good? ~ दुध नबिग्रियोस् भनेर कहाँ राख्छौँ? |glass-of-milk| In a fridge ~ फ्रिजमा | In the sun ~ घाममा | In a shoe ~ जुत्तामा
People dry vegetables in the sun to... ~ तरकारी घाममा किन सुकाइन्छ? |sun| Keep them for long ~ धेरै दिन राख्न | Make them blue ~ निलो बनाउन | Feed the sun ~ सूर्यलाई दिन
Gundruk is made from... ~ गुन्द्रुक केबाट बन्छ? |leafy-green| Green leaves ~ सागबाट | Milk ~ दुधबाट | Meat ~ मासुबाट
A solar panel makes electricity from... ~ सोलारले बिजुली केबाट निकाल्छ? |sun| Sunlight ~ घामबाट | Rain ~ पानीबाट | Mud ~ हिलोबाट`}),
wk('Strong body, fair games ~ बलियो शरीर, असल खेल','Play for an hour a day and follow the rules. ~ दिनमा एक घण्टा खेल र नियम मान।','flexed-biceps',{s:`
Which one keeps me healthy? ~ मलाई स्वस्थ राख्ने कुन हो? | Playing outside ~ बाहिर खेल्नु, Sleeping early ~ बेलैमा सुत्नु, Sitting straight ~ सिधा बस्नु, Washing hands ~ हात धुनु | It is good for the body. ~ यो शरीरलाई राम्रो गर्छ।
Which one harms my body? ~ शरीरलाई हानि गर्ने कुन हो? | Smoking ~ चुरोट खानु, Drinking alcohol ~ रक्सी पिउनु, Chewing tobacco ~ सुर्ती खानु, Sleeping very late ~ धेरै अबेर सुत्नु | It makes us weak or ill. ~ यसले कमजोर वा बिरामी बनाउँछ।
Which game uses a ball? ~ बलले खेल्ने खेल कुन हो? | Volleyball ~ भलिबल, Football ~ फुटबल, Cricket ~ क्रिकेट | You need a ball. ~ यसमा बल चाहिन्छ।
Which game needs no ball? ~ बल नचाहिने खेल कुन हो? | Kabaddi ~ कबड्डी, Skipping ~ डोरी खेल्नु, Hide and seek ~ लुकामारी | It is played without a ball. ~ यो बल नभई खेलिन्छ।`,f:`
What is the national game of Nepal? ~ नेपालको राष्ट्रिय खेल कुन हो? |volleyball| Volleyball ~ भलिबल | Tennis ~ टेनिस | Chess ~ बुद्धिचाल
How many players play in one volleyball team? ~ भलिबलको एउटा टोलीमा कति जना खेल्छन्? |volleyball| 6 | 11 | 2
Standing on one leg trains... ~ एउटा खुट्टाले उभिँदा के राम्रो हुन्छ? |person-in-lotus-position| Balance ~ सन्तुलन | Singing ~ गायन | Reading ~ पढाइ
In drill, “Savdhan” means... ~ कवाजमा “सावधान” भनेपछि... || Stand straight and still ~ सिधा र स्थिर उभिने | Sit down ~ बस्ने | Run ~ दौडने
In drill, “Bishram” means... ~ कवाजमा “विश्राम” भनेपछि... || Stand easy ~ खुट्टा छुट्याएर सजिलै उभिने | Jump high ~ माथि उफ्रने | Shout ~ कराउने
We land from a jump with... ~ उफ्रेर ओर्लँदा... || Bent knees ~ घुँडा खुम्च्याउँछौँ | Stiff legs ~ खुट्टा कडा राख्छौँ | Hands on ears ~ कानमा हात राख्छौँ
The referee says we are out. We... ~ रेफ्रीले आउट भने। हामी... || Follow the rule ~ नियम मान्छौँ | Fight ~ झगडा गर्छौँ | Take the ball home ~ बल घर लैजान्छौँ
In winter we wear... ~ जाडोमा कस्ता लुगा लगाउँछौँ? |coat| Warm woollen clothes ~ न्यानो ऊनी लुगा | Thin cotton shirts ~ पातला सुती कमिज | Wet clothes ~ भिजेका लुगा
In summer we wear... ~ गर्मीमा कस्ता लुगा लगाउँछौँ? |t-shirt| Thin cotton clothes ~ पातला सुती लुगा | Thick wool ~ बाक्लो ऊनी लुगा | Two coats ~ दुई ओटा कोट
Smoking damages the... ~ चुरोटले कुन अङ्ग बिगार्छ? |lungs| Lungs ~ फोक्सो | Nails only ~ नङ मात्र | Shoes ~ जुत्ता
Someone smokes near you. You... ~ कोही तिमीनजिकै चुरोट खाँदै छ। तिमी... |no-smoking| Move away ~ टाढा जान्छौ | Breathe deeply ~ लामो सास तान्छौ | Ask for one ~ एउटा माग्छौ
We should sit to read with the book about... ~ पढ्दा किताब कति टाढा राख्छौँ? |open-book| 30 cm away ~ 30 सेन्टिमिटर | Touching the nose ~ नाकमै टाँसेर | 5 m away ~ 5 मिटर
We cut our nails... ~ नङ कति दिनमा काट्छौँ? || Every week ~ हरेक हप्ता | Once a year ~ वर्षमा एक पटक | Never ~ कहिल्यै काट्दैनौँ
After using the toilet we... ~ शौचालय गएपछि हामी... |toilet| Wash hands with soap ~ साबुनले हात धुन्छौँ | Eat at once ~ तुरुन्तै खान्छौँ | Go to sleep ~ सुत्छौँ`}),
wk('Water and safe food ~ पानी र सुरक्षित खाना','Eat fresh, covered and local food. ~ ताजा, छोपेको र स्थानीय खाना खाऊ।','green-salad',{s:`
Which food is safe to eat? ~ खान सुरक्षित खाना कुन हो? | Freshly cooked rice ~ भर्खर पाकेको भात, Washed fruit ~ धोएको फल, Covered dal ~ छोपेको दाल, Boiled egg ~ उसिनेको अन्डा | It is clean and fresh. ~ यो सफा र ताजा छ।
Which food is not safe? ~ असुरक्षित खाना कुन हो? | Food with flies on it ~ झिँगा बसेको खाना, Rotten fruit ~ कुहिएको फल, Bread with green spots ~ ढुसी परेको रोटी, Old smelly meat ~ गन्हाएको पुरानो मासु | It can make us ill. ~ यसले बिरामी बनाउँछ।`,f:`
How much water should I drink in a day? ~ दिनमा कति पानी पिउनुपर्छ? |droplet| About 6 to 8 glasses ~ करिब 6 देखि 8 गिलास | One spoon ~ एक चम्चा | None ~ पिउनुपर्दैन
Our body needs water to... ~ शरीरलाई पानी किन चाहिन्छ? |droplet| Work well and stay cool ~ राम्ररी चल्न र शीतल रहन | Turn blue ~ निलो हुन | Stop growing ~ बढ्न छोड्न
How do we make water safe? ~ पानी कसरी सुरक्षित बनाउँछौँ? |droplet| Boil it ~ उमालेर | Add mud ~ माटो हालेर | Shake it ~ हल्लाएर
Which drink is better for me? ~ मेरो लागि कुन पेय राम्रो हो? |glass-of-milk| Milk or water ~ दुध वा पानी | Fizzy drink ~ कोक जस्ता पेय | Alcohol ~ रक्सी
Local food is often... ~ स्थानीय खाना प्रायः... || Fresh and cheap ~ ताजा र सस्तो हुन्छ | Made of plastic ~ प्लास्टिकको हुन्छ | From another planet ~ अर्को ग्रहको हुन्छ
Before buying a packet of food we check the... ~ प्याकेटको खाना किन्नुअघि के हेर्छौँ? |calendar| Last date to use it ~ म्याद सकिने मिति | Colour of the shop ~ पसलको रङ | Age of the seller ~ पसलेको उमेर
Junk food every day can... ~ दिनदिनै जङ्क फुड खाँदा... |french-fries| Harm our health ~ स्वास्थ्य बिग्रन्छ | Clean our teeth ~ दाँत सफा हुन्छ | Make us clever ~ चलाख भइन्छ`}),
wk('Illness that spreads and does not ~ सर्ने र नसर्ने रोग','Germs spread some illnesses. Clean habits stop them. ~ केही रोग कीटाणुले सर्छन्। सरसफाइले रोक्छ।','microbe',{s:`
Which illness spreads from person to person? ~ एकबाट अर्कोमा सर्ने रोग कुन हो? | Common cold ~ रुघाखोकी, Measles ~ दादुरा, Tuberculosis ~ क्षयरोग, Chickenpox ~ ठेउला | Germs carry it. ~ यो कीटाणुबाट सर्छ।
Which illness does not spread to others? ~ अरूलाई नसर्ने रोग कुन हो? | Diabetes ~ मधुमेह, Asthma ~ दम, Heart disease ~ मुटुको रोग, High blood pressure ~ उच्च रक्तचाप | You cannot catch it from a friend. ~ यो साथीबाट सर्दैन।`,f:`
Which insect spreads dengue and malaria? ~ डेङ्गु र औलो सार्ने कीरा कुन हो? |mosquito| Mosquito ~ लामखुट्टे | Butterfly ~ पुतली | Ant ~ कमिला
How do we stop mosquitoes? ~ लामखुट्टेबाट कसरी जोगिन्छौँ? |mosquito| Use a net and empty still water ~ झुल लगाएर र जमेको पानी फालेर | Keep still water ~ पानी जमाएर | Open all windows at night ~ राति झ्याल खोलेर
When I cough, I cover my mouth with... ~ खोक्दा मुख केले छोप्छु? |sneezing-face| My elbow or a cloth ~ कुहिनो वा रुमालले | My friend’s hand ~ साथीको हातले | Nothing ~ केहीले पनि छोप्दिनँ
Dirty water can cause... ~ फोहोर पानीले के हुन्छ? |droplet| Diarrhoea ~ झाडापखाला | Good sleep ~ राम्रो निद्रा | Long hair ~ लामो कपाल
For diarrhoea we drink... ~ झाडापखाला लाग्दा के पिउँछौँ? || Jeevan Jal ~ जीवनजल | Cold cola ~ चिसो कोक | Nothing ~ केही पिउँदैनौँ
A vaccine is given to... ~ खोप किन लगाइन्छ? |syringe| Prevent illness ~ रोग लाग्न नदिन | Make us cry ~ रुवाउन | Change our name ~ नाम फेर्न
A friend has diabetes. We... ~ साथीलाई मधुमेह छ। हामी... || Play together as usual ~ सधैँझैँ सँगै खेल्छौँ | Stay far away ~ टाढा बस्छौँ | Do not talk ~ बोल्दैनौँ`}),
wk('First aid and health services ~ प्राथमिक उपचार र स्वास्थ्य सेवा','Stay calm, tell a grown-up, keep the wound clean. ~ नआत्तिऊ, ठुलालाई भन, घाउ सफा राख।','adhesive-bandage',{f:`
What do we do first for a small burn? ~ सानो पोलाइमा पहिले के गर्छौँ? |fire| Cool it under water ~ चिसो पानीमा राख्छौँ | Put toothpaste ~ मञ्जन लगाउँछौँ | Rub it ~ रगड्छौँ
A small cut is bleeding. We... ~ सानो घाउबाट रगत आयो। हामी... |drop-of-blood| Press with a clean cloth ~ सफा कपडाले थिच्छौँ | Put mud ~ माटो लगाउँछौँ | Leave it dirty ~ फोहोरै छोड्छौँ
A dog bites a child. We... ~ कुकुरले बच्चालाई टोक्यो। हामी... |dog| Wash 15 minutes and go to hospital ~ 15 मिनेट धोएर अस्पताल जान्छौँ | Do nothing ~ केही गर्दैनौँ | Tie it with a dirty rope ~ फोहोर डोरीले बाँध्छौँ
A snake bites someone. We... ~ कसैलाई सर्पले टोक्यो। हामी... |snake| Keep them still and go to hospital ~ नचलाई अस्पताल लैजान्छौँ | Make them run ~ दौडाउँछौँ | Cut the skin ~ छाला काट्छौँ
My nose is bleeding. I... ~ मेरो नाथ्री फुट्यो। म... |nose| Sit, lean forward and pinch ~ बसेर अगाडि झुक्छु र नाक थिच्छु | Lie down flat ~ उत्तानो सुत्छु | Run around ~ दौडन्छु
What is in a first aid box? ~ प्राथमिक उपचार बाकसमा के हुन्छ? |adhesive-bandage| Bandage and clean cotton ~ पट्टी र सफा कपास | Toys ~ खेलौना | Sweets ~ मिठाई
A bone may be broken. We... ~ हाड भाँचिएको हुन सक्छ। हामी... |bone| Keep it still ~ नचलाई राख्छौँ | Pull it ~ तान्छौँ | Jump on it ~ त्यसमाथि उफ्रन्छौँ
Where do we get vaccines? ~ खोप कहाँ लगाइन्छ? |syringe| Health post ~ स्वास्थ्य चौकीमा | Cinema ~ सिनेमा घरमा | Bus park ~ बसपार्कमा
Who gives us the right medicine? ~ ठिक औषधी कसले दिन्छ? |pill| Doctor or health worker ~ डाक्टर वा स्वास्थ्यकर्मीले | A friend ~ साथीले | A stranger ~ अपरिचितले
We find pills on the floor. We... ~ भुइँमा औषधी भेटियो। हामी... |pill| Give them to a grown-up ~ ठुलालाई दिन्छौँ | Eat them ~ खान्छौँ | Give them to a baby ~ शिशुलाई दिन्छौँ
Someone gets an electric shock. We first... ~ कसैलाई करेन्ट लाग्यो। पहिले... |high-voltage| Switch off the power ~ बिजुली बन्द गर्ने | Touch the person ~ मान्छेलाई छुने | Pour water ~ पानी हाल्ने
Clothes are on fire. We... ~ लुगामा आगो लाग्यो। हामी... |fire| Stop, drop and roll ~ रोकिएर भुइँमा लडीबुडी गर्छौँ | Run fast ~ छिटो दौडन्छौँ | Wave our arms ~ हात हल्लाउँछौँ
In an earthquake at school we... ~ विद्यालयमा भूकम्प आयो। हामी... |school| Get under a strong desk ~ बलियो डेस्कमुनि बस्छौँ | Push on the stairs ~ भर्‍याङमा धकेल्छौँ | Stand by the glass ~ सिसानजिक उभिन्छौँ
Thorn in the foot. Best to... ~ खुट्टामा काँडा बिझ्यो। के गर्ने? |foot| Ask a grown-up to take it out ~ ठुलालाई निकाल्न भन्ने | Walk more ~ झन् हिँड्ने | Forget it ~ बिर्सने
Which number calls an ambulance? ~ एम्बुलेन्सको नम्बर कति हो? |ambulance| 102 | 300 | 45`}),
wk('Saving nature ~ प्रकृति जोगाऔँ','Plant trees, save water and use things again. ~ रूख रोप, पानी जोगाऊ र सामान फेरि चलाऊ।','deciduous-tree',{s:`
Which one saves nature? ~ प्रकृति जोगाउने काम कुन हो? | Planting trees ~ रूख रोप्नु, Closing the tap ~ धारो बन्द गर्नु, Using a cloth bag ~ कपडाको झोला चलाउनु, Walking to school ~ हिँडेर विद्यालय जानु | It keeps nature healthy. ~ यसले प्रकृति जोगिन्छ।
Which one harms nature? ~ प्रकृति बिगार्ने काम कुन हो? | Burning plastic ~ प्लास्टिक जलाउनु, Killing wild animals ~ जङ्गली जनावर मार्नु, Throwing rubbish in a river ~ खोलामा फोहोर फाल्नु, Setting fire to a forest ~ जङ्गलमा आगो लगाउनु | It hurts plants, animals and us. ~ यसले बिरुवा, जनावर र हामीलाई हानि गर्छ।`,f:`
Which one is a natural resource? ~ प्राकृतिक स्रोत कुन हो? |deciduous-tree| Forest ~ वन | Television ~ टेलिभिजन | Shoe ~ जुत्ता
Which park protects tigers and rhinos? ~ बाघ र गैँडा जोगाउने निकुञ्ज कुन हो? |rhinoceros| Chitwan National Park ~ चितवन राष्ट्रिय निकुञ्ज | Ratna Park ~ रत्नपार्क | A bus park ~ बसपार्क
Old exercise books can be... ~ पुराना कापी... |notebook| Used again ~ फेरि प्रयोग गर्न सकिन्छ | Burned in class ~ कक्षामा जलाउनुपर्छ | Thrown in a river ~ खोलामा फाल्नुपर्छ
While brushing teeth, the tap should be... ~ दाँत माझ्दा धारो... |toothbrush| Closed ~ बन्द गर्नुपर्छ | Open all the time ~ खुलै राख्नुपर्छ | Broken ~ भाँच्नुपर्छ
What happens to a fish if a river is dirty? ~ खोला फोहोर भए माछालाई के हुन्छ? |fish| It gets sick or dies ~ बिरामी हुन्छ वा मर्छ | It flies ~ उड्छ | It is happy ~ खुसी हुन्छ
A forest cared for by the village is a... ~ गाउँले मिलेर जोगाएको वनलाई के भन्छौँ? |evergreen-tree| Community forest ~ सामुदायिक वन | Desert ~ मरुभूमि | Market ~ बजार`}),
wk('Heroes of Nepal ~ नेपालका विभूति','They worked for the country and its people. ~ उहाँहरूले देश र जनताका लागि काम गर्नुभयो।','trophy',{f:`
Who was born in Lumbini and taught peace? ~ लुम्बिनीमा जन्मेर शान्ति सिकाउने को हुन्? |lotus| Gautam Buddha ~ गौतम बुद्ध | Araniko ~ अरनिको | Bhanubhakta ~ भानुभक्त
Who was the first Nepali woman on Mount Everest? ~ सगरमाथा चढ्ने पहिलो नेपाली महिला को हुन्? |mountain| Pasang Lhamu Sherpa ~ पासाङ ल्हामु शेर्पा | Bhrikuti ~ भृकुटी | Sita ~ सीता
Who built beautiful buildings in China? ~ चीनमा सुन्दर भवन बनाउने को हुन्? || Araniko ~ अरनिको | Tenzing ~ तेन्जिङ | Janak ~ जनक
Who wrote the Ramayana in Nepali? ~ रामायण नेपालीमा लेख्ने को हुन्? |open-book| Bhanubhakta Acharya ~ भानुभक्त आचार्य | Araniko ~ अरनिको | Amar Singh Thapa ~ अमरसिंह थापा
Who joined small kingdoms into Nepal? ~ साना राज्य जोडेर नेपाल बनाउने राजा को हुन्? |crown| Prithvi Narayan Shah ~ पृथ्वीनारायण शाह | Araniko ~ अरनिको | Buddha ~ बुद्ध
Which hero fought bravely at Nalapani? ~ नालापानीमा वीरतापूर्वक लड्ने को हुन्? || Balbhadra Kunwar ~ बलभद्र कुँवर | Bhanubhakta ~ भानुभक्त | Araniko ~ अरनिको
Which princess took Buddhism to Tibet? ~ तिब्बतमा बुद्ध धर्म पुर्‍याउने राजकुमारी को हुन्? |crown| Bhrikuti ~ भृकुटी | Pasang Lhamu ~ पासाङ ल्हामु | Durga ~ दुर्गा
Who is the great poet of Muna Madan? ~ मुनामदन लेख्ने महाकवि को हुन्? |open-book| Laxmi Prasad Devkota ~ लक्ष्मीप्रसाद देवकोटा | Balbhadra ~ बलभद्र | Tenzing ~ तेन्जिङ
Who climbed Everest first, with Hillary, in 1953? ~ सन् 1953 मा हिलारीसँग सगरमाथा पहिलो पटक चढ्ने को हुन्? |mountain| Tenzing Sherpa ~ तेन्जिङ शेर्पा | Araniko ~ अरनिको | Devkota ~ देवकोटा
Which king of Mithila was the father of Sita? ~ सीताका बुबा मिथिलाका राजा को हुन्? |crown| Janak ~ जनक | Buddha ~ बुद्ध | Araniko ~ अरनिको
A person who helps their village is a... ~ गाउँका लागि काम गर्ने मान्छे... || Local hero ~ स्थानीय आदर्श व्यक्ति हुन् | Thief ~ चोर हुन् | Stranger ~ अपरिचित हुन्
How can I be a hero today? ~ म आज कसरी असल बन्न सक्छु? |handshake| Help someone ~ कसैलाई सघाएर | Break a toy ~ खेलौना भाँचेर | Tell a lie ~ झुटो बोलेर
Our national anthem begins with... ~ हाम्रो राष्ट्रिय गान कसरी सुरु हुन्छ? |musical-notes| Sayaun thunga ~ सयौँ थुङ्गा | Resham firiri ~ रेसम फिरिरी | Happy birthday ~ जन्मदिनको शुभकामना
When the anthem plays, we... ~ राष्ट्रिय गान बज्दा हामी... |flag-nepal| Stand up straight ~ सिधा उभिन्छौँ | Run ~ दौडन्छौँ | Eat ~ खान्छौँ
How many corners does the flag of Nepal have? ~ नेपालको झन्डामा कति कुना छन्? |flag-nepal| 5 | 4 | 3`}),
wk('Work, local goods and saving ~ काम, स्थानीय सामान र बचत','Every job is good. Buy local and save a little. ~ सबै काम राम्रो हो। स्थानीय सामान किन र अलि अलि बचाऊ।','money-bag',{s:`
Which one is a handicraft of Nepal? ~ नेपालको हस्तकला कुन हो? | Dhaka cloth ~ ढाका कपडा, Doko basket ~ डोको, Pashmina shawl ~ पस्मिना, Clay pot ~ माटाको भाँडो | People here make it. ~ यो यहीँका मान्छेले बनाउँछन्।
Which one is a need? ~ नभई नहुने कुरा कुन हो? | Food ~ खाना, Clean water ~ सफा पानी, A home ~ घर, Medicine when ill ~ बिरामी हुँदा औषधी | We cannot live well without it. ~ यो नभई बाँच्न गाह्रो हुन्छ।
Which one is a want? ~ रहर मात्र हो भन्ने कुरा कुन हो? | A new toy ~ नयाँ खेलौना, Ice cream ~ आइसक्रिम, A video game ~ भिडियो गेम | It is nice but we can wait. ~ यो नभए पनि हुन्छ।`,f:`
Ilam is famous for... ~ इलाम केका लागि प्रसिद्ध छ? |teacup-without-handle| Tea ~ चियाका लागि | Fish ~ माछाका लागि | Rhinos ~ गैँडाका लागि
Mustang and Jumla are famous for... ~ मुस्ताङ र जुम्ला केका लागि प्रसिद्ध छन्? |red-apple| Apples ~ स्याउका लागि | Bananas ~ केराका लागि | Coconuts ~ नरिवलका लागि
Palpa is famous for... ~ पाल्पा केका लागि प्रसिद्ध छ? || Dhaka cloth ~ ढाका कपडाका लागि | Tea ~ चियाका लागि | Ice ~ बरफका लागि
I save Rs. 10 each day for 7 days. I have... ~ म दिनको रु. 10 बचाउँछु। 7 दिनमा कति हुन्छ? |money-bag| Rs. 70 ~ रु. 70 | Rs. 17 ~ रु. 17 | Rs. 10 ~ रु. 10 | ! 10 × 7 = 70
Where is money kept safely? ~ पैसा सुरक्षित कहाँ राखिन्छ? |bank| Bank ~ बैङ्कमा | Road ~ बाटोमा | Tree ~ रूखमा
Buying local goods helps... ~ स्थानीय सामान किन्दा कसलाई फाइदा हुन्छ? || People near us ~ वरपरका मान्छेलाई | Nobody ~ कसैलाई हुँदैन | Only aliens ~ अर्को ग्रहकालाई`}),
wk('Colour, clay, song and dance ~ रङ, माटो, गीत र नाच','Red and yellow make orange. ~ रातो र पहेँलो मिलाउँदा सुन्तला रङ बन्छ।','artist-palette',{s:`
Which one is a musical instrument? ~ बाजा कुन हो? | Madal ~ मादल, Sarangi ~ सारङ्गी, Flute ~ बाँसुरी, Damaha ~ दमाहा | It makes music. ~ यसले सङ्गीत निकाल्छ।
Which one is a dance of Nepal? ~ नेपालको नाच कुन हो? | Maruni ~ मारुनी, Sakela ~ साकेला, Lakhe ~ लाखे, Jhijhiya ~ झिझिया | People in Nepal dance it. ~ यो नेपालका मान्छे नाच्छन्।
Which one do we use for drawing and painting? ~ चित्र बनाउन चाहिने सामान कुन हो? | Brush ~ ब्रुस, Crayon ~ मैन रङ, Paper ~ कागज | An artist uses it. ~ यो कलाकारले चलाउँछन्।`,f:`
Red and yellow make... ~ रातो र पहेँलो मिलाउँदा... |artist-palette| Orange ~ सुन्तला रङ | Green ~ हरियो | Blue ~ निलो
Blue and yellow make... ~ निलो र पहेँलो मिलाउँदा... |artist-palette| Green ~ हरियो | Orange ~ सुन्तला रङ | Red ~ रातो
Red and blue make... ~ रातो र निलो मिलाउँदा... |artist-palette| Purple ~ बैजनी | Yellow ~ पहेँलो | Green ~ हरियो
Sticking bits of paper to make a picture is... ~ कागजका टुक्रा टाँसेर बनाएको चित्रलाई के भन्छौँ? || Collage ~ कोलाज | Dance ~ नाच | Song ~ गीत
To print with a leaf, we first put... on it. ~ पातको छापा बनाउन पहिले पातमा के लगाउँछौँ? |leaf-fluttering-in-wind| Colour ~ रङ | Sugar ~ चिनी | Ice ~ बरफ
Clay must be ___ before we shape it. ~ माटाको आकार बनाउन माटो कस्तो हुनुपर्छ? |amphora| Soft and wet ~ नरम र ओसिलो | Hard and dry ~ कडा र सुक्खा | Frozen ~ जमेको
Clapping in time to a song keeps the... ~ गीतसँग ताली बजाउँदा के मिल्छ? |clapping-hands| Rhythm ~ ताल | Colour ~ रङ | Taste ~ स्वाद`})
];
}
