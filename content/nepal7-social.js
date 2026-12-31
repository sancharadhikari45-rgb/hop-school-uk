/* NEPAL CLASS 7 SOCIAL STUDIES AND HUMAN VALUES, a whole school year: 32 weeks, five lessons in every week.
   Follows the nine units of Nepal's Class 7 book. Census figures are from the 2078 BS census.
   Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(107,'social'), {R,pick,shuf,num,how} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:h});
const n = (t,a,steps,h,pic,f) => how(num(t,a,steps,pic,f),h);
/* pairs [English, Nepali, [answer, answer in Nepali]] asked one way */
const pairs = (L,e,k,pic) => () => { const [a,x,y] = shuf(L); return q([e(a[0]),k(a[1])],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };
/* which of three things happened first: [year, English, Nepali] */
const first = L => () => { const p = shuf(L).slice(0,3).sort((a,b) => a[0]-b[0]); return q(['Which one happened first?','सबैभन्दा पहिले कुन भयो?'],[p[0][1],p[0][2]],[[p[1][1],p[1][2]],[p[2][1],p[2][2]]],p.map(x => [`${x[0]} BS: ${x[1]}`,`वि.सं. ${x[0]}: ${x[2]}`]),'calendar') };

COURSE[107].social = [
/* ---- first term ---- */
wk('How society grew ~ समाजको उत्पत्ति र विकास','Hunting, herding, farming, industry, information. ~ सिकारी, पशुपालन, कृषि, औद्योगिक, सूचना युग।','busts-in-silhouette',{m:[pairs([['Hunting age','सिकारी युग',['Stone tools and caves','ढुङ्गाका हतियार र गुफा']],['Herding age','पशुपालन युग',['Moving with animals','पशुसँगै घुमफिर']],['Farming age','कृषि युग',['Villages and crops','गाउँ र बाली']],['Industrial age','औद्योगिक युग',['Factories and machines','कारखाना र मेसिन']],['Information age','सूचना युग',['Computers and internet','कम्प्युटर र इन्टरनेट']]],a=>`What marks the ${a.toLowerCase()}?`,a=>`${a}को विशेषता के हो?`)],f:`
Learning how to live in a group is... ~ समूहमा बस्ने तरिका सिक्नु के हो? || Socialisation ~ सामाजिकीकरण | Migration ~ बसाइँसराइ | Erosion ~ क्षयीकरण
Where does socialisation begin? ~ सामाजिकीकरण कहाँबाट सुरु हुन्छ? |house| Family ~ परिवार | Bank ~ बैंक | Court ~ अदालत
Which one also teaches us to live with others? ~ अरूसँग बस्न अरू कसले सिकाउँछ? |school| School and friends ~ विद्यालय र साथी | Empty rooms ~ खाली कोठा | Traffic lights only ~ ट्राफिक बत्ती मात्र
What let early people settle by rivers? ~ आदिमानव नदीकिनार किन बसे? |water-wave| Water and good soil ~ पानी र मलिलो माटो | Cold wind ~ चिसो हावा | Big waves ~ ठुला छाल
Which one is a good side of social change? ~ सामाजिक परिवर्तनको राम्रो पक्ष कुन हो? || Girls and boys both study ~ छोराछोरी दुवै पढ्छन् | More quarrels ~ धेरै झगडा | Lost languages ~ भाषा हराउनु
Which one is a bad side of fast change? ~ तीव्र परिवर्तनको नराम्रो पक्ष कुन हो? || Old skills are forgotten ~ पुराना सीप हराउँछन् | Better health ~ राम्रो स्वास्थ्य | More schools ~ धेरै विद्यालय
Sharing work by skill is... ~ सीपअनुसार काम बाँड्नु के हो? || Division of labour ~ श्रम विभाजन | A holiday ~ बिदा | A census ~ जनगणना
What came first? ~ सबैभन्दा पहिले के आयो? || Hunting ~ सिकार | Factories ~ कारखाना | Internet ~ इन्टरनेट`}),
wk('District Coordination Committee ~ जिल्ला समन्वय समिति','It links the local levels of one district. ~ यसले जिल्लाभित्रका स्थानीय तहलाई जोड्छ।','classical-building',{f:`
What does the District Coordination Committee do? ~ जिल्ला समन्वय समितिले के गर्छ? || Coordinates local levels ~ स्थानीय तहबिच समन्वय | Prints money ~ नोट छाप्छ | Runs the army ~ सेना चलाउँछ
Who elects the committee? ~ समितिलाई कसले चुन्छ? |ballot-box-with-ballot| The District Assembly ~ जिल्ला सभा | The Supreme Court ~ सर्वोच्च अदालत | School pupils ~ विद्यार्थी
How many members can it have at most? ~ समितिमा बढीमा कति सदस्य हुन्छन्? || 9 | 20 | 3
At least how many women must be in it? ~ समितिमा कम्तीमा कति महिला हुनुपर्छ? || 3 | 0 | 9
Who sits in the District Assembly? ~ जिल्ला सभामा को हुन्छन्? || Heads and deputies of local levels ~ पालिकाका प्रमुख र उपप्रमुख | All shopkeepers ~ सबै पसले | Only ministers ~ मन्त्री मात्र
How long is one term? ~ एक कार्यकाल कति वर्षको हुन्छ? |calendar| 5 years ~ 5 वर्ष | 1 year ~ 1 वर्ष | 10 years ~ 10 वर्ष
How many such committees are there in Nepal? ~ नेपालमा कति जिल्ला समन्वय समिति छन्? || 77 | 7 | 753
Two municipalities argue over a river. Who helps them agree? ~ दुई पालिकाको नदीको विवादमा कसले समन्वय गर्छ? |water-wave| The coordination committee ~ जिल्ला समन्वय समिति | The airport ~ विमानस्थल | A cinema ~ चलचित्र भवन
It also watches over... ~ यसले अरू के अनुगमन गर्छ? || Development work ~ विकास निर्माण | Football scores ~ फुटबलको अङ्क | The weather ~ मौसम
“To coordinate” means... ~ “समन्वय” को अर्थ के हो? || Help parts work together ~ मिलेर काम गराउनु | Fight ~ झगडा गर्नु | Count ~ गन्नु
How many people lead the committee? ~ समितिको नेतृत्वमा को को हुन्छन्? || A chief and a deputy ~ प्रमुख र उपप्रमुख | Ten judges ~ दश न्यायाधीश | One king ~ एक राजा
Which body is closest to your home? ~ घरको सबैभन्दा नजिकको सरकारी निकाय कुन हो? |house| Ward office ~ वडा कार्यालय | Federal Parliament ~ सङ्घीय संसद् | Province office ~ प्रदेश कार्यालय`}),
wk('Development: works and hopes ~ विकासका पूर्वाधार र सम्भावना','Use what we have, and leave some for later. ~ भएको स्रोत चलाऊ, भोलिलाई पनि जोगाऊ।','building-construction',{s:`
Which one is education infrastructure? ~ शिक्षाको पूर्वाधार कुन हो? | School ~ विद्यालय, Library ~ पुस्तकालय, Training centre ~ तालिम केन्द्र | People learn there. ~ त्यहाँ सिकिन्छ।
Which one is health infrastructure? ~ स्वास्थ्यको पूर्वाधार कुन हो? | Hospital ~ अस्पताल, Health post ~ स्वास्थ्य चौकी, Laboratory ~ प्रयोगशाला | It keeps people well. ~ यसले स्वस्थ राख्छ।
Which one is communication infrastructure? ~ सञ्चारको पूर्वाधार कुन हो? | Phone tower ~ फोन टावर, Radio station ~ रेडियो स्टेसन, Post office ~ हुलाक | It carries messages. ~ यसले सन्देश पुर्‍याउँछ।
Which one is transport infrastructure? ~ यातायातको पूर्वाधार कुन हो? | Ropeway ~ रोपवे, Tunnel ~ सुरुङ, Highway ~ राजमार्ग | It moves people and goods. ~ यसले मान्छे र सामान ओसार्छ।`,f:`
Development that saves resources for the future is... ~ भावी पुस्तालाई पनि स्रोत जोगाउने विकास कुन हो? || Sustainable ~ दिगो विकास | Quick ~ छिटो विकास | Costly ~ महँगो विकास
Which gift of nature can bring Nepal most power? ~ नेपाललाई धेरै बिजुली दिने प्राकृतिक देन कुन हो? |water-wave| Rivers ~ नदी | Sea ~ समुद्र | Oil wells ~ तेलखानी
Which one attracts tourists to Nepal? ~ नेपालमा पर्यटक केले तान्छ? |snow-capped-mountain| Mountains and culture ~ हिमाल र संस्कृति | Beaches ~ समुद्रतट | Oil ~ तेल
What makes building roads hard in Nepal? ~ नेपालमा सडक बनाउन किन गाह्रो छ? |mountain| Steep land ~ भिरालो जमिन | Too much sea ~ धेरै समुद्र | No people ~ मान्छे नहुनु
Who should help plan a village road? ~ गाउँको सडकको योजना कसले बनाउनुपर्छ? || The people and the ward ~ जनता र वडा | One contractor alone ~ एक ठेकेदार मात्र | Strangers ~ अपरिचित`}),
wk('Values, rites and faiths ~ मूल्य मान्यता, संस्कार र धर्म','Honesty, respect, kindness, tolerance. ~ इमानदारी, सम्मान, दया, सहिष्णुता।','folded-hands',{m:[pairs([['Hindu','हिन्दु',['Temple','मन्दिर']],['Buddhist','बौद्ध',['Monastery','गुम्बा']],['Muslim','इस्लाम',['Mosque','मस्जिद']],['Christian','क्रिश्चियन',['Church','चर्च']],['Sikh','सिख',['Gurdwara','गुरुद्वारा']]],a=>`Where do ${a} people pray?`,a=>`${a} धर्म मान्नेहरू कहाँ प्रार्थना गर्छन्?`,'folded-hands')],f:`
Nwaran is the rite for... ~ न्वारन केको संस्कार हो? |baby| Naming a baby ~ बच्चाको नामकरण | A wedding ~ विवाह | A harvest ~ बाली भित्र्याउने
Pasni (annaprashan) is... ~ पास्नी के हो? |cooked-rice| A baby’s first rice ~ बच्चाको पहिलो अन्न | A first job ~ पहिलो जागिर | A first exam ~ पहिलो परीक्षा
Which one is a human value? ~ मानवीय मूल्य कुन हो? || Honesty ~ इमानदारी | Greed ~ लोभ | Anger ~ रिस
Nepal is a secular state. This means... ~ नेपाल धर्मनिरपेक्ष छ। यसको अर्थ के हो? || All faiths are respected ~ सबै धर्मको सम्मान | Only one faith ~ एउटै धर्म | No festivals ~ चाड नमनाउने
A friend prays in a different way. You should... ~ साथीको प्रार्थना फरक छ। के गर्ने? || Respect it ~ सम्मान गर्ने | Laugh ~ हाँस्ने | Stop them ~ रोक्ने
A rule everybody in a society follows without a law is a... ~ कानुन नभए पनि समाजले मान्ने नियम के हो? || Norm ~ सामाजिक मान्यता | Tax ~ कर | Bill ~ विधेयक
Rites for a person who has died are... ~ मृत्युपछि गरिने संस्कार के हो? || Funeral rites ~ अन्त्येष्टि | Naming rites ~ न्वारन | Wedding rites ~ विवाह
Spending too much on rites leads to... ~ संस्कारमा अति खर्चले के हुन्छ? |money-bag| Debt ~ ऋण | Health ~ स्वास्थ्य | Peace ~ शान्ति`}),
wk('Festivals and traditions ~ चाडपर्व र परम्परा','Each festival has a season, a story and a food. ~ हरेक चाडको ऋतु, कथा र खाना हुन्छ।','diya-lamp',{m:[pairs([['Dashain','दसैँ',['Tika and jamara','टीका र जमरा']],['Tihar','तिहार',['Lights and bhai tika','दीप र भाइटीका']],['Chhath','छठ',['Worship of the sun','सूर्यको पूजा']],['Maghi','माघी',['New year of the Tharu','थारूको नयाँ वर्ष']],['Udhauli and Ubhauli','उधौली उभौली',['Sakela dance of the Kirat','किरातको साकेला नाच']],['Buddha Jayanti','बुद्ध जयन्ती',['Birth of the Buddha','बुद्धको जन्म']],['Eid','इद',['End of the Ramadan fast','रमजानको व्रत सकिएको']],['Indra Jatra','इन्द्रजात्रा',['Kumari’s chariot in Kathmandu','काठमाडौँमा कुमारीको रथ']],['Gaura','गौरा',['Deuda dance of the far west','सुदूरपश्चिमको देउडा नाच']]],a=>`${a}: which one goes with it?`,a=>`${a}सँग के मिल्छ?`)],f:`
Gai Jatra remembers... ~ गाईजात्रा कसको सम्झनामा मनाइन्छ? |cow| People who died that year ~ त्यो वर्ष मृत्यु भएका | New babies ~ नवजात शिशु | Kings only ~ राजा मात्र
Why do festivals matter? ~ चाडपर्व किन महत्त्वपूर्ण छन्? || They join people ~ मान्छे जोड्छन् | They stop work for ever ~ सधैँ काम रोक्छन् | They divide people ~ मान्छे छुट्ट्याउँछन्
Which way of celebrating is best? ~ कसरी मनाउनु राम्रो हो? || Simply and safely ~ सादा र सुरक्षित | With loans ~ ऋण काढेर | With fights ~ झगडा गरेर
Machhindranath’s chariot is pulled in... ~ मच्छिन्द्रनाथको रथ कहाँ तानिन्छ? || Lalitpur ~ ललितपुर | Jumla ~ जुम्ला | Ilam ~ इलाम`}),
wk('Our clothes and dishes ~ हाम्रा वेशभूषा र परिकार','Climate and crops shape what we wear and eat. ~ हावापानी र बालीले पहिरन र खाना बनाउँछ।','thread',{m:[pairs([['Yomari','योमरी',['Newar','नेवार']],['Dhikri','ढिक्री',['Tharu','थारू']],['Kinema','किनेमा',['Limbu and Rai','लिम्बु र राई']],['Butter tea','नुनिलो चिया',['Sherpa','शेर्पा']],['Tarua and bagiya','तरुवा र बगिया',['Maithil','मैथिल']],['Kanchemba','कञ्चम्बा',['Thakali','थकाली']]],a=>`${a}: which community is it famous in?`,a=>`${a} कुन समुदायको प्रसिद्ध परिकार हो?`),pairs([['Haku patasi','हाकु पटासी',['Newar women','नेवार महिला']],['Bakkhu','बख्खु',['Sherpa and Tamang people','शेर्पा र तामाङ']],['Dhoti and kurta','धोती कुर्ता',['Men of the Terai','तराईका पुरुष']],['Ghalek','घलेक',['Magar and Gurung people','मगर र गुरुङ']]],a=>`Who wears ${a.toLowerCase()}?`,a=>`${a} कसको पहिरन हो?`)],f:`
Why do people in the mountains wear thick wool? ~ हिमालमा बाक्लो ऊनी लुगा किन लगाइन्छ? |scarf| It is very cold ~ धेरै जाडो हुन्छ | It is cheap ~ सस्तो हुन्छ | It rains fire ~ आगो पर्छ
Why do people in the Terai wear thin cotton? ~ तराईमा पातलो सुती लुगा किन लगाइन्छ? |sun| It is hot ~ गर्मी हुन्छ | It snows ~ हिउँ पर्छ | It is windy ~ हावा चल्छ
Dhido is made from... ~ ढिँडो केबाट बन्छ? || Millet or maize flour ~ कोदो वा मकैको पिठो | Milk ~ दुध | Fish ~ माछा
Gundruk is made from... ~ गुन्द्रुक केबाट बन्छ? |leafy-green| Green leaves ~ साग | Meat ~ मासु | Sugar ~ चिनी`}),
wk('Nationality, great people and child clubs ~ राष्ट्रियता, विभूति र बाल क्लब','Love the land, learn from its heroes, act together. ~ देशलाई माया, विभूतिबाट सिकाइ, मिलेर काम।','flag-nepal',{m:[pairs([['Bhanubhakta Acharya','भानुभक्त आचार्य',['Ramayana in Nepali','नेपाली रामायण']],['Laxmi Prasad Devkota','लक्ष्मीप्रसाद देवकोटा',['Muna Madan','मुनामदन']],['Amshuvarma','अंशुवर्मा',['Kailashkut Bhawan','कैलाशकुट भवन']],['Bhimsen Thapa','भीमसेन थापा',['Dharahara','धरहरा']],['Pasang Lhamu Sherpa','पासाङ ल्हामु शेर्पा',['First Nepali woman on Sagarmatha','सगरमाथा चढ्ने पहिलो नेपाली महिला']],['Balbhadra Kunwar','बलभद्र कुँवर',['Battle of Nalapani','नालापानीको युद्ध']],['Sita','सीता',['Mithila','मिथिला']]],a=>`${a}: which one fits?`,a=>`${a}सँग के मिल्छ?`)],f:`
How do we respect the national flag? ~ राष्ट्रिय झन्डाको सम्मान कसरी गर्ने? |flag-nepal| Keep it clean and high ~ सफा र माथि राखेर | Drop it ~ खसालेर | Draw on it ~ त्यसमा कोरेर
What do we do during the national anthem? ~ राष्ट्रिय गान बज्दा के गर्ने? || Stand still ~ सिधा उभिने | Talk ~ कुरा गर्ने | Run ~ दौडने
What colour is Nepal’s national flower? ~ नेपालको राष्ट्रिय फूलको रङ कस्तो हुन्छ? || Red ~ रातो | Blue ~ नीलो | Black ~ कालो
Who are the members of a child club? ~ बाल क्लबका सदस्य को हुन्? || Children under 18 ~ 18 वर्षमुनिका बालबालिका | Only teachers ~ शिक्षक मात्र | Only parents ~ अभिभावक मात्र
Which one is a job of a child club? ~ बाल क्लबको काम कुन हो? || Speaking up against child marriage ~ बालविवाहविरुद्ध आवाज | Collecting tax ~ कर उठाउनु | Selling land ~ जग्गा बेच्नु
How should a child club make decisions? ~ बाल क्लबले निर्णय कसरी गर्ने? || Discuss, then vote ~ छलफल गरी मतदान | The loudest wins ~ चर्को बोल्नेले | By a coin only ~ सिक्काले मात्र`}),
wk('The state and democracy ~ राज्य र लोकतान्त्रिक संस्कार','People, land, government, sovereignty. ~ जनसङ्ख्या, भूमि, सरकार, सार्वभौमसत्ता।','ballot-box-with-ballot',{s:`
Which one is a basic element of a state? ~ राज्यको आधारभूत तत्त्व कुन हो? | Population ~ जनसङ्ख्या, Territory ~ भूभाग, Government ~ सरकार, Sovereignty ~ सार्वभौमसत्ता | A state cannot exist without it. ~ यसविना राज्य बन्दैन।
Which one shows democratic culture? ~ लोकतान्त्रिक संस्कार कुन हो? | Listening to others ~ अरूको कुरा सुन्नु, Accepting a vote result ~ मतको नतिजा मान्नु, Free discussion ~ खुला छलफल | It gives everyone a voice. ~ यसले सबैलाई आवाज दिन्छ।
Which one goes against democracy? ~ लोकतन्त्रविरुद्धको व्यवहार कुन हो? | Buying votes ~ मत किन्नु, Threatening voters ~ मतदातालाई धम्क्याउनु, Silencing others ~ अरूलाई बोल्न नदिनु | It takes away people’s choice. ~ यसले जनताको छनोट खोस्छ।`,f:`
Supreme power of a state to decide for itself is... ~ राज्यले आफ्नो निर्णय आफैँ गर्ने सर्वोच्च शक्ति के हो? || Sovereignty ~ सार्वभौमसत्ता | Population ~ जनसङ्ख्या | Climate ~ हावापानी
Who holds sovereignty in Nepal? ~ नेपालको सार्वभौमसत्ता कसमा छ? |flag-nepal| The people ~ जनतामा | One king ~ राजामा | One company ~ कम्पनीमा
At what age can a Nepali vote? ~ नेपालीले कति वर्षमा मत दिन पाउँछन्? |ballot-box-with-ballot| 18 | 16 | 25
Which body makes laws? ~ कानुन बनाउने अङ्ग कुन हो? || Legislature ~ व्यवस्थापिका | Judiciary ~ न्यायपालिका | Executive ~ कार्यपालिका
Which body explains the law and gives justice? ~ कानुनको व्याख्या र न्याय दिने अङ्ग कुन हो? |balance-scale| Judiciary ~ न्यायपालिका | Legislature ~ व्यवस्थापिका | Executive ~ कार्यपालिका
Which body puts laws into action? ~ कानुन लागु गर्ने अङ्ग कुन हो? || Executive ~ कार्यपालिका | Judiciary ~ न्यायपालिका | Legislature ~ व्यवस्थापिका`}),
wk('The Constitution of Nepal ~ नेपालको संविधान','It came into force on 3 Asoj 2072 BS. ~ यो वि.सं. 2072 असोज 3 गते जारी भयो।','scroll',{f:`
When was the present constitution announced? ~ अहिलेको संविधान कहिले जारी भयो? |calendar| 3 Asoj 2072 BS ~ वि.सं. 2072 असोज 3 | 7 Falgun 2007 BS ~ वि.सं. 2007 फागुन 7 | 1 Baisakh 2080 BS ~ वि.सं. 2080 वैशाख 1
Who made the present constitution? ~ अहिलेको संविधान कसले बनाए? || The Constituent Assembly ~ संविधानसभा | One lawyer ~ एक वकिल | The police ~ प्रहरी
What is a constitution? ~ संविधान के हो? |scroll| The main law of the country ~ देशको मूल कानुन | A history book ~ इतिहासको किताब | A map ~ नक्सा
How many parts has it? ~ संविधानमा कति भाग छन्? || 35 | 9 | 308
How many schedules has it? ~ संविधानमा कति अनुसूची छन्? || 9 | 35 | 100
How many articles has it? ~ संविधानमा कति धारा छन्? || 308 | 77 | 35
How many levels of government does it set up? ~ यसले कति तहको सरकार बनाएको छ? || 3 | 2 | 5
What kind of republic is Nepal? ~ नेपाल कस्तो गणतन्त्र हो? |flag-nepal| Federal and democratic ~ सङ्घीय लोकतान्त्रिक | Military ~ सैनिक | Royal ~ शाही
How many members has the House of Representatives? ~ प्रतिनिधिसभामा कति सदस्य हुन्छन्? || 275 | 59 | 753
How many members has the National Assembly? ~ राष्ट्रिय सभामा कति सदस्य हुन्छन्? || 59 | 275 | 77
What happens if a law clashes with the constitution? ~ संविधानसँग बाझिने कानुन के हुन्छ? || It is cancelled ~ अमान्य हुन्छ | It wins ~ त्यही लागु हुन्छ | Nothing ~ केही हुँदैन
Which court protects the constitution? ~ संविधानको रक्षा कुन अदालतले गर्छ? |balance-scale| Supreme Court ~ सर्वोच्च अदालत | District Court only ~ जिल्ला अदालत मात्र | No court ~ कुनै होइन`}),
wk('Human rights and women’s rights ~ मानव अधिकार र महिला अधिकार','Rights come with duties. ~ अधिकारसँगै कर्तव्य पनि हुन्छ।','raised-hand',{m:[pairs([['Right to equality','समानताको हक',['Same law for all','सबैलाई एउटै कानुन']],['Right to education','शिक्षाको हक',['Free basic schooling','निःशुल्क आधारभूत शिक्षा']],['Right to health','स्वास्थ्यको हक',['Free basic care','निःशुल्क आधारभूत उपचार']],['Right to information','सूचनाको हक',['Asking an office for facts','कार्यालयसँग जानकारी माग्न पाउनु']],['Right against untouchability','छुवाछुतविरुद्धको हक',['No one is kept out by caste','जातका आधारमा नरोकिनु']],['Right to privacy','गोपनीयताको हक',['No one opens your letters','अरूले चिठी नखोल्नु']]],a=>`${a}: what does it mean?`,a=>`${a}को अर्थ के हो?`)],f:`
Human Rights Day is on... ~ मानव अधिकार दिवस कहिले हो? |calendar| 10 December ~ डिसेम्बर 10 | 1 January ~ जनवरी 1 | 8 March ~ मार्च 8
International Women’s Day is on... ~ अन्तर्राष्ट्रिय महिला दिवस कहिले हो? |calendar| 8 March ~ मार्च 8 | 10 December ~ डिसेम्बर 10 | 1 May ~ मे 1
Who has human rights? ~ मानव अधिकार कसको हुन्छ? || Every person ~ सबै मान्छेको | Only rich people ~ धनीको मात्र | Only adults ~ वयस्कको मात्र
Daughters and sons have equal rights to family property. This is... ~ पैतृक सम्पत्तिमा छोराछोरीको समान हक छ। यो के हो? || The law in Nepal ~ नेपालको कानुन | A rumour ~ हल्ला | A favour ~ निगाह
Rights written in the constitution are... ~ संविधानमा लेखिएका अधिकारलाई के भनिन्छ? |scroll| Fundamental rights ~ मौलिक हक | Private wishes ~ निजी इच्छा | Old customs ~ पुराना चलन
At least what share of parliament seats go to women? ~ संसद्मा कम्तीमा कति भाग महिला हुनुपर्छ? || One third ~ एक तिहाइ | One tenth ~ दश भागको एक | None ~ हुनु पर्दैन
Your right ends where... ~ तिम्रो अधिकार कहाँ सकिन्छ? || Another’s right begins ~ अरूको अधिकार सुरु हुने ठाउँमा | You get tired ~ थाकेपछि | It gets dark ~ रात परेपछि`}),
back('First term look back ~ पहिलो त्रैमासिक दोहोर्‍याऔँ',1,10,'star'),
/* ---- second term ---- */
wk('Province government ~ प्रदेश सरकार','Chief Minister leads. The Province Assembly makes province laws. ~ मुख्यमन्त्रीले नेतृत्व गर्छन्, प्रदेश सभाले कानुन बनाउँछ।','classical-building',{m:[pairs([['Koshi','कोशी',['Biratnagar','विराटनगर']],['Madhesh','मधेश',['Janakpur','जनकपुर']],['Bagmati','बागमती',['Hetauda','हेटौँडा']],['Gandaki','गण्डकी',['Pokhara','पोखरा']],['Lumbini','लुम्बिनी',['Deukhuri','देउखुरी']],['Karnali','कर्णाली',['Birendranagar','वीरेन्द्रनगर']],['Sudurpashchim','सुदूरपश्चिम',['Godawari','गोदावरी']]],a=>`What is the capital of ${a} Province?`,a=>`${a} प्रदेशको राजधानी कुन हो?`,'classical-building')],f:`
Who leads the province government? ~ प्रदेश सरकारको नेतृत्व कसले गर्छ? || Chief Minister ~ मुख्यमन्त्री | Mayor ~ नगर प्रमुख | President ~ राष्ट्रपति
Who appoints the Province Head? ~ प्रदेश प्रमुखलाई कसले नियुक्त गर्छ? || President ~ राष्ट्रपति | Mayor ~ नगर प्रमुख | Head teacher ~ प्रधानाध्यापक
Where are province laws made? ~ प्रदेशको कानुन कहाँ बन्छ? || Province Assembly ~ प्रदेश सभा | Ward office ~ वडा कार्यालय | High Court ~ उच्च अदालत
How many provinces has Nepal? ~ नेपालमा कति प्रदेश छन्? || 7 | 5 | 77
Which one is a job of the province? ~ प्रदेश सरकारको काम कुन हो? || Province roads and hospitals ~ प्रदेशका सडक र अस्पताल | Printing passports ~ राहदानी छाप्नु | Making war ~ युद्ध गर्नु
Which one is only for the federal government? ~ सङ्घीय सरकारको मात्र काम कुन हो? || Army and foreign affairs ~ सेना र परराष्ट्र | Village paths ~ गाउँका गोरेटा | Local markets ~ स्थानीय हाट
Each province has one of these courts. ~ हरेक प्रदेशमा कुन अदालत हुन्छ? |balance-scale| High Court ~ उच्च अदालत | Supreme Court ~ सर्वोच्च अदालत | World Court ~ अन्तर्राष्ट्रिय अदालत`}),
wk('Our security agencies ~ हाम्रा सुरक्षा निकाय','Army, police, armed police, investigation. ~ सेना, प्रहरी, सशस्त्र प्रहरी, अनुसन्धान विभाग।','shield',{m:[pairs([['Nepali Army','नेपाली सेना',['Defends the country','देशको रक्षा']],['Nepal Police','नेपाल प्रहरी',['Stops and solves crime','अपराध रोकथाम र अनुसन्धान']],['Armed Police Force','सशस्त्र प्रहरी बल',['Guards the border','सीमा सुरक्षा']],['National Investigation Department','राष्ट्रिय अनुसन्धान विभाग',['Gathers secret information','गोप्य सूचना सङ्कलन']],['Traffic police','ट्राफिक प्रहरी',['Keeps roads in order','सडक व्यवस्थापन']],['Fire brigade','दमकल',['Puts out fires','आगो निभाउने']]],a=>`${a}: what is the main job?`,a=>`${a}को मुख्य काम के हो?`)],f:`
What number calls the police? ~ प्रहरीको नम्बर कति हो? |police-car| 100 | 101 | 102
What number calls the fire brigade? ~ दमकलको नम्बर कति हो? |fire-engine| 101 | 100 | 1098
What number is the child helpline? ~ बाल हेल्पलाइनको नम्बर कति हो? |telephone-receiver| 1098 | 100 | 103
What number calls the traffic police? ~ ट्राफिक प्रहरीको नम्बर कति हो? || 103 | 101 | 1098
Nepali soldiers also serve in... ~ नेपाली सैनिक विदेशमा कहाँ सेवा गर्छन्? |dove| UN peacekeeping ~ राष्ट्रसङ्घको शान्ति सेना | Space travel ~ अन्तरिक्ष यात्रा | Film making ~ चलचित्र
How can you help the police? ~ प्रहरीलाई कसरी सघाउने? || Tell the truth about what you saw ~ देखेको साँचो बताएर | Spread rumours ~ हल्ला फैलाएर | Hide clues ~ प्रमाण लुकाएर`}),
wk('Social problems and evils ~ सामाजिक समस्या र विकृति','Name it. Know the harm. Know the law. ~ चिन, असर बुझ, कानुन जान।','warning',{m:[pairs([['Child marriage','बालविवाह',['Marrying before 20','20 वर्ष नपुगी विवाह']],['Dowry','दाइजो',['Demanding goods from the bride’s home','दुलहीपक्षसँग सम्पत्ति माग्नु']],['Untouchability','छुवाछुत',['Treating people badly by caste','जातका आधारमा भेदभाव']],['Chhaupadi','छाउपडी',['Sending women out during periods','महिनावारीमा घरबाहिर राख्नु']],['Human trafficking','मानव बेचबिखन',['Selling or tricking people away','मान्छेलाई ललाई बेच्नु']],['Witch blaming','बोक्सी आरोप',['Blaming a woman for sickness','रोगको दोष महिलालाई']]],a=>`${a}: what is it?`,a=>`${a} भनेको के हो?`)],f:`
What is the legal age of marriage in Nepal? ~ नेपालमा विवाहको कानुनी उमेर कति हो? || 20 | 16 | 14
Stopping a person at a tap because of caste is... ~ जातका कारण धारामा रोक्नु के हो? |droplet| A crime ~ अपराध | A custom to keep ~ राख्नुपर्ने चलन | A joke ~ ठट्टा
A stranger offers you a well-paid job abroad with no papers. This may be... ~ अपरिचितले कागजबिना विदेशमा राम्रो काम दिने भन्यो। यो के हुन सक्छ? |warning| Trafficking ~ बेचबिखन | A school trip ~ शैक्षिक भ्रमण | A prize ~ पुरस्कार
What does child marriage often end? ~ बालविवाहले प्रायः के रोकिदिन्छ? |school| A girl’s schooling ~ छोरीको पढाइ | The rain ~ वर्षा | The harvest ~ बाली
Drug use mainly harms... ~ लागुऔषधले के बिगार्छ? || Body, mind and family ~ शरीर, मन र परिवार | Only clothes ~ लुगा मात्र | Nothing ~ केही होइन
What helps a civil society grow? ~ सभ्य समाज बन्न के चाहिन्छ? || Education and fair laws ~ शिक्षा र न्यायपूर्ण कानुन | Superstition ~ अन्धविश्वास | Fear ~ डर`}),
wk('Solving social problems ~ सामाजिक समस्याको समाधान','Learn, speak up, report, support. ~ सिक, बोल, उजुरी गर, साथ देऊ।','handshake',{f:`
You hear that a 13-year-old friend will be married. Best step? ~ 13 वर्षकी साथीको विवाह हुन लागेको थाहा पायौ। के गर्ने? |telephone-receiver| Tell a teacher or call 1098 ~ शिक्षकलाई भन्ने वा 1098 | Attend the feast ~ भोज खाने | Say nothing ~ चुप बस्ने
How can a school help? ~ विद्यालयले कसरी मद्दत गर्छ? |school| Street plays and awareness ~ सडक नाटक र चेतना | Closing gates ~ ढोका बन्द गरेर | More homework ~ धेरै गृहकार्य
What do mothers’ groups often fight against? ~ आमा समूहले प्रायः केविरुद्ध काम गर्छन्? || Alcohol abuse and violence ~ मदिरा र हिंसा | Books ~ किताब | Trees ~ रूख
Where can a victim of violence complain? ~ हिंसापीडितले कहाँ उजुरी दिने? |police-car| Police or judicial committee ~ प्रहरी वा न्यायिक समिति | A shop ~ पसल | A cinema ~ चलचित्र भवन
What does NGO stand for? ~ गैरसरकारी संस्थाको अर्थ के हो? || A group not run by government ~ सरकारले नचलाएको संस्था | A government office ~ सरकारी कार्यालय | A new game ~ नयाँ खेल
What is a rehabilitation centre for? ~ पुनर्स्थापना केन्द्र केका लागि हो? || Helping people recover ~ मान्छेलाई सामान्य जीवनमा फर्काउन | Selling goods ~ सामान बेच्न | Racing ~ दौड
What is the first step to solve a problem? ~ समस्या समाधानको पहिलो चरण के हो? || Find the cause ~ कारण खोज्ने | Blame someone ~ दोष लगाउने | Forget it ~ बिर्सने
How can media help? ~ सञ्चारमाध्यमले कसरी मद्दत गर्छ? |newspaper| By spreading true facts ~ साँचो जानकारी दिएर | By false news ~ झुटो समाचारले | By silence ~ चुप लागेर
What reduces poverty in the long run? ~ गरिबी दीर्घकालमा के ले घटाउँछ? || Skills and jobs ~ सीप र रोजगारी | Gambling ~ जुवा | More loans ~ धेरै ऋण
A neighbour is called a witch. You... ~ छिमेकीलाई बोक्सी भनियो। के गर्ने? || Speak against it ~ विरोध गर्ने | Join in ~ सामेल हुने | Spread it ~ फैलाउने
Who is responsible for ending social evils? ~ सामाजिक विकृति हटाउने जिम्मा कसको हो? || All of us ~ हामी सबैको | Only the police ~ प्रहरीको मात्र | No one ~ कसैको होइन
Which one is good support for a friend back from drug treatment? ~ लागुऔषधबाट सुध्रिएको साथीलाई कसरी साथ दिने? || Welcome and include them ~ स्वागत गरी सँगै राख्ने | Avoid them ~ टाढा रहने | Tease them ~ जिस्क्याउने`}),
wk('Conflict and peace ~ द्वन्द्व र शान्ति','Listen, find the cause, look for a win for both. ~ सुन, कारण खोज, दुवैको जित खोज।','dove',{s:`
Which one builds peace? ~ शान्ति बनाउने काम कुन हो? | Dialogue ~ संवाद, Saying sorry ~ माफी माग्नु, Fair sharing ~ न्यायपूर्ण बाँडफाँट, Mediation ~ मध्यस्थता | It brings people closer. ~ यसले मान्छे नजिक ल्याउँछ।
Which one feeds conflict? ~ द्वन्द्व बढाउने काम कुन हो? | Rumours ~ हल्ला, Insults ~ अपमान, Unfair treatment ~ भेदभाव, Revenge ~ बदला | It pushes people apart. ~ यसले मान्छे टाढा बनाउँछ।`,f:`
Two classes want the ground at the same time. Best answer? ~ दुई कक्षालाई एकैपटक मैदान चाहियो। उत्तम उपाय कुन हो? |soccer-ball| Make a timetable ~ समय तालिका बनाउने | Fight ~ झगडा गर्ने | Lock the ground ~ मैदान बन्द गर्ने
A person who helps two sides agree is a... ~ दुई पक्षलाई मिलाउने व्यक्ति को हो? || Mediator ~ मध्यस्थकर्ता | Rival ~ प्रतिद्वन्द्वी | Buyer ~ ग्राहक
When both sides give up a little it is a... ~ दुवैले अलि अलि छोडेर मिल्नु के हो? || Compromise ~ सम्झौता | War ~ युद्ध | Strike ~ हडताल
Which year did Nepal’s armed conflict end with a peace deal? ~ नेपालको सशस्त्र द्वन्द्व शान्ति सम्झौताले कहिले अन्त्य भयो? |dove| 2063 BS ~ वि.सं. 2063 | 2007 BS ~ वि.सं. 2007 | 2052 BS ~ वि.सं. 2052
Peace is not only the absence of war. It is also... ~ शान्ति युद्ध नहुनु मात्र होइन। अरू के हो? || Justice and respect ~ न्याय र सम्मान | Silence ~ मौनता | Darkness ~ अँध्यारो
World Peace Day is on... ~ विश्व शान्ति दिवस कहिले हो? |calendar| 21 September ~ सेप्टेम्बर 21 | 25 December ~ डिसेम्बर 25 | 1 May ~ मे 1
Which bird stands for peace? ~ शान्तिको प्रतीक कुन चरा हो? || Dove ~ परेवा | Eagle ~ चिल | Crow ~ काग
A small quarrel left alone can... ~ सानो झगडा नसुल्झाए के हुन सक्छ? || Grow bigger ~ ठुलो हुन्छ | Turn to gold ~ सुन हुन्छ | Always vanish ~ सधैँ हराउँछ
You are very angry. First you should... ~ धेरै रिस उठ्यो। पहिले के गर्ने? || Breathe and wait ~ सास फेरी पर्खने | Hit ~ हान्ने | Shout ~ कराउने`}),
wk('Medieval Nepal: small states ~ मध्यकालीन नेपाल: साना राज्य','Baise means 22 states, Chaubise means 24. ~ बाइसे 22 र चौबिसे 24 राज्य।','castle',{s:`
Which one was a Chaubise state? ~ चौबिसे राज्य कुन हो? | Gorkha ~ गोरखा, Lamjung ~ लमजुङ, Palpa ~ पाल्पा, Kaski ~ कास्की | It was in the Gandaki area. ~ यो गण्डकी क्षेत्रमा थियो।
Which one was a Baise state? ~ बाइसे राज्य कुन हो? | Jumla ~ जुम्ला, Doti ~ डोटी, Dailekh ~ दैलेख, Jajarkot ~ जाजरकोट | It was in the Karnali area. ~ यो कर्णाली क्षेत्रमा थियो।`,f:`
Baise states lay around which river? ~ बाइसे राज्य कुन नदी क्षेत्रमा थिए? |water-wave| Karnali ~ कर्णाली | Koshi ~ कोशी | Bagmati ~ बागमती
Chaubise states lay around which river? ~ चौबिसे राज्य कुन नदी क्षेत्रमा थिए? |water-wave| Gandaki ~ गण्डकी | Karnali ~ कर्णाली | Mahakali ~ महाकाली
How many states does “Baise” mean? ~ “बाइसे” ले कति राज्य जनाउँछ? || 22 | 24 | 12
How many states does “Chaubise” mean? ~ “चौबिसे” ले कति राज्य जनाउँछ? || 24 | 22 | 42
Which Sen king of Palpa was the most famous? ~ पाल्पाका प्रसिद्ध सेन राजा को थिए? |crown| Mukunda Sen ~ मुकुन्द सेन | Jung Bahadur ~ जङ्गबहादुर | Pratap Malla ~ प्रताप मल्ल
Sen kings ruled Palpa and... ~ सेन राजाले पाल्पासँगै कहाँ राज्य गरे? || Makwanpur ~ मकवानपुर | Lhasa ~ ल्हासा | Kathmandu ~ काठमाडौँ
Why were small states weak? ~ साना राज्य किन कमजोर थिए? || They often fought each other ~ आपसमा लडिरहन्थे | They had no hills ~ पहाड थिएन | They had no kings ~ राजा थिएनन्
Which small state later united Nepal? ~ पछि नेपाल एकीकरण गर्ने सानो राज्य कुन हो? || Gorkha ~ गोरखा | Doti ~ डोटी | Makwanpur ~ मकवानपुर
Who founded the Shah state of Gorkha in 1616 BS? ~ वि.सं. 1616 मा गोरखामा शाह राज्य कसले स्थापना गरे? || Drabya Shah ~ द्रव्य शाह | Ram Shah ~ राम शाह | Tribhuvan ~ त्रिभुवन
Which Gorkha king was famous for justice? ~ न्यायका लागि प्रसिद्ध गोरखाका राजा को थिए? |balance-scale| Ram Shah ~ राम शाह | Drabya Shah ~ द्रव्य शाह | Mukunda Sen ~ मुकुन्द सेन`}),
wk('Medieval Kathmandu Valley ~ मध्यकालीन काठमाडौँ उपत्यका','After Yaksha Malla the valley split into three. ~ यक्ष मल्लपछि उपत्यका तीन राज्यमा बाँडियो।','castle',{m:[pairs([['Pratap Malla','प्रताप मल्ल',['Writing in many languages at Hanuman Dhoka','हनुमानढोकाको बहुभाषी शिलालेख']],['Siddhi Narasimha Malla','सिद्धिनरसिंह मल्ल',['Krishna Temple of Patan','पाटनको कृष्णमन्दिर']],['Bhupatindra Malla','भूपतीन्द्र मल्ल',['Nyatapola and the 55-window palace','न्यातपोल र पचपन्न झ्याले दरबार']],['Jayasthiti Malla','जयस्थिति मल्ल',['Rules for society and measures','सामाजिक नियम र नापतौल सुधार']],['Jaya Prakash Malla','जयप्रकाश मल्ल',['Last Malla king of Kathmandu','काठमाडौँका अन्तिम मल्ल राजा']]],a=>`${a}: which one fits?`,a=>`${a}सँग के मिल्छ?`,'castle')],f:`
After Yaksha Malla the valley was split into... ~ यक्ष मल्लपछि उपत्यका कति राज्यमा बाँडियो? || 3 | 2 | 7
Which three were the valley states? ~ उपत्यकाका तीन राज्य कुन थिए? || Kathmandu, Patan, Bhaktapur ~ काठमाडौँ, पाटन, भक्तपुर | Gorkha, Doti, Ilam ~ गोरखा, डोटी, इलाम | Jumla, Palpa, Kaski ~ जुम्ला, पाल्पा, कास्की
What did the three states compete in? ~ तीन राज्यले केमा होड गर्थे? || Building fine temples ~ राम्रा मन्दिर बनाउन | Building ships ~ जहाज बनाउन | Growing tea ~ चिया रोप्न
Malla kings traded mostly with... ~ मल्ल राजाको व्यापार विशेष गरी कहाँसँग थियो? || Tibet and India ~ तिब्बत र भारत | Australia ~ अस्ट्रेलिया | Brazil ~ ब्राजिल
Which dynasty ruled the valley before the Mallas? ~ मल्लअघि उपत्यकामा प्रसिद्ध कुन वंश थियो? || Lichchhavi ~ लिच्छवि | Rana ~ राणा | Shah ~ शाह
Who ended Malla rule in the valley? ~ उपत्यकामा मल्ल शासन कसले अन्त्य गरे? || Prithvi Narayan Shah ~ पृथ्वीनारायण शाह | Mukunda Sen ~ मुकुन्द सेन | Bhimsen Thapa ~ भीमसेन थापा
What weakened the Mallas most? ~ मल्ल राज्य किन कमजोर भए? || Quarrels among themselves ~ आपसी झगडा | Too few temples ~ मन्दिर कम हुनु | Snow ~ हिउँ`}),
wk('Life, trade and art in medieval Nepal ~ मध्यकालको समाज, अर्थ र कला','Farms, crafts, Tibet trade, temples and dance. ~ खेती, हस्तकला, तिब्बत व्यापार, मन्दिर र नाच।','performing-arts',{f:`
What was the main work of medieval people? ~ मध्यकालमा मान्छेको मुख्य पेसा के थियो? |sheaf-of-rice| Farming ~ कृषि | Mining oil ~ तेल निकाल्नु | Office work ~ कार्यालयको काम
What made the Tibet trade rich? ~ तिब्बत व्यापार के ले फस्टायो? |coin| Coins, wool and salt ~ मुद्रा, ऊन र नुन | Cars ~ गाडी | Computers ~ कम्प्युटर
Which kingdom used coins made in the valley? ~ उपत्यकामा बनेका मुद्रा कुन देशमा चल्थे? |coin| Tibet ~ तिब्बत | Japan ~ जापान | France ~ फ्रान्स
Which building style is Nepal famous for? ~ नेपाल कुन वास्तुशैलीका लागि प्रसिद्ध छ? || Tiered (pagoda) style ~ तले (प्यागोडा) शैली | Igloo style ~ इग्लु शैली | Glass tower ~ काँचको टावर
The Krishna Temple of Patan is made of... ~ पाटनको कृष्णमन्दिर केले बनेको छ? || Stone ~ ढुङ्गा | Mud ~ माटो | Iron ~ फलाम
The Krishna Temple of Patan is in which style? ~ पाटनको कृष्णमन्दिर कुन शैलीको हो? || Shikhara ~ शिखर शैली | Pagoda ~ प्यागोडा शैली | Dome ~ गुम्बज शैली
How many storeys has Nyatapola? ~ न्यातपोल मन्दिर कति तलाको छ? || 5 | 3 | 9
Which dance began in Malla times in Patan? ~ मल्लकालमा पाटनमा सुरु भएको नाच कुन हो? |performing-arts| Kartik dance ~ कात्तिक नाच | Ballet ~ ब्याले | Breakdance ~ ब्रेकडान्स
Stone taps built for the public are... ~ सार्वजनिक ढुङ्गेधारा समाजका लागि के हुन्? |droplet| Water heritage ~ जलसम्पदा | Forts ~ किल्ला | Shops ~ पसल
A guthi is a... ~ गुठी भनेको के हो? || Group that cares for rites and temples ~ पूजा र सम्पदा चलाउने संस्था | War weapon ~ हतियार | Kind of coin ~ मुद्रा
A rest house built by the path is a... ~ बाटोमा बनाइएको यात्रु बस्ने घर के हो? || Pati or sattal ~ पाटी वा सत्तल | Factory ~ कारखाना | Fort ~ गढी
What was hard for women and lower castes then? ~ त्यतिबेला महिला र तल्लो भनिएका जातलाई के समस्या थियो? || Unequal treatment ~ असमान व्यवहार | Too many schools ~ धेरै विद्यालय | Too many rights ~ धेरै अधिकार`}),
wk('Buddha, Araniko, Prithvi Narayan Shah ~ बुद्ध, अरनिको, पृथ्वीनारायण शाह','Peace, art and unity: three gifts to Nepal. ~ शान्ति, कला र एकता: नेपाललाई तीन देन।','lotus',{s:`
Which one goes with Gautam Buddha? ~ गौतम बुद्धसँग मिल्ने कुन हो? | Lumbini ~ लुम्बिनी, Eightfold path ~ अष्टाङ्गिक मार्ग, Bodh Gaya ~ बोधगया | It belongs to the Buddha’s life. ~ यो बुद्धको जीवनसँग जोडिएको छ।
Which one goes with Araniko? ~ अरनिकोसँग मिल्ने कुन हो? | White stupa of Beijing ~ बेइजिङको सेतो चैत्य, Kublai Khan’s court ~ कुब्लाई खाँको दरबार, Metal craft ~ धातुकला | Araniko was an artist from Patan. ~ अरनिको पाटनका कलाकार थिए।
Which one goes with Prithvi Narayan Shah? ~ पृथ्वीनारायण शाहसँग मिल्ने कुन हो? | Dibya Upadesh ~ दिव्य उपदेश, Gorkha Palace ~ गोरखा दरबार, Unification ~ एकीकरण | Prithvi Narayan Shah was king of Gorkha. ~ उनी गोरखाका राजा थिए।`,f:`
What was the Buddha’s childhood name? ~ बुद्धको बाल्यकालको नाम के थियो? |lotus| Siddhartha ~ सिद्धार्थ | Rahul ~ राहुल | Ashok ~ अशोक
Who was the Buddha’s mother? ~ बुद्धकी आमा को थिइन्? || Mayadevi ~ मायादेवी | Yashodhara ~ यशोधरा | Sita ~ सीता
Where did the Buddha gain enlightenment? ~ बुद्धले बुद्धत्व कहाँ प्राप्त गरे? || Bodh Gaya ~ बोधगया | Lumbini ~ लुम्बिनी | Pokhara ~ पोखरा
Where did the Buddha first teach? ~ बुद्धले पहिलो उपदेश कहाँ दिए? || Sarnath ~ सारनाथ | Kushinagar ~ कुशीनगर | Lumbini ~ लुम्बिनी
Which rule was the Buddha’s? ~ बुद्धको शिक्षा कुन हो? |dove| Do not harm any living thing ~ कुनै जीवको हिंसा नगर | Win by war ~ युद्धले जित | Collect gold ~ सुन थुपार
Which country did Araniko go to first with his team? ~ अरनिको टोलीसँग पहिले कहाँ गए? || Tibet ~ तिब्बत | England ~ इङ्ग्ल्यान्ड | Egypt ~ इजिप्ट
Prithvi Narayan Shah said Nepal lies like a yam between... ~ पृथ्वीनारायण शाहले नेपाललाई केबिचको तरुल भने? |rock| Two stones ~ दुई ढुङ्गा | Two trees ~ दुई रूख | Two rivers ~ दुई नदी
What advice did he give about home goods? ~ स्वदेशी सामानबारे उनले के भने? || Use what we make ~ आफ्नै उत्पादन चलाऊ | Buy only foreign ~ विदेशी मात्र किन | Sell the land ~ जमिन बेच`}),
wk('Sinja valley civilisation ~ सिँजा उपत्यकाको सभ्यता','The Khas kingdom of the Karnali, and the cradle of the Nepali language. ~ कर्णालीको खस राज्य र नेपाली भाषाको उद्गम।','scroll',{f:`
In which district is Sinja? ~ सिँजा कुन जिल्लामा पर्छ? |mountain| Jumla ~ जुम्ला | Jhapa ~ झापा | Kaski ~ कास्की
Which language began around Sinja? ~ सिँजा क्षेत्रमा कुन भाषाको सुरुवात भयो? |speech-balloon| Nepali (Khas) ~ नेपाली (खस) | Maithili ~ मैथिली | Newari ~ नेवारी
Sinja was the capital of which kingdom? ~ सिँजा कुन राज्यको राजधानी थियो? |castle| Khas Malla ~ खस मल्ल राज्य | Rana ~ राणा राज्य | Sen ~ सेन राज्य
Who is known as the founder of the Khas kingdom? ~ खस राज्यका संस्थापक को मानिन्छन्? |crown| Nagaraja ~ नागराज | Drabya Shah ~ द्रव्य शाह | Pratap Malla ~ प्रताप मल्ल
Which province is Sinja in? ~ सिँजा कुन प्रदेशमा पर्छ? || Karnali ~ कर्णाली | Madhesh ~ मधेश | Koshi ~ कोशी
Which grain is Jumla famous for? ~ जुम्ला कुन अन्नका लागि प्रसिद्ध छ? |sheaf-of-rice| Marsi rice ~ मार्सी धान | Tea ~ चिया | Jute ~ सनपाट
How do we know about old Sinja? ~ पुरानो सिँजाबारे कसरी थाहा हुन्छ? |scroll| Stone and copper writings ~ शिलालेख र ताम्रपत्र | Old films ~ पुराना चलचित्र | Radio ~ रेडियो
Stone pillars along the old routes of the west are... ~ पश्चिमका पुराना बाटामा भेटिने ढुङ्गे स्तम्भ के हुन्? |rock| Dewal and khamba ~ देवल र खाँबा | Phone towers ~ फोन टावर | Traffic signs ~ ट्राफिक चिह्न
Which river flows through the Sinja valley area? ~ सिँजा उपत्यका भएर बग्ने खोला कुन हो? |water-wave| Hima ~ हिमा | Bagmati ~ बागमती | Mechi ~ मेची
Which temple is a holy place of Jumla? ~ जुम्लाको प्रसिद्ध धार्मिक स्थल कुन हो? || Chandannath ~ चन्दननाथ | Pashupatinath ~ पशुपतिनाथ | Manakamana ~ मनकामना
Why should Sinja be protected? ~ सिँजा किन जोगाउनुपर्छ? || It holds our history ~ हाम्रो इतिहास छ | It has a beach ~ समुद्रतट छ | It is a factory ~ कारखाना हो
What was the main path of trade from Sinja? ~ सिँजाको व्यापार विशेष गरी कहाँसँग थियो? || Tibet ~ तिब्बत | America ~ अमेरिका | Africa ~ अफ्रिका`}),
back('Second term look back ~ दोस्रो त्रैमासिक दोहोर्‍याऔँ',12,21,'star'),
/* ---- third term ---- */
wk('Farming, industry and trade ~ कृषि, उद्योग र व्यापार','Farms feed factories. Trade links both to people. ~ कृषिले उद्योगलाई कच्चा पदार्थ, व्यापारले दुवैलाई बजार।','factory',{s:`
Which one is a food crop? ~ खाद्यान्न बाली कुन हो? | Rice ~ धान, Maize ~ मकै, Wheat ~ गहुँ, Millet ~ कोदो | We grow it to eat. ~ यो खान रोपिन्छ।
Which one is a cash crop? ~ नगदे बाली कुन हो? | Tea ~ चिया, Cardamom ~ अलैँची, Sugar cane ~ उखु, Jute ~ सनपाट | We grow it to sell. ~ यो बेच्न रोपिन्छ।
Which one does Nepal import? ~ नेपालले आयात गर्ने वस्तु कुन हो? | Petrol ~ पेट्रोल, Vehicles ~ सवारीसाधन, Machines ~ मेसिन | It comes from other countries. ~ यो अरू देशबाट आउँछ।`,m:[()=>{const a=R(20,90)*10,b=a+R(5,60)*10;return n([`Exports are Rs. ${a} crore and imports Rs. ${b} crore. What is the trade gap in crore?`,`निर्यात रु. ${a} करोड र आयात रु. ${b} करोड छ। व्यापार घाटा कति करोड?`],b-a,[10,20],[`${b} − ${a} = ${b-a}`],'ship')}],f:`
Goods sold to other countries are... ~ अरू देशमा बेचिने सामान के हो? |ship| Exports ~ निर्यात | Imports ~ आयात | Taxes ~ कर
When imports are more than exports, a country has a... ~ आयात निर्यातभन्दा बढी भए के हुन्छ? || Trade deficit ~ व्यापार घाटा | Trade profit ~ व्यापार नाफा | Holiday ~ बिदा
Sugar mills need which crop? ~ चिनी मिललाई कुन बाली चाहिन्छ? |factory| Sugar cane ~ उखु | Rice ~ धान | Potato ~ आलु
A home industry run with small money is a... ~ घरमै थोरै पुँजीले चल्ने उद्योग के हो? || Cottage industry ~ घरेलु उद्योग | Heavy industry ~ ठुलो उद्योग | Mine ~ खानी
Trade inside the country is... ~ देशभित्र हुने व्यापार के हो? || Internal trade ~ आन्तरिक व्यापार | Foreign trade ~ वैदेशिक व्यापार | Barter only ~ वस्तु विनिमय मात्र`}),
wk('Services and water resources ~ सेवा र जलस्रोत','A service is work you cannot hold. Water gives power, food and fun. ~ सेवा हातमा लिन मिल्दैन। पानीले बिजुली, सिँचाइ, पर्यटन दिन्छ।','water-wave',{s:`
Which one is a service? ~ सेवा कुन हो? | Teaching ~ शिक्षण, Banking ~ बैंकिङ, Tourism ~ पर्यटन, Nursing ~ नर्सिङ | It is work done for others. ~ यो अरूका लागि गरिने काम हो।
Which one is goods? ~ वस्तु कुन हो? | Shoes ~ जुत्ता, Cement ~ सिमेन्ट, Noodles ~ चाउचाउ | You can hold and store it. ~ यसलाई समात्न र राख्न मिल्छ।`,f:`
Which one is the largest river of Nepal by water? ~ पानीको मात्रामा नेपालको सबैभन्दा ठुलो नदी कुन हो? |water-wave| Koshi ~ कोशी | Bagmati ~ बागमती | Kamala ~ कमला
Which is the longest river of Nepal? ~ नेपालको सबैभन्दा लामो नदी कुन हो? |water-wave| Karnali ~ कर्णाली | Bagmati ~ बागमती | Mechi ~ मेची
Which is the largest lake of Nepal? ~ नेपालको सबैभन्दा ठुलो ताल कुन हो? || Rara ~ रारा | Phewa ~ फेवा | Begnas ~ बेगनास
What was Nepal’s first hydropower station, of 1968 BS? ~ वि.सं. 1968 को नेपालको पहिलो जलविद्युत् केन्द्र कुन हो? |light-bulb| Pharping ~ फर्पिङ | Kulekhani ~ कुलेखानी | Kaligandaki A ~ कालीगण्डकी ए
Bringing river water to fields is... ~ नदीको पानी खेतमा लैजानु के हो? |sheaf-of-rice| Irrigation ~ सिँचाइ | Migration ~ बसाइँसराइ | Pollution ~ प्रदूषण
Which sport uses fast rivers? ~ तीव्र नदीमा खेलिने खेल कुन हो? || Rafting ~ र्‍याफ्टिङ | Cricket ~ क्रिकेट | Skiing ~ स्किइङ
Money sent home by workers abroad is... ~ विदेशमा काम गर्नेले पठाएको पैसा के हो? |money-bag| Remittance ~ विप्रेषण | Tax ~ कर | Fine ~ जरिवाना
What is a problem in using our rivers? ~ हाम्रा नदी उपयोग गर्न के समस्या छ? || High cost of building ~ धेरै लागत | No water at all ~ पानी नै नहुनु | No slope ~ भिरालो नहुनु
Which service brings visitors to Nepal? ~ नेपालमा पाहुना ल्याउने सेवा कुन हो? |airplane| Tourism ~ पर्यटन | Mining ~ खानी | Fishing ~ माछापालन`}),
wk('Consumer rights and the government’s money ~ उपभोक्ता अधिकार र सरकारी आय व्यय','Check date, price, weight. Ask for a bill. ~ मिति, मूल्य, तौल हेर। बिल माग।','receipt',{m:[()=>{const p=R(1,20)*100;return n([`VAT is 13%. What is the VAT on Rs. ${p}?`,`मूल्य अभिवृद्धि कर 13% छ। रु. ${p} मा कति कर लाग्छ?`],p*13/100,[13,5],[`${p} × 13 ÷ 100 = ${p*13/100}`],'receipt',x=>[`Rs. ${x}`,`रु. ${x}`])}],s:`
Which one is government income? ~ सरकारी आय कुन हो? | Income tax ~ आयकर, Customs duty ~ भन्सार, VAT ~ मूल्य अभिवृद्धि कर, Fines ~ जरिवाना | The government receives it. ~ यो सरकारले पाउँछ।
Which one is government spending? ~ सरकारी खर्च कुन हो? | Building schools ~ विद्यालय निर्माण, Old-age allowance ~ वृद्धभत्ता, Teachers’ salaries ~ शिक्षकको तलब | The government pays for it. ~ यो सरकारले तिर्छ।`,f:`
A plan of government income and spending is the... ~ सरकारको आय व्ययको योजना के हो? |money-bag| Budget ~ बजेट | Bill ~ बिल | Census ~ जनगणना
In which month does Nepal’s budget year start? ~ नेपालको आर्थिक वर्ष कुन महिनामा सुरु हुन्छ? |calendar| Shrawan ~ साउन | Baisakh ~ वैशाख | Poush ~ पुस
The packet’s date is over. What should you do? ~ प्याकेटको म्याद सकियो। के गर्ने? || Do not buy it, report it ~ नकिन्ने, उजुरी गर्ने | Eat it fast ~ छिटो खाने | Hide the date ~ मिति लुकाउने
Which mark shows Nepali quality? ~ नेपाली गुणस्तरको चिह्न कुन हो? || NS | XX | OK
Why ask for a bill? ~ बिल किन माग्ने? |receipt| It proves what you bought ~ किनेको प्रमाण हुन्छ | It is pretty ~ राम्रो देखिन्छ | It makes goods free ~ सामान सित्तैँ हुन्छ
A shop sells 900 g as 1 kg. This is... ~ पसलले 900 ग्रामलाई 1 केजी भनेर बेच्यो। यो के हो? |balance-scale| Cheating ~ ठगी | A discount ~ छुट | A gift ~ उपहार
World Consumer Rights Day is on... ~ विश्व उपभोक्ता अधिकार दिवस कहिले हो? |calendar| 15 March ~ मार्च 15 | 5 June ~ जुन 5 | 1 May ~ मे 1`}),
wk('Rotation and revolution ~ पृथ्वीको परिभ्रमण र परिक्रमण','Spin gives day and night. The journey round the Sun gives seasons. ~ आफ्नै अक्षमा घुम्दा दिनरात, सूर्यको वरिपरि घुम्दा ऋतु।','globe-showing-asia-australia',{m:[()=>{const h=R(2,12);return n([`The Earth turns 15° in one hour. How far in ${h} hours?`,`पृथ्वी एक घण्टामा 15° घुम्छ। ${h} घण्टामा कति?`],15*h,[15,5],[`15 × ${h} = ${15*h}`],'globe-showing-asia-australia',x=>`${x}°`)}],f:`
How long does one spin of the Earth take? ~ पृथ्वीले आफ्नै अक्षमा एक फन्को कति समयमा मार्छ? || About 24 hours ~ करिब 24 घण्टा | 365 days ~ 365 दिन | 12 hours ~ 12 घण्टा
How long does one trip round the Sun take? ~ सूर्यको एक फन्को मार्न कति लाग्छ? |sun| About 365 and a quarter days ~ करिब 365 दिन 6 घण्टा | 30 days ~ 30 दिन | 24 hours ~ 24 घण्टा
What does the spin cause? ~ परिभ्रमणले के हुन्छ? || Day and night ~ दिन र रात | Seasons ~ ऋतु | Eclipses ~ ग्रहण
What do the tilt and the journey round the Sun cause? ~ पृथ्वीको ढल्काइ र परिक्रमणले के हुन्छ? || Seasons ~ ऋतु परिवर्तन | Day and night ~ दिनरात | Earthquakes ~ भूकम्प
How much is the Earth’s axis tilted? ~ पृथ्वीको अक्ष कति ढल्केको छ? || 23.5° | 90° | 45°
Which way does the Earth spin? ~ पृथ्वी कताबाट कता घुम्छ? || West to east ~ पश्चिमबाट पूर्व | East to west ~ पूर्वबाट पश्चिम | North to south ~ उत्तरबाट दक्षिण
What is the longest day in Nepal? ~ नेपालमा सबैभन्दा लामो दिन कहिले हुन्छ? |sun| About 21 June ~ करिब जुन 21 | About 22 December ~ करिब डिसेम्बर 22 | About 21 March ~ करिब मार्च 21
On which day are day and night equal? ~ दिन र रात बराबर कहिले हुन्छ? || About 21 March ~ करिब मार्च 21 | About 21 June ~ करिब जुन 21 | About 22 December ~ करिब डिसेम्बर 22
Why do we add a day every four years? ~ हरेक चार वर्षमा एक दिन किन थपिन्छ? |calendar| Four quarter days make one ~ छ छ घण्टा मिली एक दिन हुन्छ | For a holiday ~ बिदाका लागि | By mistake ~ गल्तीले
When it is summer in Nepal, in Australia it is... ~ नेपालमा गर्मी हुँदा अस्ट्रेलियामा के हुन्छ? |snowflake| Winter ~ जाडो | Summer ~ गर्मी | The same day of snow ~ उस्तै`}),
wk('How the land changes ~ पृथ्वीको सतह र परिवर्तन','Inside forces build. Outside forces wear down. ~ भित्री बलले बनाउँछ, बाहिरी बलले खियाउँछ।','volcano',{s:`
Which force comes from inside the Earth? ~ पृथ्वीभित्रको शक्ति कुन हो? | Earthquake ~ भूकम्प, Volcano ~ ज्वालामुखी, Folding of rocks ~ चट्टान खुम्चिनु | It starts deep below. ~ यो गहिराइबाट सुरु हुन्छ।
Which force works on the surface? ~ पृथ्वीबाहिरको शक्ति कुन हो? | River ~ नदी, Wind ~ हावा, Glacier ~ हिमनदी, Rain ~ वर्षा | It wears the land down. ~ यसले जमिन खियाउँछ।
Which land shape does a river make? ~ नदीले बनाउने भूस्वरूप कुन हो? | V-shaped valley ~ V आकारको उपत्यका, Delta ~ डेल्टा, Waterfall ~ झरना | Running water carved or dropped it. ~ बगेको पानीले बनाएको हो।`,f:`
The Himalaya rose when which two plates met? ~ हिमाल कुन दुई प्लेट ठोक्किँदा उठ्यो? |snow-capped-mountain| Indian and Eurasian ~ भारतीय र युरेसियाली | African and American ~ अफ्रिकी र अमेरिकी | Pacific and Arctic ~ प्रशान्त र आर्कटिक
What shape of valley does a glacier make? ~ हिमनदीले कस्तो उपत्यका बनाउँछ? || U shape ~ U आकार | V shape ~ V आकार | O shape ~ O आकार
Soil dropped by floods on flat land makes... ~ बाढीले समथरमा माटो थुपार्दा के बन्छ? || Fertile plains ~ मलिलो मैदान | Mountains ~ हिमाल | Glaciers ~ हिमनदी
Where do most people of Nepal live now? ~ अहिले नेपालका धेरै मान्छे कहाँ बस्छन्? || Terai ~ तराई | High mountains ~ हिमाल | On the sea ~ समुद्रमा
Why do more people live on plains? ~ मैदानमा धेरै मान्छे किन बस्छन्? || Easy farming and roads ~ खेती र यातायात सजिलो | More snow ~ धेरै हिउँ | Steeper land ~ भिरालो जमिन
Wind builds hills of sand called... ~ हावाले बनाएको बालुवाको डाँडोलाई के भनिन्छ? |desert| Dunes ~ बालुवाको ढिस्को (ड्युन) | Deltas ~ डेल्टा | Lakes ~ ताल`}),
wk('Climate and three regions of Nepal ~ नेपालको हावापानी र पारिस्थितिक प्रदेश','Mountain, Hill, Terai: from cold to hot. ~ हिमाल, पहाड, तराई: चिसोदेखि गर्मीसम्म।','mountain',{s:`
Which one belongs to the Mountain region? ~ हिमाली प्रदेशको कुन हो? | Yak ~ चौँरी, Potato and buckwheat ~ आलु र फापर, Snow all year ~ सधैँ हिउँ | It is high and cold. ~ यो अग्लो र चिसो छ।
Which one belongs to the Hill region? ~ पहाडी प्रदेशको कुन हो? | Terraced fields ~ गह्रा परेका खेत, Oranges ~ सुन्तला, Kathmandu Valley ~ काठमाडौँ उपत्यका | It has a mild climate. ~ यहाँ समशीतोष्ण हावापानी छ।
Which one belongs to the Terai region? ~ तराई प्रदेशको कुन हो? | Sal forest ~ सालको वन, One-horned rhino ~ एकसिङ्गे गैँडा, Wide rice fields ~ फराकिला धानखेत | It is flat and hot. ~ यो समथर र गर्मी छ।`,f:`
Which region covers the most land? ~ सबैभन्दा धेरै भूभाग कुन प्रदेशले ओगट्छ? || Hill ~ पहाड | Terai ~ तराई | Mountain ~ हिमाल
Which region has the most people? ~ सबैभन्दा धेरै जनसङ्ख्या कुन प्रदेशमा छ? || Terai ~ तराई | Hill ~ पहाड | Mountain ~ हिमाल
Which winds bring most of Nepal’s rain? ~ नेपालको धेरै वर्षा कुन वायुले ल्याउँछ? |cloud-with-rain| Summer monsoon ~ ग्रीष्मकालीन मनसुन | Desert wind ~ मरुभूमिको हावा | Polar wind ~ ध्रुवीय हावा
Which months get the most rain? ~ सबैभन्दा धेरै वर्षा कहिले हुन्छ? |calendar| Asar and Shrawan ~ असार र साउन | Poush and Magh ~ पुस र माघ | Chaitra ~ चैत
Which place gets the most rain in Nepal? ~ नेपालमा सबैभन्दा धेरै वर्षा हुने ठाउँ कुन हो? |cloud-with-rain| Lumle, Kaski ~ लुम्ले, कास्की | Mustang ~ मुस्ताङ | Janakpur ~ जनकपुर
Why is Mustang dry? ~ मुस्ताङ किन सुक्खा छ? || It is behind the Himalaya ~ हिमालको पछाडि पर्छ | It is on the sea ~ समुद्रमा छ | It is too low ~ धेरै होचो छ
What makes the climate change most within Nepal? ~ नेपालभित्र हावापानी फरक हुनुको मुख्य कारण के हो? || Height ~ उचाइ | Language ~ भाषा | Roads ~ सडक`}),
wk('Provinces and map work ~ प्रदेश र नक्सा कार्य','Title, direction, scale, symbols. ~ शीर्षक, दिशा, स्केल, सङ्केत।','world-map',{m:[pairs([['Rara Lake','रारा ताल',['Karnali','कर्णाली']],['Phewa Lake','फेवा ताल',['Gandaki','गण्डकी']],['Sagarmatha','सगरमाथा',['Koshi','कोशी']],['Janaki Temple','जानकी मन्दिर',['Madhesh','मधेश']],['Pashupatinath','पशुपतिनाथ',['Bagmati','बागमती']],['Bardiya National Park','बर्दिया राष्ट्रिय निकुञ्ज',['Lumbini','लुम्बिनी']],['Khaptad','खप्तड',['Sudurpashchim','सुदूरपश्चिम']]],a=>`In which province is ${a}?`,a=>`${a} कुन प्रदेशमा पर्छ?`,'world-map'),
 ()=>{const s=pick([10,20,25,50]),k=R(2,12);return n([`Map scale: 1 cm = ${s} km. Two places are ${k} cm apart. How far is it?`,`नक्सा स्केल: 1 सेमी = ${s} किमी। दुई ठाउँ ${k} सेमी टाढा छन्। दुरी कति?`],s*k,[s,5],[`${s} × ${k} = ${s*k}`],'world-map',x=>[`${x} km`,`${x} किमी`])}],f:`
Which province is the largest in area? ~ क्षेत्रफलमा सबैभन्दा ठुलो प्रदेश कुन हो? || Karnali ~ कर्णाली | Madhesh ~ मधेश | Gandaki ~ गण्डकी
Which province is the smallest in area? ~ क्षेत्रफलमा सबैभन्दा सानो प्रदेश कुन हो? || Madhesh ~ मधेश | Karnali ~ कर्णाली | Bagmati ~ बागमती
Which province touches only the Terai? ~ तराईमा मात्र पर्ने प्रदेश कुन हो? || Madhesh ~ मधेश | Koshi ~ कोशी | Gandaki ~ गण्डकी
What does blue usually show on a map? ~ नक्सामा नीलो रङले प्रायः के जनाउँछ? || Water ~ पानी | Forest ~ वन | Roads ~ सडक
What does green usually show on a land map? ~ नक्सामा हरियो रङले प्रायः के जनाउँछ? || Low plains or forest ~ मैदान वा वन | Snow ~ हिउँ | Sea ~ समुद्र
Which side of a map is usually north? ~ नक्सामा उत्तर प्रायः कता हुन्छ? |compass| Top ~ माथि | Bottom ~ तल | Left ~ बायाँ`}),
wk('Climate change and disasters ~ जलवायु परिवर्तन र विपद्','Prepare before, stay calm during, help after. ~ अघि तयारी, हुँदा धैर्य, पछि सहयोग।','cloud-with-lightning-and-rain',{f:`
Which gas traps the most heat from burning fuel? ~ इन्धन बाल्दा निस्कने र ताप रोक्ने मुख्य ग्यास कुन हो? |factory| Carbon dioxide ~ कार्बन डाइअक्साइड | Oxygen ~ अक्सिजन | Helium ~ हिलियम
What do warmer years do to Himalayan glaciers? ~ तापक्रम बढ्दा हिमनदीलाई के हुन्छ? |snow-capped-mountain| They shrink ~ खुम्चिन्छन् | They grow ~ बढ्छन् | They turn green ~ हरिया हुन्छन्
A glacial lake bursting causes... ~ हिमताल फुट्दा के हुन्छ? |water-wave| A sudden flood ~ अचानक बाढी | Drought ~ खडेरी | Fog ~ कुहिरो
What helps stop landslides? ~ पहिरो रोक्न के ले मद्दत गर्छ? |evergreen-tree| Trees and terraces ~ रूख र गह्रा | Digging slopes ~ भिर खन्नु | Burning grass ~ घाँस डढाउनु
Which disaster is caused by people? ~ मानवनिर्मित विपद् कुन हो? |fire| Fire from carelessness ~ लापरबाहीको आगलागी | Earthquake ~ भूकम्प | Lightning ~ चट्याङ
What is in an emergency bag? ~ आपत्कालीन झोलामा के राख्ने? |backpack| Water, torch, medicine, papers ~ पानी, टर्च, औषधी, कागजात | Toys only ~ खेलौना मात्र | Bricks ~ इँटा
During an earthquake inside a house... ~ घरभित्र हुँदा भूकम्प आए के गर्ने? || Get under a strong table ~ बलियो टेबुलमुनि बस्ने | Use the lift ~ लिफ्ट चढ्ने | Jump out ~ हाम फाल्ने
The big earthquake of 12 Baisakh came in... ~ वैशाख 12 को ठुलो भूकम्प कहिले आएको थियो? |calendar| 2072 BS ~ वि.सं. 2072 | 2045 BS ~ वि.सं. 2045 | 2007 BS ~ वि.सं. 2007
Flood water is rising near your home. You... ~ घरनजिक बाढीको पानी बढ्दै छ। के गर्ने? |water-wave| Go to high ground ~ अग्लो ठाउँ जाने | Swim in it ~ पौडिने | Watch from the bank ~ किनारबाट हेर्ने
Telling people early about danger is an... ~ खतराको अग्रिम जानकारी दिनु के हो? |warning| Early warning ~ पूर्वसूचना | Afterthought ~ पछुतो | Award ~ पुरस्कार
Which one lowers our carbon smoke? ~ कार्बन घटाउने काम कुन हो? |bicycle| Walking and electric buses ~ हिँडाइ र विद्युतीय बस | More motorbikes ~ धेरै मोटरसाइकल | Burning plastic ~ प्लास्टिक जलाउनु
After a disaster, what comes first? ~ विपद्पछि सबैभन्दा पहिले के गर्ने? || Rescue and first aid ~ उद्धार र प्राथमिक उपचार | A party ~ भोज | New paint ~ नयाँ रङ`}),
wk('Population ~ जनसङ्ख्या','Birth, death and migration change it. ~ जन्म, मृत्यु र बसाइँसराइले यो बदलिन्छ।','people-hugging',{m:[()=>{const p=R(20,60)*100,b=R(5,20)*10,d=R(1,4)*10,i=R(1,9)*10,o=R(1,9)*10;return n([`A town has ${p} people. Births ${b}, deaths ${d}, came ${i}, left ${o}. How many now?`,`सहरमा ${p} जना छन्। जन्म ${b}, मृत्यु ${d}, आए ${i}, गए ${o}। अब कति?`],p+b-d+i-o,[10,20],[`${p} + ${b} + ${i} = ${p+b+i}`,`${p+b+i} − ${d+o} = ${p+b-d+i-o}`],'houses')},
 ()=>{const a=R(5,40),d=R(20,400);return n([`${a*d} people live on ${a} sq km. What is the density per sq km?`,`${a} वर्ग किमीमा ${a*d} जना बस्छन्। प्रति वर्ग किमी जनघनत्व कति?`],d,[10,5],[`${a*d} ÷ ${a} = ${d}`],'houses')}],f:`
How often does Nepal take a census? ~ नेपालमा जनगणना कति वर्षमा हुन्छ? |calendar| 10 years ~ 10 वर्ष | 2 years ~ 2 वर्ष | 25 years ~ 25 वर्ष
In the 2078 census, which province had the most people? ~ वि.सं. 2078 मा सबैभन्दा धेरै जनसङ्ख्या कुन प्रदेशमा थियो? || Bagmati ~ बागमती | Karnali ~ कर्णाली | Gandaki ~ गण्डकी
In the 2078 census, which province had the fewest people? ~ वि.सं. 2078 मा सबैभन्दा थोरै जनसङ्ख्या कुन प्रदेशमा थियो? || Karnali ~ कर्णाली | Bagmati ~ बागमती | Madhesh ~ मधेश
In the 2078 census, there were more... ~ वि.सं. 2078 को जनगणनामा को बढी थिए? || Women than men ~ पुरुषभन्दा महिला | Men than women ~ महिलाभन्दा पुरुष | Exactly equal ~ ठ्याक्कै बराबर
Which age group works the most? ~ सबैभन्दा धेरै काम गर्ने उमेर समूह कुन हो? || 15 to 59 years ~ 15 देखि 59 वर्ष | Under 5 ~ 5 वर्षमुनि | Over 80 ~ 80 वर्षमाथि
Why do many young people leave the hills? ~ पहाडबाट युवा किन बसाइँ सर्छन्? || For jobs and study ~ काम र पढाइका लागि | For more snow ~ हिउँका लागि | For landslides ~ पहिराका लागि
Too many people in a city cause... ~ सहरमा धेरै जनसङ्ख्याले के हुन्छ? || Crowding and pollution ~ भिड र प्रदूषण | Empty roads ~ खाली सडक | More forest ~ धेरै वन
What does good population management aim for? ~ जनसङ्ख्या व्यवस्थापनको लक्ष्य के हो? || Better quality of life ~ गुणस्तरीय जीवन | More crowding ~ धेरै भिड | No children ~ बालबालिका नहुनु`}),
wk('Landlocked countries, SAARC and technology ~ भूपरिवेष्टित देश, सार्क र सूचना प्रविधि','SAARC has eight members. Its office is in Kathmandu. ~ सार्कमा आठ सदस्य छन्। यसको सचिवालय काठमाडौँमा छ।','globe-showing-asia-australia',{s:`
Which country is landlocked? ~ भूपरिवेष्टित देश कुन हो? | Nepal ~ नेपाल, Bhutan ~ भुटान, Afghanistan ~ अफगानिस्तान, Mongolia ~ मङ्गोलिया | It has no sea coast. ~ यसलाई समुद्रले छुँदैन।
Which SAARC country has a sea coast? ~ समुद्रले छोएको सार्क देश कुन हो? | India ~ भारत, Bangladesh ~ बङ्गलादेश, Sri Lanka ~ श्रीलङ्का, Maldives ~ माल्दिभ्स | It has its own ports. ~ यसका आफ्नै बन्दरगाह छन्।`,m:[pairs([['Bhutan','भुटान',['Thimphu','थिम्पु']],['Bangladesh','बङ्गलादेश',['Dhaka','ढाका']],['Pakistan','पाकिस्तान',['Islamabad','इस्लामाबाद']],['Maldives','माल्दिभ्स',['Male','माले']],['Afghanistan','अफगानिस्तान',['Kabul','काबुल']],['India','भारत',['New Delhi','नयाँ दिल्ली']]],a=>`What is the capital of ${a}?`,a=>`${a}को राजधानी कुन हो?`,'globe-showing-asia-australia')],f:`
When was SAARC founded? ~ सार्क कहिले स्थापना भयो? || 1985 AD ~ सन् 1985 | 1950 AD ~ सन् 1950 | 2007 AD ~ सन् 2007
How many members has SAARC? ~ सार्कका कति सदस्य छन्? || 8 | 7 | 10
Which member joined SAARC last? ~ सार्कमा सबैभन्दा पछि थपिएको सदस्य कुन हो? || Afghanistan ~ अफगानिस्तान | Nepal ~ नेपाल | India ~ भारत
Where is the SAARC office? ~ सार्क सचिवालय कहाँ छ? || Kathmandu ~ काठमाडौँ | Dhaka ~ ढाका | Kabul ~ काबुल
Which port does Nepal use most for sea trade? ~ नेपालले समुद्री व्यापारका लागि बढी कुन बन्दरगाह चलाउँछ? |ship| Kolkata ~ कोलकाता | London ~ लन्डन | Tokyo ~ टोकियो
What is a big problem for landlocked countries? ~ भूपरिवेष्टित देशको ठुलो समस्या के हो? |delivery-truck| Costly transport ~ महँगो ढुवानी | Too many ports ~ धेरै बन्दरगाह | High tides ~ ठुला छाल
Before you share a news post you should... ~ समाचार सेयर गर्नुअघि के गर्ने? |mobile-phone| Check if it is true ~ साँचो हो कि जाँच्ने | Add lies ~ झुट थप्ने | Share at once ~ तुरुन्तै पठाउने
Hurting people with online messages is... ~ अनलाइन सन्देशले अरूलाई दुःख दिनु के हो? |mobile-phone| Cyberbullying ~ साइबर दुर्व्यवहार | Homework ~ गृहकार्य | Trade ~ व्यापार`})
];
}
