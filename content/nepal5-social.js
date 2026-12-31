/* NEPAL CLASS 5 SOCIAL STUDIES AND HUMAN VALUES, a whole school year: 32 weeks, five lessons in every week.
   Follows the seven units of Nepal's Class 5 book. Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(105,'social'), {R,pick,shuf} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:h});

COURSE[105].social = [
/* ---- first term ---- */
wk('Working together in the community ~ सामुदायिक काम','Many hands make the work light. ~ धेरै हात मिले काम हलुका हुन्छ।','handshake',{s:`
Which one is community work? ~ सामुदायिक काम कुन हो? | Repairing the village road ~ गाउँको बाटो मर्मत, Cleaning the public tap ~ सार्वजनिक धारा सफाइ, Planting trees by the river ~ नदी किनारमा रूख रोप्नु | Everyone gains from it. ~ यसबाट सबैलाई फाइदा हुन्छ।
Which one is your own personal work? ~ व्यक्तिगत काम कुन हो? | Brushing your teeth ~ दाँत माझ्नु, Doing your homework ~ गृहकार्य गर्नु, Tidying your bag ~ झोला मिलाउनु | You do it for yourself. ~ यो आफ्नै लागि गरिन्छ।`,f:`
Neighbours take turns to work in each other’s fields. This is... ~ छिमेकीले पालैपालो एकअर्काको खेतमा काम गर्नु के हो? |sheaf-of-rice| Parma ~ पर्म | Tihar ~ तिहार | Tax ~ कर
In which old custom do people save and borrow together? ~ मिलेर रकम जम्मा गरी पालैपालो लिने चलन कुन हो? |money-bag| Dhikur ~ ढिकुर | Dashain ~ दसैँ | Doli ~ डोली
Which Newar group works for the community? ~ नेवार समुदायको सामाजिक संस्था कुन हो? || Guthi ~ गुठी | Bank ~ बैंक | Cinema ~ चलचित्र घर
Free work given for everyone’s good is... ~ सबैको भलाइका लागि निःशुल्क दिने श्रम के हो? || Volunteering ~ स्वयंसेवा | Selling ~ बिक्री | Betting ~ बाजी
Before starting community work, people should... ~ सामुदायिक काम सुरु गर्नुअघि के गर्ने? || Meet and plan ~ भेला भई योजना बनाउने | Argue ~ झगडा गर्ने | Go home ~ घर जाने
Who looks after a community forest? ~ सामुदायिक वनको हेरचाह कसले गर्छ? |evergreen-tree| The user group ~ उपभोक्ता समूहले | A foreign king ~ विदेशी राजाले | No one ~ कसैले पनि होइन`}),
wk('Good relationships ~ सामाजिक सम्बन्ध','Listen, share, respect. ~ सुन, बाँड, सम्मान गर।','people-hugging',{f:`
A new family moves in next door. What do you do? ~ छिमेकमा नयाँ परिवार आयो। के गर्ने? |house| Say hello and help ~ बोलाएर मद्दत गर्ने | Hide ~ लुक्ने | Laugh at them ~ हाँसोमा उडाउने
A neighbour is ill. What helps most? ~ छिमेकी बिरामी छन्। सबैभन्दा ठुलो मद्दत के हो? || Visit and offer help ~ भेटेर सघाउनु | Play loud music ~ ठुलो आवाजमा गीत बजाउनु | Ignore them ~ वास्ता नगर्नु
Your friend prays in a different way. You... ~ साथीले फरक तरिकाले पूजा गर्छन्। तिमी के गर्छौ? |folded-hands| Respect it ~ सम्मान गर्छु | Stop them ~ रोक्छु | Tease them ~ जिस्क्याउँछु
An elder is talking. What do you do? ~ ठुलो मान्छे बोल्दै हुनुहुन्छ। के गर्ने? || Listen, then speak ~ सुनेर अनि बोल्ने | Shout over them ~ बिचमा कराउने | Walk off ~ हिँड्ने
You broke a neighbour’s flower pot. You should... ~ छिमेकीको गमला फुटायौ। के गर्नुपर्छ? |potted-plant| Say sorry and fix it ~ माफी मागेर मिलाउने | Run away ~ भाग्ने | Blame a friend ~ साथीलाई दोष दिने
A friend uses a wheelchair. In a game you... ~ साथी ह्विलचेयर चलाउँछन्। खेलमा के गर्ने? |manual-wheelchair| Change the game so all can play ~ सबै खेल्न मिल्ने बनाउने | Leave them out ~ नखेलाउने | Stop playing ~ खेल्नै छोड्ने
What do we call treating everyone fairly? ~ सबैलाई बराबर व्यवहार गर्नु के हो? |balance-scale| Equality ~ समानता | Anger ~ रिस | Greed ~ लोभ
Someone is kept from a tap because of caste. This is... ~ जातका कारण धारा छुन नदिनु के हो? || A crime ~ अपराध | A good custom ~ राम्रो चलन | A game ~ खेल
Girls and boys should get... ~ छोरा र छोरीले के पाउनुपर्छ? || The same chances ~ बराबर अवसर | Different rights ~ फरक अधिकार | No school ~ विद्यालय नजाने
What keeps a promise strong? ~ विश्वास केले बलियो हुन्छ? |handshake| Doing what you said ~ भनेको कुरा पूरा गरेर | Forgetting it ~ बिर्सेर | Lying ~ झुट बोलेर
Which word starts a kind request? ~ नम्र अनुरोध कसरी गर्ने? || Please ~ कृपया | Hurry ~ छिटो गर | Never ~ कहिल्यै होइन
A friend tells you a small worry. You should... ~ साथीले आफ्नो चिन्ता सुनायो। के गर्ने? || Listen kindly ~ ध्यान दिएर सुन्ने | Tell the whole class ~ कक्षाभरि सुनाउने | Laugh ~ हाँस्ने`}),
wk('Farming and self-employment ~ कृषि र स्वरोजगार','Self-employed people run their own work. ~ स्वरोजगार व्यक्तिले आफ्नै काम चलाउँछन्।','farmer',{s:`
Which one is a cash crop? ~ नगदे बाली कुन हो? | Tea ~ चिया, Cardamom ~ अलैँची, Sugar cane ~ उखु, Jute ~ सनपाट | It is grown to sell. ~ यो बेच्न लगाइन्छ।
Which one is a food crop? ~ खाद्यान्न बाली कुन हो? | Rice ~ धान, Maize ~ मकै, Wheat ~ गहुँ, Millet ~ कोदो | It is our main food. ~ यो हाम्रो मुख्य खाना हो।
Which one is self-employment? ~ स्वरोजगार कुन हो? | Running a tailoring shop ~ आफ्नै सिलाइ पसल, Keeping bees ~ मौरीपालन, Raising goats ~ बाख्रापालन | You are your own boss. ~ आफ्नो काम आफैँ चलाइन्छ।`,f:`
Which district is famous for tea? ~ चियाका लागि प्रसिद्ध जिल्ला कुन हो? |teacup-without-handle| Ilam ~ इलाम | Mustang ~ मुस्ताङ | Banke ~ बाँके
Which district is famous for apples? ~ स्याउका लागि प्रसिद्ध जिल्ला कुन हो? |red-apple| Mustang ~ मुस्ताङ | Jhapa ~ झापा | Siraha ~ सिराहा
What helps a dry field? ~ सुक्खा खेतलाई के चाहिन्छ? || Irrigation ~ सिँचाइ | Snow ~ हिउँ | Smoke ~ धुवाँ
Which fertiliser is good for the soil for years? ~ माटोलाई लामो समय राम्रो गर्ने मल कुन हो? || Compost ~ कम्पोस्ट मल | Plastic ~ प्लास्टिक | Salt ~ नुन`}),
wk('Industry and trade ~ उद्योग र व्यापार','Industry makes. Trade buys and sells. ~ उद्योगले बनाउँछ। व्यापारले किनबेच गर्छ।','factory',{s:`
Which one is a cottage industry? ~ घरेलु उद्योग कुन हो? | Making a doko ~ डोको बुन्नु, Weaving Dhaka cloth ~ ढाका बुन्नु, Making incense ~ अगरबत्ती बनाउनु | It is done at home with few tools. ~ यो घरमै थोरै साधनले गरिन्छ।
Which one is a large industry? ~ ठुलो उद्योग कुन हो? | Cement factory ~ सिमेन्ट कारखाना, Steel mill ~ स्टिल कारखाना, Sugar mill ~ चिनी मिल | It needs big machines and many workers. ~ यसलाई ठुला यन्त्र र धेरै कामदार चाहिन्छ।`,f:`
Selling goods to another country is... ~ अर्को देशमा सामान बेच्नु के हो? |airplane| Export ~ निर्यात | Import ~ आयात | Rent ~ भाडा
Buying goods from another country is... ~ अर्को देशबाट सामान किन्नु के हो? |delivery-truck| Import ~ आयात | Export ~ निर्यात | Loan ~ ऋण
Which one does Nepal export? ~ नेपालले निर्यात गर्ने वस्तु कुन हो? || Carpets ~ गलैँचा | Petrol ~ पेट्रोल | Aeroplanes ~ हवाईजहाज
Which one does Nepal import? ~ नेपालले आयात गर्ने वस्तु कुन हो? |fuel-pump| Petrol ~ पेट्रोल | Cardamom ~ अलैँची | Pashmina ~ पस्मिना
A shopkeeper buys for 80 and sells for 100. The extra 20 is... ~ 80 मा किनेर 100 मा बेच्दा बढी 20 के हो? || Profit ~ नाफा | Loss ~ घाटा | Tax ~ कर
What should you ask for when you buy? ~ सामान किन्दा के माग्नुपर्छ? |receipt| A bill ~ बिल | A song ~ गीत | A photo ~ फोटो
What do you check on a food packet? ~ खानाको प्याकेटमा के हेर्ने? || Expiry date ~ म्याद सकिने मिति | The colour only ~ रङ मात्र | The smell of ink ~ मसीको गन्ध`}),
wk('Beliefs and practices ~ परम्परागत विश्वास र चलन','Keep the good customs. Leave the harmful ones. ~ राम्रो चलन जोगाऊ, हानिकारक छोड।','diya-lamp',{s:`
Which custom is good to keep? ~ जोगाउनुपर्ने राम्रो चलन कुन हो? | Respecting elders ~ ठुलाको आदर, Looking after old wells ~ पुराना इनारको संरक्षण, Welcoming guests ~ पाहुनाको सत्कार | It helps people live well together. ~ यसले मिलेर बस्न मद्दत गर्छ।
Which custom is harmful? ~ हटाउनुपर्ने हानिकारक चलन कुन हो? | Child marriage ~ बालविवाह, Dowry ~ दाइजो प्रथा, Chhaupadi ~ छाउपडी, Untouchability ~ छुवाछुत | It hurts people and is against the law. ~ यसले मानिसलाई दुःख दिन्छ र कानुनविरुद्ध छ।`,f:`
What is the legal age to marry in Nepal? ~ नेपालमा विवाह गर्न कानुनी उमेर कति हो? || 20 years ~ 20 वर्ष | 12 years ~ 12 वर्ष | 15 years ~ 15 वर्ष
Someone is very ill. Where should they go first? ~ कोही सिकिस्त बिरामी छ। पहिले कहाँ लैजाने? |hospital| Hospital ~ अस्पताल | Only a shaman ~ धामीकहाँ मात्र | The market ~ बजार
Calling a woman a witch and hurting her is... ~ बोक्सी भनेर महिलालाई दुःख दिनु के हो? || A crime ~ अपराध | A joke ~ ठट्टा | A custom to keep ~ जोगाउने चलन
You hear about a child marriage. Who can you call? ~ बालविवाह हुन लागेको थाहा भयो। कहाँ फोन गर्ने? |telephone-receiver| Child helpline 1098 ~ बाल हेल्पलाइन 1098 | Fire 101 ~ दमकल 101 | A shop ~ पसल
How can we test if a belief is true? ~ कुनै विश्वास साँचो हो कि होइन कसरी जाँच्ने? || Look for proof ~ प्रमाण खोजेर | Say it loudly ~ ठुलो स्वरले भनेर | Guess ~ अड्कल गरेर`}),
wk('Languages and dress ~ भाषा र भेषभुषा','Nepal has more than 120 languages. ~ नेपालमा 120 भन्दा बढी भाषा छन्।','sari',{m:[()=>{const M=[['Tharu','थारू',['the Terai','तराई']],['Sherpa','शेर्पा',['Solukhumbu','सोलुखुम्बु']],['Thakali','थकाली',['Mustang','मुस्ताङ']],['Newar','नेवार',['Kathmandu Valley','काठमाडौँ उपत्यका']],['Limbu','लिम्बू',['the eastern hills','पूर्वी पहाड']]],[a,x,y]=shuf(M);return q([`Where is the old home of the ${a[0]} people?`,`${a[1]} समुदायको पुरानो थलो कहाँ हो?`],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]])}],f:`
Which script is used to write Nepali? ~ नेपाली भाषा कुन लिपिमा लेखिन्छ? || Devanagari ~ देवनागरी | Roman ~ रोमन | Arabic ~ अरबी
Which language is spoken by the most people in Nepal? ~ नेपालमा सबैभन्दा धेरै बोलिने भाषा कुन हो? || Nepali ~ नेपाली | Maithili ~ मैथिली | Sherpa ~ शेर्पा
Which language is second in Nepal? ~ नेपालमा धेरै बोलिने दोस्रो भाषा कुन हो? || Maithili ~ मैथिली | Newari ~ नेपाल भाषा | Limbu ~ लिम्बू
Which dress has a black sari with a red border? ~ रातो किनार भएको कालो सारी कुन हो? |sari| Haku patasi ~ हाकु पटासी | Bakkhu ~ बक्खु | Daura ~ दौरा
Which warm dress do Sherpa people wear? ~ शेर्पा समुदायको न्यानो पोसाक कुन हो? || Bakkhu ~ बक्खु | Dhoti ~ धोती | Gamchha ~ गम्छा
What is your mother tongue? ~ मातृभाषा भनेको के हो? || The first language at home ~ घरमा पहिले सिकेको भाषा | A foreign language ~ विदेशी भाषा | A song ~ गीत
How can a small language be saved? ~ लोप हुन लागेको भाषा कसरी जोगाउने? || Speak and write it ~ बोलेर र लेखेर | Forget it ~ बिर्सेर | Laugh at it ~ हाँसेर
Palpa is famous for Dhaka cloth used to make... ~ पाल्पाको ढाका कपडाबाट के बन्छ? || Topi ~ टोपी | Tyres ~ टायर | Bricks ~ इँटा`}),
wk('Festivals and processions ~ चाडपर्व र जात्रा','Every jatra brings people together. ~ जात्राले मानिसलाई जोड्छ।','party-popper',{f:`
In which festival is the living goddess Kumari’s chariot pulled? ~ कुमारीको रथ तानिने जात्रा कुन हो? || Indra Jatra ~ इन्द्रजात्रा | Holi ~ होली | Teej ~ तीज
Which jatra is famous in Bhaktapur at new year? ~ नयाँ वर्षमा भक्तपुरमा मनाइने जात्रा कुन हो? || Bisket Jatra ~ बिस्केट जात्रा | Gai Jatra ~ गाईजात्रा | Ghode Jatra ~ घोडेजात्रा
Which jatra remembers those who died in the year? ~ वर्षभरि दिवङ्गत भएकाको सम्झनामा मनाइने जात्रा कुन हो? |cow| Gai Jatra ~ गाईजात्रा | Rato Machhindranath ~ रातो मच्छिन्द्रनाथ | Holi ~ होली
Where is Ghode Jatra held? ~ घोडेजात्रा कहाँ हुन्छ? |horse| Tundikhel ~ टुँडिखेल | Lumbini ~ लुम्बिनी | Janakpur ~ जनकपुर
Which jatra pulls a tall chariot in Patan? ~ पाटनमा अग्लो रथ तानिने जात्रा कुन हो? || Rato Machhindranath ~ रातो मच्छिन्द्रनाथ | Bisket Jatra ~ बिस्केट जात्रा | Sama Chakeva ~ सामा चकेवा
In which festival do people worship the setting sun? ~ अस्ताउँदो सूर्यलाई अर्घ दिने पर्व कुन हो? |sun| Chhath ~ छठ | Tihar ~ तिहार | Losar ~ ल्होसार
Which festival do Kirati people celebrate? ~ किराँती समुदायले मनाउने पर्व कुन हो? || Udhauli and Ubhauli ~ उधौली र उभौली | Eid ~ इद | Christmas ~ क्रिसमस
Which is a big festival of Tharu people in winter? ~ थारू समुदायको माघमा मनाइने पर्व कुन हो? || Maghi ~ माघी | Teej ~ तीज | Indra Jatra ~ इन्द्रजात्रा
Which festival do Muslims celebrate after a month of fasting? ~ एक महिना रोजा बसेपछि मुस्लिमले मनाउने पर्व कुन हो? |crescent-moon| Eid ~ इद | Holi ~ होली | Losar ~ ल्होसार
Which festival is new year for Tamang and Sherpa people? ~ तामाङ र शेर्पा समुदायको नयाँ वर्ष कुन हो? || Losar ~ ल्होसार | Chhath ~ छठ | Dashain ~ दसैँ
On which day of Tihar do sisters put tika on brothers? ~ तिहारमा दिदीबहिनीले टीका कुन दिन लगाइदिन्छन्? |diya-lamp| Bhai Tika ~ भाइटीका | Kag Tihar ~ काग तिहार | Laxmi Puja ~ लक्ष्मीपूजा
After a big procession, what should we do? ~ ठुलो जात्रापछि के गर्नुपर्छ? |wastebasket| Clean the street ~ बाटो सफा गर्ने | Leave the litter ~ फोहोर छाड्ने | Break the rest houses ~ पाटी भत्काउने`}),
wk('People who inspire us ~ प्रेरणादायी व्यक्ति','Small steps every day lead to big work. ~ दिनदिनैको सानो काम ठुलो बन्छ।','sports-medal',{m:[()=>{const M=[['Mahabir Pun','महावीर पुन',['Wireless internet for villages','गाउँमा तारविनाको इन्टरनेट']],['Anuradha Koirala','अनुराधा कोइराला',['Saving girls from trafficking','चेलीबेटी बेचबिखन रोक्ने काम']],['Sanduk Ruit','सन्दुक रुइत',['Curing blindness','आँखाको उपचार']],['Pasang Lhamu Sherpa','पासाङ ल्हामु शेर्पा',['First Nepali woman on Everest','सगरमाथा चढ्ने पहिलो नेपाली महिला']],['Pushpa Basnet','पुष्पा बस्नेत',['Homes for children of prisoners','कैदीका बालबालिकाको घर']],['Narayan Gopal','नारायण गोपाल',['Singing','गायन']]],[a,x,y]=shuf(M);return q([`What is ${a[0]} known for?`,`${a[1]} केका लागि चिनिन्छन्?`],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0].toLowerCase()}.`.replace('everest','Everest').replace('nepali','Nepali'),`${a[1]}: ${a[2][1]}।`]])}],f:`
Who can be an inspiring person in your own village? ~ आफ्नै गाउँको प्रेरणादायी व्यक्ति को हुन सक्छ? || Anyone who helps others ~ अरूलाई सघाउने जो पनि | Only rich people ~ धनी मात्र | Only kings ~ राजा मात्र
What do inspiring people do after they fail? ~ प्रेरणादायी व्यक्तिले असफल भएपछि के गर्छन्? || Try again ~ फेरि कोसिस गर्छन् | Give up ~ हार मान्छन् | Blame others ~ अरूलाई दोष दिन्छन्
What can you ask when you interview a local hero? ~ स्थानीय प्रेरक व्यक्तिलाई के सोध्ने? |microphone| How did you begin? ~ काम कसरी सुरु गर्नुभयो? | How much gold have you? ~ कति सुन छ? | Can I have your shoes? ~ जुत्ता दिनुहुन्छ?
A teacher gives free evening classes. We call this... ~ शिक्षकले साँझ निःशुल्क पढाउनु के हो? |teacher| Service ~ सेवा | Trade ~ व्यापार | Fine ~ जरिवाना
An old man planted a thousand trees. What did he give us? ~ एक वृद्धले हजार रूख रोपे। हामीलाई के दिए? |evergreen-tree| Clean air and shade ~ सफा हावा र छहारी | Noise ~ हल्ला | Debt ~ ऋण
What is the best way to honour a good person? ~ असल व्यक्तिको सम्मान गर्ने उत्तम उपाय के हो? || Follow their good work ~ राम्रो काम पछ्याउनु | Copy their hair ~ कपालको नक्कल गर्नु | Forget them ~ बिर्सनु`}),
wk('Discipline and good conduct ~ अनुशासन र असल आचरण','Do the right thing even when no one looks. ~ कसैले नहेर्दा पनि सही काम गर।','star',{s:`
Which one shows discipline? ~ अनुशासन देखाउने काम कुन हो? | Coming to school on time ~ समयमा विद्यालय आउनु, Waiting for your turn ~ पालो कुर्नु, Finishing homework ~ गृहकार्य सक्नु | It respects rules and others. ~ यसले नियम र अरूको सम्मान गर्छ।
Which one breaks discipline? ~ अनुशासन तोड्ने काम कुन हो? | Shouting in the library ~ पुस्तकालयमा कराउनु, Pushing in a queue ~ लाइनमा धकेल्नु, Copying in a test ~ परीक्षामा चोर्नु | It is unfair to others. ~ यो अरूप्रति अन्याय हो।`,f:`
You find a purse on the road. You... ~ बाटोमा पैसाको थैली भेटायौ। के गर्ने? |purse| Give it back ~ फिर्ता गर्ने | Keep it ~ राख्ने | Throw it ~ फाल्ने
A shopkeeper gives you too much change. You... ~ पसलेले बढी पैसा फिर्ता दियो। के गर्ने? |money-with-wings| Return the extra ~ बढी पैसा फर्काउने | Stay quiet ~ चुप लाग्ने | Run ~ दौडने
Telling the truth is called... ~ साँचो बोल्नुलाई के भनिन्छ? || Honesty ~ इमानदारी | Greed ~ लोभ | Laziness ~ अल्छी
You are very angry. What is a good first step? ~ धेरै रिस उठ्यो। पहिले के गर्ने? || Breathe slowly ~ बिस्तारै सास फेर्ने | Hit someone ~ कसैलाई हिर्काउने | Break things ~ सामान फुटाउने
Your team loses a match. A good player... ~ तिम्रो टोली हार्‍यो। असल खेलाडीले के गर्छ? |soccer-ball| Shakes hands ~ हात मिलाउँछ | Quarrels ~ झगडा गर्छ | Breaks the goal ~ गोल भत्काउँछ
Good conduct begins... ~ असल आचरण कहाँबाट सुरु हुन्छ? || With myself ~ आफूबाट | With others only ~ अरूबाट मात्र | On holidays ~ बिदामा मात्र`}),
wk('National heroes and figures ~ राष्ट्रिय व्यक्तित्व','Their work still guides Nepal. ~ उनीहरूको काम अझै बाटो देखाउँछ।','trophy',{m:[()=>{const M=[['Amshuvarma','अंशुवर्मा',['Building and learning','कला र विद्याको विकास']],['Araniko','अरनिको',['Pagoda art taken to China','चीनमा प्यागोडा कला']],['Ram Shah','राम शाह',['Justice and fair measures','न्याय र नापतौल']],['Balbhadra Kunwar','बलभद्र कुँवर',['Brave fight at Nalapani','नालापानीको वीर लडाइँ']],['Bhanubhakta','भानुभक्त',['The Ramayana in Nepali','नेपालीमा रामायण']],['Buddha','बुद्ध',['Teaching peace','शान्तिको सन्देश']],['Bhimsen Thapa','भीमसेन थापा',['Dharahara tower','धरहरा']]],[a,x,y]=shuf(M);return q([`What do we remember ${a[0]} for?`,`${a[1]}लाई केका लागि सम्झिन्छौँ?`],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]])}],f:`
If you miss justice, go to Gorkha. Which king’s time is this saying from? ~ “न्याय नपाए गोरखा जानू” कसको पालाको भनाइ हो? |balance-scale| Ram Shah ~ राम शाह | Bhanubhakta ~ भानुभक्त | Araniko ~ अरनिको
Who joined small states into one Nepal? ~ साना राज्य जोडेर नेपाल एकीकरण कसले सुरु गरे? || Prithvi Narayan Shah ~ पृथ्वीनारायण शाह | Buddha ~ बुद्ध | Araniko ~ अरनिको
Which princess is said to have taken Buddhism to Tibet? ~ तिब्बतमा बौद्ध धर्म लैजाने राजकुमारी को हुन्? || Bhrikuti ~ भृकुटी | Sita ~ सीता | Pasang ~ पासाङ
Whose daughter was Sita? ~ सीता कसकी छोरी थिइन्? || King Janak ~ राजा जनक | Araniko ~ अरनिको | Ram Shah ~ राम शाह
How many martyrs do we remember on Martyrs’ Day of 1997 BS? ~ वि.सं. 1997 मा कति जना सहिद भए? || 4 | 40 | 14
Nepal gives the title "Rastriya Bibhuti" to... ~ “राष्ट्रिय विभूति” भनेर कसलाई मानिन्छ? || People who did great work ~ महान् काम गर्नेलाई | New shops ~ नयाँ पसललाई | Tall trees ~ अग्ला रूखलाई`}),
back('First term look back ~ पहिलो त्रैमासिक दोहोर्‍याऔँ',1,10,'star'),
/* ---- second term ---- */
wk('Preserving our resources ~ स्रोतसाधनको संरक्षण','Use a little, keep a lot for tomorrow. ~ थोरै प्रयोग गर, भोलिलाई जोगाऊ।','evergreen-tree',{s:`
Which one is a natural resource? ~ प्राकृतिक सम्पदा कुन हो? | Forest ~ वन, River ~ नदी, Mine ~ खानी, Soil ~ माटो | Nature made it. ~ यो प्रकृतिले दिएको हो।
Which one is a cultural resource? ~ सांस्कृतिक सम्पदा कुन हो? | Temple ~ मन्दिर, Folk song ~ लोकगीत, Rest house ~ पाटी, Old statue ~ पुरानो मूर्ति | People made it. ~ यो मानिसले बनाएको हो।`,f:`
What should you do with an old statue you find? ~ पुरानो मूर्ति भेट्टाए के गर्ने? || Tell the local office ~ स्थानीय कार्यालयलाई खबर गर्ने | Sell it ~ बेच्ने | Paint it ~ रङ लगाउने
How can we protect a spring? ~ पानीको मुहान कसरी जोगाउने? |droplet| Plant trees around it ~ वरिपरि रूख रोपेर | Throw waste in it ~ फोहोर फालेर | Block it with plastic ~ प्लास्टिकले थुनेर
What happens when too much sand is taken from a river? ~ नदीबाट धेरै बालुवा झिक्दा के हुन्छ? || Banks fall and floods grow ~ किनार भत्किन्छ, बाढी बढ्छ | Fish are happy ~ माछा रमाउँछन् | Nothing ~ केही हुँदैन
Whose job is it to protect public things? ~ सार्वजनिक सम्पत्ति जोगाउनु कसको काम हो? || Everyone ~ सबैको | Only police ~ प्रहरीको मात्र | No one ~ कसैको होइन
A public tap is dripping. You... ~ सार्वजनिक धारा चुहिरहेको छ। के गर्ने? |potable-water| Close it or tell someone ~ बन्द गर्ने वा खबर गर्ने | Walk past ~ हिँड्ने | Open it more ~ अझ खोल्ने`}),
wk('Good social norms ~ असल सामाजिक मान्यता','Norms are unwritten rules. Laws are written. ~ मान्यता अलिखित नियम हो। कानुन लिखित हुन्छ।','folded-hands',{f:`
What is a social norm? ~ सामाजिक मान्यता के हो? || A way people agree to behave ~ समाजले मानेको व्यवहार | A kind of food ~ एक किसिमको खाना | A road sign ~ सडकको सङ्केत
Which one is a law, not only a norm? ~ मान्यता मात्र नभई कानुन कुन हो? |balance-scale| Paying tax ~ कर तिर्नु | Saying Namaste ~ नमस्ते गर्नु | Offering tea ~ चिया दिनु
Which one is a norm, not a law? ~ कानुन नभई मान्यता कुन हो? |folded-hands| Greeting elders ~ ठुलालाई ढोग्नु | Wearing a helmet ~ हेल्मेट लगाउनु | Having a licence ~ लाइसेन्स लिनु
At a funeral you should be... ~ मलामी जाँदा कस्तो व्यवहार गर्ने? || Quiet and kind ~ शान्त र दयालु | Loud ~ हल्ला गर्ने | Joking ~ ठट्टा गर्ने
On a full bus an old person stands. You... ~ भरिएको बसमा वृद्ध उभिएका छन्। के गर्ने? |bus| Give your seat ~ सिट छोड्ने | Look away ~ अर्कोतिर हेर्ने | Sleep ~ सुत्ने
Before entering many homes and temples we... ~ घर र मन्दिर पस्नुअघि के गर्छौँ? || Take off shoes ~ जुत्ता खोल्छौँ | Shout ~ कराउँछौँ | Run ~ दौडन्छौँ
Which hand or hands do we use to give politely? ~ आदरपूर्वक दिँदा कुन हात चलाउने? |palms-up-together| Right or both ~ दायाँ वा दुवै | Left only ~ बायाँ मात्र | None ~ कुनै होइन
What do you say when you are late to a meeting? ~ बैठकमा ढिलो हुँदा के भन्ने? || Sorry I am late ~ माफ गर्नुहोस्, ढिलो भयो | Why did you start? ~ किन सुरु गरेको? | Nothing ~ केही नभन्ने
A norm that harms people should be... ~ मानिसलाई हानि गर्ने मान्यता के गर्नुपर्छ? || Changed ~ बदल्नुपर्छ | Kept ~ राख्नुपर्छ | Hidden ~ लुकाउनुपर्छ
Why do norms matter? ~ सामाजिक मान्यता किन चाहिन्छ? || Life together is peaceful ~ मिलेर शान्तिले बस्न | To punish ~ सजाय दिन | To win games ~ खेल जित्न
In someone’s home, before using their things you... ~ अरूको घरमा सामान चलाउनुअघि के गर्ने? |house| Ask ~ सोध्ने | Take ~ लिने | Hide them ~ लुकाउने
You see a different table custom at a friend’s home. You... ~ साथीको घरमा खाने चलन फरक देख्यौ। के गर्ने? || Watch and respect it ~ हेरेर सम्मान गर्ने | Laugh ~ हाँस्ने | Leave ~ हिँड्ने`}),
wk('Solving disputes ~ विवादको समाधान','Stop, listen to both, find a fair way. ~ रोकिऊ, दुवैको कुरा सुन, न्यायपूर्ण बाटो खोज।','balance-scale',{s:`
Which one helps to end a quarrel? ~ झगडा मिलाउन मद्दत गर्ने कुन हो? | Listening to both sides ~ दुवै पक्षको कुरा सुन्नु, Saying sorry ~ माफी माग्नु, Sharing by turns ~ पालैपालो बाँड्नु | It makes things calm and fair. ~ यसले शान्त र न्यायपूर्ण बनाउँछ।
Which one makes a quarrel worse? ~ झगडा बढाउने कुन हो? | Shouting ~ कराउनु, Hitting ~ कुट्नु, Spreading rumours ~ हल्ला फैलाउनु | It adds anger. ~ यसले रिस बढाउँछ।`,f:`
Two friends want one ball. What is fair? ~ दुई साथीलाई एउटै बल चाहियो। न्यायपूर्ण उपाय के हो? |soccer-ball| Play together or take turns ~ सँगै वा पालैपालो खेल्ने | The bigger one keeps it ~ ठुलोले राख्ने | Cut the ball ~ बल काट्ने
A person who helps two sides agree is a... ~ दुई पक्षलाई मिलाउने व्यक्तिलाई के भनिन्छ? |handshake| Mediator ~ मेलमिलापकर्ता | Driver ~ चालक | Winner ~ विजेता
Where does a local quarrel usually go first? ~ स्थानीय विवाद प्रायः पहिले कहाँ लगिन्छ? || Ward or judicial committee ~ वडा वा न्यायिक समिति | Supreme Court ~ सर्वोच्च अदालत | Parliament ~ संसद
Who leads a judicial committee of a municipality? ~ पालिकाको न्यायिक समितिको संयोजक को हुन्छ? || Deputy head ~ उपप्रमुख वा उपाध्यक्ष | School captain ~ विद्यालय कप्तान | Bus driver ~ बसचालक
The highest court of Nepal is the... ~ नेपालको सबैभन्दा माथिल्लो अदालत कुन हो? |classical-building| Supreme Court ~ सर्वोच्च अदालत | Ward office ~ वडा कार्यालय | District Court ~ जिल्ला अदालत
A good solution makes... ~ राम्रो समाधानले के गर्छ? || Both sides feel heard ~ दुवै पक्ष सन्तुष्ट हुन्छन् | One side cry ~ एक पक्ष रुन्छ | Everyone angry ~ सबै रिसाउँछन्`}),
wk('Road safety ~ सडक सुरक्षा','Stop, look right, left, right again, then cross. ~ रोक, दायाँ, बायाँ, फेरि दायाँ हेर, अनि बाटो काट।','vertical-traffic-light',{s:`
Which one is safe on the road? ~ सडकमा सुरक्षित काम कुन हो? | Using a zebra crossing ~ जेब्रा क्रसिङबाट काट्नु, Wearing a helmet ~ हेल्मेट लगाउनु, Walking on the footpath ~ पेटीबाट हिँड्नु | It keeps us from harm. ~ यसले दुर्घटनाबाट जोगाउँछ।
Which one is dangerous on the road? ~ सडकमा खतरनाक काम कुन हो? | Playing football there ~ सडकमा फुटबल खेल्नु, Hanging from a bus ~ बसमा झुन्डिनु, Using a phone while driving ~ फोन चलाउँदै हाँक्नु | It can cause an accident. ~ यसले दुर्घटना गराउन सक्छ।`,f:`
On which side do vehicles drive in Nepal? ~ नेपालमा सवारी कुन पट्टि चल्छन्? |automobile| Left ~ बायाँ | Right ~ दायाँ | Middle ~ बिचमा
What does a yellow traffic light mean? ~ पहेँलो बत्तीको अर्थ के हो? |vertical-traffic-light| Get ready to stop ~ रोकिन तयार होऊ | Go faster ~ झन् छिटो जाऊ | Turn round ~ फर्क
A round sign with a red border usually tells... ~ रातो घेरा भएको गोलो सङ्केतले प्रायः के बताउँछ? |no-entry| What you must not do ~ गर्न नहुने कुरा | Where to eat ~ खाने ठाउँ | The time ~ समय
A triangle sign with a red border gives a... ~ रातो किनार भएको त्रिकोण सङ्केतले के दिन्छ? |warning| Warning ~ सावधानी | Prize ~ पुरस्कार | Ticket ~ टिकट
Which number calls an ambulance in Nepal? ~ एम्बुलेन्स बोलाउने नम्बर कुन हो? |ambulance| 102 | 100 | 101
Which number calls the traffic police? ~ ट्राफिक प्रहरीको नम्बर कुन हो? |telephone-receiver| 103 | 101 | 1098
At night, what should you wear to be seen? ~ राति हिँड्दा देखिन कस्तो लुगा लगाउने? || Light, bright clothes ~ उज्यालो रङको | Black clothes ~ कालो रङको | A blanket ~ कम्बल`}),
wk('Who keeps us safe ~ सुरक्षा दिने निकाय','Police 100, fire 101, child help 1098. ~ प्रहरी 100, दमकल 101, बालबालिका 1098।','police-car',{m:[()=>{const M=[['There is a thief in the shop','पसलमा चोर पस्यो',['Police, 100','प्रहरी, 100']],['A house is on fire','घरमा आगो लाग्यो',['Fire brigade, 101','दमकल, 101']],['Someone is badly hurt','कोही सख्त घाइते भयो',['Ambulance, 102','एम्बुलेन्स, 102']],['A child is being beaten','बालकलाई कुटिँदै छ',['Child helpline, 1098','बाल हेल्पलाइन, 1098']]],[a,x,y]=shuf(M);return q([`${a[0]}. Who do you call?`,`${a[1]}। कहाँ फोन गर्ने?`],a[2],[x[2],y[2]],[[`${a[2][0]}.`,`${a[2][1]}।`]])}],f:`
A stranger offers sweets and asks you to come. You... ~ अपरिचितले चकलेट दिएर बोलाउँछ। के गर्ने? |candy| Say no and go to an adult ~ नाइँ भनेर ठुलाकहाँ जाने | Go along ~ सँगै जाने | Take and hide ~ लिएर लुक्ने
Someone touches you in a way you do not like. You... ~ कसैले मन नपर्ने गरी छोयो। के गर्ने? || Say no, get away, tell ~ नाइँ भन्ने, हट्ने, सुनाउने | Keep it secret ~ लुकाउने | Think it is your fault ~ आफ्नै गल्ती ठान्ने
A telephone caller asks if you are alone. You... ~ फोनमा “एक्लै छौ?” भनेर सोधियो। के गर्ने? |telephone-receiver| Do not tell, get an adult ~ नभन्ने, ठुलालाई दिने | Say yes ~ छु भन्ने | Give the address ~ ठेगाना दिने
Who guards Nepal’s borders? ~ नेपालको सिमानामा कसले सुरक्षा दिन्छ? || Armed Police Force ~ सशस्त्र प्रहरी बल | Postmen ~ हुलाकी | Bankers ~ बैंकका कर्मचारी
Who protects national parks? ~ राष्ट्रिय निकुञ्जको सुरक्षा कसले गर्छ? |national-park| Nepali Army ~ नेपाली सेना | Traffic police ~ ट्राफिक प्रहरी | Shopkeepers ~ पसले
You are lost in a crowded fair. Go to... ~ मेलामा हरायौ। कहाँ जाने? || A police desk ~ प्रहरी सहायता कक्ष | An unknown car ~ अपरिचित गाडी | The forest ~ वन
What should every child know by heart? ~ बालबालिकाले के कण्ठ जान्नुपर्छ? || A parent’s phone number ~ अभिभावकको फोन नम्बर | A film song ~ फिल्मी गीत | Bus colours ~ बसको रङ
Which organisation helps after disasters? ~ विपत्पछि राहत दिने संस्था कुन हो? || Red Cross ~ रेडक्रस | Cinema hall ~ चलचित्र घर | Football club ~ फुटबल क्लब`}),
wk('Building a good society ~ असल समाज निर्माण','Rights and duties walk together. ~ अधिकार र कर्तव्य सँगै जान्छन्।','light-bulb',{s:`
Which one is a child’s right? ~ बालबालिकाको अधिकार कुन हो? | Going to school ~ पढ्न पाउनु, Having a name ~ नाम पाउनु, Being protected ~ संरक्षण पाउनु, Playing ~ खेल्न पाउनु | Every child must get it. ~ यो सबै बालबालिकाले पाउनुपर्छ।
Which one is a citizen’s duty? ~ नागरिकको कर्तव्य कुन हो? | Paying tax ~ कर तिर्नु, Obeying the law ~ कानुन मान्नु, Keeping public places clean ~ सार्वजनिक ठाउँ सफा राख्नु | We must do it for all. ~ यो सबैका लागि गर्नुपर्छ।`,f:`
At what age can a Nepali vote? ~ नेपालीले कति वर्षमा मतदान गर्न पाउँछन्? |ballot-box-with-ballot| 18 | 10 | 30
How are leaders chosen in a democracy? ~ लोकतन्त्रमा नेता कसरी छानिन्छन्? |ballot-box-with-ballot| By voting ~ मतदानबाट | By fighting ~ लडेर | By height ~ उचाइले
What does tax money build? ~ करको पैसाले के बन्छ? || Roads and schools ~ बाटो र विद्यालय | Private toys ~ निजी खेलौना | Nothing ~ केही बन्दैन
What makes a society strong? ~ समाज केले बलियो हुन्छ? || Unity ~ एकता | Hatred ~ घृणा | Lies ~ झुट
Which ward number should you know? ~ कुन वडाको नम्बर जान्नु आवश्यक छ? || The one I live in ~ आफू बस्ने | Where a king lived ~ राजा बसेको | Where it rains ~ पानी पर्ने`}),
wk('Drugs: know and say no ~ लागुपदार्थ सचेतना','Say no, walk away, tell someone. ~ नाइँ भन, हिँड, कसैलाई भन।','no-smoking',{f:`
What do harmful drugs do? ~ लागुपदार्थले के गर्छ? || Damage body and mind ~ शरीर र मन बिगार्छ | Make you clever ~ चलाख बनाउँछ | Make you tall ~ अग्लो बनाउँछ
A friend says one try is fine. You... ~ साथीले “एक पटक त हो” भन्छ। के गर्ने? || Say no ~ नाइँ भन्ने | Try it ~ चाख्ने | Take it home ~ घर लैजाने
What is addiction? ~ लत भनेको के हो? || The body cannot stop wanting it ~ नभई नहुने बानी | A sport ~ खेल | A holiday ~ बिदा
Which substance is in tobacco? ~ सुर्तीमा हुने हानिकारक पदार्थ कुन हो? |cigarette| Nicotine ~ निकोटिन | Vitamin C ~ भिटामिन C | Protein ~ प्रोटिन
Who may take medicine from a doctor? ~ डाक्टरले दिएको औषधी कसले खाने? |pill| Only the one it is for ~ जसलाई दिएको हो उसैले | The whole family ~ परिवार सबैले | Pets ~ घरपालुवाले
Which sign may show someone needs help? ~ कसैलाई मद्दत चाहिएको सङ्केत कुन हो? || They leave school and friends ~ साथी र पढाइ छोड्नु | They smile ~ मुस्कुराउनु | They read ~ पढ्नु
How should we treat a person who wants to stop? ~ लत छोड्न चाहनेलाई कस्तो व्यवहार गर्ने? || With kindness and support ~ माया र साथ दिने | Throw stones ~ ढुङ्गा हान्ने | Tease ~ जिस्क्याउने
Where can a person get help to stop drugs? ~ लागुपदार्थ छोड्न कहाँ मद्दत पाइन्छ? |hospital| Treatment centre ~ सुधार केन्द्र | Cinema ~ चलचित्र घर | Bus park ~ बसपार्क
What is a healthy way to feel better? ~ मन हलुका पार्ने स्वस्थ उपाय कुन हो? |person-running| Sport or talking ~ खेल वा कुराकानी | Smoking ~ धूमपान | Alcohol ~ मदिरा
Selling drugs is... ~ लागुपदार्थ बेच्नु के हो? || Against the law ~ कानुनविरुद्ध | A good business ~ राम्रो व्यापार | Allowed at fairs ~ मेलामा गर्न मिल्ने
Who is harmed by smoke at home? ~ घरमा चुरोटको धुवाँले कसलाई हानि गर्छ? || The whole family ~ परिवार सबैलाई | Only the smoker ~ खानेलाई मात्र | No one ~ कसैलाई होइन
You find an unknown packet or needle outside. You... ~ बाहिर नचिनेको पोका वा सुई भेट्यौ। के गर्ने? |syringe| Do not touch, tell an adult ~ नछुने, ठुलालाई भन्ने | Open it ~ खोल्ने | Play with it ~ खेल्ने`}),
wk('Stopping theft and robbery ~ चोरी डकैतीबाट सुरक्षा','Lock up, look out for neighbours, tell the police. ~ ताला लगाऊ, छिमेकीलाई हेर, प्रहरीलाई भन।','locked',{s:`
Which one makes a home safer? ~ घर सुरक्षित बनाउने काम कुन हो? | Locking the door ~ ढोकामा ताला लगाउनु, Telling a neighbour when away ~ बाहिर जाँदा छिमेकीलाई भन्नु, A light outside ~ बाहिर बत्ती बाल्नु | Thieves do not like it. ~ चोरलाई गाह्रो हुन्छ।
Which one helps a thief? ~ चोरलाई सजिलो पार्ने काम कुन हो? | Leaving keys at the door ~ साँचो ढोकामै छोड्नु, Posting that you are away ~ घरमा कोही छैन भनी पोस्ट गर्नु, Showing money in a crowd ~ भिडमा पैसा देखाउनु | It tells a thief where to go. ~ यसले चोरलाई बाटो देखाउँछ।`,f:`
You see a thief. What is safest? ~ चोर देख्यौ। सबैभन्दा सुरक्षित काम के हो? |police-car| Go somewhere safe and call 100 ~ सुरक्षित ठाउँबाट 100 मा फोन | Fight alone ~ एक्लै लड्ने | Join them ~ सँगै लाग्ने
Taking a friend’s pen without asking is... ~ साथीको कलम नसोधी लिनु के हो? |pen| Stealing ~ चोरी | Sharing ~ बाँडचुँड | Trading ~ व्यापार
Your bag is lost at school. You... ~ विद्यालयमा झोला हरायो। के गर्ने? |backpack| Tell the teacher ~ शिक्षकलाई भन्ने | Blame someone ~ कसैलाई दोष लगाउने | Take another bag ~ अर्काको झोला लिने
You did steal once and feel bad. Best is to... ~ एक पटक चोर्‍यौ र नराम्रो लाग्यो। उत्तम उपाय के हो? || Return it and say sorry ~ फर्काएर माफी माग्ने | Hide it better ~ अझ लुकाउने | Steal more ~ झन् चोर्ने
What do you tell the police? ~ प्रहरीलाई के बताउने? || What, where and when ~ के, कहाँ र कहिले | A made-up story ~ बनाएको कथा | Only your name ~ नाम मात्र
Which facts help the police find a vehicle? ~ सवारी खोज्न प्रहरीलाई के थाहा दिने? |automobile| Number plate and colour ~ नम्बर प्लेट र रङ | The driver’s song ~ चालकको गीत | The weather ~ मौसम`}),
wk('Social organisations ~ सामाजिक सङ्घसंस्था','People join together to help others. ~ मानिस मिलेर अरूलाई सघाउँछन्।','red-heart',{f:`
What does the Red Cross do? ~ रेडक्रसले के गर्छ? || Gives relief and collects blood ~ राहत र रक्तदान | Sells cars ~ गाडी बेच्छ | Makes films ~ चलचित्र बनाउँछ
What does a mothers’ group do? ~ आमा समूहले के काम गर्छ? || Saves money and helps health ~ बचत र स्वास्थ्यमा सघाउँछ | Runs airlines ~ हवाई सेवा | Prints money ~ नोट छाप्छ
What does a savings cooperative do? ~ बचत तथा ऋण सहकारीले के गर्छ? |money-bag| Keeps savings and gives loans ~ बचत राख्छ, ऋण दिन्छ | Grows trees ~ रूख उमार्छ | Teaches dance ~ नाच सिकाउँछ
What does a child club do? ~ बाल क्लबले के गर्छ? || Speaks for children’s rights ~ बाल अधिकारको कुरा उठाउँछ | Collects tax ~ कर उठाउँछ | Drives buses ~ बस चलाउँछ
What does a youth club often do? ~ युवा क्लबले प्रायः के गर्छ? || Sports and cleaning drives ~ खेलकुद र सरसफाइ | Court cases ~ मुद्दा हेर्ने | Surgery ~ शल्यक्रिया
What does Scout teach? ~ स्काउटले के सिकाउँछ? |camping| Service and discipline ~ सेवा र अनुशासन | Betting ~ बाजी | Sleeping late ~ ढिलो सुत्न
Who may join a forest user group? ~ वन उपभोक्ता समूहमा को बस्न पाउँछ? |evergreen-tree| Local families ~ स्थानीय परिवार | Tourists only ~ पर्यटक मात्र | Only men ~ पुरुष मात्र
What does Tol Sudhar Samiti improve? ~ टोल सुधार समितिले के सुधार्छ? || The neighbourhood ~ टोल | The moon ~ चन्द्रमा | The sea ~ समुद्र
Which UN body works for children? ~ बालबालिकाका लागि काम गर्ने राष्ट्रसङ्घीय निकाय कुन हो? || UNICEF ~ युनिसेफ | WHO ~ डब्लुएचओ | FIFA ~ फिफा
Which UN body works for health? ~ स्वास्थ्यका लागि काम गर्ने राष्ट्रसङ्घीय निकाय कुन हो? |hospital| WHO ~ डब्लुएचओ | UNICEF ~ युनिसेफ | SAARC ~ सार्क
How does an honest group use money? ~ इमानदार संस्थाले पैसा कसरी चलाउँछ? || Shows open accounts ~ हिसाब सबैलाई देखाएर | Hides it ~ लुकाएर | Gives it to one person ~ एक जनालाई दिएर
How can children help a social group? ~ बालबालिकाले संस्थालाई कसरी सघाउन सक्छन्? || Plant trees and spread messages ~ रूख रोपेर, सन्देश फैलाएर | Do heavy labour ~ गह्रौँ काम गरेर | Miss school ~ विद्यालय छोडेर`}),
wk('Our community then and now ~ समाज हिजो र आज','Ask your grandparents what has changed. ~ के बदलियो, हजुरबा हजुरआमालाई सोध।','hourglass-done',{s:`
Which one belongs to the old days? ~ पुराना दिनको कुरा कुन हो? | Oil lamp ~ टुकी, Doli ~ डोली, Dhiki ~ ढिकी, Letters by runner ~ हुलाकीले बोकेको चिठी | It was common before machines. ~ यन्त्र आउनुअघि यो चल्तीमा थियो।
Which one belongs to modern life? ~ आधुनिक जीवनको कुरा कुन हो? | Mobile phone ~ मोबाइल फोन, Electric stove ~ विद्युतीय चुलो, Online payment ~ अनलाइन भुक्तानी, Tractor ~ ट्र्याक्टर | It came with new technology. ~ यो नयाँ प्रविधिसँगै आयो।`,f:`
What tells us about village life long ago? ~ पुरानो गाउँको कुरा केबाट थाहा हुन्छ? || Old people and old things ~ वृद्ध र पुराना वस्तुबाट | Tomorrow’s news ~ भोलिको समाचारबाट | A new phone ~ नयाँ फोनबाट
Which change has been good for girls? ~ छोरीका लागि राम्रो परिवर्तन कुन हो? |school| More go to school ~ धेरै छोरी विद्यालय जान्छन् | They work more ~ धेरै काम गर्छन् | None ~ कुनै पनि होइन
What did people use before money? ~ पैसा आउनुअघि किनबेच कसरी हुन्थ्यो? || Swapped goods ~ सामान साटेर | Used cards ~ कार्ड चलाएर | Used phones ~ फोन चलाएर
Families long ago were often... ~ पहिले परिवार प्रायः कस्ता थिए? |house| Big joint families ~ ठुला संयुक्त परिवार | Always one person ~ सधैँ एक जना | Living in flats ~ फ्ल्याटमा बस्ने`}),
back('Second term look back ~ दोस्रो त्रैमासिक दोहोर्‍याऔँ',12,21,'star'),
/* ---- third term ---- */
wk('The name “Nepal” ~ “नेपाल” नामको उत्पत्ति','There is more than one story about the name. ~ नामबारे एकभन्दा बढी भनाइ छन्।','classical-building',{f:`
Which sage is in one story of the name Nepal? ~ नेपाल नामको एउटा कथासँग कुन ऋषि जोडिन्छन्? || Ne Muni ~ ने मुनि | Bhanubhakta ~ भानुभक्त | Araniko ~ अरनिको
In that story, what does “pal” mean? ~ त्यस कथामा “पाल” को अर्थ के हो? || Protected ~ पालना गरेको | Mountain ~ हिमाल | River ~ नदी
Another story links the name with which people? ~ अर्को भनाइले नाम कुन जातिसँग जोड्छ? |cow| Gopal cowherds ~ गोपालवंशी गोठाला | Sailors ~ नाविक | Astronauts ~ अन्तरिक्षयात्री
Who is said to have cut the hill at Chobhar? ~ चोभारको डाँडा काट्ने कथामा को छन्? |mountain| Manjushri ~ मञ्जुश्री | Sita ~ सीता | Ram Shah ~ राम शाह
In the old story, what filled Kathmandu Valley? ~ कथाअनुसार काठमाडौँ उपत्यका पहिले के थियो? |water-wave| A lake ~ दह | A desert ~ मरुभूमि | An ocean port ~ बन्दरगाह
What is a legend? ~ किंवदन्ती के हो? || An old story, not fully proved ~ पुरानो कथा, पूरै प्रमाणित नभएको | A school rule ~ विद्यालयको नियम | A bill ~ बिल
Which rulers came after the Gopals and Mahispals? ~ गोपाल र महिषपालपछि कुन वंशले राज्य गर्‍यो? || Kirats ~ किराँत | Ranas ~ राणा | Shahs ~ शाह
Who was the first Kirat king in the stories? ~ पहिलो किराँत राजा को थिए? || Yalambar ~ यलम्बर | Mandev ~ मानदेव | Tribhuvan ~ त्रिभुवन
Which Lichhavi king left a stone writing at Changunarayan? ~ चाँगुनारायणमा शिलालेख राख्ने लिच्छवि राजा को थिए? || Mandev ~ मानदेव | Yalambar ~ यलम्बर | Prithvi Narayan ~ पृथ्वीनारायण
Which rulers built many temples of the three old cities? ~ उपत्यकाका तीन सहरका धेरै मन्दिर कसले बनाए? || Mallas ~ मल्ल | Ranas ~ राणा | Kirats ~ किराँत
Words cut into stone are called... ~ ढुङ्गामा कुँदिएको लेखलाई के भनिन्छ? |rock| Inscription ~ शिलालेख | Newspaper ~ पत्रिका | Poem ~ कविता
In which year BS did Nepal become a republic? ~ नेपाल कुन सालमा गणतन्त्र बन्यो? || 2065 | 2007 | 1997`}),
wk('My joyful village ~ मेरो रमाइलो गाउँ','A happy village is clean, fair and friendly. ~ रमाइलो गाउँ सफा र मिलनसार हुन्छ।','house-with-garden',{s:`
Which one is a public place? ~ सार्वजनिक ठाउँ कुन हो? | Chautari ~ चौतारी, Health post ~ स्वास्थ्य चौकी, Playground ~ खेलमैदान, Library ~ पुस्तकालय | Everyone may use it. ~ यो सबैले प्रयोग गर्छन्।
Which one is a private thing? ~ निजी वस्तु कुन हो? | Your own bed ~ आफ्नो खाट, Family kitchen ~ घरको भान्छा, Your diary ~ आफ्नो डायरी | It belongs to one person or family. ~ यो एक व्यक्ति वा परिवारको हो।`,f:`
Which trees grow at a chautari? ~ चौतारीमा कुन रूख हुन्छन्? |deciduous-tree| Bar and pipal ~ बर र पिपल | Apple and pine ~ स्याउ र सल्लो | Palm ~ ताड
What is a chautari for? ~ चौतारी केका लागि हो? || Resting in shade ~ छहारीमा थकाइ मार्न | Parking planes ~ जहाज राख्न | Selling gold ~ सुन बेच्न
How does homestay help a village? ~ घरबास पर्यटनले गाउँलाई के फाइदा दिन्छ? |house| Income and friendship ~ आम्दानी र मित्रता | More noise only ~ हल्ला मात्र | Nothing ~ केही हुँदैन
Which one makes a village greener? ~ गाउँ हरियाली केले बनाउँछ? |seedling| Planting along the road ~ बाटो छेउमा रूख रोपेर | Burning plastic ~ प्लास्टिक जलाएर | Cutting all trees ~ सबै रूख काटेर
What is the smallest unit of local government? ~ स्थानीय सरकारको सबैभन्दा सानो एकाइ कुन हो? || Ward ~ वडा | Province ~ प्रदेश | Country ~ देश`}),
wk('Historic objects and places ~ ऐतिहासिक वस्तु र स्थल','Old things are pages of our story. ~ पुराना वस्तु इतिहासका पाना हुन्।','amphora',{m:[()=>{const M=[['Nuwakot','नुवाकोट',['Seven-storey palace','सात तले दरबार']],['Gorkha','गोरखा',['Prithvi Narayan’s palace','पृथ्वीनारायणको दरबार']],['Lumbini','लुम्बिनी',['Ashoka Pillar','अशोक स्तम्भ']],['Bhaktapur','भक्तपुर',['55-window palace','पचपन्न झ्याले दरबार']],['Janakpur','जनकपुर',['Janaki Temple','जानकी मन्दिर']],['Sindhuli','सिन्धुली',['Old fort, Sindhuligadhi','सिन्धुलीगढी']]],[a,x,y]=shuf(M);return q([`What will you see in ${a[0]}?`,`${a[1]}मा के हेर्न पाइन्छ?`],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]])}],f:`
Where are very old objects kept for people to see? ~ पुराना वस्तु देखाउन कहाँ राखिन्छ? |amphora| Museum ~ सङ्ग्रहालय | Market ~ बजार | Kitchen ~ भान्छा
Which one is a historic weapon of Nepal? ~ नेपालको ऐतिहासिक हतियार कुन हो? || Khukuri ~ खुकुरी | Radio ~ रेडियो | Pen ~ कलम
What did old coins show? ~ पुराना सिक्काले के बताउँछन्? |coin| The ruler of that time ~ त्यस समयका शासक | Football scores ~ फुटबलको नतिजा | Weather ~ मौसम
In a museum we should not... ~ सङ्ग्रहालयमा के गर्नु हुँदैन? || Touch the objects ~ वस्तु छुनु | Read the labels ~ विवरण पढ्नु | Walk slowly ~ बिस्तारै हिँड्नु
How do we save an old temple? ~ पुरानो मन्दिर कसरी जोगाउने? || Repair it in the same style ~ उही शैलीमा मर्मत गरेर | Write names on it ~ नाम लेखेर | Take its bricks ~ इँटा लगेर
Which tower fell in 2072 BS and was built again? ~ 2072 को भूकम्पमा ढलेर फेरि बनेको कुन हो? || Dharahara ~ धरहरा | Ashoka Pillar ~ अशोक स्तम्भ | Everest ~ सगरमाथा`}),
wk('Respect all work ~ कामको सम्मान र सहकार्य','No honest work is small. ~ इमानदार काम कुनै सानो हुँदैन।','hammer-and-wrench',{m:[()=>{const M=[['carpenter','सिकर्मी',['Makes doors and chairs','ढोका र मेच बनाउने']],['mason','डकर्मी',['Builds walls','गारो लगाउने']],['blacksmith','फलामको कालिगड',['Makes iron tools','फलामका औजार बनाउने']],['plumber','प्लम्बर',['Fixes water pipes','पानीको पाइप मिलाउने']],['tailor','लुगा सिउने कालिगड',['Sews clothes','लुगा सिउने']],['potter','कुमाले',['Makes clay pots','माटाका भाँडा बनाउने']]],[a,x,y]=shuf(M);return q([`What does a ${a[0]} do?`,`${a[1]}को काम के हो?`],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0].toLowerCase()}.`,`${a[1]}: ${a[2][1]}।`]])}],f:`
Which job deserves respect? ~ सम्मान पाउनुपर्ने पेसा कुन हो? || Every honest job ~ हरेक इमानदार पेसा | Only office jobs ~ कार्यालयको मात्र | Only high pay ~ धेरै तलबको मात्र
At home, who should share the housework? ~ घरको काम कसले गर्नुपर्छ? |broom| Everyone ~ सबै मिलेर | Only mother ~ आमाले मात्र | Only daughters ~ छोरीले मात्र
A cleaner comes to your street. You... ~ टोलमा सफाइकर्मी आउनुभयो। के गर्ने? || Say thank you ~ धन्यवाद भन्ने | Throw more waste ~ झन् फोहोर फाल्ने | Mock ~ गिज्याउने
In group work one child is slow. You... ~ समूह काममा एक साथी ढिलो छ। के गर्ने? || Help them ~ सघाउने | Scold them ~ गाली गर्ने | Leave them out ~ हटाउने
Children under 14 should not... ~ 14 वर्षमुनिका बालबालिकालाई के गराउनु हुँदैन? || Work as labourers ~ श्रमिकको काम | Study ~ पढाइ | Play ~ खेल
Men and women doing the same work should get... ~ उस्तै काम गर्ने महिला र पुरुषले के पाउनुपर्छ? |money-bag| Equal pay ~ बराबर ज्याला | Different pay ~ फरक ज्याला | No pay ~ ज्याला नपाउने`}),
wk('Our economy and local products ~ आर्थिक क्रियाकलाप र स्थानीय उत्पादन','Buy local and the money stays near. ~ स्थानीय किने पैसा गाउँमै रहन्छ।','basket',{s:`
Which work earns money? ~ आय हुने आर्थिक काम कुन हो? | Selling milk ~ दुध बेच्नु, Driving a taxi ~ ट्याक्सी चलाउनु, Running a hotel ~ होटल चलाउनु | People pay for it. ~ यसको पैसा पाइन्छ।
Which work is done for love, not money? ~ पैसाका लागि नभई मायाले गरिने काम कुन हो? | Caring for grandmother ~ हजुरआमाको हेरचाह, Playing with your sister ~ बहिनीसँग खेल्नु, Cleaning a temple freely ~ निःशुल्क मन्दिर सफा गर्नु | No one pays for it. ~ यसको पैसा लिइँदैन।`,f:`
Which place is known for juju dhau, sweet yoghurt? ~ जुजु धौका लागि प्रसिद्ध ठाउँ कुन हो? || Bhaktapur ~ भक्तपुर | Jumla ~ जुम्ला | Ilam ~ इलाम
Which place is known for metal pots called karuwa? ~ करुवाका लागि प्रसिद्ध ठाउँ कुन हो? || Palpa ~ पाल्पा | Jhapa ~ झापा | Dolpa ~ डोल्पा
Which place is known for Mithila painting? ~ मिथिला चित्रकलाका लागि प्रसिद्ध ठाउँ कुन हो? |artist-palette| Janakpur ~ जनकपुर | Namche ~ नाम्चे | Baglung ~ बागलुङ
What is saving? ~ बचत के हो? |money-bag| Keeping some money for later ~ पछिका लागि पैसा राख्नु | Spending it all ~ सबै खर्च गर्नु | Losing it ~ हराउनु
Income 900, spending 700. How much is saved? ~ आय 900, खर्च 700। बचत कति हुन्छ? || 200 | 1600 | 700
Why buy goods made in Nepal? ~ स्वदेशी सामान किन किन्ने? |shopping-bags| It gives work to people here ~ यहीँका मानिसले काम पाउँछन् | It is always free ~ सधैँ निःशुल्क हुन्छ | It never breaks ~ कहिल्यै बिग्रिँदैन`}),
wk('Main work of the country ~ देशका मुख्य आर्थिक क्षेत्र','Farming, industry, trade, tourism, services. ~ कृषि, उद्योग, व्यापार, पर्यटन, सेवा।','snow-capped-mountain',{s:`
Which one is part of tourism? ~ पर्यटन क्षेत्रमा पर्ने कुन हो? | Trekking guide ~ पदयात्रा गाइड, Hotel ~ होटल, Rafting company ~ र्‍याफ्टिङ कम्पनी | Visitors use it. ~ यो पर्यटकले प्रयोग गर्छन्।
Which one is part of farming? ~ कृषि क्षेत्रमा पर्ने कुन हो? | Poultry farm ~ कुखुरापालन, Vegetable field ~ तरकारी खेती, Fish pond ~ माछापालन | It gives food. ~ यसले खाना दिन्छ।
Which one is a service? ~ सेवा क्षेत्रमा पर्ने कुन हो? | Bank ~ बैंक, School ~ विद्यालय, Hospital ~ अस्पताल | It helps people, it makes no goods. ~ यसले सामान बनाउँदैन, सेवा दिन्छ।`,f:`
Most rural families in Nepal work in... ~ नेपालका धेरै ग्रामीण परिवारको मुख्य पेसा के हो? |sheaf-of-rice| Farming ~ कृषि | Space travel ~ अन्तरिक्ष यात्रा | Shipping ~ पानीजहाज
What is remittance? ~ विप्रेषण के हो? |airplane| Money sent home from abroad ~ विदेशबाट घर पठाएको पैसा | A kind of rice ~ एक किसिमको धान | A tax ~ कर
What draws most trekkers to Nepal? ~ पदयात्रीलाई नेपालतिर के तान्छ? |snow-capped-mountain| Mountains ~ हिमाल | Beaches ~ समुद्र किनार | Deserts ~ मरुभूमि
Which natural resource can Nepal turn into electricity? ~ नेपालले केबाट धेरै बिजुली निकाल्न सक्छ? |water-wave| Rivers ~ नदी | Oil wells ~ तेल खानी | Sea waves ~ समुद्री छाल`}),
wk('Earth: inside and out ~ पृथ्वीको बनोट','Crust, mantle, core. ~ भूपटल, म्यान्टल, केन्द्र।','globe-showing-asia-australia',{f:`
What is the thin outer layer of Earth? ~ पृथ्वीको बाहिरी पातलो तह कुन हो? || Crust ~ भूपटल | Core ~ केन्द्र | Mantle ~ म्यान्टल
What is the hot centre of Earth? ~ पृथ्वीको सबैभन्दा भित्री तातो भाग कुन हो? || Core ~ केन्द्र | Crust ~ भूपटल | Soil ~ माटो
Which layer lies between crust and core? ~ भूपटल र केन्द्रबिचको तह कुन हो? || Mantle ~ म्यान्टल | Ocean ~ महासागर | Air ~ वायु
How much of Earth’s surface is water? ~ पृथ्वीको सतहमा पानी करिब कति छ? |water-wave| 71 percent ~ 71 प्रतिशत | 10 percent ~ 10 प्रतिशत | 100 percent ~ 100 प्रतिशत
How many continents are there? ~ महादेश कति छन्? |globe-showing-europe-africa| 7 | 5 | 10
How many oceans are there? ~ महासागर कति छन्? |water-wave| 5 | 7 | 2
Which is the largest ocean? ~ सबैभन्दा ठुलो महासागर कुन हो? || Pacific ~ प्रशान्त महासागर | Arctic ~ आर्कटिक महासागर | Indian ~ हिन्द महासागर
Which is the largest continent? ~ सबैभन्दा ठुलो महादेश कुन हो? |globe-showing-asia-australia| Asia ~ एसिया | Europe ~ युरोप | Australia ~ अस्ट्रेलिया
Which line divides Earth into north and south? ~ पृथ्वीलाई उत्तर र दक्षिणमा बाँड्ने रेखा कुन हो? || Equator ~ भूमध्यरेखा | Road ~ सडक | Border ~ सिमाना
In which continent is Nepal? ~ नेपाल कुन महादेशमा पर्छ? |flag-nepal| Asia ~ एसिया | Africa ~ अफ्रिका | Europe ~ युरोप
What shape is Earth? ~ पृथ्वीको आकार कस्तो छ? || Nearly round like a ball ~ झन्डै बल जस्तै गोलो | Flat ~ समथर | Square ~ वर्गाकार
What is a globe? ~ ग्लोब के हो? || A small model of Earth ~ पृथ्वीको सानो नमुना | A lamp ~ बत्ती | A ball game ~ बल खेल`}),
wk('Land and climate of Nepal ~ नेपालको भूबनोट र हावापानी','High is cold. Low is hot. ~ अग्लो ठाउँ चिसो, होचो ठाउँ तातो।','mountain',{s:`
Which one belongs to the Himalayan region? ~ हिमाली प्रदेशमा पाइने कुन हो? | Yak ~ याक, Buckwheat ~ फापर, Snow leopard ~ हिउँचितुवा | It is cold and high. ~ यो चिसो र अग्लो ठाउँ हो।
Which one belongs to the hill region? ~ पहाडी प्रदेशमा पाइने कुन हो? | Terraced fields ~ गह्रे खेत, Rhododendron ~ लालीगुराँस, Oranges ~ सुन्तला | It has steps of land and mild weather. ~ यहाँ गह्रा र मध्यम हावापानी हुन्छ।
Which one belongs to the Terai? ~ तराईमा पाइने कुन हो? | Rhino ~ गैँडा, Sal forest ~ सालको वन, Mango orchards ~ आँप बगैँचा | It is low, flat and hot. ~ यो होचो, समथर र तातो हुन्छ।`,f:`
Which region is called the food store of Nepal? ~ नेपालको अन्न भण्डार भनेर कुन प्रदेश चिनिन्छ? |sheaf-of-rice| Terai ~ तराई | Himal ~ हिमाल | Hill ~ पहाड
Why do fewer people live in the Himalayas? ~ हिमालमा थोरै मानिस किन बस्छन्? || Cold and steep land ~ चिसो र भिरालो जमिन | Too many shops ~ धेरै पसल | Too flat ~ धेरै समथर
Which season brings most of Nepal’s rain? ~ नेपालमा सबैभन्दा धेरै पानी कुन समयमा पर्छ? |cloud-with-rain| Monsoon, Asar to Bhadau ~ वर्षा, असारदेखि भदौ | Winter ~ जाडो | Spring ~ वसन्त
Which soil is best for rice? ~ धानका लागि राम्रो माटो कुन हो? |sheaf-of-rice| Alluvial soil ~ पाँगो माटो | Rocky soil ~ ढुङ्गे माटो | Snow ~ हिउँ`}),
wk('Know the disaster ~ विपत् चिनौँ','Know the signs. Keep a ready bag. ~ सङ्केत चिन। झोला तयार राख।','warning',{m:[()=>{const M=[['The ground shakes','जमिन हल्लियो',['Earthquake','भूकम्प']],['Mud slides down a hill','पहाडबाट माटो खस्यो',['Landslide','पहिरो']],['The river covers the fields','नदीले खेत डुबायो',['Flood','बाढी']],['No rain for many months','महिनौँ पानी परेन',['Drought','खडेरी']],['Snow rushes down a mountain','हिमालबाट हिउँ बगेर आयो',['Avalanche','हिमपहिरो']],['Flames spread in a forest','वनमा आगो फैलियो',['Forest fire','डढेलो']]],[a,x,y]=shuf(M);return q([`${a[0]}. Which disaster is it?`,`${a[1]}। यो कुन विपत् हो?`],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0].toLowerCase()}.`,`${a[1]}: ${a[2][1]}।`]])}],f:`
What do you do during an earthquake indoors? ~ घरभित्र हुँदा भूकम्प आए के गर्ने? || Drop, cover, hold on ~ घुँडा टेक, ओत लाग, समात | Use the lift ~ लिफ्ट चढ्ने | Jump out ~ झ्यालबाट हाम फाल्ने
Which one goes in an emergency bag? ~ आपत्कालीन झोलामा के राख्ने? |backpack| Water, torch, medicine ~ पानी, टर्च, औषधी | Toys only ~ खेलौना मात्र | Bricks ~ इँटा
Thunder is near and you are in a field. You... ~ खेतमा छौ, चट्याङ पर्दै छ। के गर्ने? |cloud-with-lightning| Go inside a building ~ घरभित्र जाने | Stand under a tall tree ~ अग्लो रूखमुनि बस्ने | Hold a metal rod ~ फलामको छड समात्ने
What can stop landslides? ~ पहिरो रोक्न के गर्ने? |deciduous-tree| Plant trees on slopes ~ भिरालोमा रूख रोप्ने | Cut the slope ~ भिर काट्ने | Remove grass ~ घाँस उखेल्ने
Which sign warns of a landslide? ~ पहिरो जान सक्ने सङ्केत कुन हो? || New cracks in the ground ~ जमिनमा नयाँ चिरा | Birds singing ~ चराको गीत | A rainbow ~ इन्द्रेणी
Flood water is rising. Where do you go? ~ बाढी बढ्दै छ। कहाँ जाने? |water-wave| Higher ground ~ अग्लो ठाउँ | The river bank ~ नदी किनार | The cellar ~ भुइँमुनिको कोठा`}),
wk('Maps and symbols ~ नक्सा र सङ्केत','The top of a map is north. ~ नक्साको माथिल्लो भाग उत्तर हो।','world-map',{m:[()=>{const D=[['north','उत्तर'],['east','पूर्व'],['south','दक्षिण'],['west','पश्चिम']],i=R(0,3),b=R(0,1),a=D[(i+(b?1:3))%4],o=D[(i+2)%4],s=D[(i+(b?3:1))%4],C=p=>[p[0][0].toUpperCase()+p[0].slice(1),p[1]];return q([`You face ${D[i][0]}. What is on your ${b?'right':'left'}?`,`तिमी ${D[i][1]}तिर फर्केका छौ। ${b?'दायाँ':'बायाँ'} पट्टि के पर्छ?`],C(a),[C(o),C(s)],[['Going right: north, east, south, west.','दायाँ घुम्दा: उत्तर, पूर्व, दक्षिण, पश्चिम।']],'compass')},
 ()=>{const k=pick([2,5,10]),n=R(2,9);return q([`1 cm on a map is ${k} km. How far is ${n} cm?`,`नक्सामा 1 सेमी बराबर ${k} किमी। ${n} सेमी कति हो?`],[`${n*k} km`,`${n*k} किमी`],[[`${n*k+k} km`,`${n*k+k} किमी`],[`${n*k*10} km`,`${n*k*10} किमी`]],[[`${n} × ${k} = ${n*k}`,`${n} × ${k} = ${n*k}`]],'world-map')}],f:`
What explains the signs on a map? ~ नक्साका चिह्नको अर्थ केले बताउँछ? || The key ~ सङ्केत सूची | The title ~ शीर्षक | The page number ~ पृष्ठ सङ्ख्या
Which colour shows water on a map? ~ नक्सामा पानी कुन रङले देखाइन्छ? || Blue ~ नीलो | Red ~ रातो | Yellow ~ पहेँलो
Which country is north of Nepal? ~ नेपालको उत्तरमा कुन देश छ? |flag-nepal| China ~ चीन | India ~ भारत | Bhutan ~ भुटान
Which province has Kathmandu? ~ काठमाडौँ कुन प्रदेशमा पर्छ? || Bagmati ~ बागमती | Karnali ~ कर्णाली | Koshi ~ कोशी
How many districts does Nepal have? ~ नेपालमा कति जिल्ला छन्? || 77 | 75 | 7`})
];
}
