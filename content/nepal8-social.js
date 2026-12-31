/* NEPAL CLASS 8 SOCIAL STUDIES AND HUMAN VALUES, a whole school year: 32 weeks, five lessons in every week.
   Follows the nine units of Nepal's Class 8 book. Census figures are from the 2078 BS census.
   Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(108,'social'), {R,pick,shuf,num,how} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:h});
const n = (t,a,steps,h,pic,f) => how(num(t,a,steps,pic,f),h);
/* pairs [English, Nepali, [answer, answer in Nepali]] asked one way */
const pairs = (L,e,k,pic) => () => { const [a,x,y] = shuf(L); return q([e(a[0]),k(a[1])],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };
/* which of three things happened first: [year, English, Nepali] */
const first = L => () => { const p = shuf(L).slice(0,3).sort((a,b) => a[0]-b[0]); return q(['Which one happened first?','सबैभन्दा पहिले कुन भयो?'],[p[0][1],p[0][2]],[[p[1][1],p[1][2]],[p[2][1],p[2][2]]],p.map(x => [`${x[0]} BS: ${x[1]}`,`वि.सं. ${x[0]}: ${x[2]}`]),'calendar') };

/* names and a line of meaning, asked both ways */
const what = (L,pic) => () => { const [a,x,y] = shuf(L); return R(0,1) ? q([`${a[0]} means...`,`${a[1]} भनेको के हो?`],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) : q([`Which one is this? ${a[2][0]}.`,`यो कुन हो? ${a[2][1]}।`],[a[0],a[1]],[[x[0],x[1]],[y[0],y[1]]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };

COURSE[108].social = [
/* ---- first term ---- */
wk('What development means ~ विकासको अवधारणा','Development is better lives, not only big roads. ~ विकास भनेको सडक मात्र होइन, राम्रो जीवन पनि हो।','chart-increasing',{s:`
Which one shows social development? ~ सामाजिक विकास कुन हो? | More girls in school ~ छात्रा बढ्नु, Longer lives ~ आयु बढ्नु, Less discrimination ~ भेदभाव घट्नु | People live better and more equally. ~ मान्छेको जीवन राम्रो र समान हुन्छ।
Which one shows economic development? ~ आर्थिक विकास कुन हो? | Higher income ~ आम्दानी बढ्नु, More factories ~ उद्योग बढ्नु, More exports ~ निर्यात बढ्नु | People earn and make more. ~ आम्दानी र उत्पादन बढ्छ।`,f:`
What is development? ~ विकास के हो? |seedling| Positive change in people’s lives ~ जीवनमा सकारात्मक परिवर्तन | Only tall buildings ~ अग्ला भवन मात्र | A big party ~ ठुलो भोज
Which three does the Human Development Index use? ~ मानव विकास सूचकाङ्कमा कुन तीन कुरा हेरिन्छ? || Life, education, income ~ आयु, शिक्षा, आम्दानी | Roads, cars, malls ~ सडक, कार, मल | Rain, wind, sun ~ वर्षा, हावा, घाम
The average income of one person in a country is... ~ देशका एक जनाको औसत आम्दानी के हो? |money-bag| Per capita income ~ प्रतिव्यक्ति आय | Export ~ निर्यात | Donation ~ दान
Development that does not harm the future is... ~ भविष्यलाई हानि नगर्ने विकास कुन हो? || Sustainable ~ दिगो विकास | Sudden ~ आकस्मिक विकास | Secret ~ गोप्य विकास
Which one slows development? ~ विकासमा बाधा कुन हो? || Corruption ~ भ्रष्टाचार | Education ~ शिक्षा | Peace ~ शान्ति
Who gains most when a road reaches a village? ~ गाउँमा सडक पुगे सबैभन्दा फाइदा कसलाई हुन्छ? |motorway| Farmers, patients, pupils ~ किसान, बिरामी, विद्यार्थी | Nobody ~ कसैलाई होइन | Only drivers ~ चालकलाई मात्र
Good planning starts by asking... ~ राम्रो योजना के सोधेर सुरु हुन्छ? || What do people need most? ~ जनतालाई के सबैभन्दा चाहिन्छ? | What looks costly? ~ के महँगो देखिन्छ? | Who is my friend? ~ मेरो साथी को हो?
Which law of nature must builders respect? ~ विकास गर्दा केको ख्याल राख्नुपर्छ? |evergreen-tree| The environment’s limits ~ वातावरणको सीमा | The colour of paint ~ रङ | The cinema times ~ चलचित्रको समय`}),
wk('Roads, power, water and skilled people ~ पूर्वाधार र जनशक्ति','Infrastructure carries development. Skilled people drive it. ~ पूर्वाधारले विकास बोक्छ, दक्ष जनशक्तिले चलाउँछ।','building-construction',{m:[pairs([['Skilled','दक्ष',['Engineer or doctor','इन्जिनियर वा डाक्टर']],['Semi-skilled','अर्धदक्ष',['A helper with short training','छोटो तालिम लिएको सहायक']],['Unskilled','अदक्ष',['A worker with no training','तालिम नलिएको कामदार']]],e=>`${e} manpower: which example fits?`,k=>`${k} जनशक्तिको उदाहरण कुन हो?`,'construction-worker')],s:`
Which one is physical infrastructure? ~ भौतिक पूर्वाधार कुन हो? | Road ~ सडक, Bridge ~ पुल, Power line ~ विद्युत् लाइन, Airport ~ विमानस्थल | You can build and touch it. ~ यो बनाउन र छुन सकिन्छ।
Which one is social infrastructure? ~ सामाजिक पूर्वाधार कुन हो? | School ~ विद्यालय, Hospital ~ अस्पताल, Library ~ पुस्तकालय | It serves people’s learning and health. ~ यसले शिक्षा र स्वास्थ्य सेवा दिन्छ।`,f:`
What is the main source of electricity in Nepal? ~ नेपालमा बिजुलीको मुख्य स्रोत के हो? |water-wave| Running water ~ बग्ने पानी | Coal ~ कोइला | Wind ~ हावा
Which highway runs from east to west? ~ पूर्वदेखि पश्चिमसम्म जाने राजमार्ग कुन हो? |motorway| Mahendra Highway ~ महेन्द्र राजमार्ग | Tribhuvan Highway ~ त्रिभुवन राजपथ | Araniko Highway ~ अरनिको राजमार्ग
Which highway joins Kathmandu with the Chinese border? ~ काठमाडौँलाई चीनको सीमासँग जोड्ने राजमार्ग कुन हो? |motorway| Araniko Highway ~ अरनिको राजमार्ग | Mahendra Highway ~ महेन्द्र राजमार्ग | Siddhartha Highway ~ सिद्धार्थ राजमार्ग
Skilled people leave the country for good. This is... ~ दक्ष जनशक्ति विदेशिनु के हो? |airplane| Brain drain ~ प्रतिभा पलायन | Tourism ~ पर्यटन | Export of tea ~ चियाको निर्यात
How is skilled manpower made? ~ दक्ष जनशक्ति कसरी बन्छ? |graduation-cap| Education and training ~ शिक्षा र तालिमले | Luck ~ भाग्यले | Sleeping more ~ धेरै सुतेर
Which training helps you become a plumber? ~ प्लम्बर बन्न कुन तालिम चाहिन्छ? |wrench| Technical training ~ प्राविधिक तालिम | Dance class ~ नृत्य कक्षा | Yoga ~ योग`}),
wk('A federal state and its provinces ~ सङ्घीय राज्य र प्रदेश','Three levels share power: federal, province, local. ~ तीन तहले अधिकार बाँड्छन्: सङ्घ, प्रदेश, स्थानीय।','flag-nepal',{m:[pairs([['Koshi','कोशी',['Biratnagar','विराटनगर']],['Madhesh','मधेश',['Janakpurdham','जनकपुरधाम']],['Bagmati','बागमती',['Hetauda','हेटौँडा']],['Gandaki','गण्डकी',['Pokhara','पोखरा']],['Lumbini','लुम्बिनी',['Deukhuri (Dang)','देउखुरी (दाङ)']],['Karnali','कर्णाली',['Birendranagar','वीरेन्द्रनगर']],['Sudurpashchim','सुदूरपश्चिम',['Godawari (Kailali)','गोदावरी (कैलाली)']]],e=>`What is the capital of ${e} Province?`,k=>`${k} प्रदेशको राजधानी कुन हो?`)],s:`
Which job belongs to the federal level? ~ सङ्घको मुख्य काम कुन हो? | Army ~ सेना, Foreign policy ~ परराष्ट्र नीति, Printing money ~ मुद्रा | It concerns the whole country. ~ यो सारा देशको विषय हो।
Which job belongs to the local level? ~ स्थानीय तहको मुख्य काम कुन हो? | Basic schools ~ आधारभूत विद्यालय, Village roads ~ ग्रामीण सडक, Local market ~ स्थानीय बजार | It is close to people’s homes. ~ यो जनताको नजिकको विषय हो।`,f:`
How many provinces has Nepal? ~ नेपालमा कति प्रदेश छन्? |flag-nepal| 7 | 14 | 77
How many local levels has Nepal? ~ नेपालमा कति स्थानीय तह छन्? || 753 | 77 | 165
In a federal state, power is... ~ सङ्घीय राज्यमा शासनको अधिकार कस्तो हुन्छ? || Shared between levels ~ तहहरूमा बाँडिएको | Held by one person ~ एक जनामा | Given to schools ~ विद्यालयलाई दिइएको
Which province has the most people? ~ सबैभन्दा धेरै जनसङ्ख्या कुन प्रदेशमा छ? || Bagmati ~ बागमती | Karnali ~ कर्णाली | Gandaki ~ गण्डकी
Which province has the fewest people? ~ सबैभन्दा कम जनसङ्ख्या कुन प्रदेशमा छ? || Karnali ~ कर्णाली | Koshi ~ कोशी | Madhesh ~ मधेश
A law made by a province must not break the... ~ प्रदेशले बनाएको कानुन केसँग बाझिनु हुँदैन? || Constitution ~ संविधान | Calendar ~ पात्रो | Weather ~ मौसम`}),
wk('Big projects in Nepal ~ नेपालका ठुला आयोजना','Big projects cost much, so watch time, cost and quality. ~ ठुला आयोजनामा समय, लागत र गुणस्तर हेर।','construction',{m:[pairs([['Upper Tamakoshi','माथिल्लो तामाकोशी',['Electricity','विद्युत्']],['Melamchi','मेलम्ची',['Drinking water','खानेपानी']],['Gautam Buddha International','गौतम बुद्ध अन्तर्राष्ट्रिय',['Airport','विमानस्थल']],['Bheri Babai Diversion','भेरी बबई डाइभर्सन',['Irrigation','सिँचाइ']]],e=>`${e}: what is this project for?`,k=>`${k} आयोजना केका लागि हो?`)],f:`
Melamchi brings water to which valley? ~ मेलम्चीले कुन उपत्यकामा पानी ल्याउँछ? |droplet| Kathmandu ~ काठमाडौँ | Surkhet ~ सुर्खेत | Dang ~ दाङ
Where is Gautam Buddha International Airport? ~ गौतम बुद्ध अन्तर्राष्ट्रिय विमानस्थल कहाँ छ? |airplane| Bhairahawa ~ भैरहवा | Ilam ~ इलाम | Jumla ~ जुम्ला
Which projects are called “national pride projects”? ~ “राष्ट्रिय गौरवका आयोजना” कुन हुन्? || Very important ones for the whole country ~ देशकै लागि महत्त्वपूर्ण | Ones built by a school ~ विद्यालयले बनाएका | Finished ones only ~ सकिएका मात्र
The Mid-Hill Highway is also named after... ~ मध्यपहाडी लोकमार्ग कसको नाममा छ? |motorway| Pushpalal ~ पुष्पलाल | Araniko ~ अरनिको | Bhrikuti ~ भृकुटी
Why do projects run late? ~ आयोजना किन ढिला हुन्छन्? || Weak planning and poor care ~ कमजोर योजना र हेलचेक्र्याइँ | Too many trees ~ धेरै रूख | Short names ~ छोटो नाम
Who should check the quality of a local road? ~ स्थानीय सडकको गुणस्तर कसले हेर्ने? || Users and the municipality ~ उपभोक्ता र पालिका | Tourists only ~ पर्यटक मात्र | Nobody ~ कसैले होइन
What must be studied before a dam is built? ~ बाँध बनाउनुअघि के अध्ययन गर्ने? |water-wave| Its effect on people and nature ~ मान्छे र प्रकृतिमा पर्ने असर | Its best photo ~ राम्रो फोटो | Its song ~ गीत
People who lose land to a project should get... ~ आयोजनाले जग्गा लिए जनताले के पाउनुपर्छ? |money-bag| Fair compensation ~ उचित मुआब्जा | Nothing ~ केही होइन | A medal ~ पदक
A board at a building site should show... ~ निर्माणस्थलको सूचना पाटीमा के हुनुपर्छ? |clipboard| Cost and finish date ~ लागत र सकिने मिति | A joke ~ ठट्टा | Song words ~ गीत`}),
wk('Justice, peace and customs ~ न्याय, शान्ति र चालचलन','Speak truth, hurt no one, treat all alike. ~ सत्य बोल, कसैलाई नदुखाऊ, सबैलाई समान ठान।','dove',{s:`
Which custom should we keep? ~ कुन चलन जोगाउने? | Respecting elders ~ ज्येष्ठको आदर, Helping at a funeral ~ मलामी जानु, Parma work ~ पर्म | It brings people together. ~ यसले मान्छे जोड्छ।
Which custom should we end? ~ कुन चलन हटाउने? | Dowry ~ दाइजो, Chhaupadi ~ छाउपडी, Untouchability ~ छुवाछुत, Child marriage ~ बालविवाह | It hurts people and breaks the law. ~ यसले हानि गर्छ र कानुनविपरीत छ।`,f:`
Non-violence means... ~ अहिंसा भनेको के हो? |dove| Not hurting anyone ~ कसैलाई चोट नपुर्‍याउनु | Winning fights ~ झगडा जित्नु | Being silent always ~ सधैँ चुप बस्नु
Who taught peace and non-violence from Lumbini? ~ लुम्बिनीमा जन्मेर शान्ति र अहिंसा सिकाउने को हुन्? || Gautam Buddha ~ गौतम बुद्ध | Prithvi Narayan Shah ~ पृथ्वीनारायण शाह | Bhimsen Thapa ~ भीमसेन थापा
Justice means... ~ न्याय भनेको के हो? |balance-scale| Fair treatment by the same rules ~ उही नियमले उचित व्यवहार | Helping only friends ~ साथीलाई मात्र सहयोग | Quick anger ~ छिटो रिसाउनु
Two friends quarrel. A peaceful step is to... ~ दुई साथी झगडा गर्छन्। शान्तिपूर्ण कदम कुन हो? |handshake| Listen to both sides ~ दुवैको कुरा सुन्ने | Shout louder ~ चर्को कराउने | Take a side at once ~ तुरुन्त पक्ष लिने
Guthi is a tradition that... ~ गुठी परम्पराले के गर्छ? || Looks after temples and rites ~ मन्दिर र संस्कार जोगाउँछ | Makes cars ~ गाडी बनाउँछ | Teaches flying ~ उड्न सिकाउँछ
Dhikur is a custom of... ~ ढिकुर कस्तो चलन हो? |money-bag| Saving and lending in turns ~ पालैपालो पैसा जम्मा गरी चलाउने | Running races ~ दौडने | Fasting ~ व्रत बस्ने
Parma means neighbours... ~ पर्म भनेको छिमेकीले के गर्नु हो? |farmer| Swap farm work ~ खेतीको काम साटासाट गर्नु | Swap houses ~ घर साट्नु | Race bulls ~ गोरु दौडाउनु`}),
wk('Unity in diversity ~ विविधतामा एकता','Many languages, faiths and festivals, one Nepal. ~ धेरै भाषा, धर्म र चाड, एउटै नेपाल।','busts-in-silhouette',{m:[pairs([['Lhosar','ल्होसार',['Tamang, Sherpa, Gurung','तामाङ, शेर्पा, गुरुङ']],['Maghi','माघी',['Tharu','थारू']],['Udhauli and Ubhauli','उधौली र उभौली',['Kirat people','किरात']],['Eid','इद',['Muslim','मुस्लिम']],['Gaijatra','गाईजात्रा',['Newar','नेवार']],['Christmas','क्रिसमस',['Christian','क्रिस्चियन']]],e=>`Who mainly celebrates ${e}?`,k=>`${k} मुख्यतः कसले मनाउँछन्?`)],f:`
About how many caste and ethnic groups are in the 2078 census? ~ 2078 को जनगणनामा करिब कति जातजाति छन्? || Over 140 ~ 140 भन्दा बढी | About 14 ~ करिब 14 | About 50 ~ करिब 50
How many mother tongues did the 2078 census record? ~ 2078 को जनगणनामा कति मातृभाषा छन्? |speech-balloon| 124 | 12 | 753
Which mother tongue has the most speakers in Nepal? ~ नेपालमा सबैभन्दा धेरै बोलिने मातृभाषा कुन हो? || Nepali ~ नेपाली | Maithili ~ मैथिली | Bhojpuri ~ भोजपुरी
Which is the second biggest mother tongue? ~ दोस्रो धेरै बोलिने मातृभाषा कुन हो? || Maithili ~ मैथिली | Newari ~ नेपाल भाषा | Gurung ~ गुरुङ
Nepal is a secular state. That means... ~ नेपाल धर्मनिरपेक्ष राज्य हो। यसको अर्थ के हो? || All faiths are free ~ सबै धर्मलाई स्वतन्त्रता | Religion is banned ~ धर्ममा रोक | One faith rules ~ एउटै धर्मको शासन
“Unity in diversity” means... ~ “विविधतामा एकता” को अर्थ के हो? |bouquet| Different, but together ~ फरक तर सँगै | All must look alike ~ सबै एकै देखिनुपर्छ | Never meeting ~ कहिल्यै नभेट्नु
A new pupil speaks a different language. You... ~ नयाँ साथी अर्कै भाषा बोल्छ। के गर्ने? || Welcome them and learn a word ~ स्वागत गरी एक शब्द सिक्ने | Laugh ~ हाँस्ने | Ignore them ~ वास्ता नगर्ने
Which flower stands for Nepal? ~ नेपालको राष्ट्रिय फूल कुन हो? |hibiscus| Rhododendron ~ लालीगुराँस | Sunflower ~ सूर्यमुखी | Rose ~ गुलाब`}),
wk('Heritage, great people and Scouts ~ सम्पदा, व्यक्तित्व र स्काउट','Protect heritage, learn from great lives, serve others. ~ सम्पदा जोगाऊ, महान् जीवनबाट सिक, सेवा गर।','classical-building',{m:[pairs([['Mahatma Gandhi','महात्मा गान्धी',['Non-violence in India','भारतमा अहिंसा']],['Nelson Mandela','नेल्सन मन्डेला',['Ending apartheid in South Africa','दक्षिण अफ्रिकामा रङ्गभेद अन्त्य']],['Abraham Lincoln','अब्राहम लिङ्कन',['Ending slavery in the USA','अमेरिकामा दासप्रथा अन्त्य']],['Florence Nightingale','फ्लोरेन्स नाइटिङ्गेल',['Modern nursing','आधुनिक नर्सिङ']],['Baden-Powell','बेडेन पावेल',['Starting the Scouts','स्काउटको सुरुआत']]],e=>`What is ${e} known for?`,k=>`${k} केका लागि परिचित छन्?`)],s:`
Which one is natural heritage? ~ प्राकृतिक सम्पदा कुन हो? | Sagarmatha National Park ~ सगरमाथा राष्ट्रिय निकुञ्ज, Chitwan National Park ~ चितवन राष्ट्रिय निकुञ्ज, Rara Lake ~ रारा ताल | Nature made it. ~ यो प्रकृतिले बनाएको हो।
Which one is cultural heritage? ~ सांस्कृतिक सम्पदा कुन हो? | Pashupatinath ~ पशुपतिनाथ, Lumbini ~ लुम्बिनी, Swayambhu ~ स्वयम्भू, Changunarayan ~ चाँगुनारायण | People made or honour it. ~ यो मान्छेले बनाएको वा मानेको हो।`,f:`
Which UN body lists World Heritage Sites? ~ विश्व सम्पदा सूची कुन संस्थाले बनाउँछ? || UNESCO | FIFA | WHO
When did scouting start in Nepal? ~ नेपालमा स्काउट कहिले सुरु भयो? |camping| 2009 BS ~ वि.सं. 2009 | 1950 BS ~ वि.सं. 1950 | 2070 BS ~ वि.सं. 2070
What is the Scouts’ motto? ~ स्काउटको मूल मन्त्र के हो? |camping| Be prepared ~ तयार होऊ | Be rich ~ धनी होऊ | Be first ~ पहिलो होऊ
A Scout’s daily habit is to do... ~ स्काउटले हरेक दिन के गर्नुपर्छ? |handshake| One good deed ~ एउटा असल काम | One quarrel ~ एउटा झगडा | No work ~ केही काम नगर्ने
Someone writes a name on a temple wall. This... ~ मन्दिरको भित्तामा नाम कोर्नु कस्तो हो? |hindu-temple| Harms our heritage ~ सम्पदालाई हानि | Is art ~ कला हो | Is a duty ~ कर्तव्य हो`}),
wk('The constitution ~ संविधानको परिचय','The constitution is the highest law of the land. ~ संविधान देशको मूल कानुन हो।','scroll',{f:`
What is a constitution? ~ संविधान के हो? |scroll| The main law of a country ~ देशको मूल कानुन | A history novel ~ इतिहासको उपन्यास | A price list ~ मूल्यसूची
When did the present constitution begin? ~ नेपालको वर्तमान संविधान कहिले जारी भयो? |calendar| 3 Asoj 2072 ~ 2072 असोज 3 | 15 Jestha 2065 ~ 2065 जेठ 15 | 7 Falgun 2007 ~ 2007 फागुन 7
Who made the present constitution? ~ वर्तमान संविधान कसले बनायो? || The Constituent Assembly ~ संविधान सभा | The army ~ सेना | A king ~ राजा
A law that goes against the constitution is... ~ संविधानसँग बाझिने कानुन के हुन्छ? || Not valid ~ अमान्य | Stronger ~ झन् बलियो | Secret ~ गोप्य
Where do rights like equality come from? ~ समानता जस्ता हक कहाँ लेखिएका छन्? || Fundamental rights ~ मौलिक हक | Bus tickets ~ बस टिकट | School songs ~ विद्यालय गीत
Which was Nepal’s first written constitution law? ~ नेपालको पहिलो लिखित संवैधानिक कानुन कुन हो? || Government Act of Nepal 2004 BS ~ नेपाल सरकारको वैधानिक कानुन 2004 | Constitution 2047 ~ संविधान 2047 | Constitution 2072 ~ संविधान 2072
In Nepal, sovereignty lies with... ~ नेपालको सार्वभौमसत्ता कसमा छ? |busts-in-silhouette| The people ~ जनतामा | One party ~ एउटा दलमा | Neighbours ~ छिमेकीमा
Changing a part of the constitution is an... ~ संविधानको कुनै भाग फेर्नु के हो? |pencil| Amendment ~ संशोधन | Election ~ निर्वाचन | Invention ~ आविष्कार
What share of all members must agree to amend it? ~ संशोधन गर्न कति बहुमत चाहिन्छ? || Two thirds ~ दुई तिहाइ | One tenth ~ दस भागको एक | One vote ~ एक मत
Every right comes with a... ~ हरेक अधिकारसँगै के आउँछ? || Duty ~ कर्तव्य | Prize ~ पुरस्कार | Holiday ~ बिदा
At what age can a citizen of Nepal vote? ~ नेपाली नागरिकले कति वर्षमा मत दिन पाउँछन्? |ballot-box-with-ballot| 18 | 16 | 21
Which day is celebrated as Constitution Day? ~ संविधान दिवस कहिले मनाइन्छ? |calendar| 3 Asoj ~ असोज 3 | 1 Baisakh ~ वैशाख 1 | 16 Magh ~ माघ 16`}),
wk('Federal parliament and government ~ सङ्घीय संसद् र सरकार','Parliament makes laws. Government carries them out. ~ संसद्ले कानुन बनाउँछ, सरकारले लागू गर्छ।','ballot-box-with-ballot',{m:[pairs([['House of Representatives','प्रतिनिधि सभा',['275','275']],['National Assembly','राष्ट्रिय सभा',['59','59']],['Both houses together','दुवै सदन',['334','334']]],e=>`How many members: ${e}?`,k=>`${k}मा कति सदस्य हुन्छन्?`,'classical-building'),pairs([['The President','राष्ट्रपति',['Head of state','राष्ट्र प्रमुख']],['The Prime Minister','प्रधानमन्त्री',['Head of government','सरकार प्रमुख']],['The Speaker','सभामुख',['Leads the lower house meetings','प्रतिनिधि सभाको बैठक चलाउने']],['The Chief Justice','प्रधान न्यायाधीश',['Head of the courts','न्यायपालिका प्रमुख']]],e=>`${e} is the...`,k=>`${k} को हुन्?`)],f:`
How many house members win directly in constituencies? ~ प्रतिनिधि सभामा प्रत्यक्ष निर्वाचित सदस्य कति हुन्छन्? |ballot-box-with-ballot| 165 | 110 | 59
How many house members come by proportional votes? ~ प्रतिनिधि सभामा समानुपातिक सदस्य कति हुन्छन्? |ballot-box-with-ballot| 110 | 165 | 7
How many years is a House of Representatives term? ~ प्रतिनिधि सभाको कार्यकाल कति वर्ष हुन्छ? || 5 | 6 | 10
How many years does a National Assembly member serve? ~ राष्ट्रिय सभाका सदस्यको कार्यकाल कति वर्ष हुन्छ? || 6 | 5 | 2
How many National Assembly members come from each province? ~ हरेक प्रदेशबाट राष्ट्रिय सभामा कति सदस्य आउँछन्? || 8 | 3 | 59
A draft of a law is called a... ~ कानुनको मस्यौदालाई के भनिन्छ? |scroll| Bill ~ विधेयक | Receipt ~ रसिद | Notice ~ सूचना
Who signs a bill so it becomes law? ~ विधेयकलाई प्रमाणीकरण गर्ने को हो? |pen| The President ~ राष्ट्रपति | The mayor ~ नगर प्रमुख | A judge ~ न्यायाधीश
Ministers sit together in the... ~ मन्त्रीहरू मिलेर बन्ने समूह के हो? || Council of Ministers ~ मन्त्रिपरिषद् | Supreme Court ~ सर्वोच्च अदालत | Class committee ~ कक्षा समिति
How many ministers can the federal government have at most? ~ सङ्घीय मन्त्रिपरिषद्मा बढीमा कति सदस्य हुन्छन्? || 25 | 100 | 7`}),
wk('Courts, inclusion and good service ~ न्यायपालिका, समावेशिता र सुशासन','Three court levels: supreme, high, district. ~ अदालत तीन तहका: सर्वोच्च, उच्च, जिल्ला।','balance-scale',{s:`
Which one is a sign of good governance? ~ सुशासनको चिह्न कुन हो? | Clear rules ~ स्पष्ट नियम, Quick service ~ छिटो सेवा, Open accounts ~ खुला हिसाब | People can see and trust it. ~ जनताले हेर्न र विश्वास गर्न सक्छन्।
Which one is a sign of bad governance? ~ कुशासनको चिह्न कुन हो? | Bribes ~ घुस, Long needless waits ~ अनावश्यक ढिलाइ, Favouring relatives ~ नातावाद | People lose trust. ~ जनताको विश्वास गुम्छ।`,f:`
Which is the highest court in Nepal? ~ नेपालको माथिल्लो अदालत कुन हो? |balance-scale| Supreme Court ~ सर्वोच्च अदालत | High Court ~ उच्च अदालत | District Court ~ जिल्ला अदालत
How many High Courts are there? ~ नेपालमा कति उच्च अदालत छन्? || 7 | 77 | 1
How many District Courts are there? ~ नेपालमा कति जिल्ला अदालत छन्? || 77 | 7 | 753
Who hears small local disputes first? ~ साना स्थानीय विवाद पहिले कसले हेर्छ? || The Judicial Committee ~ न्यायिक समिति | The United Nations ~ संयुक्त राष्ट्रसङ्घ | The army ~ सेना
Who leads the Judicial Committee of a municipality? ~ नगरपालिकाको न्यायिक समितिको संयोजक को हुन्छ? || Deputy mayor ~ उपप्रमुख | School principal ~ प्रधानाध्यापक | Bank manager ~ बैंक प्रबन्धक
Courts must be free from... ~ अदालत केबाट स्वतन्त्र हुनुपर्छ? || Political pressure ~ राजनीतिक दबाब | Law books ~ कानुनका किताब | Judges ~ न्यायाधीश
Inclusion means... ~ समावेशिता भनेको के हो? |busts-in-silhouette| Everyone gets a fair place ~ सबैले उचित स्थान पाउनु | Only one group decides ~ एउटै समूहले निर्णय गर्नु | Keeping people out ~ मान्छेलाई बाहिर राख्नु
Which one makes a school inclusive? ~ विद्यालयलाई समावेशी कुनले बनाउँछ? |wheelchair-symbol| A ramp and sign language ~ र्‍याम्प र साङ्केतिक भाषा | A high step ~ अग्लो खुड्किलो | One rule for the rich ~ धनीलाई छुट्टै नियम
A board that lists services, time and cost is a... ~ सेवा, समय र शुल्क लेखिएको पाटी के हो? |clipboard| Citizen charter ~ नागरिक बडापत्र | Menu ~ मेनु | Calendar ~ पात्रो
In a republic, the head of state is... ~ गणतन्त्रमा राष्ट्र प्रमुख को हुन्छ? || Elected ~ निर्वाचित व्यक्ति | A king by birth ~ जन्मले राजा | A general ~ सेनापति
When did Nepal become a republic? ~ नेपाल गणतन्त्र कहिले घोषणा भयो? |calendar| 15 Jestha 2065 ~ 2065 जेठ 15 | 3 Asoj 2072 ~ 2072 असोज 3 | 11 Baisakh 2063 ~ 2063 वैशाख 11`}),
back('First term look back ~ पहिलो त्रैमासिक दोहोर्‍याऔँ',1,10,'star'),
/* ---- second term ---- */
wk('Social evils and corruption ~ सामाजिक विकृति र भ्रष्टाचार','Say no, keep proof, tell the right office. ~ नाइँ भन, प्रमाण राख, सही निकायमा भन।','prohibited',{m:[what([['Bribe','घुस',['Money given for an unfair favour','अनुचित कामका लागि दिइने रकम']],['Human trafficking','मानव बेचबिखन',['Buying and selling people','मान्छे किनबेच गर्नु']],['Nepotism','नातावाद',['Giving jobs to relatives','नातेदारलाई जागिर दिनु']],['Superstition','अन्धविश्वास',['Belief without any reason','कारणविनाको विश्वास']],['Domestic violence','घरेलु हिंसा',['Hurting people at home','घरभित्रै पीडा दिनु']]])],f:`
Which body fights corruption in Nepal? ~ नेपालमा भ्रष्टाचार विरुद्ध काम गर्ने निकाय कुन हो? || CIAA ~ अख्तियार दुरुपयोग अनुसन्धान आयोग | Election Commission ~ निर्वाचन आयोग | Nepal Airlines ~ नेपाल वायुसेवा
Corruption hurts poor people most because... ~ भ्रष्टाचारले गरिबलाई बढी असर गर्छ किनभने... || Services cost more or never come ~ सेवा महँगो वा पाइँदैन | They pay no tax ~ कर तिर्दैनन् | They like it ~ मन पराउँछन्
An official asks for extra money. You should... ~ कर्मचारीले थप पैसा मागे के गर्ने? || Refuse and complain ~ नदिई उजुरी गर्ने | Pay quietly ~ चुपचाप दिने | Give double ~ दोब्बर दिने
Calling a woman a witch and hurting her is... ~ महिलालाई बोक्सी भनी पीडा दिनु के हो? || A crime ~ अपराध | A tradition to keep ~ जोगाउने परम्परा | A game ~ खेल
Which helpline number takes calls about children in danger? ~ जोखिममा परेका बालबालिकाका लागि फोन नम्बर कुन हो? |telephone| 1098 | 123 | 999
Which number calls the Nepal Police? ~ नेपाल प्रहरीको फोन नम्बर कुन हो? |police-car| 100 | 1098 | 555
Someone offers a village girl a “great job” far away. First... ~ टाढा राम्रो जागिर दिन्छु भन्नेलाई पहिले के गर्ने? |warning| Check with family and police ~ परिवार र प्रहरीसँग बुझ्ने | Leave at once ~ तुरुन्त जाने | Keep it secret ~ गोप्य राख्ने`}),
wk('Drugs: the danger and the way out ~ लागुपदार्थ दुर्व्यसन','Say no early. An ill person needs treatment, not hate. ~ सुरुमै नाइँ भन। पीडितलाई घृणा होइन, उपचार चाहिन्छ।','no-smoking',{s:`
Which one is a cause of drug abuse? ~ दुर्व्यसनको कारण कुन हो? | Bad company ~ नराम्रो सङ्गत, Curiosity ~ कौतूहल, Stress ~ तनाव | It pushes a person to try. ~ यसले प्रयोग गर्न धकेल्छ।
Which one is an effect of drug abuse? ~ दुर्व्यसनको असर कुन हो? | Poor health ~ बिग्रेको स्वास्थ्य, Lost money ~ धन नाश, Crime ~ अपराध, Broken family ~ परिवार टुट्नु | It comes after using drugs. ~ यो प्रयोगपछि आउँछ।`,f:`
A friend says “just try once.” You say... ~ साथीले “एक पटक मात्र” भने के भन्ने? || No, and walk away ~ नाइँ भनी हिँड्ने | Maybe tomorrow ~ भोलि हेरौँला | Only a little ~ अलिकति मात्र
Why is “just once” risky? ~ “एक पटक” किन जोखिमपूर्ण छ? |warning| It can lead to addiction ~ लत लाग्न सक्छ | It is too cheap ~ सस्तो हुन्छ | It is boring ~ पट्यारलाग्दो
Where can a drug user get help? ~ दुर्व्यसनीले कहाँ सहयोग पाउँछ? |hospital| A rehabilitation centre ~ पुनर्स्थापना केन्द्र | A casino ~ क्यासिनो | A cinema ~ चलचित्र भवन
Sharing needles can spread... ~ एउटै सुई बाँड्दा कुन रोग सर्छ? |syringe| HIV and hepatitis ~ एचआईभी र हेपाटाइटिस | A cold sky ~ चिसो आकाश | Toothache ~ दाँत दुखाइ
Which day is World Day against Drug Abuse? ~ लागुपदार्थ विरुद्धको अन्तर्राष्ट्रिय दिवस कहिले हो? |calendar| 26 June ~ जुन 26 | 1 January ~ जनवरी 1 | 8 March ~ मार्च 8
Is selling drugs a crime in Nepal? ~ के नेपालमा लागुपदार्थ बेच्नु अपराध हो? |police-officer| Yes ~ हो | No ~ होइन | Only at night ~ राति मात्र
What protects young people best? ~ युवालाई के ले सबैभन्दा जोगाउँछ? |soccer-ball| Sport, study, good friends ~ खेल, पढाइ, असल साथी | Empty days ~ खाली दिन | More secrets ~ धेरै गोप्य कुरा
A recovering person comes back to school. You... ~ निको हुँदै गरेको साथी विद्यालय फर्कियो। के गर्ने? |handshake| Be kind and include them ~ साथ दिने | Tease them ~ जिस्क्याउने | Tell everyone ~ सबैलाई सुनाउने`}),
wk('Solving problems together ~ समस्या समाधान र अन्तर्राष्ट्रिय संस्था','Law, awareness, jobs and groups work side by side. ~ कानुन, चेतना, रोजगार र समूह सँगसँगै काम गर्छन्।','handshake',{m:[pairs([['UNICEF','युनिसेफ',['Children','बालबालिका']],['WHO','विश्व स्वास्थ्य सङ्गठन',['Health','स्वास्थ्य']],['ILO','अन्तर्राष्ट्रिय श्रम सङ्गठन',['Workers’ rights','श्रमिकको अधिकार']],['UNESCO','युनेस्को',['Education and culture','शिक्षा र संस्कृति']],['Red Cross','रेडक्रस',['Help in disasters','विपद्मा सहयोग']],['FAO','खाद्य तथा कृषि सङ्गठन',['Food and farming','खाद्य र कृषि']]],e=>`${e} works mainly for...`,k=>`${k}ले मुख्यतः केका लागि काम गर्छ?`)],f:`
The first step to solve a problem is to... ~ समस्या समाधानको पहिलो चरण के हो? |magnifying-glass-tilted-left| Understand its cause ~ कारण बुझ्ने | Blame someone ~ दोष लगाउने | Forget it ~ बिर्सने
Which one works against child marriage? ~ बालविवाह रोक्न कुनले काम गर्छ? |school| Keeping girls in school ~ छोरीलाई पढाउने | More dowry ~ धेरै दाइजो | Early jobs ~ सानैमा जागिर
A street play about hygiene is a way to... ~ सरसफाइबारे सडक नाटक किन गरिन्छ? |performing-arts| Raise awareness ~ चेतना फैलाउन | Sell soap ~ साबुन बेच्न | Pass time ~ समय बिताउन
Mothers’ groups in villages often work for... ~ गाउँका आमा समूहले प्रायः केका लागि काम गर्छन्? || Health and savings ~ स्वास्थ्य र बचत | Car races ~ कार दौड | Mining ~ खानी
NGO means a group that is... ~ गैरसरकारी संस्था भनेको के हो? || Not part of the government ~ सरकारको अङ्ग नभएको | A ministry ~ मन्त्रालय | A secret club ~ गोप्य क्लब
Who started the Red Cross idea? ~ रेडक्रसको विचार कसले सुरु गरे? || Henry Dunant ~ हेनरी डुनान्ट | Isaac Newton ~ आइज्याक न्युटन | Marco Polo ~ मार्को पोलो`}),
wk('Conflict and how to settle it ~ द्वन्द्व र व्यवस्थापन','Talk, listen, find a fair middle. ~ कुरा गर, सुन, मिल्ने बिचको बाटो खोज।','peace-symbol',{f:`
Conflict means... ~ द्वन्द्व भनेको के हो? || A clash of needs or ideas ~ आवश्यकता वा विचारको टकराव | A kind of dance ~ एक किसिमको नाच | A festival ~ चाड
What often causes conflict in a village? ~ गाउँमा द्वन्द्वको कारण प्रायः के हुन्छ? |water-wave| Water and land ~ पानी र जमिन | Rainbows ~ इन्द्रेणी | Songs ~ गीत
Two sides talk directly to agree. This is... ~ दुई पक्ष सिधै कुरा गरी मिल्नु के हो? |handshake| Negotiation ~ वार्ता | Migration ~ बसाइँसराइ | Voting ~ मतदान
A neutral person helps two sides agree. This is... ~ तटस्थ व्यक्तिले मिलाइदिनु के हो? || Mediation ~ मेलमिलाप | Punishment ~ सजाय | Protest ~ विरोध
A good mediator... ~ राम्रो मध्यस्थकर्ता कस्तो हुन्छ? |balance-scale| Takes no side ~ पक्ष नलिने | Helps the richer side ~ धनीलाई सघाउने | Decides without listening ~ नसुनी निर्णय गर्ने
Which outcome is best? ~ सबैभन्दा राम्रो नतिजा कुन हो? || Both sides gain ~ दुवैलाई फाइदा | One side loses all ~ एउटाले सबै गुमाउने | Nobody speaks again ~ कहिल्यै नबोल्ने
When was Nepal’s Comprehensive Peace Accord signed? ~ नेपालको विस्तृत शान्ति सम्झौता कहिले भयो? |dove| 5 Mangsir 2063 ~ 2063 मङ्सिर 5 | 3 Asoj 2072 ~ 2072 असोज 3 | 7 Falgun 2007 ~ 2007 फागुन 7
You feel very angry in an argument. First... ~ झगडामा धेरै रिस उठे पहिले के गर्ने? || Breathe and calm down ~ सास फेरी शान्त हुने | Throw something ~ केही फ्याँक्ने | Shout names ~ गाली गर्ने
“I feel sad when...” is better than “You always...” because it... ~ “मलाई दुःख लाग्छ” भन्नु “तँ सधैँ” भन्नुभन्दा किन राम्रो? || Does not blame ~ दोष लगाउँदैन | Is longer ~ लामो छ | Is louder ~ चर्को छ
A small conflict that is ignored can... ~ सानो द्वन्द्वलाई बेवास्ता गरे के हुन्छ? || Grow bigger ~ बढ्न सक्छ | Turn to gold ~ सुन बन्छ | Cook rice ~ भात पाक्छ
Can conflict ever do good? ~ के द्वन्द्वले कहिलेकाहीँ राम्रो गर्छ? || Yes, it can bring needed change ~ हो, आवश्यक परिवर्तन ल्याउन सक्छ | No, never at all ~ कहिल्यै होइन | Only in films ~ चलचित्रमा मात्र
Peace is more than no war. It also needs... ~ शान्ति युद्ध नहुनु मात्र होइन, यसलाई के पनि चाहिन्छ? |dove| Justice ~ न्याय | Weapons ~ हतियार | Silence ~ मौनता`}),
wk('The name Nepal and its first rulers ~ नेपाल शब्द र प्राचीन शासक','Gopal, then Mahishpal, then Kirant, then Lichchhavi. ~ गोपाल, महिषपाल, किराँत, अनि लिच्छवि।','cow',{m:[
 ()=>{const L=[['Gopal','गोपाल'],['Mahishpal','महिषपाल'],['Kirant','किराँत'],['Lichchhavi','लिच्छवि'],['Malla','मल्ल'],['Shah','शाह']],i=R(0,4);return R(0,1)?q([`Who ruled the valley after the ${L[i][0]} period?`,`${L[i][1]} कालपछि उपत्यकामा कसको शासन आयो?`],L[i+1],shuf(L.filter((x,j)=>j!==i&&j!==i+1)).slice(0,2),[['Gopal, Mahishpal, Kirant, Lichchhavi, Malla, Shah.','गोपाल, महिषपाल, किराँत, लिच्छवि, मल्ल, शाह।']]):q([`Who ruled just before the ${L[i+1][0]} period?`,`${L[i+1][1]} कालभन्दा ठिक अघि कसको शासन थियो?`],L[i],shuf(L.filter((x,j)=>j!==i&&j!==i+1)).slice(0,2),[['Gopal, Mahishpal, Kirant, Lichchhavi, Malla, Shah.','गोपाल, महिषपाल, किराँत, लिच्छवि, मल्ल, शाह।']])},
 pairs([['Gopal','गोपाल',['Cow herders','गाई पाल्ने']],['Mahishpal','महिषपाल',['Buffalo herders','भैँसी पाल्ने']],['Kirant','किराँत',['Farmers and brave archers','किसान र वीर धनुर्धारी']]],e=>`Who were the ${e} people?`,k=>`${k}हरू को थिए?`)],f:`
One story says Nepal is named after which sage? ~ एक भनाइअनुसार नेपालको नाम कुन ऋषिबाट रह्यो? || Ne ~ ने मुनि | Valmiki ~ वाल्मीकि | Vyas ~ व्यास
“Ne” with “pa” or “pal” is said to mean a place... ~ “ने” र “पाल” मिलेर बनेको अर्थ के मानिन्छ? || Looked after by Ne ~ ने मुनिले पालेको देश | Full of snow ~ हिउँले भरिएको | Of iron ~ फलामको
Do historians agree on one origin of the name? ~ नेपाल शब्दको उत्पत्तिबारे इतिहासकारको एउटै मत छ? || No, there are many views ~ छैन, धेरै मत छन् | Yes, only one ~ छ, एउटै | It was chosen in 2072 ~ 2072 मा राखियो
Who is remembered as the first Kirant king? ~ पहिलो किराँत राजा को मानिन्छन्? |crown| Yalambar ~ यलम्बर | Manadev ~ मानदेव | Bhupatindra Malla ~ भूपतीन्द्र मल्ल
Which old text tells of the Gopal rulers? ~ गोपाल शासकबारे बताउने पुरानो ग्रन्थ कुन हो? |scroll| Gopal Raj Vamshavali ~ गोपालराज वंशावली | Muna Madan ~ मुनामदन | Muluki Ain ~ मुलुकी ऐन
What did the Kirants trade? ~ किराँतहरू के व्यापार गर्थे? |ewe| Woollen blankets ~ ऊनी कम्बल | Cars ~ गाडी | Plastic ~ प्लास्टिक
The main work of the earliest rulers was... ~ सुरुका शासकको मुख्य पेसा के थियो? |cow| Animal herding ~ पशुपालन | Factory work ~ कारखाना | Tourism ~ पर्यटन`}),
wk('Ancient valley: Lichchhavi times ~ उपत्यकाको सभ्यता: लिच्छवि काल','Stone writings, fine art and trade: a golden age. ~ अभिलेख, कला र व्यापार: स्वर्ण युग।','classical-building',{f:`
Which Lichchhavi king wrote on the Changunarayan pillar? ~ चाँगुनारायणको स्तम्भमा अभिलेख राख्ने लिच्छवि राजा को हुन्? |scroll| Manadev ~ मानदेव | Yalambar ~ यलम्बर | Jung Bahadur ~ जङ्गबहादुर
Which queen of Tibet was from Nepal? ~ तिब्बतकी रानी बनेकी नेपाली राजकुमारी को हुन्? || Bhrikuti ~ भृकुटी | Rajendra Laxmi ~ राजेन्द्रलक्ष्मी | Sita ~ सीता
Who was Amshuverma? ~ अंशुवर्मा को थिए? |crown| A learned ruler of ancient Nepal ~ प्राचीन नेपालका विद्वान् शासक | A Rana minister ~ राणा प्रधानमन्त्री | A mountaineer ~ आरोही
Which palace did Amshuverma build? ~ अंशुवर्माले कुन दरबार बनाए? || Kailashkut ~ कैलाशकुट भवन | Singha Durbar ~ सिंहदरबार | Hanuman Dhoka ~ हनुमानढोका
Which palace is linked with King Manadev? ~ मानदेवले बनाएको दरबार कुन हो? || Managriha ~ मानगृह | Narayanhiti ~ नारायणहिटी | Rani Mahal ~ रानीमहल
Old writing cut into stone is called... ~ ढुङ्गामा खोपिएको पुरानो लेखलाई के भनिन्छ? |rock| Inscription ~ शिलालेख | Newspaper ~ पत्रिका | Email ~ इमेल
Which script did the Lichchhavis use? ~ लिच्छवि कालमा कुन लिपि चल्थ्यो? || Lichchhavi (Gupta) script ~ लिच्छवि (गुप्त) लिपि | Roman ~ रोमन | Chinese ~ चिनियाँ
Coins from that time tell us about... ~ त्यस बेलाका मुद्राले के बताउँछन्? |coin| Trade and kings ~ व्यापार र राजा | Phones ~ फोन | Football ~ फुटबल
Nepal’s old trade ran between... ~ प्राचीन नेपालको व्यापार कुन दुई ठाउँबिच थियो? |camel| India and Tibet ~ भारत र तिब्बत | Japan and Brazil ~ जापान र ब्राजिल | Peru and Egypt ~ पेरु र इजिप्ट
Why did people settle in the Kathmandu Valley? ~ मान्छे काठमाडौँ उपत्यकामा किन बसे? |sheaf-of-rice| Good soil, water and trade ~ मलिलो माटो, पानी र व्यापार | A sea port ~ समुद्री बन्दरगाह | Gold hills ~ सुनका पहाड
A story says which holy one cut the hill and drained the valley’s lake? ~ कथाअनुसार डाँडा काटी तालको पानी बगाउने को हुन्? |water-wave| Manjushree ~ मञ्जुश्री | Araniko ~ अरनिको | Yalambar ~ यलम्बर
Which gorge drains the valley? ~ उपत्यकाको पानी बग्ने गल्छी कुन हो? || Chobhar ~ चोभार | Rara ~ रारा | Kali Gandaki ~ कालीगण्डकी`}),
wk('Democracy and our martyrs ~ लोकतन्त्र र वीर सहिद','1997: four martyrs. 2007: Rana rule ends. 2065: republic. ~ 1997: चार सहिद। 2007: राणा शासन अन्त्य। 2065: गणतन्त्र।','flag-nepal',{m:[
 first([[1903,'The Rana rule began','राणा शासन सुरु भयो'],[1997,'The four martyrs gave their lives','चार सहिदले बलिदान दिए'],[2007,'Rana rule ended','राणा शासन अन्त्य भयो'],[2015,'The first general election was held','पहिलो आम निर्वाचन भयो'],[2017,'The party-less system began','पार्टीविहीन व्यवस्था सुरु भयो'],[2046,'Multi-party democracy came back','बहुदलीय व्यवस्था फर्कियो'],[2063,'The peace accord was signed','शान्ति सम्झौता भयो'],[2065,'Nepal became a republic','नेपाल गणतन्त्र बन्यो'],[2072,'The new constitution began','नयाँ संविधान जारी भयो']]),
 pairs([['The four martyrs','चार सहिद',['1997 BS','वि.सं. 1997']],['End of Rana rule','राणा शासनको अन्त्य',['2007 BS','वि.सं. 2007']],['Return of many parties','बहुदलीय व्यवस्थाको पुनःस्थापना',['2046 BS','वि.सं. 2046']],['The republic','गणतन्त्र घोषणा',['2065 BS','वि.सं. 2065']],['The new constitution','नयाँ संविधान',['2072 BS','वि.सं. 2072']]],e=>`${e}: which year?`,k=>`${k} कुन सालमा भयो?`,'calendar')],s:`
Who is one of the four martyrs of 1997? ~ 1997 का चार सहिदमध्ये को हुन्? | Shukraraj Shastri ~ शुक्रराज शास्त्री, Dharma Bhakta Mathema ~ धर्मभक्त माथेमा, Dashrath Chand ~ दशरथ चन्द, Gangalal Shrestha ~ गङ्गालाल श्रेष्ठ | They gave their lives against Rana rule. ~ उनीहरूले राणा शासनविरुद्ध ज्यान दिए।
Who was a Rana prime minister? ~ राणा प्रधानमन्त्री को थिए? | Jung Bahadur ~ जङ्गबहादुर, Chandra Shamsher ~ चन्द्र शमशेर, Juddha Shamsher ~ जुद्ध शमशेर | They ruled between 1903 and 2007 BS. ~ वि.सं. 1903 देखि 2007 सम्म शासन गरे।`,f:`
Why did the Ranas punish Shukraraj Shastri? ~ शुक्रराज शास्त्रीलाई राणाले किन सजाय दिए? || He spoke openly to people about rights ~ जनतालाई अधिकारबारे बोलेकाले | He sold tea ~ चिया बेचेकाले | He climbed hills ~ पहाड चढेकाले
What does a strong democracy need? ~ बलियो लोकतन्त्रलाई के चाहिन्छ? |ballot-box-with-ballot| Informed, active citizens ~ सचेत र सक्रिय नागरिक | One loud leader ~ एउटा चर्को नेता | No newspapers ~ पत्रपत्रिका नहुनु`}),
wk('Early civilisations and the Renaissance ~ मानव सभ्यता र पुनर्जागरण','Rivers fed the first cities. The Renaissance woke up Europe. ~ नदीले पहिला सहर हुर्काए। पुनर्जागरणले युरोप ब्युँझायो।','amphora',{m:[pairs([['Indus Valley','सिन्धु उपत्यका',['Indus River','सिन्धु नदी']],['Egypt','इजिप्ट',['Nile River','नाइल नदी']],['Mesopotamia','मेसोपोटामिया',['Tigris and Euphrates','टाइग्रिस र युफ्रेटिस']],['Ancient China','प्राचीन चीन',['Yellow River','ह्वाङहो नदी']]],e=>`${e}: which river fed it?`,k=>`${k}को सभ्यता कुन नदीछेउ विकास भयो?`,'water-wave')],f:`
Which city belonged to the Indus civilisation? ~ सिन्धु सभ्यताको सहर कुन हो? || Mohenjo-daro ~ मोहनजोदडो | Rome ~ रोम | Paris ~ पेरिस
What were the Indus cities famous for? ~ सिन्धु सभ्यताका सहर केका लागि प्रसिद्ध छन्? |brick| Planned streets and drains ~ योजनाबद्ध बाटो र ढल | Tall towers ~ अग्ला टावर | Railways ~ रेलमार्ग
What was the Great Bath at Mohenjo-daro? ~ मोहनजोदडोको विशाल स्नानागार के थियो? |bathtub| A large public pool ~ ठुलो सार्वजनिक पोखरी | A palace bed ~ दरबारको ओछ्यान | A ship ~ जहाज
Most Indus houses were made of... ~ सिन्धु सभ्यताका घर केले बनेका थिए? |brick| Baked bricks ~ पोलेका इँटा | Glass ~ काँच | Ice ~ बरफ
Can we fully read the Indus script? ~ के सिन्धु लिपि पूरै पढ्न सकिएको छ? || Not yet ~ अझै सकिएको छैन | Yes, easily ~ सजिलै सकिन्छ | It had no script ~ लिपि नै थिएन
Who built the pyramids? ~ पिरामिड कसले बनाए? || Ancient Egyptians ~ प्राचीन इजिप्टवासी | Romans ~ रोमनहरू | Lichchhavis ~ लिच्छविहरू
“Renaissance” means... ~ “पुनर्जागरण” (रेनेसाँ) को अर्थ के हो? || Rebirth ~ नयाँ जन्म वा जागरण | War ~ युद्ध | Famine ~ अनिकाल
Where did the Renaissance begin? ~ पुनर्जागरण कहाँबाट सुरु भयो? || Italy ~ इटाली | Nepal ~ नेपाल | Brazil ~ ब्राजिल
Who painted the Mona Lisa? ~ मोनालिसा कसले बनाए? |framed-picture| Leonardo da Vinci ~ लियोनार्डो दा भिन्ची | Araniko ~ अरनिको | Galileo ~ ग्यालिलियो
Which invention spread new ideas fast? ~ नयाँ विचार छिटो फैलाउने आविष्कार कुन थियो? |books| The printing press ~ छापाखाना | The television ~ टेलिभिजन | The aeroplane ~ हवाईजहाज
Who used a telescope to study the sky? ~ दुरबिनले आकाश अध्ययन गर्ने को हुन्? |telescope| Galileo ~ ग्यालिलियो | Shakespeare ~ सेक्सपियर | Columbus ~ कोलम्बस`}),
wk('Money and banks ~ मुद्रा र वित्तीय संस्था','Save first, borrow with care, read before you sign. ~ पहिले बचत, सोचेर ऋण, पढेर हस्ताक्षर।','bank',{m:[
 ()=>{const [p,t,r]=[R(2,20)*1000,R(1,4),R(4,10)];return n([`You save Rs. ${p} for ${t} years at ${r}% simple interest. How much interest?`,`रु. ${p} वार्षिक ${r}% साधारण ब्याजमा ${t} वर्ष राख्यौ। ब्याज कति?`],p*t*r/100,[50,100],[`${p} × ${t} × ${r} ÷ 100 = ${p*t*r/100}`],'bank',x=>[`Rs. ${x}`,`रु. ${x}`])},
 pairs([['A','क',['Commercial banks','वाणिज्य बैंक']],['B','ख',['Development banks','विकास बैंक']],['C','ग',['Finance companies','वित्त कम्पनी']],['D','घ',['Microfinance','लघुवित्त']]],e=>`Which are class ${e} institutions?`,k=>`“${k}” वर्गका वित्तीय संस्था कुन हुन्?`,'bank')],f:`
Which is the central bank of Nepal? ~ नेपालको केन्द्रीय बैंक कुन हो? |bank| Nepal Rastra Bank ~ नेपाल राष्ट्र बैंक | Nepal Bank ~ नेपाल बैंक | World Bank ~ विश्व बैंक
When was Nepal Rastra Bank founded? ~ नेपाल राष्ट्र बैंक कहिले स्थापना भयो? || 2013 BS ~ वि.सं. 2013 | 1903 BS ~ वि.सं. 1903 | 2072 BS ~ वि.सं. 2072
Which was the first bank of Nepal? ~ नेपालको पहिलो बैंक कुन हो? || Nepal Bank Limited ~ नेपाल बैंक लिमिटेड | Nepal Rastra Bank ~ नेपाल राष्ट्र बैंक | A cooperative ~ सहकारी
Who prints Nepali notes? ~ नेपाली नोट कसले जारी गर्छ? |money-with-wings| Nepal Rastra Bank ~ नेपाल राष्ट्र बैंक | Any shop ~ जुनसुकै पसल | Schools ~ विद्यालय
Before money, people used... ~ मुद्राअघि मान्छे कसरी किनबेच गर्थे? || Barter ~ वस्तु विनिमय | Cards ~ कार्ड | Cheques ~ चेक
A group that pools its members’ savings is a... ~ सदस्यको बचत जम्मा गरी चल्ने संस्था के हो? || Cooperative ~ सहकारी | Museum ~ सङ्ग्रहालय | Court ~ अदालत
Money sent home by workers abroad is... ~ विदेशमा काम गर्नेले पठाएको रकम के हो? |money-with-wings| Remittance ~ विप्रेषण (रेमिट्यान्स) | Tax ~ कर | Loan ~ ऋण
Should you share your ATM PIN? ~ एटीएमको पिन अरूलाई दिने? |atm-sign| Never ~ कहिल्यै नदिने | With friends ~ साथीलाई दिने | On the card ~ कार्डमै लेख्ने`}),
wk('Tourism, foreign trade and jobs abroad ~ पर्यटन, वैदेशिक व्यापार र रोजगार','Export more, import less, and go abroad only with papers. ~ निर्यात बढाऊ, आयात घटाऊ, कागज पुर्‍याएर मात्र विदेश जाऊ।','ship',{s:`
Which one does Nepal mostly export? ~ नेपालले मुख्यतः निर्यात गर्ने कुन हो? | Carpets ~ गलैँचा, Tea ~ चिया, Cardamom ~ अलैँची, Pashmina ~ पस्मिना | It is sold to other countries. ~ यो अरू देशलाई बेचिन्छ।
Which one does Nepal mostly import? ~ नेपालले मुख्यतः आयात गर्ने कुन हो? | Petrol ~ पेट्रोल, Vehicles ~ सवारी साधन, Machines ~ मेसिन, Mobile phones ~ मोबाइल फोन | It is bought from other countries. ~ यो अरू देशबाट किनिन्छ।`,m:[
 ()=>{const [x,m]=[R(5,40),R(60,200)];return n([`Exports are Rs. ${x} crore, imports Rs. ${m} crore. What is the trade deficit?`,`निर्यात रु. ${x} करोड, आयात रु. ${m} करोड। व्यापार घाटा कति?`],m-x,[5,10],[`${m} − ${x} = ${m-x}`],'chart-decreasing',v=>[`Rs. ${v} crore`,`रु. ${v} करोड`])}],f:`
Which country does Nepal trade with most? ~ नेपालको सबैभन्दा बढी व्यापार कुन देशसँग हुन्छ? || India ~ भारत | Japan ~ जापान | Kenya ~ केन्या
Why do tourists come to Nepal? ~ पर्यटक नेपाल किन आउँछन्? |snow-capped-mountain| Mountains, culture, wildlife ~ हिमाल, संस्कृति, वन्यजन्तु | Beaches ~ समुद्री किनार | Oil wells ~ तेल खानी
A good effect of tourism is... ~ पर्यटनको राम्रो असर के हो? |hotel| Local jobs ~ स्थानीय रोजगारी | More litter ~ फोहोर बढ्नु | Lost culture ~ संस्कृति हराउनु
Staying with a village family as a tourist is a... ~ गाउँको परिवारसँग पर्यटक बस्नु के हो? |house-with-garden| Homestay ~ होमस्टे | Jail ~ जेल | Camp fire ~ क्याम्प फायर
What do you need before working abroad? ~ विदेश काममा जानुअघि के चाहिन्छ? |passport-control| Passport and labour permit ~ राहदानी र श्रम स्वीकृति | Only a bag ~ झोला मात्र | A friend’s word ~ साथीको भनाइ
A risk of going through an unknown agent is... ~ नचिनेको दलालबाट जाँदा के जोखिम हुन्छ? |warning| Being cheated ~ ठगिनु | Learning skills ~ सीप सिक्नु | Free meals ~ सित्तैमा खाना
How can returning workers help Nepal? ~ विदेशबाट फर्केकाले देशलाई कसरी सघाउँछन्? || Use new skills at home ~ सिकेको सीप यहीँ लगाएर | Forget them ~ सीप बिर्सेर | Hide money ~ पैसा लुकाएर
A visitor drops litter on a trail. This shows we need... ~ पदमार्गमा फोहोर फालिनुले के चाहिने देखाउँछ? |wastebasket| Responsible tourism ~ जिम्मेवार पर्यटन | Fewer trails ~ कम बाटो | More plastic ~ धेरै प्लास्टिक`}),
back('Second term look back ~ दोस्रो त्रैमासिक दोहोर्‍याऔँ',12,21,'star'),
/* ---- third term ---- */
wk('Earth’s movement and time ~ पृथ्वीको गति र समय','15° of longitude is 1 hour. 1° is 4 minutes. ~ 15° देशान्तर = 1 घण्टा। 1° = 4 मिनेट।','globe-showing-asia-australia',{m:[
 ()=>{const k=R(1,11);return n([`Two places are ${k*15}° of longitude apart. How many hours is the difference?`,`दुई ठाउँको देशान्तर ${k*15}° फरक छ। समय कति घण्टा फरक?`],k,[1,2],[`${k*15} ÷ 15 = ${k}`],'mantelpiece-clock',x=>[`${x} hours`,`${x} घण्टा`])},
 ()=>{const d=R(2,14);return n([`Two places are ${d}° of longitude apart. How many minutes is the difference?`,`दुई ठाउँको देशान्तर ${d}° फरक छ। समय कति मिनेट फरक?`],d*4,[4,2],[`${d} × 4 = ${d*4}`],'mantelpiece-clock',x=>[`${x} minutes`,`${x} मिनेट`])},
 ()=>{const [k,h]=[R(1,5),R(1,6)];return n([`It is ${h} p.m. at 0°. What time (p.m.) is it at ${k*15}° east?`,`0° मा दिउँसोको ${h} बजेको छ। ${k*15}° पूर्वमा कति बज्छ?`],h+k,[1,2],[`${k*15} ÷ 15 = ${k}`,`${h} + ${k} = ${h+k}`],'globe-with-meridians',x=>[`${x} p.m.`,`${x} बजे`])}],f:`
What causes day and night? ~ दिन र रात केले हुन्छ? |sunrise| Rotation of the Earth ~ पृथ्वीको परिभ्रमण | The Moon ~ चन्द्रमा | Clouds ~ बादल
What causes the seasons? ~ ऋतु परिवर्तन केले हुन्छ? |sun| Tilt and revolution ~ ढल्काइ र परिक्रमण | Wind only ~ हावा मात्र | Distance to the Moon ~ चन्द्रमाको दुरी
On which date is the day longest in Nepal? ~ नेपालमा सबैभन्दा लामो दिन कहिले हुन्छ? |sun| Around 21 June ~ जुन 21 तिर | Around 22 December ~ डिसेम्बर 22 तिर | Around 1 March ~ मार्च 1 तिर
On which dates are day and night equal? ~ दिन र रात बराबर कहिले हुन्छन्? || 21 March and 23 September ~ मार्च 21 र सेप्टेम्बर 23 | 21 June and 22 December ~ जुन 21 र डिसेम्बर 22 | 1 January ~ जनवरी 1
How far ahead of Greenwich is Nepal’s time? ~ नेपालको समय ग्रिनविचभन्दा कति अगाडि छ? || 5 hours 45 minutes ~ 5 घण्टा 45 मिनेट | 5 hours 15 minutes ~ 5 घण्टा 15 मिनेट | 8 hours ~ 8 घण्टा
Nepal’s standard time is set by which peak? ~ नेपालको प्रमाणिक समय कुन हिमालबाट मानिन्छ? |snow-capped-mountain| Gaurishankar ~ गौरीशङ्कर | Annapurna ~ अन्नपूर्ण | Machhapuchhre ~ माछापुच्छ्रे`}),
wk('Weather, climate and climate change ~ मौसम, हावापानी र जलवायु परिवर्तन','Weather: today. Climate: the pattern of many years. ~ मौसम: आजको। हावापानी: धेरै वर्षको।','sun-behind-rain-cloud',{s:`
Which one is weather? ~ मौसम कुन हो? | It is raining now ~ अहिले पानी परिरहेको छ, Fog this morning ~ आज बिहान कुहिरो, Windy today ~ आज हावा चलेको | It changes in hours. ~ यो घण्टाभरमै फेरिन्छ।
Which one is climate? ~ हावापानी कुन हो? | Terai summers are hot ~ तराईको गर्मी चर्को हुन्छ, Deserts are dry ~ मरुभूमि सुख्खा हुन्छ | It is the pattern of about 30 years. ~ यो करिब 30 वर्षको औसत हो।`,m:[
 ()=>{const [b,h]=[R(20,34),R(1,6)];return n([`It is ${b}°C at the foot. It gets about 6°C cooler each 1000 m. How warm is it ${h>3?h-3:h}000 m higher?`,`फेदमा ${b}°C छ। हरेक 1000 मिटरमा करिब 6°C घट्छ। ${h>3?h-3:h}000 मिटर माथि कति?`],b-6*(h>3?h-3:h),[6,2],[`${b} − 6 × ${h>3?h-3:h} = ${b-6*(h>3?h-3:h)}`],'mountain',x=>`${x}°C`)}],f:`
Which one affects climate? ~ हावापानीलाई कुनले असर गर्छ? |mountain| Height and distance from the sea ~ उचाइ र समुद्रदेखिको दुरी | Language ~ भाषा | Money ~ पैसा
Places near the Equator are... ~ भूमध्यरेखानजिकका ठाउँ कस्ता हुन्छन्? |sun| Hot ~ गर्मी | Icy ~ हिउँले ढाकिएका | Always dark ~ सधैँ अँध्यारा
Which side of a mountain gets more rain? ~ पहाडको कुन पाटोमा बढी पानी पर्छ? |cloud-with-rain| The side facing the wind ~ हावा ठोक्किने पाटो | The hidden side ~ ओझेल पाटो | Neither ~ कुनैमा पनि होइन
Which place in Nepal gets the most rain? ~ नेपालमा सबैभन्दा धेरै पानी पर्ने ठाउँ कुन हो? |cloud-with-rain| Lumle ~ लुम्ले | Mustang ~ मुस्ताङ | Jumla ~ जुम्ला
What is the main cause of climate change today? ~ अहिले जलवायु परिवर्तनको मुख्य कारण के हो? |factory| Burning coal and oil ~ कोइला र तेल बाल्नु | Bird flights ~ चराको उडान | Moonlight ~ जुनेली
What is happening to Himalayan glaciers? ~ हिमालका हिमनदीलाई के भइरहेको छ? |ice| They are shrinking ~ घट्दै छन् | They are growing fast ~ छिटो बढ्दै छन् | Nothing ~ केही भएको छैन
Which action helps the climate? ~ जलवायु जोगाउन कुन काम उपयोगी छ? |bicycle| Walk, plant trees, save power ~ हिँड्ने, रूख रोप्ने, बिजुली जोगाउने | Burn plastic ~ प्लास्टिक बाल्ने | Leave lights on ~ बत्ती बालिराख्ने`}),
wk('Neighbours: India and China ~ छिमेकी: भारत र चीन','India: east, west, south. China: north. ~ भारत: पूर्व, पश्चिम, दक्षिण। चीन: उत्तर।','world-map',{s:`
Which one is about India? ~ भारतसँग सम्बन्धित कुन हो? | New Delhi ~ नयाँ दिल्ली, Taj Mahal ~ ताजमहल, Ganges River ~ गङ्गा नदी, Rupee ~ भारतीय रुपैयाँ | It is in the country south of Nepal. ~ यो नेपालको दक्षिणको देशमा छ।
Which one is about China? ~ चीनसँग सम्बन्धित कुन हो? | Beijing ~ बेइजिङ, Great Wall ~ चीनको पर्खाल, Yangtze River ~ याङ्सी नदी, Yuan ~ युआन | It is in the country north of Nepal. ~ यो नेपालको उत्तरको देशमा छ।`,f:`
On how many sides does India touch Nepal? ~ भारतले नेपाललाई कति दिशाबाट छुन्छ? |compass| Three ~ तीन | One ~ एक | Four ~ चार
On which side is China? ~ चीन नेपालको कुन दिशामा छ? |compass| North ~ उत्तर | South ~ दक्षिण | West ~ पश्चिम
Which region of China touches Nepal? ~ चीनको कुन क्षेत्रले नेपाललाई छुन्छ? || Tibet ~ तिब्बत | Shanghai ~ साङ्घाई | Hong Kong ~ हङकङ
Which is the biggest desert in India? ~ भारतको ठुलो मरुभूमि कुन हो? |desert| Thar ~ थार | Gobi ~ गोबी | Sahara ~ सहारा
Which desert lies in north China? ~ चीनको उत्तरमा कुन मरुभूमि छ? |desert| Gobi ~ गोबी | Thar ~ थार | Kalahari ~ कालाहारी
Which two countries have the most people? ~ सबैभन्दा धेरै जनसङ्ख्या भएका दुई देश कुन हुन्? || India and China ~ भारत र चीन | Nepal and Bhutan ~ नेपाल र भुटान | Japan and Italy ~ जापान र इटाली
Which one is a border point with China? ~ चीनसँगको नाका कुन हो? || Rasuwagadhi ~ रसुवागढी | Birgunj ~ वीरगन्ज | Kakarbhitta ~ काँकडभिट्टा
Which one is a border point with India? ~ भारतसँगको नाका कुन हो? || Birgunj ~ वीरगन्ज | Rasuwagadhi ~ रसुवागढी | Kodari ~ कोदारी
Which food crop do both grow most widely? ~ दुवै देशमा धेरै खेती हुने खाद्यान्न कुन हो? |sheaf-of-rice| Rice ~ धान | Cocoa ~ कोको | Olive ~ जैतुन
What system of government does India have? ~ भारतको शासन प्रणाली कस्तो छ? || Federal democratic republic ~ सङ्घीय लोकतान्त्रिक गणतन्त्र | Absolute monarchy ~ निरङ्कुश राजतन्त्र | No government ~ सरकार नभएको`}),
wk('SAARC and BIMSTEC ~ सार्क र बिमस्टेक','SAARC: Kathmandu. BIMSTEC: Dhaka. Both help neighbours work together. ~ सार्क: काठमाडौँ। बिमस्टेक: ढाका।','handshake',{m:[pairs([['Bangladesh','बङ्गलादेश',['Dhaka','ढाका']],['Bhutan','भुटान',['Thimphu','थिम्पु']],['India','भारत',['New Delhi','नयाँ दिल्ली']],['Maldives','माल्दिभ्स',['Male','माले']],['Nepal','नेपाल',['Kathmandu','काठमाडौँ']],['Pakistan','पाकिस्तान',['Islamabad','इस्लामाबाद']],['Afghanistan','अफगानिस्तान',['Kabul','काबुल']],['Thailand','थाइल्यान्ड',['Bangkok','बैंकक']]],e=>`What is the capital of ${e}?`,k=>`${k}को राजधानी कुन हो?`,'world-map')],s:`
Which country is in BIMSTEC but not in SAARC? ~ बिमस्टेकमा भएको तर सार्कमा नभएको देश कुन हो? | Thailand ~ थाइल्यान्ड, Myanmar ~ म्यानमार | It is in Southeast Asia. ~ यो दक्षिणपूर्वी एसियामा छ।
Which country is in SAARC but not in BIMSTEC? ~ सार्कमा भएको तर बिमस्टेकमा नभएको देश कुन हो? | Pakistan ~ पाकिस्तान, Maldives ~ माल्दिभ्स, Afghanistan ~ अफगानिस्तान | It does not belong to the Bay of Bengal group. ~ यो बङ्गालको खाडी समूहमा छैन।
Which country is in both groups? ~ दुवै समूहमा भएको देश कुन हो? | Nepal ~ नेपाल, India ~ भारत, Bhutan ~ भुटान, Sri Lanka ~ श्रीलङ्का, Bangladesh ~ बङ्गलादेश | It is in SAARC and in BIMSTEC. ~ यो सार्क र बिमस्टेक दुवैमा छ।`,f:`
How many countries are in SAARC? ~ सार्कमा कति देश छन्? || 8 | 7 | 193
How many countries are in BIMSTEC? ~ बिमस्टेकमा कति देश छन्? || 7 | 8 | 15
Where is the SAARC secretariat? ~ सार्कको सचिवालय कहाँ छ? || Kathmandu ~ काठमाडौँ | Dhaka ~ ढाका | Colombo ~ कोलम्बो
Where is the BIMSTEC secretariat? ~ बिमस्टेकको सचिवालय कहाँ छ? || Dhaka ~ ढाका | Kathmandu ~ काठमाडौँ | Bangkok ~ बैंकक
In which year did Nepal join BIMSTEC? ~ नेपाल बिमस्टेकमा कहिले जोडियो? || 2004 AD ~ सन् 2004 | 1955 AD ~ सन् 1955 | 1985 AD ~ सन् 1985
BIMSTEC is named after which sea area? ~ बिमस्टेक कुन समुद्री क्षेत्रसँग जोडिएको छ? |water-wave| Bay of Bengal ~ बङ्गालको खाडी | Red Sea ~ लाल सागर | Baltic Sea ~ बाल्टिक सागर`}),
wk('Disasters: before, during, after ~ विपद् व्यवस्थापन','Ready before, calm during, helpful after. ~ अघि तयारी, बेला शान्त, पछि सहयोग।','ambulance',{s:`
What do you do before a disaster? ~ विपद्अघि के गर्ने? | Pack an emergency bag ~ झटपट झोला तयार पार्ने, Practise a drill ~ अभ्यास गर्ने, Learn safe places ~ सुरक्षित ठाउँ चिन्ने | Good preparation saves lives. ~ तयारीले ज्यान बचाउँछ।
What do you do during an earthquake? ~ भूकम्प आउँदा के गर्ने? | Drop then cover then hold ~ घुँडा टेक्ने ओत लिने समात्ने, Stay away from windows ~ झ्यालबाट टाढा बस्ने | Do not run while it shakes. ~ हल्लिँदै गर्दा नदौड।
What do you do after a disaster? ~ विपद्पछि के गर्ने? | Check for injuries ~ घाइते हेर्ने, Turn off gas ~ ग्यास बन्द गर्ने, Listen to official news ~ आधिकारिक सूचना सुन्ने | Look after people first. ~ पहिले मान्छेको ख्याल गर।`,f:`
Which one is a natural disaster? ~ प्राकृतिक विपद् कुन हो? |volcano| Earthquake ~ भूकम्प | Road crash ~ सडक दुर्घटना | War ~ युद्ध
When was the big Gorkha earthquake? ~ ठुलो गोरखा भूकम्प कहिले आयो? || 12 Baisakh 2072 ~ 2072 वैशाख 12 | 2 Magh 1990 ~ 1990 माघ 2 | 3 Asoj 2072 ~ 2072 असोज 3
What does GLOF mean? ~ हिमताल विस्फोट भनेको के हो? |water-wave| Flood from a burst glacial lake ~ हिमताल फुटेर आउने बाढी | A light wind ~ हलुका हावा | A forest fire ~ वन डढेलो
Which planting stops landslides best? ~ पहिरो रोक्न कुन बिरुवा उपयोगी छ? |herb| Bamboo and broom grass ~ बाँस र अम्रिसो | Tomatoes ~ गोलभेँडा | Flowers in pots ~ गमलाका फूल
Lightning is near. You should not... ~ चट्याङ पर्दा के गर्नु हुँदैन? |cloud-with-lightning| Stand under a lone tree ~ एक्लो रूखमुनि बस्नु | Go indoors ~ घरभित्र जानु | Unplug the TV ~ टिभीको प्लग झिक्नु
What goes in an emergency bag? ~ झटपट झोलामा के राख्ने? |backpack| Water, torch, medicine ~ पानी, टर्च, औषधी | Toys only ~ खेलौना मात्र | Bricks ~ इँटा
A strong house in an earthquake zone needs... ~ भूकम्पीय क्षेत्रमा बलियो घरलाई के चाहिन्छ? |building-construction| Building-code rules ~ भवन संहिताको पालना | More windows ~ धेरै झ्याल | Heavy roofs ~ गह्रौँ छाना
Which number calls the fire brigade in Nepal? ~ नेपालमा दमकलको नम्बर कुन हो? |fire-engine| 101 | 100 | 1098`}),
wk('Maps, distance and symbols ~ नक्सा, दुरी र सङ्केत','Map distance × scale = real distance. ~ नक्साको दुरी × स्केल = वास्तविक दुरी।','world-map',{m:[
 ()=>{const [s,k]=[pick([5,10,20,25,50]),R(2,12)];return n([`On a map 1 cm is ${s} km. Two towns are ${k} cm apart. What is the real distance?`,`नक्सामा 1 सेमी = ${s} किमी। दुई सहर ${k} सेमी टाढा छन्। वास्तविक दुरी कति?`],s*k,[s,5],[`${k} × ${s} = ${s*k}`],'world-map',x=>[`${x} km`,`${x} किमी`])},
 ()=>{const [s,k]=[pick([5,10,20,25,50]),R(2,12)];return n([`A river is ${s*k} km long. The scale is 1 cm to ${s} km. How long is it on the map?`,`नदी ${s*k} किमी लामो छ। स्केल 1 सेमी = ${s} किमी। नक्सामा कति?`],k,[1,2],[`${s*k} ÷ ${s} = ${k}`],'world-map',x=>[`${x} cm`,`${x} सेमी`])},
 pairs([['Blue','नीलो',['Rivers and lakes','नदी र ताल']],['Green','हरियो',['Forests and plains','वन र मैदान']],['Brown','खैरो',['Hills','पहाड']],['White','सेतो',['Snow','हिमाल']]],e=>`${e} on a map often shows...`,k=>`नक्सामा ${k} रङले प्रायः के जनाउँछ?`)],f:`
Which side of most maps is north? ~ धेरैजसो नक्सामा उत्तर कता हुन्छ? |compass| Top ~ माथि | Bottom ~ तल | Left ~ बायाँ
Which way is Nepal longest? ~ नेपाल कुन दिशामा लामो छ? || East to west ~ पूर्व पश्चिम | North to south ~ उत्तर दक्षिण | Both the same ~ दुवै बराबर
About how long is Nepal from east to west? ~ नेपालको पूर्वपश्चिम लम्बाइ करिब कति छ? || 885 km ~ 885 किमी | 193 km ~ 193 किमी | 8848 km ~ 8848 किमी
Which is the biggest river system in the west of Nepal? ~ नेपालको पश्चिमको ठुलो नदी प्रणाली कुन हो? |water-wave| Karnali ~ कर्णाली | Koshi ~ कोशी | Bagmati ~ बागमती
Which is Nepal’s largest lake? ~ नेपालको सबैभन्दा ठुलो ताल कुन हो? || Rara ~ रारा | Phewa ~ फेवा | Tilicho ~ तिलिचो
How do you measure a curved road on a map? ~ नक्सामा घुमाउरो बाटो कसरी नाप्ने? |thread| Lay a thread along it ~ धागो राखेर | Guess it ~ अनुमान गरेर | Use a scale of weight ~ तराजुले`}),
wk('How population changes ~ जनसङ्ख्या परिवर्तन र मापन','Births and arrivals add. Deaths and departures take away. ~ जन्म र आगमनले बढाउँछ, मृत्यु र बहिर्गमनले घटाउँछ।','baby',{m:[
 ()=>{const [b,p]=[R(12,35),pick([1000,2000,5000,10000])];return n([`${b*p/1000} babies are born in a year among ${p} people. What is the birth rate per 1000?`,`${p} जनसङ्ख्यामा वर्षमा ${b*p/1000} शिशु जन्मे। जन्मदर प्रतिहजार कति?`],b,[1,3],[`${b*p/1000} ÷ ${p} × 1000 = ${b}`],'baby',x=>[`${x} per 1000`,`प्रतिहजार ${x}`])},
 ()=>{const [d,p]=[R(4,15),pick([1000,2000,5000,10000])];return n([`${d*p/1000} people die in a year among ${p}. What is the death rate per 1000?`,`${p} जनसङ्ख्यामा वर्षमा ${d*p/1000} जनाको मृत्यु भयो। मृत्युदर प्रतिहजार कति?`],d,[1,2],[`${d*p/1000} ÷ ${p} × 1000 = ${d}`],null,x=>[`${x} per 1000`,`प्रतिहजार ${x}`])},
 ()=>{const [p,b,d,i,e]=[R(20,90)*100,R(50,90),R(10,45),R(20,60),R(5,60)];return n([`A town has ${p} people. Born ${b}, died ${d}, came ${i}, left ${e}. How many now?`,`सहरमा ${p} जना छन्। जन्म ${b}, मृत्यु ${d}, आए ${i}, गए ${e}। अब कति?`],p+b-d+i-e,[10,20],[`${p} + ${b} − ${d} + ${i} − ${e} = ${p+b-d+i-e}`],'houses')}],f:`
Which three change the size of a population? ~ जनसङ्ख्या कुन तीन कुराले फेरिन्छ? || Birth, death, migration ~ जन्म, मृत्यु, बसाइँसराइ | Rain, wind, sun ~ वर्षा, हावा, घाम | Rice, salt, oil ~ चामल, नुन, तेल
What usually lowers the birth rate? ~ जन्मदर प्रायः केले घटाउँछ? |school| Girls’ education ~ महिला शिक्षा | Early marriage ~ बालविवाह | Lack of health care ~ स्वास्थ्य सेवाको अभाव
What usually lowers the death rate? ~ मृत्युदर प्रायः केले घटाउँछ? |hospital| Vaccines and clean water ~ खोप र सफा पानी | War ~ युद्ध | Famine ~ अनिकाल
How often is a census held in Nepal? ~ नेपालमा जनगणना कति वर्षमा हुन्छ? |calendar| Every 10 years ~ हरेक 10 वर्ष | Every year ~ हरेक वर्ष | Every 50 years ~ हरेक 50 वर्ष
Average number of years people live is... ~ मान्छे औसतमा बाँच्ने वर्षलाई के भनिन्छ? || Life expectancy ~ औसत आयु | Birth rate ~ जन्मदर | Density ~ घनत्व`}),
wk('Population and migration in Nepal ~ नेपालको जनसङ्ख्या र बसाइँसराइ','Density = people ÷ area. ~ घनत्व = जनसङ्ख्या ÷ क्षेत्रफल।','houses',{m:[
 ()=>{const [d,a]=[R(20,400),R(10,60)];return n([`${d*a} people live on ${a} km². What is the density?`,`${a} वर्ग किमीमा ${d*a} जना बस्छन्। जनघनत्व कति?`],d,[10,5],[`${d*a} ÷ ${a} = ${d}`],'houses',x=>[`${x} per km²`,`${x} प्रतिवर्ग किमी`])}],f:`
What was Nepal’s population in the 2078 census? ~ 2078 को जनगणनामा नेपालको जनसङ्ख्या करिब कति थियो? || About 2.92 crore ~ करिब 2 करोड 92 लाख | About 92 lakh ~ करिब 92 लाख | About 10 crore ~ करिब 10 करोड
What was Nepal’s density in the 2078 census? ~ 2078 को जनगणनामा नेपालको जनघनत्व कति थियो? || 198 per km² ~ 198 प्रतिवर्ग किमी | 20 per km² ~ 20 प्रतिवर्ग किमी | 5169 per km² ~ 5169 प्रतिवर्ग किमी
Which district has the most people? ~ सबैभन्दा धेरै जनसङ्ख्या भएको जिल्ला कुन हो? |cityscape| Kathmandu ~ काठमाडौँ | Manang ~ मनाङ | Ilam ~ इलाम
Which district has the fewest people? ~ सबैभन्दा कम जनसङ्ख्या भएको जिल्ला कुन हो? |mountain| Manang ~ मनाङ | Morang ~ मोरङ | Kathmandu ~ काठमाडौँ
Which province is the most crowded per km²? ~ सबैभन्दा बढी जनघनत्व भएको प्रदेश कुन हो? || Madhesh ~ मधेश | Karnali ~ कर्णाली | Gandaki ~ गण्डकी
Which province has the lowest density? ~ सबैभन्दा कम जनघनत्व भएको प्रदेश कुन हो? || Karnali ~ कर्णाली | Bagmati ~ बागमती | Koshi ~ कोशी
How fast did Nepal’s population grow each year up to 2078? ~ 2078 सम्म नेपालको वार्षिक जनसङ्ख्या वृद्धिदर कति थियो? || 0.92% | 9.2% | 5%
Where do most people in Nepal live now? ~ अहिले नेपालका धेरै मान्छे कहाँ बस्छन्? |cityscape| In municipalities (towns) ~ नगरपालिकामा | In the high Himalaya ~ उच्च हिमालमा | On boats ~ डुङ्गामा
Why do people move from the hills to the Terai? ~ मान्छे पहाडबाट तराई किन सर्छन्? |sheaf-of-rice| Flat land, roads and jobs ~ समथर जमिन, सडक र रोजगार | More snow ~ धेरै हिउँ | Fewer schools ~ कम विद्यालय
What happens to empty hill villages? ~ रित्तिँदै गएका पहाडी गाउँमा के हुन्छ? || Fields lie unused ~ खेत बाँझो हुन्छ | Traffic grows ~ ट्राफिक बढ्छ | Seas rise ~ समुद्र बढ्छ
What happens to a city that grows too fast? ~ छिटो बढेको सहरमा के हुन्छ? |cityscape| Crowds, waste, water shortage ~ भिडभाड, फोहोर, पानी अभाव | More forest ~ वन बढ्छ | Fewer cars ~ गाडी घट्छ`}),
wk('Embassies and the United Nations ~ कूटनीतिक नियोग र संयुक्त राष्ट्रसङ्घ','The UN began on 24 October 1945. Nepal joined in 1955. ~ राष्ट्रसङ्घ 1945 अक्टोबर 24 मा। नेपाल 1955 मा सदस्य।','globe-with-meridians',{m:[pairs([['General Assembly','महासभा',['All members meet and vote','सबै सदस्यको बैठक']],['Security Council','सुरक्षा परिषद्',['Keeps world peace','विश्व शान्ति कायम राख्ने']],['Secretariat','सचिवालय',['Daily office work','दैनिक कार्यालय काम']],['International Court of Justice','अन्तर्राष्ट्रिय न्यायालय',['Settles disputes between countries','देशबिचको विवाद मिलाउने']]],e=>`What does the ${e} do?`,k=>`${k}को काम के हो?`)],f:`
Where is the UN headquarters? ~ संयुक्त राष्ट्रसङ्घको मुख्यालय कहाँ छ? |cityscape| New York ~ न्युयोर्क | London ~ लन्डन | Tokyo ~ टोकियो
How many members has the UN? ~ राष्ट्रसङ्घमा कति सदस्य राष्ट्र छन्? || 193 | 8 | 77
How many permanent members has the Security Council? ~ सुरक्षा परिषद्का स्थायी सदस्य कति छन्? || 5 | 15 | 10
What can a permanent member use to stop a decision? ~ स्थायी सदस्यले निर्णय रोक्न के प्रयोग गर्छ? || Veto ~ भिटो | Lottery ~ चिट्ठा | Passport ~ राहदानी
Why was the UN formed? ~ राष्ट्रसङ्घ किन बन्यो? |dove| To keep peace after a world war ~ विश्वयुद्धपछि शान्ति राख्न | To run football ~ फुटबल चलाउन | To sell oil ~ तेल बेच्न
Nepali soldiers in blue helmets serve as... ~ निलो हेलमेट लगाउने नेपाली सैनिक के गर्छन्? |military-helmet| UN peacekeepers ~ शान्ति सेनाको काम | Tour guides ~ पथप्रदर्शक | Firefighters ~ दमकलकर्मी
The head of an embassy is the... ~ राजदूतावासको प्रमुख को हुन्छ? || Ambassador ~ राजदूत | Mayor ~ नगर प्रमुख | Pilot ~ पाइलट
You lose your passport abroad. Where do you go? ~ विदेशमा राहदानी हराए कहाँ जाने? |passport-control| Nepal’s embassy ~ नेपाली दूतावास | A cinema ~ चलचित्र भवन | A farm ~ खेत
An embassy’s job is to... ~ दूतावासको काम के हो? |handshake| Keep good ties and help citizens ~ सम्बन्ध राख्ने र नागरिक सघाउने | Grow rice ~ धान रोप्ने | Print stamps ~ टिकट छाप्ने
Which day is United Nations Day? ~ संयुक्त राष्ट्रसङ्घ दिवस कहिले हो? |calendar| 24 October ~ अक्टोबर 24 | 10 December ~ डिसेम्बर 10 | 1 May ~ मे 1`}),
wk('Cyber crime and safe news ~ साइबर अपराध र सही सूचना','Pause, check the source, then share. ~ रोक, स्रोत जाँच, अनि मात्र पठाऊ।','laptop',{s:`
Which one is a cyber crime? ~ साइबर अपराध कुन हो? | Hacking an account ~ अर्काको खाता ह्याक गर्नु, Online fraud ~ अनलाइन ठगी, Threats by message ~ सन्देशबाट धम्की, Posting private photos ~ अर्काका निजी फोटो राख्नु | The law punishes it. ~ यसमा कानुनी सजाय हुन्छ।
Which one is a safe online habit? ~ सुरक्षित अनलाइन बानी कुन हो? | Log out on shared computers ~ साझा कम्प्युटरबाट लगआउट, Strong passwords ~ बलियो पासवर्ड, Ask before posting a friend ~ साथीको फोटो राख्नुअघि सोध्ने | It protects you and others. ~ यसले सबैलाई जोगाउँछ।`,f:`
Who looks into cyber crime in Nepal? ~ नेपालमा साइबर अपराध कसले हेर्छ? |police-officer| Cyber Bureau of the police ~ प्रहरीको साइबर ब्युरो | The post office ~ हुलाक | The zoo ~ चिडियाखाना
A post says “School closed forever!” First... ~ “विद्यालय सधैँका लागि बन्द!” भन्ने पोस्ट आयो। पहिले... |school| Check the school’s own notice ~ विद्यालयकै सूचना हेर्ने | Share it fast ~ छिटो पठाउने | Celebrate ~ रमाउने
False news spreads fast because... ~ झुटो समाचार किन छिटो फैलिन्छ? || People share without checking ~ नजाँची पठाउँछन् | It is always short ~ सधैँ छोटो हुन्छ | Phones like it ~ फोनलाई मन पर्छ
Someone asks for your photo online and says keep it secret. You... ~ अनलाइनमा फोटो मागी गोप्य राख भने के गर्ने? |warning| Say no and tell an adult ~ नाइँ भनी ठुलालाई भन्ने | Send it ~ पठाउने | Meet them alone ~ एक्लै भेट्ने
Which one gives a clue that a story is true? ~ समाचार साँचो भएको सङ्केत कुन हो? |newspaper| Several trusted sources say it ~ धेरै भरपर्दा स्रोतले भन्छन् | It has many !!! ~ धेरै !!! छन् | A friend’s cousin said it ~ साथीको दाजुले भन्यो
What should you keep if someone threatens you online? ~ अनलाइन धम्की आए के राख्ने? |mobile-phone| Screenshots as proof ~ प्रमाणका स्क्रिनसट | Nothing ~ केही होइन | Their secret ~ उसको गोप्य कुरा
Is it fine to use a friend’s account without asking? ~ नसोधी साथीको खाता चलाउनु ठिक हो? || No ~ होइन | Yes ~ हो | Only at night ~ राति मात्र
Current affairs means... ~ समसामयिक घटना भनेको के हो? |newspaper| Important events happening now ~ अहिले भइरहेका महत्त्वपूर्ण घटना | Old myths ~ पुराना दन्त्यकथा | Electric current ~ बिजुलीको धारा
Which source is best for exam dates? ~ परीक्षाको मिति हेर्न सबैभन्दा राम्रो स्रोत कुन हो? || The official website ~ आधिकारिक वेबसाइट | A meme page ~ मिम पेज | A rumour ~ हल्ला`})
];
}
