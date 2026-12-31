/* NEPAL CLASS 7 SCIENCE AND TECHNOLOGY, a whole school year: 32 weeks, five lessons in every week.
   Follows the eleven units of Nepal's Class 7 book. Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(107,'science'), {R,pick,shuf,num,how} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:h});
const n = (t,a,steps,h,pic,f) => how(num(t,a,steps,pic,f),h);
/* pairs [English, Nepali, [answer, answer in Nepali]] asked one way */
const pairs = (L,e,k,pic) => () => { const [a,x,y] = shuf(L); return q([e(a[0]),k(a[1])],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };

const mps = x => [`${x} m/s`,`${x} मि./से.`];
COURSE[107].science = [
/* ---- first term ---- */
wk('Experiments and reports ~ प्रयोग र प्रतिवेदन','Aim, materials, method, observation, conclusion. ~ उद्देश्य, सामग्री, विधि, अवलोकन, निष्कर्ष।','clipboard',{m:[pairs([['Aim','उद्देश्य',['What you want to find out','के पत्ता लगाउने']],['Materials','सामग्री',['The things you use','प्रयोग हुने सामान']],['Method','विधि',['The steps you follow','गर्ने चरणहरू']],['Observation','अवलोकन',['What you see and measure','देखेको र नापेको कुरा']],['Conclusion','निष्कर्ष',['What the results tell you','नतिजाले बताएको कुरा']]],a=>`In a science report, what goes under “${a}”?`,a=>`विज्ञान प्रतिवेदनमा “${a}” मा के लेखिन्छ?`,'clipboard')],f:`
You change only the light on two plants. This is a... ~ दुई बिरुवामा प्रकाश मात्र फरक पारियो। यो के हो? |potted-plant| Fair test ~ निष्पक्ष परीक्षण | Guess ~ अनुमान | Game ~ खेल
The thing you change on purpose is the... ~ आफूले जानाजान बदल्ने कुरा के हो? || Independent variable ~ स्वतन्त्र चर | Controlled variable ~ नियन्त्रित चर | Conclusion ~ निष्कर्ष
The thing you measure as a result is the... ~ नतिजाको रूपमा नापिने कुरा के हो? || Dependent variable ~ आश्रित चर | Controlled variable ~ नियन्त्रित चर | Aim ~ उद्देश्य
Things kept the same are... ~ उस्तै राखिने कुरालाई के भनिन्छ? || Controlled variables ~ नियन्त्रित चर | Results ~ नतिजा | Errors ~ त्रुटि
Why do we repeat an experiment? ~ प्रयोग किन दोहोर्‍याइन्छ? || To trust the result ~ नतिजा भरपर्दो बनाउन | To waste time ~ समय बिताउन | To change the aim ~ उद्देश्य फेर्न
The result does not match your guess. You should... ~ नतिजा अनुमानसँग मिलेन। के गर्ने? || Report it honestly ~ इमानदारीले लेख्ने | Change the numbers ~ अङ्क फेर्ने | Hide it ~ लुकाउने
Which one is a project work? ~ परियोजना कार्य कुन हो? || Weather record for a month ~ महिनाभरको मौसम अभिलेख | One spelling ~ एउटा हिज्जे | A nap ~ झपकी
A guess you can test is a... ~ जाँच्न सकिने अनुमान के हो? || Hypothesis ~ परिकल्पना | Holiday ~ बिदा | Law ~ नियम
Where do you put many readings neatly? ~ धेरै नापलाई सफासँग कहाँ राख्ने? || In a table ~ तालिकामा | In a poem ~ कवितामा | In a pocket ~ खल्तीमा`}),
wk('Internet, browser and email ~ इन्टरनेट, ब्राउजर र इमेल','A browser opens web pages. Email needs an address with @. ~ ब्राउजरले वेबपेज खोल्छ। इमेल ठेगानामा @ हुन्छ।','e-mail',{s:`
Which one is a web browser? ~ वेब ब्राउजर कुन हो? | Chrome ~ क्रोम, Firefox ~ फायरफक्स, Safari ~ सफारी | It opens web pages. ~ यसले वेबपेज खोल्छ।
Which one is a search engine? ~ सर्च इन्जिन कुन हो? | Google ~ गुगल, Bing ~ बिङ, DuckDuckGo ~ डकडकगो | It finds pages for you. ~ यसले पेज खोजिदिन्छ।
Which one is a part of an email? ~ इमेलको भाग कुन हो? | Subject ~ विषय, Attachment ~ संलग्न फाइल, Address ~ ठेगाना | You use it when you write a mail. ~ इमेल लेख्दा चाहिन्छ।`,f:`
What is the internet? ~ इन्टरनेट के हो? |globe-showing-asia-australia| A worldwide network of computers ~ विश्वभरका कम्प्युटरको सञ्जाल | One big computer ~ एउटा ठुलो कम्प्युटर | A kind of screen ~ एक किसिमको पर्दा
Which sign is in every email address? ~ हरेक इमेल ठेगानामा कुन चिह्न हुन्छ? |e-mail| @ | # | %
What does a web address never contain? ~ वेब ठेगानामा के हुँदैन? || Spaces ~ खाली ठाउँ | Letters ~ अक्षर | Dots ~ थोप्ला
A lock sign beside the web address shows... ~ वेब ठेगानाछेउको ताल्चाले के जनाउँछ? |locked| The link is encrypted ~ जडान सुरक्षित गरिएको | The page is shut ~ पेज बन्द | It is free ~ निःशुल्क छ
Which company joins your home to the internet? ~ घरमा इन्टरनेट जोडिदिने संस्था कुन हो? || Internet service provider ~ इन्टरनेट सेवा प्रदायक | Bus company ~ बस कम्पनी | Bakery ~ बेकरी
Junk emails that you did not ask for are... ~ नमागेका अनावश्यक इमेललाई के भनिन्छ? || Spam ~ स्प्याम | Drafts ~ मस्यौदा | Folders ~ फोल्डर
Taking a file from the internet is... ~ इन्टरनेटबाट फाइल ल्याउनु के हो? || Downloading ~ डाउनलोड | Uploading ~ अपलोड | Printing ~ छाप्नु
Putting your file on the internet is... ~ आफ्नो फाइल इन्टरनेटमा राख्नु के हो? || Uploading ~ अपलोड | Downloading ~ डाउनलोड | Deleting ~ मेट्नु`}),
wk('Viruses and kinds of software ~ भाइरस र सफ्टवेयरका प्रकार','System software runs the machine. Application software does a job. ~ सिस्टम सफ्टवेयरले मेसिन चलाउँछ, एप्लिकेसनले काम गर्छ।','bug',{s:`
Which one is system software? ~ सिस्टम सफ्टवेयर कुन हो? | Windows ~ विन्डोज, Linux ~ लिनक्स, Android ~ एन्ड्रोइड | It runs the whole device. ~ यसले पूरै उपकरण चलाउँछ।
Which one is application software? ~ एप्लिकेसन सफ्टवेयर कुन हो? | A word processor ~ वर्ड प्रोसेसर, A drawing app ~ चित्र बनाउने एप, A calculator app ~ क्याल्कुलेटर एप | It does one kind of job. ~ यसले एक किसिमको काम गर्छ।
Which one is a sign of a computer virus? ~ कम्प्युटर भाइरसको लक्षण कुन हो? | Files vanish ~ फाइल हराउनु, Very slow start ~ धेरै ढिलो खुल्नु, Strange pop-ups ~ अनौठा विन्डो | Something unwanted is running. ~ नचाहिने प्रोग्राम चलिरहेको छ।`,f:`
What is a computer virus? ~ कम्प्युटर भाइरस के हो? |bug| A harmful program ~ हानिकारक प्रोग्राम | A germ on keys ~ किबोर्डको जीवाणु | A game ~ खेल
Which software finds and removes viruses? ~ भाइरस खोजी हटाउने सफ्टवेयर कुन हो? || Antivirus ~ एन्टिभाइरस | Calculator ~ क्याल्कुलेटर | Paint ~ पेन्ट
How can a virus spread? ~ भाइरस कसरी सर्छ? || Infected files and pen drives ~ सङ्क्रमित फाइल र पेनड्राइभ | Coughing ~ खोकीबाट | Water ~ पानीबाट
Why keep a backup? ~ ब्याकअप किन राख्ने? |floppy-disk| To get files back if lost ~ हराए फाइल फिर्ता पाउन | To use more power ~ बिजुली खपत गर्न | For colour ~ रङका लागि
Software that turns code into machine language is a... ~ कोडलाई मेसिन भाषामा बदल्ने के हो? || Compiler ~ कम्पाइलर | Printer ~ प्रिन्टर | Mouse ~ माउस
Which file is risky to open? ~ कुन फाइल खोल्नु जोखिमपूर्ण हो? |warning| An unknown attachment ~ अपरिचित संलग्न फाइल | Your own essay ~ आफ्नो निबन्ध | A class photo you took ~ आफैँले खिचेको फोटो`}),
wk('Spreadsheets ~ स्प्रेडसिट (एक्सेल)','A cell has a column letter and a row number: B3. A formula starts with =. ~ सेल: स्तम्भको अक्षर र पङ्क्तिको अङ्क। सूत्र = बाट सुरु हुन्छ।','bar-chart',{m:[
 ()=>{const [a,b,d]=[R(5,40),R(5,40),R(5,40)];return n([`A1 = ${a}, A2 = ${b}, A3 = ${d}. What does =SUM(A1:A3) give?`,`A1 = ${a}, A2 = ${b}, A3 = ${d}। =SUM(A1:A3) ले कति दिन्छ?`],a+b+d,[5,10],[`${a} + ${b} + ${d} = ${a+b+d}`])},
 ()=>{const [a,b]=[R(2,12),R(2,12)];return n([`B1 = ${a}, B2 = ${b}. What does =B1*B2 give?`,`B1 = ${a}, B2 = ${b}। =B1*B2 ले कति दिन्छ?`],a*b,[a,1],[`${a} × ${b} = ${a*b}`])},
 ()=>{const m=R(10,40),d=R(1,8);return n([`C1 = ${m-d}, C2 = ${m+d}. What does =AVERAGE(C1:C2) give?`,`C1 = ${m-d}, C2 = ${m+d}। =AVERAGE(C1:C2) ले कति दिन्छ?`],m,[1,2],[`(${m-d} + ${m+d}) ÷ 2 = ${m}`])},
 ()=>{const l=pick(['A','B','C','D']),r=R(2,9);return q([`Which cell is in column ${l}, row ${r}?`,`${l} स्तम्भ र ${r} पङ्क्तिमा कुन सेल छ?`],`${l}${r}`,[`${r}${l}`,`${l}${r+1}`],[['Column letter first, then the row number.','पहिले स्तम्भको अक्षर, अनि पङ्क्तिको अङ्क।']])}],f:`
Every formula starts with... ~ हरेक सूत्र केबाट सुरु हुन्छ? || = | + | #
A box in a spreadsheet is a... ~ स्प्रेडसिटको एउटा कोठालाई के भनिन्छ? || Cell ~ सेल | Slide ~ स्लाइड | Page ~ पाना
Which function finds the biggest number? ~ सबैभन्दा ठुलो सङ्ख्या निकाल्ने फङ्सन कुन हो? || MAX | MIN | SUM
Which function finds the smallest number? ~ सबैभन्दा सानो सङ्ख्या निकाल्ने फङ्सन कुन हो? || MIN | MAX | COUNT
Columns in a spreadsheet run... ~ स्प्रेडसिटका स्तम्भ कसरी मिलेका हुन्छन्? || Up and down ~ ठाडो | Side to side ~ तेर्सो | In circles ~ गोलो
What is a spreadsheet best for? ~ स्प्रेडसिट केका लागि उत्तम छ? || Tables and sums ~ तालिका र हिसाब | Songs ~ गीत | Films ~ चलचित्र`}),
wk('The cell ~ कोष','Plant cells have a wall, a big vacuole and chloroplasts. ~ वनस्पति कोषमा भित्ता, ठुलो रसधानी र हरितकण हुन्छ।','microscope',{m:[pairs([['Nucleus','न्युक्लियस',['Controls the cell','कोष नियन्त्रण गर्छ']],['Cell membrane','कोष झिल्ली',['Lets things in and out','वस्तु भित्र बाहिर गर्न दिन्छ']],['Mitochondria','माइटोकोन्ड्रिया',['Release energy','शक्ति निकाल्छ']],['Chloroplast','हरितकण',['Makes food in light','प्रकाशमा खाना बनाउँछ']],['Vacuole','रसधानी',['Stores sap and water','रस र पानी सञ्चय गर्छ']],['Cell wall','कोष भित्ता',['Gives plant cells shape','वनस्पति कोषलाई आकार दिन्छ']]],a=>`${a}: what is its job in the cell?`,a=>`कोषमा ${a}को काम के हो?`,'microscope')],s:`
Which part is found only in plant cells? ~ वनस्पति कोषमा मात्र पाइने भाग कुन हो? | Cell wall ~ कोष भित्ता, Chloroplast ~ हरितकण | Animal cells do not have it. ~ जनावरको कोषमा यो हुँदैन।
Which part is found in both plant and animal cells? ~ दुवै कोषमा पाइने भाग कुन हो? | Nucleus ~ न्युक्लियस, Cytoplasm ~ साइटोप्लाज्म, Cell membrane ~ कोष झिल्ली | Both kinds of cell need it. ~ दुवै कोषलाई चाहिन्छ।`,f:`
Who first saw cells, in cork, in 1665? ~ सन् 1665 मा कर्कमा कोष पहिलो पटक देख्ने को हुन्? || Robert Hooke ~ रबर्ट हुक | Newton ~ न्युटन | Edison ~ एडिसन
A living thing with just one cell is... ~ एउटै कोष भएको जीव कुन हो? |microbe| Amoeba ~ अमिबा | Frog ~ भ्यागुतो | Rose ~ गुलाफ
What do you use to see cells? ~ कोष हेर्न के चाहिन्छ? |microscope| Microscope ~ सूक्ष्मदर्शक यन्त्र | Telescope ~ दूरबिन | Periscope ~ पेरिस्कोप
Cells that do the same job together make a... ~ उस्तै काम गर्ने कोषको समूह के हो? || Tissue ~ तन्तु | Planet ~ ग्रह | Mixture ~ मिश्रण
Which order is right, small to big? ~ सानोदेखि ठुलो क्रम कुन हो? || Cell, tissue, organ ~ कोष, तन्तु, अङ्ग | Organ, cell, tissue ~ अङ्ग, कोष, तन्तु | Tissue, organ, cell ~ तन्तु, अङ्ग, कोष`}),
wk('Animals without a backbone ~ ढाड नभएका जनावर','Count the legs, look at the body, feel the shell. ~ खुट्टा गन, शरीर हेर, खबटा जाँच।','butterfly',{s:`
Which one is an arthropod, with jointed legs? ~ जोर्नी भएका खुट्टा हुने (आर्थ्रोपोडा) कुन हो? | Butterfly ~ पुतली, Crab ~ गँगटो, Spider ~ माकुरो | It has jointed legs. ~ यसका खुट्टामा जोर्नी हुन्छ।
Which one is a mollusc, with a soft body? ~ नरम शरीर हुने (मोलस्का) कुन हो? | Snail ~ शङ्खेकीरा, Octopus ~ अक्टोपस, Slug ~ चिप्लेकीरा | Its body is soft. ~ यसको शरीर नरम हुन्छ।
Which one is an annelid, made of rings? ~ चक्का चक्का मिलेको (एनिलिडा) कुन हो? | Earthworm ~ गँड्यौलो, Leech ~ जुका | Its body is made of rings. ~ यसको शरीर चक्का मिलेको हुन्छ।
Which one is an echinoderm, with spiny skin? ~ काँडेदार छाला हुने (इकाइनोडर्माटा) कुन हो? | Starfish ~ तारामाछा, Sea urchin ~ समुद्री सजारु | It is spiny and lives in the sea. ~ यो काँडेदार र समुद्री हुन्छ।`,f:`
An insect has how many legs? ~ कीराका कति खुट्टा हुन्छन्? |ant| 6 | 8 | 10
A spider has how many legs? ~ माकुरोका कति खुट्टा हुन्छन्? |spider| 8 | 6 | 4
Sponges belong to which group? ~ स्पन्ज कुन समूहमा पर्छ? || Porifera ~ पोरिफेरा | Annelida ~ एनिलिडा | Mollusca ~ मोलस्का
Hydra and jellyfish belong to... ~ हाइड्रा र जेलिफिस कुन समूहमा पर्छन्? || Coelenterata ~ सिलेन्ट्रेटा | Porifera ~ पोरिफेरा | Annelida ~ एनिलिडा
A tapeworm has a flat body. Its group is... ~ चेप्टो शरीर हुने नाम्ले जुका कुन समूहको हो? || Platyhelminthes ~ प्लाटिहेल्मिन्थेस | Mollusca ~ मोलस्का | Echinodermata ~ इकाइनोडर्माटा
Roundworms belong to... ~ गोलो जुका कुन समूहमा पर्छ? || Nematoda ~ नेमाटोडा | Porifera ~ पोरिफेरा | Arthropoda ~ आर्थ्रोपोडा
Which group has the most kinds of animals? ~ सबैभन्दा धेरै प्रजाति भएको समूह कुन हो? || Arthropoda ~ आर्थ्रोपोडा | Annelida ~ एनिलिडा | Porifera ~ पोरिफेरा
All these animals lack a... ~ यी सबै जनावरमा के हुँदैन? |bone| Backbone ~ मेरुदण्ड | Mouth ~ मुख | Body ~ शरीर`}),
wk('Parts of a flower ~ फूलका भागहरू','Sepal, petal, stamen, carpel. ~ पत्रदल, पुष्पदल, पुङ्केसर, स्त्रीकेसर।','hibiscus',{m:[pairs([['Sepals (calyx)','पत्रदल',['Protect the bud','कोपिला जोगाउँछ']],['Petals (corolla)','पुष्पदल',['Attract insects','कीरा आकर्षित गर्छ']],['Anther','परागकोष',['Makes pollen','पराग बनाउँछ']],['Stigma','स्टिग्मा',['Catches pollen','पराग समात्छ']],['Ovary','अण्डाशय',['Becomes the fruit','फल बन्छ']],['Ovule','बीजाण्ड',['Becomes the seed','बिउ बन्छ']]],a=>`${a}: what is its job?`,a=>`${a}ले के गर्छ?`,'hibiscus')],s:`
Which flower is pollinated by insects? ~ कीराले परागसेचन गर्ने फूल कुन हो? | Mustard ~ तोरी, Sunflower ~ सूर्यमुखी, Rose ~ गुलाफ | It is bright or sweet smelling. ~ यो चम्किलो वा बास्नादार हुन्छ।
Which flower is pollinated by wind? ~ हावाले परागसेचन गर्ने फूल कुन हो? | Maize ~ मकै, Rice ~ धान, Grass ~ घाँस | It has light dry pollen and no bright petals. ~ यसको पराग हलुका र सुक्खा हुन्छ।`,f:`
The male part of a flower is the... ~ फूलको भाले भाग कुन हो? || Stamen (androecium) ~ पुङ्केसर | Carpel (gynoecium) ~ स्त्रीकेसर | Sepal ~ पत्रदल
The female part of a flower is the... ~ फूलको पोथी भाग कुन हो? || Carpel (gynoecium) ~ स्त्रीकेसर | Stamen (androecium) ~ पुङ्केसर | Petal ~ पुष्पदल
Pollen moving from anther to stigma is... ~ पराग परागकोषबाट स्टिग्मामा पुग्नु के हो? |honeybee| Pollination ~ परागसेचन | Digestion ~ पाचन | Erosion ~ क्षयीकरण
Pollen going to a flower of another plant is... ~ अर्को बोटको फूलमा पराग पुग्नु के हो? || Cross-pollination ~ परपरागसेचन | Self-pollination ~ स्वपरागसेचन | Germination ~ अङ्कुरण
A flower with both male and female parts is... ~ भाले र पोथी दुवै भाग भएको फूल कुन हो? || Bisexual ~ उभयलिङ्गी | Unisexual ~ एकलिङ्गी | Artificial ~ कृत्रिम
Pumpkin has separate male and female flowers. They are... ~ फर्सीमा भाले र पोथी फूल छुट्टै हुन्छन्। ती कस्ता हुन्? || Unisexual ~ एकलिङ्गी | Bisexual ~ उभयलिङ्गी | Seedless ~ बिउ नभएका`}),
wk('Balance of nature and the 3 Rs ~ वातावरण सन्तुलन र 3R','Reduce first, then reuse, then recycle. ~ पहिले घटाऊ, अनि फेरि चलाऊ, अनि पुनः बनाऊ।','recycling-symbol',{s:`
Which one is “reduce”? ~ “घटाउने” कुन हो? | Refusing a plastic bag ~ प्लास्टिक झोला नलिनु, Buying only what you need ~ चाहिने मात्र किन्नु, Turning off lights ~ बत्ती निभाउनु | Less is used. ~ कम प्रयोग हुन्छ।
Which one is “reuse”? ~ “फेरि चलाउने” कुन हो? | Jam jar as a pen pot ~ जामको बोतल कलमदानी, Old shirt as a duster ~ पुरानो कमिज झाडन, Refilling a bottle ~ बोतलमा फेरि पानी भर्नु | The same thing is used again. ~ उही वस्तु फेरि चल्छ।
Which one is “recycle”? ~ “पुनः बनाउने” कुन हो? | Melting old cans into metal ~ पुराना बट्टा पगाली धातु बनाउनु, Old paper into new paper ~ पुरानो कागजबाट नयाँ कागज, Broken glass into new glass ~ फुटेको काँचबाट नयाँ काँच | Waste becomes new material. ~ फोहोरबाट नयाँ सामग्री बन्छ।`,f:`
If all snakes in the fields die, what grows in number? ~ खेतका सबै सर्प मरे भने के बढ्छ? |mouse| Mice ~ मुसा | Eagles ~ चिल | Rice ~ धान
Which one keeps oxygen and carbon dioxide in balance? ~ अक्सिजन र कार्बन डाइअक्साइड सन्तुलन के ले राख्छ? |evergreen-tree| Green plants ~ हरिया वनस्पति | Rocks ~ चट्टान | Roads ~ सडक
Which one upsets the balance of nature? ~ प्रकृतिको सन्तुलन के ले बिगार्छ? || Clearing forests ~ वन फँडानी | Planting trees ~ वृक्षरोपण | Saving water ~ पानी जोगाउनु
What do decomposers do? ~ विच्छेदकले के गर्छन्? |mushroom| Turn dead things into soil ~ मरेको वस्तुलाई माटो बनाउँछन् | Make light ~ प्रकाश बनाउँछन् | Hunt deer ~ मृग मार्छन्
Which waste rots away? ~ कुन फोहोर कुहिन्छ? || Vegetable peel ~ तरकारीको बोक्रा | Plastic ~ प्लास्टिक | Glass ~ काँच
Which waste takes hundreds of years to break down? ~ कुन फोहोर टुक्रिन सयौँ वर्ष लाग्छ? || Plastic ~ प्लास्टिक | Leaves ~ पात | Paper ~ कागज`}),
wk('Natural resources and wetlands ~ प्राकृतिक स्रोत र सिमसार','A watershed is all the land that drains into one river. ~ एउटै नदीमा पानी बगेर जाने क्षेत्र जलाधार हो।','water-wave',{s:`
Which resource can be renewed? ~ नवीकरणीय स्रोत कुन हो? | Sunlight ~ घाम, Wind ~ हावा, Forest ~ वन, Water ~ पानी | Nature makes it again. ~ प्रकृतिले फेरि बनाउँछ।
Which resource cannot be renewed soon? ~ अनवीकरणीय स्रोत कुन हो? | Coal ~ कोइला, Petroleum ~ पेट्रोलियम, Iron ore ~ फलामको धाउ | It takes millions of years to form. ~ यो बन्न करोडौँ वर्ष लाग्छ।`,f:`
Land that is covered by shallow water is a... ~ कम गहिरो पानीले ढाकेको जमिन के हो? |lotus| Wetland ~ सिमसार | Desert ~ मरुभूमि | Glacier ~ हिमनदी
Which one is a famous wetland of Nepal? ~ नेपालको प्रसिद्ध सिमसार कुन हो? |bird| Koshi Tappu ~ कोशी टप्पु | Thorong La ~ थोरोङ ला | Swayambhu ~ स्वयम्भू
Why are wetlands useful? ~ सिमसार किन उपयोगी छ? |bird| They hold flood water and birds ~ बाढी थेग्छ र चरा बस्छन् | They make salt only ~ नुन मात्र दिन्छ | They stop rain ~ वर्षा रोक्छ
How can we protect a watershed? ~ जलाधार कसरी जोगाउने? |evergreen-tree| Plant trees on slopes ~ भिरालोमा रूख रोपेर | Dig sand all year ~ वर्षभरि बालुवा झिकेर | Burn grass ~ घाँस डढाएर
Taking too much sand from a river causes... ~ नदीबाट धेरै बालुवा झिक्दा के हुन्छ? || Bank erosion ~ किनार कटान | More fish ~ धेरै माछा | Cooler air ~ चिसो हावा
What drives water resources to run low? ~ पानीको स्रोत किन घट्छ? || Fewer forests and more use ~ वन घट्नु र प्रयोग बढ्नु | Fewer people ~ मान्छे घट्नु | More springs ~ मूल बढ्नु
Fossil fuels were made from... ~ जीवाश्म इन्धन केबाट बनेको हो? |fuel-pump| Ancient plants and sea life ~ प्राचीन वनस्पति र जीव | Fresh snow ~ ताजा हिउँ | Plastic ~ प्लास्टिक
Why is Nepal rich in water power? ~ नेपाल जलशक्तिमा किन धनी छ? |water-wave| Steep, snow-fed rivers ~ भिरालो हिमनदीजन्य नदी | A long coast ~ लामो समुद्रतट | Flat land only ~ समथर भूमि मात्र`}),
wk('Transport in plants ~ वनस्पतिमा परिवहन','Xylem takes water up. Phloem carries food everywhere. ~ जाइलमले पानी माथि लान्छ, फ्लोएमले खाना सबैतिर।','deciduous-tree',{f:`
Which tubes carry water up from the roots? ~ जराबाट पानी माथि लाने नली कुन हो? |deciduous-tree| Xylem ~ जाइलम | Phloem ~ फ्लोएम | Nerves ~ स्नायु
Which tubes carry food made in the leaves? ~ पातमा बनेको खाना ओसार्ने नली कुन हो? |leafy-green| Phloem ~ फ्लोएम | Xylem ~ जाइलम | Veins of blood ~ रक्तनली
Which part of a root takes in water? ~ जराको कुन भागले पानी सोस्छ? |seedling| Root hairs ~ जराका रौँ | Root cap ~ जराको टोपी | Bark ~ बोक्रा
Water moves into roots mostly by... ~ जरामा पानी विशेष गरी कसरी पस्छ? || Osmosis ~ रसाकर्षण | Reflection ~ परावर्तन | Digestion ~ पाचन
Plants lose water vapour from leaves. This is... ~ पातबाट पानी बाफ भई उड्नु के हो? |leaf-fluttering-in-wind| Transpiration ~ उत्स्वेदन | Pollination ~ परागसेचन | Respiration ~ श्वासप्रश्वास
Tiny holes in leaves are... ~ पातका ससाना प्वाललाई के भनिन्छ? || Stomata ~ रन्ध्र | Roots ~ जरा | Seeds ~ बिउ
A white flower stem stands in red ink. The petals turn red. Why? ~ सेतो फूलको डाँठ रातो मसीमा राख्दा फूल रातो किन हुन्छ? |hibiscus| Xylem carries the ink up ~ जाइलमले मसी माथि लान्छ | Petals bleed ~ फूलबाट रगत आउँछ | Air paints it ~ हावाले रङ्गाउँछ
On which day does a plant lose most water? ~ बिरुवाले कुन दिन धेरै पानी गुमाउँछ? |sun| Hot and windy ~ गर्मी र हावा चलेको | Cold and wet ~ चिसो र ओसिलो | At midnight ~ मध्यरातमा
Transpiration helps a plant to... ~ उत्स्वेदनले बिरुवालाई के गर्न मद्दत गर्छ? || Pull water up and stay cool ~ पानी तान्न र चिसो हुन | Grow teeth ~ दाँत उमार्न | Make noise ~ आवाज गर्न
Particles spreading from crowded to less crowded is... ~ बाक्लो ठाउँबाट पातलोतिर कण फैलिनु के हो? || Diffusion ~ विसरण | Magnetism ~ चुम्बकत्व | Freezing ~ जम्नु
Ripe raisins swell in water because of... ~ किसमिस पानीमा फुल्नुको कारण के हो? |grapes| Osmosis ~ रसाकर्षण | Gravity ~ गुरुत्व | Sound ~ ध्वनि
If you cut a ring of bark, what stops? ~ रूखको बोक्रा गोलो काट्दा के रोकिन्छ? |deciduous-tree| Food going down to the roots ~ जरातिर खाना जान | Sunlight ~ घाम | Rain ~ वर्षा`}),
back('First term look back ~ पहिलो त्रैमासिक दोहोर्‍याऔँ',1,10,'star'),
/* ---- second term ---- */
wk('Excretion ~ उत्सर्जन','Kidneys clean the blood and make urine. ~ मिर्गौलाले रगत छानी पिसाब बनाउँछ।','droplet',{m:[pairs([['Kidneys','मिर्गौला',['Urine','पिसाब']],['Lungs','फोक्सो',['Carbon dioxide','कार्बन डाइअक्साइड']],['Skin','छाला',['Sweat','पसिना']]],a=>`Which waste do the ${a.toLowerCase()} remove?`,a=>`${a}ले कुन विकार फाल्छ?`)],f:`
Getting rid of waste made in the body is... ~ शरीरमा बनेका विकार फाल्नु के हो? || Excretion ~ उत्सर्जन | Digestion ~ पाचन | Growth ~ वृद्धि
How many kidneys do most people have? ~ प्रायः मान्छेका कति मिर्गौला हुन्छन्? || 2 | 1 | 4
What shape is a kidney like? ~ मिर्गौला कस्तो आकारको हुन्छ? |beans| A bean ~ सिमी जस्तो | A star ~ तारा जस्तो | A box ~ बाकस जस्तो
Which tube carries urine from kidney to bladder? ~ मिर्गौलाबाट मूत्राशयमा पिसाब लाने नली कुन हो? || Ureter ~ मूत्रवाहिनी | Windpipe ~ श्वासनली | Artery ~ धमनी
Where is urine stored? ~ पिसाब कहाँ जम्मा हुन्छ? || Bladder ~ मूत्राशय | Stomach ~ पेट | Liver ~ कलेजो
What helps kidneys most? ~ मिर्गौलालाई सबैभन्दा बढी के ले मद्दत गर्छ? |droplet| Drinking enough water ~ पर्याप्त पानी पिउनु | Extra salt ~ धेरै नुन | Holding urine ~ पिसाब रोक्नु
Plants give off which gas as waste in daylight? ~ दिउँसो बिरुवाले कुन ग्यास फाल्छ? |leafy-green| Oxygen ~ अक्सिजन | Carbon monoxide ~ कार्बन मोनोअक्साइड | Helium ~ हिलियम
Old leaves that fall take away... ~ झर्ने पातसँगै के जान्छ? |fallen-leaf| Stored waste ~ जम्मा भएको विकार | Roots ~ जरा | Fruit ~ फल
Resin and gum from a pine tree are... ~ सल्लाको खोटो र गम के हुन्? |evergreen-tree| Plant wastes ~ वनस्पतिका विकार | Plant food ~ वनस्पतिको खाना | Seeds ~ बिउ
Sweat also helps the body to... ~ पसिनाले शरीरलाई अरू के मद्दत गर्छ? |sun| Cool down ~ सेलाउन | Grow hair ~ कपाल बढाउन | See ~ देख्न
A machine that cleans blood when kidneys fail does... ~ मिर्गौला बिग्रँदा मेसिनले रगत सफा गर्नु के हो? |hospital| Dialysis ~ डायलाइसिस | X-ray ~ एक्स रे | Vaccination ~ खोप
An amoeba removes waste through its... ~ अमिबाले विकार कहाँबाट फाल्छ? |microbe| Cell membrane ~ कोष झिल्ली | Kidney ~ मिर्गौला | Lungs ~ फोक्सो`}),
wk('Respiration ~ श्वासप्रश्वास','Food + oxygen = energy + carbon dioxide + water. ~ खाना + अक्सिजन = शक्ति + कार्बन डाइअक्साइड + पानी।','lungs',{m:[pairs([['Fish','माछा',['Gills','फुल्का']],['Earthworm','गँड्यौलो',['Moist skin','ओसिलो छाला']],['Bird','चरा',['Lungs','फोक्सो']],['Cockroach','साङ्लो',['Air tubes (tracheae)','श्वासनलिका जाल']]],a=>`${a}: what does it breathe with?`,a=>`${a}ले केबाट सास फेर्छ?`),
 ()=>{const b=R(12,30),m=R(2,10);return n([`You breathe ${b} times a minute. How many breaths in ${m} minutes?`,`मिनेटमा ${b} पटक सास फेर्‍यौ। ${m} मिनेटमा कति पटक?`],b*m,[b,2],[`${b} × ${m} = ${b*m}`],'lungs')}],f:`
Which gas do living things use to release energy? ~ शक्ति निकाल्न जीवले कुन ग्यास प्रयोग गर्छ? || Oxygen ~ अक्सिजन | Nitrogen ~ नाइट्रोजन | Helium ~ हिलियम
Where does gas exchange happen in our lungs? ~ फोक्सोमा ग्यास साटासाट कहाँ हुन्छ? |lungs| Alveoli (air sacs) ~ वायुकोष | Ribs ~ करङ | Voice box ~ स्वरयन्त्र
Which muscle pulls down when you breathe in? ~ सास तान्दा तलतिर सर्ने मांसपेशी कुन हो? || Diaphragm ~ डायफ्राम | Biceps ~ पाखुराको मांसपेशी | Tongue ~ जिब्रो
Breathing out on a mirror makes it foggy. This shows... ~ ऐनामा सास फाल्दा धमिलो हुन्छ। यसले के देखाउँछ? |mirror| Breath has water vapour ~ सासमा जलबाफ हुन्छ | Breath is cold ~ सास चिसो हुन्छ | Mirrors sweat ~ ऐनालाई पसिना आउँछ
Lime water turns milky with... ~ चुनपानी दूधिलो केले हुन्छ? || Carbon dioxide ~ कार्बन डाइअक्साइड | Oxygen ~ अक्सिजन | Hydrogen ~ हाइड्रोजन
Respiration with no oxygen is... ~ अक्सिजनविना हुने श्वासप्रश्वास कुन हो? || Anaerobic ~ अवायवीय | Aerobic ~ वायवीय | Electric ~ विद्युतीय
Yeast makes dough rise because it gives off... ~ यिस्टले पिठो किन फुलाउँछ? |bread| Carbon dioxide ~ कार्बन डाइअक्साइड निस्किएर | Light ~ प्रकाश निस्किएर | Salt ~ नुन निस्किएर
Plants respire... ~ वनस्पतिले श्वासप्रश्वास कहिले गर्छ? |potted-plant| Day and night ~ दिन र रात दुवै | Only at night ~ राति मात्र | Never ~ कहिल्यै गर्दैन`}),
wk('Force ~ बल','Force = mass × acceleration. Unit: newton. ~ बल = पिण्ड × प्रवेग। एकाइ: न्युटन।','person-running',{m:[
 ()=>{const m=R(2,20),a=R(2,9);return n([`A ${m} kg cart speeds up at ${a} m/s². What force is needed?`,`${m} केजीको गाडालाई ${a} m/s² प्रवेग दिन कति बल चाहिन्छ?`],m*a,[m,a],[`${m} × ${a} = ${m*a}`],'package',x=>`${x} N`)},
 ()=>{const [a,b]=[R(20,60),R(5,19)],s=R(0,1);return n(s?[`Two people push a box the same way: ${a} N and ${b} N. What is the total force?`,`दुई जनाले बाकसलाई एकैतिर ${a} N र ${b} N ले ठेले। जम्मा बल कति?`]:[`One pulls ${a} N left, one ${b} N right. What is the net force?`,`एकले ${a} N बायाँ र अर्कोले ${b} N दायाँ ताने। बाँकी बल कति?`],s?a+b:a-b,[5,10],[s?`${a} + ${b} = ${a+b}`:`${a} − ${b} = ${a-b}`],'package',x=>`${x} N`)}],s:`
Which one is a balanced force? ~ सन्तुलित बल कुन हो? | A book resting on a table ~ टेबुलमा राखिएको किताब, A tug of war that does not move ~ नसर्ने डोरी तानातान | Nothing changes its motion. ~ गतिमा परिवर्तन हुँदैन।
Which one is an unbalanced force? ~ असन्तुलित बल कुन हो? | A ball being kicked ~ लात हानिएको बल, An apple falling ~ झर्दै गरेको स्याउ, A bus starting to move ~ गुड्न थालेको बस | The motion changes. ~ गति बदलिन्छ।`,f:`
Which force pulls iron without touching? ~ नछोई फलाम तान्ने बल कुन हो? |magnet| Magnetic force ~ चुम्बकीय बल | Muscular force ~ मांसपेशीय बल | Friction ~ घर्षण
Which force do your arms use? ~ पाखुराले लगाउने बल कुन हो? || Muscular force ~ मांसपेशीय बल | Gravity ~ गुरुत्व बल | Magnetic force ~ चुम्बकीय बल
Balanced forces add up to... ~ सन्तुलित बलको योग कति हुन्छ? || 0 N | 1 N | 100 N
What can a force not change? ~ बलले के बदल्न सक्दैन? || The colour of light ~ प्रकाशको रङ | Speed ~ वेग | Shape ~ आकार
What does N stand for? ~ N ले के जनाउँछ? || Newton ~ न्युटन | Number ~ अङ्क | North pole ~ उत्तरी ध्रुव`}),
wk('Speed, velocity and acceleration ~ चाल, वेग र प्रवेग','Speed = distance ÷ time. Velocity also has a direction. ~ चाल = दुरी ÷ समय। वेगमा दिशा पनि हुन्छ।','racing-car',{m:[
 ()=>{const s=R(2,25),t=R(2,20);return n([`A runner covers ${s*t} m in ${t} s. What is the speed?`,`धावकले ${t} सेकेन्डमा ${s*t} मि. पार गर्‍यो। चाल कति?`],s,[1,2],[`${s*t} ÷ ${t} = ${s}`],'person-running',mps)},
 ()=>{const s=R(4,30),t=R(5,20);return n([`A cycle moves at ${s} m/s for ${t} s. How far does it go?`,`साइकल ${s} मि./से. मा ${t} सेकेन्ड गुड्यो। कति दुरी?`],s*t,[s,t],[`${s} × ${t} = ${s*t}`],'bicycle',x=>[`${x} m`,`${x} मि.`])},
 ()=>{const u=R(0,10),a=R(1,5),t=R(2,8);return n([`Velocity goes from ${u} to ${u+a*t} m/s in ${t} s. What is the acceleration?`,`${t} सेकेन्डमा वेग ${u} बाट ${u+a*t} मि./से. पुग्यो। प्रवेग कति?`],a,[1,2],[`${u+a*t} − ${u} = ${a*t}`,`${a*t} ÷ ${t} = ${a}`],'racing-car',x=>`${x} m/s²`)},
 ()=>{const k=pick([5,10,15,20,25,30]);return n([`${k*3.6} km/h is how many m/s?`,`${k*3.6} किमी/घण्टा = कति मि./से.?`],k,[5,2],[`${k*3.6} × 1000 ÷ 3600 = ${k}`],'bus',mps)}],f:`
Speed with a direction is... ~ दिशासहितको चाल के हो? || Velocity ~ वेग | Mass ~ पिण्ड | Distance ~ दुरी
The straight line from start to end is... ~ सुरु र अन्त्यबिचको सिधा दुरी के हो? || Displacement ~ विस्थापन | Weight ~ तौल | Speed ~ चाल
You walk 4 m east, then 4 m back. Your displacement is... ~ 4 मि. पूर्व गएर 4 मि. फर्कियौ। विस्थापन कति? |footprints| 0 m ~ 0 मि. | 8 m ~ 8 मि. | 4 m ~ 4 मि.
Slowing down is called... ~ वेग घट्नुलाई के भनिन्छ? || Retardation ~ मन्दन | Acceleration ~ प्रवेग | Rotation ~ परिक्रमण
What is the unit of acceleration? ~ प्रवेगको एकाइ के हो? || m/s² | m/s | kg
A car with steady velocity has an acceleration of... ~ एकनास वेगमा गुडेको गाडीको प्रवेग कति हुन्छ? || 0 | 1 | 10`}),
wk('Gravity, mass and weight ~ गुरुत्वाकर्षण, पिण्ड र तौल','Weight = mass × 10 (nearly). Mass never changes. ~ तौल = पिण्ड × 10 (करिब)। पिण्ड बदलिँदैन।','red-apple',{m:[
 ()=>{const m=R(2,60);return n([`Take g as 10 m/s². What is the weight of ${m} kg?`,`g = 10 m/s² मान्दा ${m} केजीको तौल कति?`],m*10,[10,m],[`${m} × 10 = ${m*10}`],'balance-scale',x=>`${x} N`)},
 ()=>{const m=R(2,60);return n([`Take g as 10 m/s². A bag weighs ${m*10} N. What is its mass?`,`g = 10 m/s² मान्दा ${m*10} N तौलको झोलाको पिण्ड कति?`],m,[1,10],[`${m*10} ÷ 10 = ${m}`],'backpack',x=>[`${x} kg`,`${x} केजी`])},
 ()=>{const m=R(2,15)*6;return n([`The Moon pulls 6 times less. An object weighs ${m*10} N here. What about there?`,`चन्द्रमाले 6 गुना कम तान्छ। यहाँ ${m*10} N तौल भए त्यहाँ कति?`],m*10/6,[10,5],[`${m*10} ÷ 6 = ${m*10/6}`],'full-moon',x=>`${x} N`)}],f:`
What do we measure with a beam balance? ~ ढक तराजुले के नापिन्छ? |balance-scale| Mass ~ पिण्ड | Weight ~ तौल | Speed ~ चाल
What do we measure with a spring balance? ~ कमानी तराजुले के नापिन्छ? || Weight ~ तौल | Volume ~ आयतन | Time ~ समय
On the Moon, your mass is... ~ चन्द्रमामा तिम्रो पिण्ड कति हुन्छ? |astronaut| The same ~ उत्तिकै | Six times less ~ 6 गुना कम | Zero ~ शून्य
Why does a ball come back down? ~ माथि फालेको बल किन झर्छ? |soccer-ball| Gravity pulls it ~ गुरुत्वले तान्छ | Air is heavy ~ हावा गह्रौँ छ | It is tired ~ थाक्छ
Who worked out the law of gravity? ~ गुरुत्वाकर्षणको नियम कसले दिए? |red-apple| Isaac Newton ~ आइज्याक न्युटन | Thomas Edison ~ थोमस एडिसन | Araniko ~ अरनिको
Gravity on a very high mountain is... ~ अग्लो हिमालमा गुरुत्व कस्तो हुन्छ? |snow-capped-mountain| Slightly less ~ अलि कम | Much more ~ धेरै बढी | None ~ हुँदैन
What is the unit of weight? ~ तौलको एकाइ के हो? || Newton ~ न्युटन | Kilogram ~ किलोग्राम | Metre ~ मिटर`}),
wk('Friction ~ घर्षण','Rough and heavy: more friction. Smooth, oiled or rolling: less. ~ खस्रो र गह्रौँ: बढी। चिल्लो वा गुड्ने: कम।','running-shoe',{s:`
Where is friction useful? ~ घर्षण कहाँ उपयोगी हुन्छ? | Bicycle brakes ~ साइकलको ब्रेक, Lighting a match ~ सलाई कोर्दा, Walking ~ हिँड्दा, Writing with a pencil ~ पेन्सिलले लेख्दा | We need the grip. ~ समातिने बल चाहिन्छ।
Where is friction a problem? ~ घर्षण कहाँ समस्या हुन्छ? | Engine parts wearing out ~ इन्जिनका पुर्जा खिइँदा, Shoe soles getting thin ~ जुत्ताको तलुवा खिइँदा, Machines getting hot ~ मेसिन तात्दा | It wastes energy and wears things. ~ यसले शक्ति खेर फाल्छ र खियाउँछ।
What makes friction less? ~ घर्षण के ले घटाउँछ? | Oil ~ तेल, Ball bearings ~ बल बेरिङ, Polishing ~ चिल्लो पार्नु | Surfaces slide or roll more easily. ~ सतह सजिलै सर्छ।`,f:`
Friction always acts... ~ घर्षण सधैँ कता लाग्छ? || Against the motion ~ गतिको विपरीत | With the motion ~ गतितिरै | Upwards ~ माथितिर
Which is the smallest? ~ सबैभन्दा कम कुन हो? || Rolling friction ~ गुड्ने घर्षण | Sliding friction ~ चिप्लने घर्षण | Static friction ~ स्थिर घर्षण
Why do tyres have grooves? ~ टायरमा बुट्टा किन हुन्छन्? || To grip the road ~ सडक समात्न | To look good ~ राम्रो देखिन | To make noise ~ आवाज निकाल्न
Why do we slip on ice? ~ बरफमा किन चिप्लिन्छ? |ice| Friction is very small ~ घर्षण धेरै कम हुन्छ | Ice is heavy ~ बरफ गह्रौँ हुन्छ | Ice is white ~ बरफ सेतो हुन्छ
Fish and planes have a smooth pointed shape to... ~ माछा र हवाईजहाजको आकार चुच्चो किन हुन्छ? |airplane| Cut fluid friction ~ तरलको घर्षण घटाउन | Look sharp ~ तिखो देखिन | Weigh more ~ गह्रौँ हुन
What happens when you rub your hands? ~ हात रगड्दा के हुन्छ? |raised-hand| They get warm ~ तात्छ | They get lighter ~ हलुका हुन्छ | They grow ~ बढ्छ`}),
wk('Work ~ कार्य','Work = force × distance moved. Unit: joule. ~ कार्य = बल × सरेको दुरी। एकाइ: जुल।','package',{m:[
 ()=>{const f=R(5,60),d=R(2,12);return n([`You push a box with ${f} N for ${d} m. How much work is done?`,`${f} N बलले बाकस ${d} मि. सार्दा कति कार्य हुन्छ?`],f*d,[f,d],[`${f} × ${d} = ${f*d}`],'package',x=>`${x} J`)},
 ()=>{const f=R(5,40),d=R(2,12);return n([`${f*d} J of work moves a cart ${d} m. What force was used?`,`${f*d} J कार्यले गाडा ${d} मि. सर्‍यो। बल कति?`],f,[1,5],[`${f*d} ÷ ${d} = ${f}`],null,x=>`${x} N`)},
 ()=>{const m=R(2,20),h=R(2,9);return n([`You lift ${m} kg up ${h} m. Take g as 10. How much work?`,`${m} केजी ${h} मि. माथि उचाल्यौ। g = 10 मान्दा कार्य कति?`],m*10*h,[m*10,10],[`${m} × 10 = ${m*10} N`,`${m*10} × ${h} = ${m*10*h}`],'package',x=>`${x} J`)}],s:`
Where is work done in science? ~ विज्ञानअनुसार कार्य कहाँ हुन्छ? | Pulling a cart along ~ गाडा तानेर सार्नु, Lifting a bucket ~ बाल्टिन उचाल्नु, Kicking a ball away ~ बल लात्ताले हान्नु | A force moves something. ~ बलले वस्तु सार्छ।
Where is no work done in science? ~ विज्ञानअनुसार कार्य कहाँ हुँदैन? | Pushing a wall ~ पर्खाल ठेल्नु, Holding a bag still ~ झोला समाई उभिनु, Thinking hard ~ ध्यानले सोच्नु | Nothing moves. ~ केही सर्दैन।`,f:`
What is the unit of work? ~ कार्यको एकाइ के हो? || Joule ~ जुल | Watt ~ वाट | Newton ~ न्युटन
1 joule is... ~ 1 जुल भनेको के हो? || 1 N × 1 m | 1 kg × 1 m | 1 N × 1 s
Work against gravity means... ~ गुरुत्वविरुद्धको कार्य कुन हो? || Climbing stairs ~ भर्‍याङ चढ्नु | Sliding a book ~ किताब घिसार्नु | Sitting ~ बस्नु`}),
wk('Power ~ सामर्थ्य','Power = work ÷ time. Unit: watt. ~ सामर्थ्य = कार्य ÷ समय। एकाइ: वाट।','light-bulb',{m:[
 ()=>{const p=R(5,60),t=R(2,12);return n([`${p*t} J of work is done in ${t} s. What is the power?`,`${t} सेकेन्डमा ${p*t} J कार्य भयो। सामर्थ्य कति?`],p,[1,5],[`${p*t} ÷ ${t} = ${p}`],null,x=>`${x} W`)},
 ()=>{const p=pick([5,9,12,20,40,60]),t=R(3,20);return n([`A ${p} W lamp is on for ${t} s. How much energy does it use?`,`${p} W को बत्ती ${t} सेकेन्ड बल्यो। कति शक्ति खपत भयो?`],p*t,[p,t],[`${p} × ${t} = ${p*t}`],'light-bulb',x=>`${x} J`)},
 ()=>{const k=R(2,9);return n([`${k} kW is how many watts?`,`${k} kW = कति वाट?`],k*1000,[1000,100],[`${k} × 1000 = ${k*1000}`],null,x=>`${x} W`)},
 ()=>{const w=pick([100,200,500,1000]),h=1000/w*R(1,6);return n([`A ${w} W machine runs ${h} hours. How many units (kWh)?`,`${w} W को मेसिन ${h} घण्टा चल्यो। कति युनिट (kWh)?`],w*h/1000,[1,2],[`${w} × ${h} = ${w*h}`,`${w*h} ÷ 1000 = ${w*h/1000}`],'electric-plug')}],f:`
What is the unit of power? ~ सामर्थ्यको एकाइ के हो? || Watt ~ वाट | Joule ~ जुल | Metre ~ मिटर
Two pupils climb the same stairs with equal weight. Who has more power? ~ उही तौलका दुई जना उही भर्‍याङ चढे। कसको सामर्थ्य बढी? || The faster one ~ छिटो चढ्ने | The slower one ~ ढिलो चढ्ने | Neither ~ कसैको होइन
1 watt is... ~ 1 वाट भनेको के हो? || 1 joule per second ~ प्रति सेकेन्ड 1 जुल | 1 newton per metre ~ प्रति मिटर 1 न्युटन | 1 kg ~ 1 केजी
Which lamp costs least to run? ~ कुन बत्तीले सबैभन्दा कम बिजुली खान्छ? |light-bulb| 9 W | 40 W | 100 W`}),
wk('Sources of energy ~ शक्तिका स्रोत','Most energy on Earth comes first from the Sun. ~ पृथ्वीको अधिकांश शक्ति सुरुमा सूर्यबाट आउँछ।','sun',{s:`
Which source is renewable? ~ नवीकरणीय स्रोत कुन हो? | Solar ~ सौर्य, Wind ~ वायु, Biogas ~ बायोग्यास, Hydropower ~ जलविद्युत् | It does not run out. ~ यो सकिँदैन।
Which source runs out? ~ सकिने स्रोत कुन हो? | Coal ~ कोइला, Diesel ~ डिजेल, Natural gas ~ प्राकृतिक ग्यास, Uranium ~ युरेनियम | It cannot be made again soon. ~ यो छिट्टै फेरि बन्दैन।`,m:[pairs([['Solar panel','सोलार प्यानल',['Light to electricity','प्रकाशबाट विद्युत्']],['Biogas plant','गोबर ग्यास प्लान्ट',['Dung to cooking gas','गोबरबाट पकाउने ग्यास']],['Water turbine','पानी टर्बाइन',['Moving water to electricity','बग्ने पानीबाट विद्युत्']],['Torch','टर्च',['Electricity to light','विद्युत्बाट प्रकाश']],['Fan','पङ्खा',['Electricity to movement','विद्युत्बाट गति']]],a=>`${a}: what change happens?`,a=>`${a}मा कुन रूपान्तरण हुन्छ?`)],f:`
Nepal gets most of its electricity from... ~ नेपालले अधिकांश बिजुली केबाट पाउँछ? |water-wave| Water ~ पानी | Coal ~ कोइला | Uranium ~ युरेनियम
What is the main gas in biogas? ~ बायोग्यासको मुख्य ग्यास कुन हो? || Methane ~ मिथेन | Oxygen ~ अक्सिजन | Helium ~ हिलियम
Which source works at night without storage? ~ भण्डारणविना राति पनि चल्ने स्रोत कुन हो? || Hydropower ~ जलविद्युत् | Solar panel ~ सोलार प्यानल | Sundial ~ सूर्यघडी
Energy cannot be made or destroyed. It only... ~ शक्ति नष्ट हुँदैन, यो त के हुन्छ? || Changes form ~ रूप बदल्छ | Disappears ~ हराउँछ | Gets heavy ~ गह्रौँ हुन्छ
Why do improved stoves help? ~ सुधारिएको चुलो किन राम्रो छ? |cooking| Less wood and less smoke ~ कम दाउरा र कम धुवाँ | More ash ~ धेरै खरानी | More noise ~ धेरै आवाज`}),
wk('Heat and temperature ~ ताप र तापक्रम','F = C × 9/5 + 32. K = C + 273. ~ F = C × 9/5 + 32। K = C + 273।','thermometer',{m:[
 ()=>{const x=R(0,20)*5;return n([`${x}°C is how many °F?`,`${x}°C = कति °F?`],x*9/5+32,[9,5],[`${x} × 9 ÷ 5 = ${x*9/5}`,`${x*9/5} + 32 = ${x*9/5+32}`],'thermometer',v=>`${v}°F`)},
 ()=>{const x=R(0,20)*5;return n([`${x*9/5+32}°F is how many °C?`,`${x*9/5+32}°F = कति °C?`],x,[5,10],[`${x*9/5+32} − 32 = ${x*9/5}`,`${x*9/5} × 5 ÷ 9 = ${x}`],'thermometer',v=>`${v}°C`)},
 ()=>{const x=R(1,100);return n([`${x}°C is how many kelvin?`,`${x}°C = कति केल्भिन?`],x+273,[10,1],[`${x} + 273 = ${x+273}`],'thermometer',v=>`${v} K`)}],f:`
Heat is a form of... ~ ताप केको रूप हो? || Energy ~ शक्ति | Mass ~ पिण्ड | Force ~ बल
Temperature tells how... ~ तापक्रमले के बताउँछ? |thermometer| Hot or cold a thing is ~ कति तातो वा चिसो छ | Heavy a thing is ~ कति गह्रौँ छ | Long a thing is ~ कति लामो छ
What is normal body temperature? ~ शरीरको सामान्य तापक्रम कति हो? |thermometer| 37°C | 27°C | 47°C
Heat flows from... ~ ताप कताबाट कता बग्छ? || Hot to cold ~ तातोबाट चिसोतिर | Cold to hot ~ चिसोबाट तातोतिर | Big to small ~ ठुलोबाट सानोतिर
Why do railway tracks have gaps? ~ रेलको लिगमा खाली ठाउँ किन छोडिन्छ? |railway-track| Metal grows when hot ~ तात्दा धातु बढ्छ | To save metal ~ धातु जोगाउन | For rain ~ वर्षाका लागि
Which liquid is common in lab thermometers? ~ प्रयोगशालाको थर्मोमिटरमा प्रायः कुन तरल हुन्छ? |thermometer| Mercury or alcohol ~ पारो वा अल्कोहल | Milk ~ दुध | Honey ~ मह
What is the unit of heat? ~ तापको एकाइ के हो? || Joule ~ जुल | Celsius ~ सेल्सियस | Newton ~ न्युटन`}),
back('Second term look back ~ दोस्रो त्रैमासिक दोहोर्‍याऔँ',12,21,'star'),
/* ---- third term ---- */
wk('Sound: waves, pitch and echo ~ ध्वनि: तरङ्ग, तीक्ष्णता र प्रतिध्वनि','Fast shaking: high pitch. Strong shaking: loud. ~ छिटो कम्पन: तीखो। ठुलो कम्पन: चर्को।','bell',{m:[
 ()=>{const t=R(2,8);return n([`Sound goes 340 m each second. How far in ${t} seconds?`,`ध्वनि सेकेन्डमा 340 मि. जान्छ। ${t} सेकेन्डमा कति?`],340*t,[340,20],[`340 × ${t} = ${340*t}`],'cloud-with-lightning',x=>[`${x} m`,`${x} मि.`])},
 ()=>{const t=R(1,5)*2;return n([`An echo comes back after ${t} s. Sound goes 340 m/s. How far is the cliff?`,`${t} सेकेन्डमा प्रतिध्वनि फर्कियो। चाल 340 मि./से.। भीर कति टाढा?`],170*t,[170,20],[`340 × ${t} = ${340*t}`,`${340*t} ÷ 2 = ${170*t}`],'mountain',x=>[`${x} m`,`${x} मि.`])},
 ()=>{const f=R(2,9)*50,t=R(2,5);return n([`A string shakes ${f*t} times in ${t} s. What is its frequency?`,`तारले ${t} सेकेन्डमा ${f*t} पटक कम्पन गर्‍यो। आवृत्ति कति?`],f,[50,10],[`${f*t} ÷ ${t} = ${f}`],'guitar',x=>`${x} Hz`)}],f:`
Where does sound travel fastest? ~ ध्वनि सबैभन्दा छिटो केमा जान्छ? || Steel ~ स्टिल | Water ~ पानी | Air ~ हावा
Where can sound not travel? ~ ध्वनि कहाँ जान सक्दैन? |astronaut| In empty space ~ शून्यमा | In water ~ पानीमा | In wood ~ काठमा
A sound that bounces back is an... ~ ठोक्किएर फर्कने ध्वनि के हो? |mountain| Echo ~ प्रतिध्वनि | Eclipse ~ ग्रहण | Image ~ आकृति
How far must a wall be for a clear echo? ~ प्रस्ट प्रतिध्वनि सुन्न भित्ता कम्तीमा कति टाढा चाहिन्छ? || About 17 m ~ करिब 17 मि. | 1 m ~ 1 मि. | 2 cm ~ 2 सेमी
What range can people hear? ~ मान्छेले सुन्न सक्ने आवृत्ति कति हो? |ear| 20 to 20,000 Hz ~ 20 देखि 20,000 Hz | 1 to 5 Hz ~ 1 देखि 5 Hz | Over 1 lakh Hz ~ 1 लाख Hz माथि
Bats find their way with... ~ चमेराले बाटो केले पत्ता लगाउँछ? |bat| Ultrasound ~ पराध्वनि | Torchlight ~ टर्च | Smell only ~ गन्धले मात्र
Tightening a string makes the pitch... ~ तार कस्दा ध्वनि कस्तो हुन्छ? |guitar| Higher ~ तीखो | Lower ~ मोटो | Silent ~ मौन
Loudness is measured in... ~ ध्वनिको चर्कोपन केमा नापिन्छ? || Decibels ~ डेसिबल | Newtons ~ न्युटन | Litres ~ लिटर`}),
wk('Light: bending and lenses ~ प्रकाश: आवर्तन र लेन्स','Convex brings light together. Concave spreads it. ~ उत्तलले प्रकाश जुटाउँछ, अवतलले फैलाउँछ।','magnifying-glass-tilted-left',{s:`
Where is a convex lens used? ~ उत्तल लेन्स कहाँ प्रयोग हुन्छ? | Magnifying glass ~ म्याग्निफाइङ ग्लास, Camera ~ क्यामेरा, Long-sight glasses ~ नजिक नदेख्नेको चस्मा | It brings light to a point. ~ यसले प्रकाश एक बिन्दुमा ल्याउँछ।
Where is a concave lens used? ~ अवतल लेन्स कहाँ प्रयोग हुन्छ? | Short-sight glasses ~ टाढा नदेख्नेको चस्मा, Peephole in a door ~ ढोकाको हेर्ने प्वाल | It spreads light out. ~ यसले प्रकाश फैलाउँछ।`,m:[()=>{const a=R(2,16)*5;return R(0,1)?q([`Light hits a flat mirror at ${a}° to the normal. At what angle does it leave?`,`समतल ऐनामा लम्बसँग ${a}° मा परेको प्रकाश कति डिग्रीमा फर्कन्छ?`],`${a}°`,[`${a+10}°`,`${180-a}°`],[['Angle in = angle out.','आपतन कोण = परावर्तन कोण।']],'mirror'):n([`A ray makes ${a}° with a mirror’s surface. What is the angle to the normal?`,`किरणले ऐनाको सतहसँग ${a}° बनाउँछ। लम्बसँग कति?`],90-a,[5,10],[`90 − ${a} = ${90-a}`],'mirror',x=>`${x}°`)}],f:`
Light bending as it goes from air to water is... ~ हावाबाट पानीमा जाँदा प्रकाश बाङ्गिनु के हो? || Refraction ~ आवर्तन | Reflection ~ परावर्तन | Echo ~ प्रतिध्वनि
Why does a straw in water look bent? ~ पानीमा राखेको पाइप किन बाङ्गो देखिन्छ? |glass-of-milk| Refraction ~ आवर्तनले | The straw is broken ~ पाइप भाँचिएर | Water is hot ~ पानी तातेर
Splitting white light into seven colours is... ~ सेतो प्रकाश सात रङमा छुट्टिनु के हो? |rainbow| Dispersion ~ विक्षेपण | Friction ~ घर्षण | Melting ~ पग्लनु
Which mirror do drivers use to see a wide road behind? ~ पछाडिको ठुलो भाग हेर्न चालकले कुन ऐना राख्छन्? |bus| Convex ~ उत्तल | Concave ~ अवतल | Broken ~ फुटेको
Which mirror do dentists use to see a tooth bigger? ~ दाँत ठुलो देख्न दन्त चिकित्सकले कुन ऐना चलाउँछन्? |tooth| Concave ~ अवतल | Convex ~ उत्तल | Plane ~ समतल
How fast does light travel each second? ~ प्रकाश सेकेन्डमा कति जान्छ? || About 3 lakh km ~ करिब 3 लाख किमी | 340 m ~ 340 मि. | 100 km ~ 100 किमी
What does a prism do? ~ प्रिज्मले के गर्छ? || Splits white light ~ सेतो प्रकाश छुट्ट्याउँछ | Stores light ~ प्रकाश जम्मा गर्छ | Makes sound ~ ध्वनि निकाल्छ`}),
wk('Static electricity ~ स्थिर विद्युत्','Like charges push. Unlike charges pull. ~ समान चार्ज विकर्षण, विपरीत चार्ज आकर्षण।','cloud-with-lightning',{f:`
A rubbed comb picks up paper because of... ~ रगडेको काँगियोले कागज किन तान्छ? || Static charge ~ स्थिर चार्ज | Glue ~ गम | Magnetism ~ चुम्बकत्व
Two positive charges will... ~ दुई धनात्मक चार्जले के गर्छन्? || Push apart ~ विकर्षण | Pull together ~ आकर्षण | Do nothing ~ केही गर्दैनन्
A positive and a negative charge will... ~ धनात्मक र ऋणात्मक चार्जले के गर्छन्? || Pull together ~ आकर्षण | Push apart ~ विकर्षण | Vanish ~ हराउँछन्
Rubbing moves which tiny particles? ~ रगड्दा कुन कण सर्छन्? || Electrons ~ इलेक्ट्रोन | Protons ~ प्रोटोन | Neutrons ~ न्युट्रोन
A thing that gains electrons becomes... ~ इलेक्ट्रोन पाउने वस्तु कस्तो हुन्छ? || Negative ~ ऋणात्मक | Positive ~ धनात्मक | Magnetic ~ चुम्बकीय
Lightning is... ~ चट्याङ के हो? |cloud-with-lightning| A huge spark of static electricity ~ स्थिर विद्युत्को ठुलो झिल्को | Burning gas ~ बल्ने ग्यास | A falling star ~ खस्ने तारा
What protects a tall building from lightning? ~ अग्लो भवनलाई चट्याङबाट के ले जोगाउँछ? |office-building| Lightning conductor ~ तडित चालक | Glass windows ~ काँचका झ्याल | Red paint ~ रातो रङ
Where is safest in a thunderstorm? ~ चट्याङ पर्दा सबैभन्दा सुरक्षित ठाउँ कुन हो? |cloud-with-lightning-and-rain| Inside a house ~ घरभित्र | Under a lone tree ~ एक्लो रूखमुनि | On a hill ~ डाँडामा
Why do you hear crackles taking off a wool sweater? ~ ऊनी स्वेटर फुकाल्दा पटपट किन सुनिन्छ? || Small static sparks ~ साना स्थिर झिल्का | Wool breaks ~ ऊन भाँचिन्छ | Air freezes ~ हावा जम्छ
Static electricity shows best when the air is... ~ स्थिर विद्युत् कस्तो मौसममा राम्रो देखिन्छ? || Dry ~ सुक्खा | Very wet ~ धेरै ओसिलो | Foggy ~ कुहिरो
Which tool shows if a thing is charged? ~ वस्तु चार्ज भएको छ कि छैन कुनले देखाउँछ? || Electroscope ~ इलेक्ट्रोस्कोप | Telescope ~ टेलिस्कोप | Thermometer ~ थर्मोमिटर
Why is lightning seen before thunder is heard? ~ चट्याङ पहिले देखिन्छ, पछि सुनिन्छ। किन? |cloud-with-lightning| Light is faster than sound ~ प्रकाश ध्वनिभन्दा छिटो | Thunder starts later ~ गर्जन पछि सुरु हुन्छ | Ears are slow ~ कान ढिला हुन्छन्`}),
wk('Current electricity ~ धारा विद्युत्','Series: one path. Parallel: many paths. ~ श्रेणीक्रम: एउटै बाटो। समानान्तर: धेरै बाटा।','battery',{m:[
 ()=>{const k=R(2,6);return n([`${k} cells of 1.5 V are joined in a line. What is the total voltage?`,`1.5 V का ${k} सेल श्रेणीमा जोडियो। जम्मा भोल्टेज कति?`],1.5*k,[1.5,3],[`1.5 × ${k} = ${1.5*k}`],'battery',x=>`${x} V`)},
 pairs([['Voltmeter','भोल्टमिटर',['Voltage','भोल्टेज']],['Ammeter','एमिटर',['Current','विद्युत् धारा']],['Thermometer','थर्मोमिटर',['Temperature','तापक्रम']]],a=>`${a}: what does it measure?`,a=>`${a}ले के नाप्छ?`)],s:`
Which one lets current pass? ~ विद्युत् सुचालक कुन हो? | Copper ~ तामा, Aluminium ~ आल्मुनियम, Salt water ~ नुनपानी | It is a conductor. ~ यो सुचालक हो।
Which one stops current? ~ विद्युत् कुचालक कुन हो? | Rubber ~ रबर, Dry wood ~ सुकेको काठ, Plastic ~ प्लास्टिक | It is an insulator. ~ यो कुचालक हो।`,f:`
What is the unit of current? ~ विद्युत् धाराको एकाइ के हो? || Ampere ~ एम्पियर | Volt ~ भोल्ट | Watt ~ वाट
In a series circuit one bulb goes out. The others... ~ श्रेणीक्रममा एउटा चिम फ्युज भयो। अरू के हुन्छन्? |light-bulb| Go out too ~ पनि निभ्छन् | Stay on ~ बलिरहन्छन् | Get brighter ~ चम्किन्छन्
How are the lights in a house joined? ~ घरका बत्ती कसरी जोडिन्छन्? |house| In parallel ~ समानान्तर | In series ~ श्रेणीमा | Not at all ~ जोडिँदैनन्
Which part melts to save the circuit? ~ परिपथ जोगाउन पग्लने भाग कुन हो? || Fuse ~ फ्युज | Switch ~ स्विच | Bulb ~ चिम
A simple cell uses zinc, copper and... ~ सरल सेलमा जिङ्क, तामा र के हुन्छ? || Dilute acid ~ पातलो अम्ल | Milk powder ~ धुलो दुध | Sand ~ बालुवा
Which circuit symbol part breaks the path? ~ परिपथ खोल्ने र बन्द गर्ने भाग कुन हो? || Switch ~ स्विच | Cell ~ सेल | Wire ~ तार
What do you do if someone gets a shock? ~ कसैलाई करेन्ट लागे पहिले के गर्ने? |high-voltage| Turn off the main switch ~ मेन स्विच बन्द गर्ने | Pull them by hand ~ हातले तान्ने | Pour water ~ पानी हाल्ने`}),
wk('Density, sinking and floating ~ घनत्व, डुब्नु र तैरनु','Density = mass ÷ volume. Less than 1 g/cm³ floats on water. ~ घनत्व = पिण्ड ÷ आयतन। 1 g/cm³ भन्दा कम भए तैरिन्छ।','sailboat',{m:[
 ()=>{const d=R(2,11),v=R(2,20);return n([`Mass ${d*v} g, volume ${v} cm³. What is the density?`,`पिण्ड ${d*v} g, आयतन ${v} cm³। घनत्व कति?`],d,[1,2],[`${d*v} ÷ ${v} = ${d}`],'rock',x=>`${x} g/cm³`)},
 ()=>{const d=R(2,11),v=R(2,20);return n([`Density ${d} g/cm³, volume ${v} cm³. What is the mass?`,`घनत्व ${d} g/cm³, आयतन ${v} cm³। पिण्ड कति?`],d*v,[d,v],[`${d} × ${v} = ${d*v}`],null,x=>`${x} g`)},
 ()=>{const a=R(20,60),b=a+R(5,30);return n([`Water rises from ${a} to ${b} cm³ when a stone goes in. What is its volume?`,`ढुङ्गा हाल्दा पानी ${a} बाट ${b} cm³ पुग्यो। ढुङ्गाको आयतन कति?`],b-a,[5,1],[`${b} − ${a} = ${b-a}`],'rock',x=>`${x} cm³`)}],s:`
Which one floats on water? ~ पानीमा तैरिने कुन हो? | Ice ~ बरफ, Cork ~ कर्क, Dry wood ~ सुकेको काठ, Oil ~ तेल | It is less dense than water. ~ यो पानीभन्दा कम घनत्वको हुन्छ।
Which one sinks in water? ~ पानीमा डुब्ने कुन हो? | Iron nail ~ फलामको किला, Stone ~ ढुङ्गा, Coin ~ सिक्का, Glass marble ~ काँचको गुच्चा | It is denser than water. ~ यो पानीभन्दा बढी घनत्वको हुन्छ।`,f:`
Relative density compares a thing with... ~ सापेक्षिक घनत्वले केसँग दाँज्छ? || Water ~ पानी | Gold ~ सुन | Air pressure ~ वायुचाप
Relative density has... ~ सापेक्षिक घनत्वको एकाइ के हो? || No unit ~ एकाइ हुँदैन | g/cm³ | N
Why does an iron ship float? ~ फलामको जहाज किन तैरिन्छ? |ship| It is hollow and full of air ~ खोक्रो र हावा भरिएको हुन्छ | Iron is light ~ फलाम हलुका हुन्छ | Water is thick ~ पानी बाक्लो हुन्छ
It is easier to float in... ~ कहाँ तैरिन सजिलो हुन्छ? || Salty sea water ~ नुनिलो समुद्रमा | Fresh pond water ~ पोखरीको पानीमा | Both the same ~ दुवै उस्तै`}),
wk('Atoms, elements and changes ~ परमाणु, तत्त्व र परिवर्तन','Protons and neutrons in the centre, electrons around. ~ बिचमा प्रोटोन र न्युट्रोन, वरिपरि इलेक्ट्रोन।','atom-symbol',{m:[
 pairs([['Hydrogen','हाइड्रोजन',['H','H']],['Oxygen','अक्सिजन',['O','O']],['Carbon','कार्बन',['C','C']],['Sodium','सोडियम',['Na','Na']],['Iron','फलाम',['Fe','Fe']],['Gold','सुन',['Au','Au']],['Silver','चाँदी',['Ag','Ag']],['Calcium','क्याल्सियम',['Ca','Ca']],['Copper','तामा',['Cu','Cu']]],a=>`What is the symbol of ${a.toLowerCase()}?`,a=>`${a}को सङ्केत के हो?`),
 ()=>{const p=R(3,20);return n([`A neutral atom has ${p} protons. How many electrons?`,`तटस्थ परमाणुमा ${p} प्रोटोन छन्। इलेक्ट्रोन कति?`],p,[1,2],[['Protons and electrons are equal in number.','प्रोटोन र इलेक्ट्रोन बराबर हुन्छन्।']],'atom-symbol')}],s:`
Which one is a compound? ~ यौगिक कुन हो? | Water ~ पानी, Common salt ~ नुन, Carbon dioxide ~ कार्बन डाइअक्साइड | Two or more elements are joined. ~ दुई वा बढी तत्त्व जोडिएका छन्।
Which one is an element? ~ तत्त्व कुन हो? | Iron ~ फलाम, Oxygen ~ अक्सिजन, Gold ~ सुन | It has only one kind of atom. ~ यसमा एकै किसिमको परमाणु हुन्छ।`,f:`
Which particle has a negative charge? ~ ऋणात्मक चार्ज भएको कण कुन हो? |atom-symbol| Electron ~ इलेक्ट्रोन | Proton ~ प्रोटोन | Neutron ~ न्युट्रोन
Which particle has no charge? ~ चार्ज नभएको कण कुन हो? |atom-symbol| Neutron ~ न्युट्रोन | Electron ~ इलेक्ट्रोन | Proton ~ प्रोटोन
What is the formula of water? ~ पानीको अणुसूत्र के हो? |droplet| H₂O | CO₂ | O₂
Which change is a chemical change? ~ रासायनिक परिवर्तन कुन हो? |fire| Paper burning ~ कागज बल्नु | Ice melting ~ बरफ पग्लनु | Glass breaking ~ काँच फुट्नु
Which change is a physical change? ~ भौतिक परिवर्तन कुन हो? |ice| Water freezing ~ पानी जम्नु | Milk turning sour ~ दुध फाट्नु | Iron rusting ~ फलाममा खिया लाग्नु`}),
wk('Acids, bases and salts ~ अम्ल, क्षार र लवण','Acid turns blue litmus red. Base turns red litmus blue. ~ अम्लले नीलो लिटमस रातो, क्षारले रातो लिटमस नीलो बनाउँछ।','lemon',{s:`
Which one is an acid? ~ अम्ल कुन हो? | Lemon juice ~ कागतीको रस, Vinegar ~ सिर्का, Curd ~ दही | It tastes sour. ~ यो अमिलो हुन्छ।
Which one is a base? ~ क्षार कुन हो? | Soap water ~ साबुनपानी, Lime water ~ चुनपानी, Baking soda ~ खाने सोडा | It feels slippery. ~ यो चिप्लो हुन्छ।
Which one is a salt in chemistry? ~ रसायनमा लवण कुन हो? | Sodium chloride ~ सोडियम क्लोराइड, Copper sulphate ~ कपर सल्फेट | It is made when an acid meets a base. ~ अम्ल र क्षार मिल्दा यो बन्छ।`,f:`
Blue litmus turns red in... ~ नीलो लिटमस केमा रातो हुन्छ? |lemon| Acid ~ अम्ल | Base ~ क्षार | Pure water ~ शुद्ध पानी
Red litmus turns blue in... ~ रातो लिटमस केमा नीलो हुन्छ? |soap| Base ~ क्षार | Acid ~ अम्ल | Sugar water ~ चिनीपानी
Acid + base gives... ~ अम्ल + क्षार = के बन्छ? || Salt and water ~ लवण र पानी | Oil ~ तेल | Iron ~ फलाम
This reaction is called... ~ अम्ल र क्षारको यो प्रतिक्रियालाई के भनिन्छ? || Neutralisation ~ निराकरण | Evaporation ~ वाष्पीकरण | Rusting ~ खिया लाग्नु
What pH is neutral? ~ तटस्थ पदार्थको pH कति हुन्छ? || 7 | 1 | 14
Which one makes a natural indicator? ~ प्राकृतिक सूचक केबाट बन्छ? |hibiscus| Hibiscus and turmeric ~ घन्टी फूल र बेसार | Sand ~ बालुवा | Glass ~ काँच
Turmeric turns ___ in soap water. ~ बेसार साबुनपानीमा कस्तो हुन्छ? || Red-brown ~ रातो खैरो | Blue ~ नीलो | White ~ सेतो
An ant sting is acidic. What can ease it? ~ कमिलाको टोकाइ अम्लीय हुन्छ। के लगाउँदा कम हुन्छ? |ant| Baking soda paste ~ खाने सोडाको लेदो | Lemon juice ~ कागतीको रस | Vinegar ~ सिर्का
Which acid is in lemon? ~ कागतीमा कुन अम्ल हुन्छ? |lemon| Citric acid ~ साइट्रिक अम्ल | Hydrochloric acid ~ हाइड्रोक्लोरिक अम्ल | Sulphuric acid ~ सल्फ्युरिक अम्ल
Farmers add lime to soil that is too... ~ किसानले कस्तो माटोमा चुन हाल्छन्? |seedling| Acidic ~ अम्लीय | Basic ~ क्षारीय | Dry ~ सुक्खा`}),
wk('Metals and non-metals ~ धातु र अधातु','Match the use to the property. ~ गुण हेरेर उपयोग मिलाऊ।','gear',{m:[pairs([['Copper','तामा',['Electric wires','बिजुलीका तार']],['Aluminium','आल्मुनियम',['Aeroplanes and foil','हवाईजहाज र फोइल']],['Gold','सुन',['Jewellery','गहना']],['Iron','फलाम',['Bridges and rods','पुल र डन्डी']],['Mercury','पारो',['Thermometers','थर्मोमिटर']],['Zinc','जस्ता',['Coating roofs against rust','खियाबाट जोगाउने लेप']]],a=>`Where is ${a.toLowerCase()} used?`,a=>`${a} कहाँ प्रयोग हुन्छ?`),pairs([['Carbon (graphite)','कार्बन (ग्राफाइट)',['Pencil lead','पेन्सिलको लिड']],['Sulphur','गन्धक',['Matches and medicine','सलाई र औषधी']],['Chlorine','क्लोरिन',['Killing germs in water','पानीका जीवाणु मार्न']],['Iodine','आयोडिन',['Healthy thyroid','थाइराइड स्वस्थ राख्न']],['Nitrogen','नाइट्रोजन',['Fertiliser','मल']]],a=>`${a}: where is it used?`,a=>`${a} केमा प्रयोग हुन्छ?`)],f:`
Which metal is liquid at room temperature? ~ कोठाको तापक्रममा तरल हुने धातु कुन हो? |thermometer| Mercury ~ पारो | Iron ~ फलाम | Silver ~ चाँदी
Being beaten into thin sheets is... ~ पिटेर पाता बनाउन सकिने गुण के हो? |hammer| Malleability ~ पातायोग्यता | Ductility ~ तन्यता | Density ~ घनत्व
Being pulled into wires is... ~ तानेर तार बनाउन सकिने गुण के हो? || Ductility ~ तन्यता | Malleability ~ पातायोग्यता | Hardness ~ कडापन
Iron rusts when it meets... ~ फलाममा खिया केले लाग्छ? || Air and water ~ हावा र पानी | Oil ~ तेल | Paint ~ रङ
Which non-metal lets electricity pass? ~ विद्युत् चल्ने अधातु कुन हो? |pencil| Graphite ~ ग्राफाइट | Sulphur ~ गन्धक | Phosphorus ~ फस्फोरस
Brass is a mix of copper and... ~ पित्तल तामा र केको मिश्रण हो? || Zinc ~ जस्ता | Sulphur ~ गन्धक | Carbon ~ कार्बन
Which is the hardest natural thing? ~ सबैभन्दा कडा प्राकृतिक वस्तु कुन हो? |gem-stone| Diamond ~ हीरा | Gold ~ सुन | Chalk ~ चक`}),
wk('Rocks ~ चट्टान','Igneous from fire, sedimentary from layers, metamorphic from change. ~ आग्नेय, पत्रे र परिवर्तित।','rock',{s:`
Which one is an igneous rock? ~ आग्नेय चट्टान कुन हो? | Granite ~ ग्रेनाइट, Basalt ~ बेसाल्ट, Pumice ~ प्युमिस | It formed from cooled magma. ~ यो सेलाएको म्याग्माबाट बन्छ।
Which one is a sedimentary rock? ~ पत्रे चट्टान कुन हो? | Limestone ~ चुनढुङ्गा, Sandstone ~ बलौटे ढुङ्गा, Shale ~ सेल | It formed from pressed layers. ~ यो थिचिएका पत्रबाट बन्छ।
Which one is a metamorphic rock? ~ परिवर्तित चट्टान कुन हो? | Marble ~ सङ्गमरमर, Slate ~ स्लेट, Gneiss ~ नाइस | Heat and pressure changed it. ~ ताप र चापले यसलाई बदलेको हो।`,f:`
Limestone changes into... ~ चुनढुङ्गा बदलिएर के बन्छ? || Marble ~ सङ्गमरमर | Granite ~ ग्रेनाइट | Coal ~ कोइला
Shale changes into... ~ सेल बदलिएर के बन्छ? || Slate ~ स्लेट | Basalt ~ बेसाल्ट | Pumice ~ प्युमिस
Fossils are found mostly in... ~ जीवाश्म प्रायः कुन चट्टानमा पाइन्छ? |bone| Sedimentary rock ~ पत्रे चट्टान | Igneous rock ~ आग्नेय चट्टान | Lava ~ लाभा
Melted rock under the ground is... ~ जमिनमुनिको पग्लेको चट्टान के हो? |volcano| Magma ~ म्याग्मा | Lava ~ लाभा | Mud ~ हिलो
Melted rock on the surface is... ~ सतहमा आएको पग्लेको चट्टान के हो? |volcano| Lava ~ लाभा | Magma ~ म्याग्मा | Sand ~ बालुवा
Which rock floats on water? ~ पानीमा तैरिने चट्टान कुन हो? || Pumice ~ प्युमिस | Granite ~ ग्रेनाइट | Marble ~ सङ्गमरमर
Which rock is used to make cement? ~ सिमेन्ट बनाउन कुन चट्टान चाहिन्छ? |factory| Limestone ~ चुनढुङ्गा | Slate ~ स्लेट | Basalt ~ बेसाल्ट
Rocks breaking down slowly into soil is... ~ चट्टान बिस्तारै टुक्रिएर माटो बन्नु के हो? || Weathering ~ विखण्डन | Freezing ~ जम्नु | Reflection ~ परावर्तन
Rocks turning from one kind into another is the... ~ चट्टान एक किसिमबाट अर्कोमा बदलिँदै जानु के हो? || Rock cycle ~ चट्टान चक्र | Water cycle ~ जलचक्र | Life cycle ~ जीवनचक्र`}),
wk('Solar system, Moon and eclipses ~ सौर्यमण्डल, चन्द्रमा र ग्रहण','Solar eclipse: Moon in the middle. Lunar: Earth in the middle. ~ सूर्यग्रहण: बिचमा चन्द्रमा। चन्द्रग्रहण: बिचमा पृथ्वी।','full-moon',{f:`
Which one lies in the middle in a solar eclipse? ~ सूर्यग्रहणमा बिचमा के पर्छ? |new-moon| The Moon ~ चन्द्रमा | The Earth ~ पृथ्वी | The Sun ~ सूर्य
Which one lies in the middle in a lunar eclipse? ~ चन्द्रग्रहणमा बिचमा के पर्छ? |full-moon| The Earth ~ पृथ्वी | The Moon ~ चन्द्रमा | Mars ~ मङ्गल
A solar eclipse can happen only at... ~ सूर्यग्रहण कहिले मात्र लाग्छ? |new-moon| New moon ~ औँसीमा | Full moon ~ पूर्णिमामा | Any day ~ जुनसुकै दिन
A lunar eclipse can happen only at... ~ चन्द्रग्रहण कहिले मात्र लाग्छ? |full-moon| Full moon ~ पूर्णिमामा | New moon ~ औँसीमा | Noon ~ मध्याह्नमा
The Moon goes once round the Earth in about... ~ चन्द्रमाले पृथ्वीलाई एक फन्को मार्न करिब कति लाग्छ? || 27.3 days ~ 27.3 दिन | 365 days ~ 365 दिन | 7 days ~ 7 दिन
From one full moon to the next is about... ~ एक पूर्णिमादेखि अर्को पूर्णिमासम्म करिब कति दिन? |calendar| 29.5 days ~ 29.5 दिन | 12 days ~ 12 दिन | 60 days ~ 60 दिन
Which month is 27.3 days, measured by the stars? ~ ताराको आधारमा 27.3 दिनको महिनालाई के भनिन्छ? || Sidereal month ~ नाक्षत्र महिना | Synodic month ~ संयुति महिना | Leap month ~ अधिक मास
Which month is 29.5 days, measured by the phases? ~ कलाको आधारमा 29.5 दिनको महिनालाई के भनिन्छ? || Synodic month ~ संयुति महिना | Sidereal month ~ नाक्षत्र महिना | School month ~ शैक्षिक महिना
The bright part growing each night is... ~ चन्द्रमाको उज्यालो भाग बढ्दै जाने समय कुन हो? |crescent-moon| Waxing (bright half) ~ शुक्ल पक्ष | Waning (dark half) ~ कृष्ण पक्ष | Eclipse ~ ग्रहण
Which planet is the largest? ~ सबैभन्दा ठुलो ग्रह कुन हो? || Jupiter ~ बृहस्पति | Mercury ~ बुध | Mars ~ मङ्गल
Which planet is the hottest? ~ सबैभन्दा तातो ग्रह कुन हो? || Venus ~ शुक्र | Mercury ~ बुध | Neptune ~ वरुण
Asteroids lie mostly between Mars and... ~ क्षुद्रग्रह प्रायः मङ्गल र कुन ग्रहबिच छन्? || Jupiter ~ बृहस्पति | Venus ~ शुक्र | Earth ~ पृथ्वी
How can you watch a solar eclipse safely? ~ सूर्यग्रहण सुरक्षित कसरी हेर्ने? |sun| Eclipse glasses or a pinhole ~ ग्रहण चस्मा वा सियो प्वाल विधि | Bare eyes ~ नाङ्गो आँखाले | A telescope only ~ टेलिस्कोपले मात्र
The darkest part of the shadow is the... ~ छायाको सबैभन्दा गाढा भाग के हो? || Umbra ~ प्रच्छाया | Penumbra ~ उपच्छाया | Corona ~ कोरोना`})
];
}
