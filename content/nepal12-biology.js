/* NEPAL CLASS 12 BIOLOGY, a whole school year: 32 weeks, five lessons in every week.
   Follows the botany and zoology units of the government biology curriculum for Class 12. Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(112,'biology'), {R,pick,shuf,num,how} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:h});
const n = (t,a,steps,h,pic,f) => how(num(t,a,steps,pic,f),h);
/* pairs [English, Nepali, [answer, answer in Nepali]] asked one way */
const pairs = (L,e,k,pic) => () => { const [a,x,y] = shuf(L); return q([e(a[0]),k(a[1])],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };

/* names and a line of meaning, asked both ways */
const what = (L,pic) => () => { const [a,x,y] = shuf(L); return R(0,1) ? q([`${a[0]} means...`,`${a[1]} भनेको के हो?`],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) : q([`Which one is this? ${a[2][0]}.`,`यो कुन हो? ${a[2][1]}।`],[a[0],a[1]],[[x[0],x[1]],[y[0],y[1]]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };
/* first two wrong answers that differ */
const c = (t,a,w,h,pic) => { const s = new Set([String(a)]); return q(t,a,w.filter(x => !s.has(String(x)) && s.add(String(x))).slice(0,2),h,pic) };

const neg = x => x < 0 ? `−${-x}` : `${x}`;
const J2 = x => [`${x} J`,`${x} जुल`];

/* the same thing asked the other way: which name goes with this answer */
const back2 = (L,e,k,pic) => () => { const [a,x,y] = shuf(L); return q([e(a[2][0]),k(a[2][1])],[a[0],a[1]],[[x[0],x[1]],[y[0],y[1]]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };

const pct = x => `${x}%`;
/* steps in order: which comes first */
const first = (L,e,k,pic) => () => { const i = L.map((_,j) => j).sort(() => Math.random()-.5).slice(0,3).sort((a,b) => a-b); return q([e,k],L[i[0]],[L[i[1]],L[i[2]]],[[i.map(j => L[j][0]).join(' → '),i.map(j => L[j][1]).join(' → ')]],pic) };
const nxt = (L,e,k,pic) => () => { const i = R(0,L.length-2), o = shuf(L.filter((_,j) => j !== i && j !== i+1)); return q([e(L[i][0]),k(L[i][1])],L[i+1],[o[0],o[1]],[[`${L[i][0]} → ${L[i+1][0]}`,`${L[i][1]} → ${L[i+1][1]}`]],pic) };
COURSE[112].biology = [
/* ---- first term: plants ---- */
wk('Plant tissues ~ बिरुवाका तन्तु','Meristems divide. Permanent tissues have a fixed job. ~ विभज्योतकी तन्तु विभाजन हुन्छ। स्थायी तन्तुको काम तोकिएको हुन्छ।','seedling',{m:[
 what([['Parenchyma','प्यारेन्काइमा',['Thin walls, stores food','पातलो भित्ता, खाना जम्मा गर्ने']],['Collenchyma','कोलेन्काइमा',['Thick corners, bends easily','कुना बाक्लो, लचिलो']],['Sclerenchyma','स्क्लेरेन्काइमा',['Dead cells with woody walls','काठे भित्ता भएका मृत कोष']],['Xylem','जाइलम',['Carries water up','पानी माथि लैजाने']],['Phloem','फ्लोयम',['Carries food','खाना लैजाने']]],'seedling'),
 pairs([['At the tip of a root','जराको टुप्पोमा',['Apical meristem','शीर्ष विभज्योतक']],['In the side, making it thicker','छेउमा, मोटो बनाउने',['Lateral meristem','पार्श्व विभज्योतक']],['At the base of a grass leaf','घाँसको पातको फेदमा',['Intercalary meristem','अन्तर्वेशी विभज्योतक']]],e=>`${e}: which meristem?`,k=>`${k}: कुन विभज्योतक?`,'seedling')],s:`
Which cells belong to xylem? ~ जाइलमका कोष कुन हुन्? | Vessels ~ भेसल, Tracheids ~ ट्र्याकिड, Xylem fibres ~ जाइलम रेसा | They carry water or give strength. ~ यिनले पानी लैजान्छन् वा बल दिन्छन्।
Which cells belong to phloem? ~ फ्लोयमका कोष कुन हुन्? | Sieve tubes ~ चाल्नी नली, Companion cells ~ सहकोष, Phloem fibres ~ फ्लोयम रेसा | They help carry food. ~ यिनले खाना लैजान मद्दत गर्छन्।`,f:`
Which part of xylem is alive? ~ जाइलमको जीवित भाग कुन हो? || Xylem parenchyma ~ जाइलम प्यारेन्काइमा | Vessels ~ भेसल | Tracheids ~ ट्र्याकिड
What does a sieve tube lack when it is grown? ~ पाको चाल्नी नलीमा के हुँदैन? || A nucleus ~ न्युक्लियस | A wall ~ भित्ता | Food ~ खाना
The gritty feel of a pear comes from... ~ नास्पातीको दानेदार गुदी के ले हुन्छ? |pear| Stone cells ~ प्रस्तर कोष | Sand ~ बालुवा | Salt ~ नुन
Jute rope is made from... ~ जुटको डोरी के बाट बन्छ? |knot| Fibres of the stem ~ डाँठका रेसा | Leaf hairs ~ पातका रौँ | Root caps ~ जराका टोपी`}),
wk('Inside root, stem and leaf ~ जरा, डाँठ र पातको भित्री बनावट','Dicot stem: bundles in a ring. Monocot stem: scattered. ~ द्विदल डाँठ: मुठा घेरामा। एकदल: छरिएका।','leafy-green',{s:`
Which one belongs to a dicot stem? ~ द्विदल डाँठको विशेषता कुन हो? | Bundles in a ring ~ घेरामा मुठा, Cambium between xylem and phloem ~ जाइलम र फ्लोयमबिच क्याम्बियम, A clear pith ~ प्रस्ट गुदी | It can grow thicker. ~ यो मोटाउन सक्छ।
Which one belongs to a monocot stem? ~ एकदल डाँठको विशेषता कुन हो? | Scattered bundles ~ छरिएका मुठा, No cambium ~ क्याम्बियम नहुने, Bundle sheath of strong cells ~ मुठा वरिपरि कडा आवरण | Maize is a good example. ~ मकै राम्रो उदाहरण हो।`,m:[
 pairs([['Dicot root','द्विदल जरा',['2 to 4 xylem groups','2 देखि 4 जाइलम समूह']],['Monocot root','एकदल जरा',['Many xylem groups and a big pith','धेरै जाइलम समूह र ठुलो गुदी']],['Dicot leaf','द्विदल पात',['Two layers: palisade and spongy','दुई तह: प्यालिसेड र स्पन्जी']],['Monocot leaf','एकदल पात',['Mesophyll all alike','एकै खाले मेसोफिल']]],e=>`${e}: what do you see inside?`,k=>`${k}: भित्र के देखिन्छ?`,'microscope'),
 first([['Epidermis','बाहिरी छाला'],['Cortex','कर्टेक्स'],['Endodermis','इन्डोडर्मिस'],['Pericycle','पेरिसाइकल'],['Xylem','जाइलम']],'Going in from outside a root, which do you meet first?','जराको बाहिरबाट भित्र जाँदा पहिले के भेटिन्छ?','microscope'),
 ()=>{const k=R(5,60);return n([`Each year adds one ring. A trunk has ${k} rings. How old is the tree?`,`हरेक वर्ष एक घेरा थपिन्छ। काण्डमा ${k} घेरा छन्। रुख कति वर्षको?`],k,[1,5,10],[['One ring, one year.','एक घेरा, एक वर्ष।']],'wood',x=>[`${x} years`,`${x} वर्ष`])}],f:`
The waxy strip in the endodermis is the... ~ इन्डोडर्मिसको मैनजस्तो पट्टी के हो? || Casparian strip ~ क्यास्पेरियन पट्टी | Sieve plate ~ चाल्नी पाता | Root hair ~ जराको रौँ
Where do side roots start? ~ हाँगा जरा कहाँबाट निस्कन्छ? || Pericycle ~ पेरिसाइकल | Pith ~ गुदी | Epidermis ~ बाहिरी छाला
What makes a trunk thicker every year? ~ हरेक वर्ष काण्ड मोटो बनाउने के हो? |wood| Cambium ~ क्याम्बियम | Cuticle ~ क्युटिकल | Stomata ~ स्टोमाटा
Dark, hard wood in the middle of a trunk is... ~ काण्डको बिचको गाढा, कडा काठ कुन हो? |wood| Heartwood ~ सारिल काठ | Sapwood ~ रसकाठ | Cork ~ कर्क
Spring wood has vessels that are... ~ वसन्तमा बन्ने काठका भेसल कस्ता हुन्छन्? |cherry-blossom| Wide ~ फराकिला | Narrow ~ साँघुरा | Solid ~ ठोस
Cells that open and shut a stoma are... ~ स्टोमाटा खोल्ने बन्द गर्ने कोष कुन हुन्? |leafy-green| Guard cells ~ रक्षक कोष | Stone cells ~ प्रस्तर कोष | Root caps ~ जराका टोपी`}),
wk('Water relations ~ पानीसँगको सम्बन्ध','Water moves to the more negative water potential. ~ पानी बढी ऋणात्मक जल विभवतिर जान्छ।','droplet',{m:[
 ()=>{const a=-R(1,5),b=-R(6,12);return c([`Cell A has water potential ${neg(a)} bar, cell B ${neg(b)} bar. Which way does water go?`,`कोष A को जल विभव ${neg(a)}, B को ${neg(b)} छ। पानी कता जान्छ?`],['A to B','A बाट B'],[['B to A','B बाट A'],['No movement','कतै जाँदैन']],[[`${neg(b)} is lower than ${neg(a)}.`,`${neg(b)} त्यो ${neg(a)} भन्दा कम हो।`]],'droplet')},
 ()=>{const s=-R(5,14),p=R(1,4);return n([`Solute potential ${neg(s)} bar, pressure +${p} bar. What is the water potential?`,`विलेय विभव ${neg(s)}, दाब विभव +${p}। जल विभव कति?`],s+p,[1,2,p],[`${neg(s)} + ${p} = ${neg(s+p)}`],'droplet',x=>[`${neg(x)} bar`,`${neg(x)} बार`])},
 what([['Osmosis','ओस्मोसिस',['Water crosses a half-letting skin','अर्धपारगम्य झिल्लीबाट पानी सर्नु']],['Diffusion','विसरण',['Particles spread out','कणहरू फैलिनु']],['Plasmolysis','प्लाज्मोलाइसिस',['A cell shrinks in salty water','नुनपानीमा कोष खुम्चिनु']],['Imbibition','इम्बिबिसन',['Dry seeds soak up water','सुकेका दानाले पानी सोस्नु']],['Guttation','गटेसन',['Drops at leaf tips at dawn','बिहान पातको टुप्पोमा थोपा']]],'droplet')],s:`
What makes plants lose water faster? ~ बिरुवाबाट पानी छिटो उड्ने कहिले हो? | Hot air ~ तातो हावा, Dry air ~ सुक्खा हावा, Wind ~ बतास, Bright light ~ चर्को प्रकाश | Vapour leaves the stomata faster. ~ स्टोमाटाबाट बाफ छिटो निस्कन्छ।
What slows water loss? ~ पानी उड्न ढिलो पार्ने कुन हो? | Damp air ~ ओसिलो हावा, Darkness ~ अँध्यारो, Thick waxy skin ~ बाक्लो मैनदार छाला | Less vapour gets out. ~ कम बाफ निस्कन्छ।`,f:`
Which theory explains how water climbs tall trees? ~ अग्ला रुखमा पानी चढ्ने कुरा कुन सिद्धान्तले बताउँछ? |evergreen-tree| Pull and cohesion ~ वाष्पोत्सर्जन तान र संसक्ति | Plate tectonics ~ प्लेट सिद्धान्त | Big bang ~ बिग ब्याङ
Which ion opens the guard cells? ~ रक्षक कोष खोल्न कुन आयनले मद्दत गर्छ? || K⁺ | Pb²⁺ | F⁻
A cell in pure water becomes... ~ शुद्ध पानीमा राखेको कोष कस्तो हुन्छ? |balloon| Firm (turgid) ~ टन्न फुलेको | Shrunken ~ खुम्चिएको | Empty ~ रित्तो
Food moves in phloem mostly as... ~ फ्लोयममा खाना प्रायः के का रूपमा जान्छ? || Sucrose ~ सुक्रोज | Starch ~ स्टार्च | Fat ~ बोसो`}),
wk('Photosynthesis ~ प्रकाश संश्लेषण','Light part makes ATP, NADPH and O₂. Dark part makes sugar. ~ प्रकाश चरणले ATP, NADPH, O₂ बनाउँछ। अँध्यारो चरणले चिनी।','sun',{s:`
What happens in the light reaction? ~ प्रकाश प्रतिक्रियामा के हुन्छ? | Water splits ~ पानी टुक्रिन्छ, O₂ comes out ~ O₂ निस्कन्छ, ATP and NADPH form ~ ATP र NADPH बन्छ | It takes place in the grana. ~ यो ग्रानामा हुन्छ।
What happens in the Calvin cycle? ~ क्याल्भिन चक्रमा के हुन्छ? | CO₂ is fixed ~ CO₂ स्थिर हुन्छ, ATP is used ~ ATP खर्च हुन्छ, Sugar is made ~ चिनी बन्छ | It takes place in the stroma. ~ यो स्ट्रोमामा हुन्छ।
Which one is a C₄ plant? ~ C₄ बिरुवा कुन हो? | Maize ~ मकै, Sugar cane ~ उखु, Sorghum ~ जुनेलो | It works well in heat and strong light. ~ गर्मी र चर्को घाममा राम्रो काम गर्छ।
Which one is a C₃ plant? ~ C₃ बिरुवा कुन हो? | Rice ~ धान, Wheat ~ गहुँ, Potato ~ आलु, Soybean ~ भटमास | Its first product has 3 carbons. ~ पहिलो उत्पादनमा 3 कार्बन हुन्छ।`,m:[
 ()=>{const k=R(1,6);return n([`One turn of the Calvin cycle uses 3 ATP. How many for ${k} CO₂?`,`क्याल्भिन चक्रको एक फेरोमा 3 ATP लाग्छ। ${k} CO₂ लाई कति?`],3*k,[1,2,3],[`3 × ${k} = ${3*k}`],'battery')},
 ()=>{const k=R(1,6);return n([`Each CO₂ needs 2 NADPH. How many for ${k} CO₂?`,`हरेक CO₂ लाई 2 NADPH चाहिन्छ। ${k} CO₂ लाई कति?`],2*k,[1,2,3],[`2 × ${k} = ${2*k}`],'battery')},
 pairs([['C₃ plants','C₃ बिरुवा',['PGA, 3 carbons','PGA, 3 कार्बन']],['C₄ plants','C₄ बिरुवा',['Oxaloacetate, 4 carbons','अक्जालोएसिटेट, 4 कार्बन']],['CAM plants, at night','CAM बिरुवा, राति',['An acid kept in the vacuole','भ्याकुओलमा राखिने अम्ल']]],e=>`${e}: what is made first from CO₂?`,k=>`${k}: CO₂ बाट पहिले के बन्छ?`,'leafy-green')],f:`
The oxygen we breathe comes from splitting... ~ हामीले फेर्ने अक्सिजन के टुक्रिँदा आउँछ? |dashing-away| H₂O | CO₂ | Sugar ~ चिनी
Which light do green leaves use least? ~ हरियो पातले सबैभन्दा कम प्रयोग गर्ने प्रकाश कुन हो? |rainbow| Green ~ हरियो | Red ~ रातो | Blue ~ नीलो
Photorespiration happens when RuBisCO takes... ~ फोटोरेस्पिरेसन रुबिस्कोले के लिँदा हुन्छ? || O₂ instead of CO₂ ~ CO₂ को सट्टा O₂ | N₂ | Water ~ पानी
A cactus opens its stomata... ~ सिउँडीले स्टोमाटा कहिले खोल्छ? |cactus| At night ~ राति | At noon ~ मध्याह्नमा | Never ~ कहिल्यै होइन`}),
wk('Respiration ~ श्वासप्रश्वास (कोषीय)','Glycolysis → Krebs cycle → electron chain. ~ ग्लाइकोलाइसिस → क्रेब्स चक्र → इलेक्ट्रोन शृङ्खला।','battery',{m:[
 pairs([['Glycolysis','ग्लाइकोलाइसिस',['Cytoplasm','साइटोप्लाज्म']],['The Krebs cycle','क्रेब्स चक्र',['Matrix of the mitochondrion','माइटोकोन्ड्रियाको म्याट्रिक्स']],['The electron chain','इलेक्ट्रोन शृङ्खला',['Inner skin of the mitochondrion','माइटोकोन्ड्रियाको भित्री झिल्ली']]],e=>`Where does ${e[0].toLowerCase()+e.slice(1)} take place?`,k=>`${k} कहाँ हुन्छ?`,'microscope'),
 ()=>{const k=R(1,9);return n([`Glycolysis nets 2 ATP for each glucose. How many for ${k} glucose?`,`एक ग्लुकोजबाट ग्लाइकोलाइसिसले 2 ATP दिन्छ। ${k} ग्लुकोजबाट कति?`],2*k,[1,2,3],[`2 × ${k} = ${2*k}`],'battery')},
 ()=>{const k=R(1,9);return n([`One glucose gives 2 pyruvate. How many from ${k} glucose?`,`एक ग्लुकोजबाट 2 पाइरुभेट बन्छ। ${k} बाट कति?`],2*k,[1,2,3],[`2 × ${k} = ${2*k}`],'candy')},
 pairs([['Carbohydrate','कार्बोहाइड्रेट',['1','1']],['Fat','बोसो',['About 0.7','करिब 0.7']],['Protein','प्रोटिन',['About 0.9','करिब 0.9']]],e=>`What is the RQ of ${e.toLowerCase()}?`,k=>`${k} को RQ कति हुन्छ?`,'bread'),
 ()=>{const o=R(4,20),r=pick([[1,1],[.7,.7],[.9,.9]])[0],cc=+(o*10*r).toFixed(0);return q([`${cc} mL CO₂ goes out and ${o*10} mL O₂ goes in. What is the RQ?`,`${cc} मिलि CO₂ निस्कन्छ र ${o*10} मिलि O₂ जान्छ। RQ कति?`],String(r),r===1?['2','0.5']:['1','1.4'],[`${cc} ÷ ${o*10} = ${r}`],'dashing-away')}],s:`
Which one needs oxygen? ~ अक्सिजन चाहिने कुन हो? | The Krebs cycle ~ क्रेब्स चक्र, The electron chain ~ इलेक्ट्रोन शृङ्खला | Without O₂ it soon stops. ~ O₂ नभए यो रोकिन्छ।
Which one needs no oxygen? ~ अक्सिजन नचाहिने कुन हो? | Glycolysis ~ ग्लाइकोलाइसिस, Yeast making alcohol ~ मर्चाले रक्सी बनाउनु, Milk turning to curd ~ दुध दही बन्नु | It goes on without O₂. ~ यो O₂ बिना हुन्छ।`,f:`
Which coin of energy do cells use? ~ कोषले प्रयोग गर्ने ऊर्जाको मुद्रा कुन हो? |coin| ATP | DNA | RNA
Pyruvate enters the Krebs cycle as... ~ पाइरुभेट क्रेब्स चक्रमा के बनेर पस्छ? || Acetyl CoA ~ एसिटाइल COA | Ethanol ~ इथानोल | Starch ~ स्टार्च
At the end of the electron chain, oxygen becomes... ~ इलेक्ट्रोन शृङ्खलाको अन्त्यमा अक्सिजन के बन्छ? |droplet| Water ~ पानी | CO₂ | Sugar ~ चिनी`}),
wk('Plant hormones ~ बिरुवाका हर्मोन','Auxin, gibberellin and cytokinin help growth. ~ अक्सिन, जिबरेलिन र साइटोकाइनिनले वृद्धि गराउँछन्।','seedling',{m:[
 what([['Auxin','अक्सिन',['Bends the shoot to light','टुसा प्रकाशतिर बङ्ग्याउने']],['Gibberellin','जिबरेलिन',['Makes dwarf plants tall','पुड्का बिरुवा अग्लो बनाउने']],['Cytokinin','साइटोकाइनिन',['Makes cells divide','कोष विभाजन गराउने']],['Ethylene','इथिलिन',['A gas that ripens fruit','फल पकाउने ग्यास']],['Abscisic acid','एब्सिसिक अम्ल',['Shuts stomata in drought','खडेरीमा स्टोमाटा बन्द गर्ने']]],'seedling'),
 back2([['Auxin','अक्सिन',['root cuttings','कलमी जरा हाल्न']],['Gibberellin','जिबरेलिन',['get bigger seedless grapes','ठुला बियाँरहित अङ्गुर फलाउन']],['Cytokinin','साइटोकाइनिन',['keep cut leaves green longer','काटेको पात धेरै दिन हरियो राख्न']],['Ethylene','इथिलिन',['ripen green bananas','काँचो केरा पकाउन']]],e=>`Which hormone would you use to ${e}?`,k=>`${k} कुन हर्मोन चलाउने?`,'grapes')],s:`
Which hormone helps a plant grow? ~ बिरुवा बढाउने हर्मोन कुन हो? | Auxin ~ अक्सिन, Gibberellin ~ जिबरेलिन, Cytokinin ~ साइटोकाइनिन | It is a growth promoter. ~ यो वृद्धि गराउने हर्मोन हो।
Which hormone slows growth? ~ वृद्धि रोक्ने हर्मोन कुन हो? | Abscisic acid ~ एब्सिसिक अम्ल, Ethylene ~ इथिलिन | It is a growth inhibitor. ~ यो वृद्धि घटाउने हर्मोन हो।`,f:`
Auxin was found by studying the tips of... ~ अक्सिन केको टुप्पोको अध्ययनबाट भेटियो? || Oat seedlings ~ जौजातीय ओटको टुसा | Pine cones ~ सल्लाका फल | Mushrooms ~ च्याउ
Gibberellin was first found in a sick field of... ~ जिबरेलिन पहिले कुन बालीको रोगमा भेटियो? |sheaf-of-rice| Rice ~ धान | Tea ~ चिया | Cotton ~ कपास
If you cut the top bud, side buds... ~ टुप्पाको कोपिला काट्दा छेउका कोपिला... |scissors| Grow out ~ बढ्छन् | Die ~ मर्छन् | Turn to roots ~ जरा बन्छन्
Tea bushes are clipped because this makes them... ~ चियाको बोट किन काटछाँट गरिन्छ? |teacup-without-handle| Bushy ~ झ्याम्म हुन्छ | Tall ~ अग्लो हुन्छ | Thorny ~ काँडादार हुन्छ
2,4-D, a man-made auxin, kills... ~ मान्छेले बनाएको अक्सिन 2,4-D ले के मार्छ? || Broad-leaved weeds ~ चौडा पाते झार | Fish ~ माछा | Rice ~ धान
Coconut milk is rich in... ~ नरिवलको दुधमा कुन हर्मोन धेरै हुन्छ? |coconut| Cytokinin ~ साइटोकाइनिन | Ethylene ~ इथिलिन | Insulin ~ इन्सुलिन`}),
wk('Growth and movement ~ वृद्धि र चाल','Tropic: towards or away. Nastic: no matter which side. ~ ट्रोपिक: दिशाअनुसार। नास्टिक: दिशासँग नमिल्ने।','sunflower',{s:`
Which one is a tropic movement? ~ ट्रोपिक चाल कुन हो? | A shoot bending to light ~ टुसा प्रकाशतिर बाङ्गिनु, A root growing down ~ जरा तलतिर बढ्नु, A tendril winding round a stick ~ लहरो लठ्ठीमा बेरिनु | The direction depends on the cause. ~ दिशा उद्दीपनअनुसार हुन्छ।
Which one is a nastic movement? ~ नास्टिक चाल कुन हो? | Mimosa leaves folding ~ लज्जावती खुम्चिनु, Flowers closing at night ~ राति फूल बन्द हुनु, A flytrap shutting ~ फ्लाइट्र्याप बन्द हुनु | The direction is always the same. ~ दिशा सधैँ एउटै हुन्छ।
Which one is a short-day plant? ~ छोटो दिनमा फुल्ने बिरुवा कुन हो? | Chrysanthemum ~ गोदावरी फूल, Soybean ~ भटमास, Rice ~ धान | It flowers when nights are long. ~ रात लामो हुँदा फुल्छ।
Which one is a long-day plant? ~ लामो दिनमा फुल्ने बिरुवा कुन हो? | Wheat ~ गहुँ, Spinach ~ पालुङ्गो, Radish ~ मुला | It flowers when nights are short. ~ रात छोटो हुँदा फुल्छ।`,m:[
 pairs([['light','प्रकाश',['Phototropism','फोटोट्रोपिजम']],['gravity','गुरुत्व',['Geotropism','जियोट्रोपिजम']],['water','पानी',['Hydrotropism','हाइड्रोट्रोपिजम']],['touch','स्पर्श',['Thigmotropism','थिग्मोट्रोपिजम']],['chemicals','रसायन',['Chemotropism','केमोट्रोपिजम']]],e=>`Growing because of ${e} is called...`,k=>`${k} का कारण हुने वृद्धि चाललाई के भनिन्छ?`,'sunflower'),
 first([['Lag phase','ढिलो चरण'],['Fast (log) phase','तीव्र चरण'],['Steady phase','स्थिर चरण']],'Plant growth: which phase comes first?','बिरुवाको वृद्धिमा पहिले कुन चरण आउँछ?','chart-increasing')],f:`
The pigment that senses day length is... ~ दिनको लम्बाइ थाहा पाउने रञ्जक कुन हो? || Phytochrome ~ फाइटोक्रोम | Melanin ~ मेलानिन | Haemoglobin ~ हेमोग्लोबिन
Winter wheat needs cold before it flowers. This is... ~ हिउँदे गहुँलाई फुल्न चिसो चाहिनुलाई के भनिन्छ? |snowflake| Vernalisation ~ भर्नलाइजेसन | Galvanisation ~ ग्याल्भनाइजेसन | Digestion ~ पाचन
A living seed that will not sprout yet is... ~ जीवित तर नउम्रिने बीउलाई के भनिन्छ? |beans| Dormant ~ सुषुप्त | Dead ~ मृत | Fried ~ भुटेको
Scratching a hard seed coat helps it to... ~ बीउको कडा बोक्रा कोर्दा के हुन्छ? || Take in water ~ पानी पस्छ | Lose its embryo ~ भ्रूण हराउँछ | Turn blue ~ नीलो हुन्छ
Growth of a plant can be measured with an... ~ बिरुवाको वृद्धि नाप्ने साधन कुन हो? |straight-ruler| Auxanometer ~ अक्जानोमिटर | Ammeter ~ एमिटर | Odometer ~ ओडोमिटर`}),
wk('DNA and RNA ~ DNA र RNA','A pairs with T, G pairs with C. RNA has U in place of T. ~ A–T र G–C जोडिन्छ। RNA मा T को सट्टा U।','dna',{m:[
 ()=>{const P={A:'T',T:'A',G:'C',C:'G'},s=Array.from({length:4},()=>pick(['A','T','G','C'])).join(''),a=[...s].map(x=>P[x]).join('');return c([`One DNA strand reads ${s}. What is its partner?`,`DNA को एक लट्टा ${s} छ। जोडी कुन हो?`],a,shuf([[...a].reverse().join(''),s,a.slice(1)+a[0],a.slice(0,3)+P[a[3]],P[a[0]]+a.slice(1)]),['A–T, G–C'],'dna')},
 ()=>{const P={A:'U',T:'A',G:'C',C:'G'},s=['A',...Array.from({length:3},()=>pick(['A','T','G','C']))].join(''),a=[...s].map(x=>P[x]).join('');return c([`DNA reads ${s}. What does the mRNA read?`,`DNA मा ${s} छ। MRNA मा के हुन्छ?`],a,[a.replaceAll('U','T'),s,[...a].reverse().join('')],['A → U, T → A, G → C, C → G'],'dna')},
 ()=>{const a=R(11,39),g=50-a;return n([`DNA has ${a}% A. How much G does it have?`,`DNA मा A ${a}% छ। G कति हुन्छ?`],g,[1,5,10],[`A + G = 50%`,`50 − ${a} = ${g}`],'dna',pct)},
 ()=>{const k=R(2,20);return n([`One full turn of DNA has 10 base pairs. How many in ${k} turns?`,`DNA को एक फेरोमा 10 जोडी हुन्छन्। ${k} फेरोमा कति?`],10*k,[5,10,2],[`10 × ${k} = ${10*k}`],'dna')}],s:`
Which one is true of DNA? ~ DNA को विशेषता कुन हो? | Two strands ~ दुई लट्टा, Has thymine ~ थाइमिन हुन्छ, Sugar is deoxyribose ~ चिनी डिअक्सिराइबोज | It stores the plan for life. ~ यसले जीवनको योजना राख्छ।
Which one is true of RNA? ~ RNA को विशेषता कुन हो? | One strand ~ एक लट्टा, Has uracil ~ युरासिल हुन्छ, Sugar is ribose ~ चिनी राइबोज | It carries and reads the plan. ~ यसले योजना बोक्छ र पढ्छ।`,f:`
Who gave the double helix model in 1953? ~ सन् 1953 मा दोहोरो कुण्डली नमुना कसले दिए? || Watson and Crick ~ वाट्सन र क्रिक | Mendel and Morgan ~ मेन्डेल र मोर्गन | Bohr and Dalton ~ बोर र डाल्टन
Whose X-ray photo helped to find the shape of DNA? ~ DNA को आकार पत्ता लगाउन कसको X किरण तस्बिरले मद्दत गर्‍यो? || Rosalind Franklin ~ रोजालिन्ड फ्र्याङ्कलिन | Marie Curie ~ मेरी क्युरी | Jane Goodall ~ जेन गुडल
How many hydrogen bonds hold G and C? ~ G र C बिच कति हाइड्रोजन बन्ध हुन्छन्? || 3 | 2 | 1
Which RNA carries amino acids? ~ एमिनो अम्ल बोक्ने RNA कुन हो? || tRNA ~ TRNA | mRNA ~ MRNA | rRNA ~ RRNA`}),
wk('Copying and the genetic code ~ प्रतिकृति र आनुवंशिक सङ्केत','DNA → RNA → protein. Three bases make one codon. ~ DNA → RNA → प्रोटिन। तीन क्षारले एक कोडोन बनाउँछ।','dna',{m:[
 ()=>{const k=R(3,40);return n([`How many bases code for ${k} amino acids?`,`${k} एमिनो अम्ललाई कति क्षार चाहिन्छ?`],3*k,[1,3,k],[`3 × ${k} = ${3*k}`],'dna')},
 ()=>{const k=R(3,40);return n([`${3*k} bases are read. How many codons is that?`,`${3*k} क्षार पढियो। कति कोडोन भए?`],k,[1,3,2],[`${3*k} ÷ 3 = ${k}`],'dna')},
 ()=>{const k=R(1,6);return n([`One DNA copies itself ${k} times. How many DNA molecules now?`,`एउटा DNA ${k} पटक प्रतिकृत भयो। अब कति DNA?`],2**k,[1,2,k],[`2^${k} = ${2**k}`],'dna')},
 what([['Replication','रेप्लिकेसन',['DNA makes DNA','DNA बाट DNA']],['Transcription','ट्रान्सक्रिप्सन',['DNA makes RNA','DNA बाट RNA']],['Translation','ट्रान्सलेसन',['RNA makes protein','RNA बाट प्रोटिन']]],'dna'),
 pairs([['Helicase','हेलिकेज',['Unzips the two strands','दुई लट्टा छुट्याउँछ']],['DNA polymerase','DNA पोलिमरेज',['Adds new bases','नयाँ क्षार थप्छ']],['Ligase','लाइगेज',['Joins the pieces','टुक्रा जोड्छ']],['Primase','प्राइमेज',['Lays a short RNA start','सुरु गर्ने छोटो RNA राख्छ']]],e=>`What does ${e.replace('Helicase','helicase').replace('Ligase','ligase').replace('Primase','primase')} do?`,k=>`${k} ले के गर्छ?`,'scissors')],f:`
Which codon starts a protein? ~ प्रोटिन सुरु गर्ने कोडोन कुन हो? |green-circle| AUG | UAA | UAG
Which one is a stop codon? ~ रोक्ने कोडोन कुन हो? |stop-sign| UGA | AUG | GGG
How many codons are there in all? ~ जम्मा कति कोडोन छन्? || 64 | 20 | 4
Each new DNA has one old strand and one new. This is... ~ हरेक नयाँ DNA मा एक पुरानो र एक नयाँ लट्टा हुनु के हो? || Semi-conservative ~ अर्धसंरक्षी | Conservative ~ संरक्षी | Random ~ अनियमित
Meselson and Stahl used heavy... ~ मेसेल्सन र स्टालले गह्रौँ के प्रयोग गरे? || Nitrogen, ¹⁵N ~ नाइट्रोजन, ¹⁵N | Gold ~ सुन | Iron ~ फलाम
Where are proteins built? ~ प्रोटिन कहाँ बन्छ? |factory| Ribosome ~ राइबोजोम | Vacuole ~ भ्याकुओल | Cell wall ~ कोषभित्ता
Proof that DNA carries heredity came from work on... ~ DNA ले वंश बोक्छ भन्ने प्रमाण केको अध्ययनबाट आयो? |microbe| Bacteria and viruses ~ जीवाणु र भाइरस | Elephants ~ हात्ती | Rocks ~ ढुङ्गा`}),
wk('Mendel and gene interaction ~ मेन्डेल र जिनको अन्तरक्रिया','F₂: 3:1 for one pair, 9:3:3:1 for two pairs. ~ F₂: एक जोडीमा 3:1, दुई जोडीमा 9:3:3:1।','beans',{m:[
 ()=>{const k=R(5,60)*4;return n([`Tt × Tt gives ${k} plants. About how many are tall?`,`Tt × Tt बाट ${k} बोट भए। करिब कति अग्ला?`],k*3/4,[k/4,2,5],[`${k} × 3/4 = ${k*3/4}`],'seedling')},
 ()=>{const k=R(2,30)*16;return n([`A 9:3:3:1 cross gives ${k} seeds. How many show both hidden traits?`,`9:3:3:1 को क्रसबाट ${k} दाना भए। दुवै अप्रभावी गुण कतिमा?`],k/16,[1,2,3],[`${k} ÷ 16 = ${k/16}`],'beans')},
 pairs([['Red × white gives pink','रातो × सेतो = गुलाबी',['Incomplete dominance','अपूर्ण प्रभाविता']],['Blood group AB','रक्त समूह AB',['Codominance','सहप्रभाविता']],['Skin colour, many genes','छालाको रङ, धेरै जिन',['Polygenic inheritance','बहुजिनी वंशानुक्रम']],['A, B and O blood genes','A, B र O रक्त जिन',['Multiple alleles','बहुएलील']]],e=>`${e}: what is it?`,k=>`${k}: यो के हो?`,'cherry-blossom'),
 pairs([['Extra genes needed together','दुवै जिन सँगै चाहिने',['9:7','9:7']],['Epistasis, dominant','प्रभावी एपिस्टासिस',['12:3:1','12:3:1']],['Epistasis, recessive','अप्रभावी एपिस्टासिस',['9:3:4','9:3:4']],['Either gene is enough','कुनै एक जिन भए पुग्ने',['15:1','15:1']]],e=>`${e}: which F₂ ratio?`,k=>`${k}: F₂ अनुपात कति?`,'beans')],f:`
Which plant did Mendel study? ~ मेन्डेलले कुन बोट अध्ययन गरे? |beans| Garden pea ~ केराउ | Rice ~ धान | Rose ~ गुलाब
How many pairs of traits did Mendel choose? ~ मेन्डेलले कति जोडी गुण छाने? || 7 | 3 | 12
Crossing with the recessive parent is a... ~ अप्रभावी आमाबाबुसँग गरिने क्रस कुन हो? || Test cross ~ परीक्षण क्रस | Red cross ~ रेडक्रस | Zebra cross ~ जेब्रा क्रस
The test cross ratio of a hybrid Tt is... ~ सङ्करको परीक्षण क्रस अनुपात कति हुन्छ? || 1:1 | 3:1 | 9:7
Pink four o’clock flowers crossed together give red, pink, white as... ~ गुलाबी फूल आपसमा क्रस गर्दा रातो, गुलाबी, सेतो कति हुन्छ? |hibiscus| 1:2:1 | 3:1:0 | 1:1:1
Parents AB and O can have a child of group... ~ AB र O आमाबाबुको बच्चाको समूह कुन हुन सक्छ? |drop-of-blood| A or B ~ A वा B | AB or O ~ AB वा O | Only O ~ O मात्र`}),
back('Practice stop 1 ~ दोहोर्‍याऔँ १',1,10,'star'),
/* ---- second term ---- */
wk('Linkage and sex linkage ~ लिङ्केज र लिङ्ग सहलग्नता','Genes close together travel together. ~ नजिकका जिन सँगै जान्छन्।','dna',{m:[
 ()=>{const t=pick([100,200,400,500]),p=R(2,20),r=t*p/100;return n([`${r} of ${t} young are new mixes. How far apart are the genes?`,`${t} सन्तानमा ${r} नयाँ मिश्रण छन्। जिनबिचको दूरी कति?`],p,[1,2,5],[`${r} ÷ ${t} × 100 = ${p}`],'dna',x=>[`${x} map units`,`${x} नक्सा एकाइ`])},
 ()=>{const [m,f,a]=pick([['Colour-blind father, normal mother with no such gene','वर्णान्ध बाबु, जिन नभएकी सामान्य आमा',['No son is colour-blind','छोरा वर्णान्ध हुँदैनन्']],['Normal father, carrier mother','सामान्य बाबु, वाहक आमा',['Half the sons may be colour-blind','आधा छोरा वर्णान्ध हुन सक्छन्']],['Normal father, colour-blind mother','सामान्य बाबु, वर्णान्ध आमा',['Every son is colour-blind','सबै छोरा वर्णान्ध हुन्छन्']]]);const A=[['No son is colour-blind','छोरा वर्णान्ध हुँदैनन्'],['Half the sons may be colour-blind','आधा छोरा वर्णान्ध हुन सक्छन्'],['Every son is colour-blind','सबै छोरा वर्णान्ध हुन्छन्']];return q([`${m}: what about the sons?`,`${f}: छोराहरू कस्ता हुन्छन्?`],a,A.filter(x=>x[0]!==a[0]),[['A son takes his X from his mother.','छोराले X आमाबाट पाउँछ।']],'eye')}],s:`
Which trait is linked to X? ~ X सँग जोडिएको गुण कुन हो? | Red-green colour blindness ~ रातो हरियो वर्णान्धता, Haemophilia ~ हेमोफिलिया, White eyes in fruit flies ~ फलझिँगाको सेतो आँखा | The gene sits on the X chromosome. ~ जिन X क्रोमोजोममा हुन्छ।
Which trait is NOT linked to sex? ~ लिङ्गसँग नजोडिएको गुण कुन हो? | Blood group ~ रक्त समूह, Pea height ~ केराउको उचाइ, Albinism ~ एल्बिनिजम | The gene sits on another chromosome. ~ जिन अर्कै क्रोमोजोममा हुन्छ।`,f:`
Who worked on linkage in fruit flies? ~ फलझिँगामा लिङ्केजको काम कसले गरे? |fly| T. H. Morgan ~ T. H. मोर्गन | Gregor Mendel ~ ग्रेगर मेन्डेल | Charles Darwin ~ चार्ल्स डार्विन
When does crossing over take place? ~ क्रसिङ ओभर कहिले हुन्छ? || Prophase I of meiosis ~ मियोसिसको प्रोफेज I | Mitosis anaphase ~ माइटोसिसको एनाफेज | Resting stage ~ विश्राम अवस्था
The X-shaped place where strands swap is the... ~ लट्टा साटिने X आकारको ठाउँ के हो? || Chiasma ~ काइज्मा | Centriole ~ सेन्ट्रिओल | Stigma ~ स्टिग्मा
Why does crossing over matter? ~ क्रसिङ ओभर किन महत्त्वपूर्ण छ? || It makes new mixes ~ नयाँ मिश्रण बनाउँछ | It kills cells ~ कोष मार्छ | It makes food ~ खाना बनाउँछ
A mother with one hidden gene for haemophilia is a... ~ हेमोफिलियाको एउटा लुकेको जिन भएकी आमा को हुन्? || Carrier ~ वाहक | Donor ~ दाता | Patient ~ बिरामी
In haemophilia, the blood does not... ~ हेमोफिलियामा रगत के हुँदैन? |drop-of-blood| Clot well ~ राम्ररी जम्दैन | Turn red ~ रातो हुँदैन | Flow ~ बग्दैन
Father’s Y goes to... ~ बाबुको Y कसलाई जान्छ? || Sons only ~ छोरालाई मात्र | Daughters only ~ छोरीलाई मात्र | Nobody ~ कसैलाई होइन
Genes far apart on a chromosome cross over... ~ क्रोमोजोममा टाढाका जिनबिच क्रसिङ ओभर... || More often ~ धेरै हुन्छ | Less often ~ कम हुन्छ | Never ~ कहिल्यै हुँदैन
Human males have the sex chromosomes... ~ पुरुषका लिङ्ग क्रोमोजोम कुन हुन्? || XY | XX | YY`}),
wk('Mutation and polyploidy ~ म्युटेसन र बहुगुणिता','A mutation is a sudden change that can be passed on. ~ म्युटेसन अचानक हुने र सर्न सक्ने परिवर्तन हो।','dna',{m:[
 ()=>{const [s,e,k]=pick([['ABDEF','C is lost','डिलिसन'],['ABCBCDEF','BC is doubled','डुप्लिकेसन'],['ABEDCF','CDE is turned round','इन्भर्सन'],['ABCXYZ','DEF is swapped with another','ट्रान्सलोकेसन']]);const N={'डिलिसन':'Deletion','डुप्लिकेसन':'Duplication','इन्भर्सन':'Inversion','ट्रान्सलोकेसन':'Translocation'};return q([`ABCDEF becomes ${s}. Which change is it?`,`ABCDEF बाट ${s} बन्यो। कुन परिवर्तन हो?`],[N[k],k],shuf(Object.keys(N).filter(x=>x!==k)).slice(0,2).map(x=>[N[x],x]),[[`${e}.`,`यो ${k} हो।`]],'dna')},
 ()=>{const x=R(5,14),k=pick([[3,'triploid','त्रिगुणित'],[4,'tetraploid','चतुर्गुणित'],[6,'hexaploid','षट्गुणित']]);return n([`x = ${x}. How many chromosomes has a ${k[1]}?`,`x = ${x}। ${k[2]} मा कति क्रोमोजोम हुन्छन्?`],x*k[0],[1,x,2],[`${x} × ${k[0]} = ${x*k[0]}`],'dna')},
 pairs([['Down','डाउन',['47, one extra number 21','47, 21 नम्बर एउटा बढी']],['Turner','टर्नर',['45, only one X','45, X एउटा मात्र']],['Klinefelter','क्लाइनफेल्टर',['47, XXY','47, XXY']]],e=>`${e} syndrome: what are the chromosomes?`,k=>`${k} सिन्ड्रोम: क्रोमोजोम कति हुन्छन्?`,'dna'),
 ()=>{const k=pick([['2n + 1',1,'Trisomy','ट्राइसोमी'],['2n − 1',-1,'Monosomy','मोनोसोमी'],['2n − 2',-2,'Nullisomy','नलिसोमी']]),N=[['Trisomy','ट्राइसोमी'],['Monosomy','मोनोसोमी'],['Nullisomy','नलिसोमी']];return q([`${k[0]} is called...`,`${k[0].replace('2n','2N')} लाई के भनिन्छ?`],[k[2],k[3]],N.filter(x=>x[0]!==k[2]),[k[0]],'dna')}],s:`
What can cause mutations? ~ म्युटेसन गराउन सक्ने के हो? | X-rays ~ X किरण, Ultraviolet light ~ पराबैजनी किरण, Mustard gas ~ मस्टर्ड ग्यास | It harms or changes DNA. ~ यसले DNA मा असर गर्छ।
What does NOT cause mutations? ~ म्युटेसन नगराउने के हो? | Clean water ~ सफा पानी, Music ~ सङ्गीत, Radio waves from a small radio ~ सानो रेडियोको तरङ्ग | It does not change DNA. ~ यसले DNA फेर्दैन।`,f:`
Who gave the word mutation? ~ म्युटेसन शब्द कसले दिए? || Hugo de Vries ~ ह्युगो डे भ्रिज | Isaac Newton ~ आइज्याक न्युटन | Robert Hooke ~ रोबर्ट हुक
In sickle cell disease, the changed cells are... ~ सिकल सेल रोगमा कुन कोष फेरिन्छ? |drop-of-blood| Red blood cells ~ रातो रक्तकोष | Nerve cells ~ स्नायु कोष | Bone cells ~ हाडका कोष
Which chemical doubles chromosomes in plants? ~ बिरुवाका क्रोमोजोम दोब्बर बनाउने रसायन कुन हो? || Colchicine ~ कोल्चिसिन | Vinegar ~ सिर्का | Alcohol ~ रक्सी
Bread wheat has six sets of chromosomes. It is... ~ रोटीको गहुँमा छ सेट क्रोमोजोम हुन्छन्। यो के हो? |bread| Hexaploid ~ षट्गुणित | Haploid ~ एकगुणित | Diploid ~ द्विगुणित
Seedless watermelons are usually... ~ बियाँरहित तरबुजा प्रायः कस्तो हुन्छ? |watermelon| Triploid ~ त्रिगुणित | Haploid ~ एकगुणित | Diploid ~ द्विगुणित`}),
wk('How flowering plants breed ~ फूल फुल्ने बिरुवाको प्रजनन','Double fertilisation makes an embryo and its food. ~ दोहोरो निषेचनले भ्रूण र त्यसको खाना बनाउँछ।','hibiscus',{m:[
 what([['Pollen grain','परागकण',['Male gamete maker','भाले जननकोष बनाउने']],['Embryo sac','भ्रूणकोष',['Holds the egg cell','अण्डकोष रहने']],['Endosperm','एन्डोस्पर्म',['Food for the baby plant','कलिलो बिरुवाको खाना']],['Tapetum','टापेटम',['Feeds growing pollen','बढ्दो परागलाई खुवाउने']],['Micropyle','माइक्रोपाइल',['Tiny hole in the ovule','बीजाण्डको सानो प्वाल']]],'hibiscus'),
 pairs([['Zygote','जाइगोट',['2n','2N']],['Endosperm','एन्डोस्पर्म',['3n','3N']],['Egg cell','अण्डकोष',['n','N']]],e=>`${e} of a flowering plant: how many sets?`,k=>`फूल फुल्ने बिरुवाको ${k}: कति सेट?`,'dna'),
 ()=>{const k=R(6,20);return n([`A plant has 2n = ${2*k}. How many chromosomes are in its endosperm?`,`बिरुवामा 2N = ${2*k} छ। एन्डोस्पर्ममा कति क्रोमोजोम?`],3*k,[k,1,2],[`n = ${k}`,`3 × ${k} = ${3*k}`].slice(1),'dna')},
 ()=>{const k=R(2,25);return n([`${k} pollen mother cells divide. How many pollen grains form?`,`${k} पराग मातृकोष विभाजन भए। कति परागकण बन्छन्?`],4*k,[1,2,k],[`4 × ${k} = ${4*k}`],'hibiscus')},
 first([['Pollen lands on the stigma','पराग स्टिग्मामा पर्छ'],['A pollen tube grows','पराग नली बढ्छ'],['The tube enters the ovule','नली बीजाण्डमा पस्छ'],['Gametes join','जननकोष मिल्छन्'],['A seed forms','बीउ बन्छ']],'Which step comes first?','पहिले कुन चरण आउँछ?','cherry-blossom')],s:`
Which flower is pollinated by wind? ~ हावाले परागसेचन हुने फूल कुन हो? | Maize ~ मकै, Rice ~ धान, Grass ~ घाँस | It has light pollen and dull flowers. ~ पराग हलुका र फूल फिका हुन्छ।
Which flower is pollinated by insects? ~ कीराले परागसेचन हुने फूल कुन हो? | Mustard ~ तोरी, Rose ~ गुलाब, Sunflower ~ सूर्यमुखी | It has colour, scent or nectar. ~ यसमा रङ, बास्ना वा मह हुन्छ।`,f:`
How many nuclei has a ripe embryo sac? ~ पाकेको भ्रूणकोषमा कति न्युक्लियस हुन्छन्? || 8 | 2 | 20
After fertilisation, the ovary becomes the... ~ निषेचनपछि अण्डाशय के बन्छ? |red-apple| Fruit ~ फल | Seed ~ बीउ | Root ~ जरा
After fertilisation, the ovule becomes the... ~ निषेचनपछि बीजाण्ड के बन्छ? |beans| Seed ~ बीउ | Fruit ~ फल | Leaf ~ पात`}),
wk('Plant biotechnology ~ बिरुवा जैविक प्रविधि','A whole plant can grow from a few cells. ~ केही कोषबाट पूरै बिरुवा बन्न सक्छ।','petri-dish',{m:[
 what([['Totipotency','टोटिपोटेन्सी',['One cell can grow a whole plant','एक कोषले पूरै बिरुवा बनाउन सक्नु']],['Callus','क्यालस',['A lump of cells in a jar','भाँडोको कोषको डल्लो']],['Explant','एक्सप्लान्ट',['The piece cut to start with','सुरुमा काटिएको टुक्रा']],['Hybridisation','सङ्करण',['Crossing two kinds of plant','दुई जात क्रस गर्नु']],['Selection','छनोट',['Keeping seed from the best','राम्रोको बीउ जोगाउनु']]],'petri-dish'),
 first([['Cut a clean piece','सफा टुक्रा काट्ने'],['Put it in jelly with food','पोषक जेलमा राख्ने'],['A callus grows','क्यालस बढ्ने'],['Shoots and roots form','टुसा र जरा आउने'],['Move the plant to soil','माटोमा सार्ने']],'Tissue culture: which step comes first?','तन्तु संवर्धन: पहिले कुन चरण?','petri-dish'),
 ()=>{const k=R(2,5),s=R(2,5);return n([`Each shoot makes ${k} new ones a month. Starting with ${s}, how many after 2 months?`,`हरेक टुसाले महिनामा ${k} नयाँ बनाउँछ। ${s} बाट 2 महिनापछि कति?`],s*k*k,[1,k,s],[`${s} × ${k} × ${k} = ${s*k*k}`],'seedling')}],s:`
Which one is a biofertiliser? ~ जैविक मल कुन हो? | Rhizobium ~ राइजोबियम, Azolla ~ एजोला, Blue-green algae ~ नीलहरित लेउ, Mycorrhiza ~ माइकोराइजा | It is alive and feeds the soil. ~ यो जीवित हुन्छ र माटोलाई पोषण दिन्छ।
Which one is a biopesticide? ~ जैविक विषादी कुन हो? | Neem ~ निम, Bt bacteria ~ BT जीवाणु, Trichoderma ~ ट्राइकोडर्मा | It comes from living things. ~ यो सजीवबाट आउँछ।`,f:`
Golden rice has extra... ~ गोल्डेन राइसमा के बढी हुन्छ? |sheaf-of-rice| Vitamin A maker ~ भिटामिन A बनाउने तत्त्व | Sugar ~ चिनी | Salt ~ नुन
Bt cotton can fight... ~ BT कपासले केसँग लड्छ? |bug| Bollworm ~ फल खाने लाभ्रे | Frost ~ तुसारो | Birds ~ चरा
The letters GMO stand for... ~ GMO को अर्थ के हो? || Genetically modified organism ~ जिन परिवर्तित जीव | Green mountain oil ~ हरियो पहाडको तेल | Good milk only ~ राम्रो दुध मात्र
Which bacterium moves genes into plants? ~ बिरुवामा जिन सार्न कुन जीवाणु प्रयोग हुन्छ? |microbe| Agrobacterium ~ एग्रोब्याक्टेरियम | Lactobacillus ~ ल्याक्टोबेसिलस | E. coli ~ E. कोलाई
Why must the lab be so clean in tissue culture? ~ तन्तु संवर्धनमा प्रयोगशाला किन सफा चाहिन्छ? |soap| Germs grow on the food too ~ पोषणमा रोगाणु पनि बढ्छन् | Plants fear dust ~ बिरुवा धुलोसँग डराउँछन् | To save light ~ प्रकाश बचाउन
Tissue culture plants from one parent are all... ~ एउटै बोटबाट तन्तु संवर्धन गरेका बिरुवा कस्ता हुन्छन्? || Alike (clones) ~ उस्तै (क्लोन) | Different ~ फरक | Seedless ~ बियाँरहित`}),
wk('Animal tissues ~ जनावरका तन्तु','Four kinds: covering, joining, muscle and nerve. ~ चार थरी: आवरण, संयोजी, मांसपेशी र स्नायु।','microscope',{s:`
Which one is a connective tissue? ~ संयोजी तन्तु कुन हो? | Blood ~ रगत, Bone ~ हाड, Cartilage ~ कुरकुरे हाड, Fat ~ बोसो | It joins, holds or carries. ~ यसले जोड्छ, थाम्छ वा बोक्छ।
Which one is a muscle tissue? ~ मांसपेशी तन्तु कुन हो? | Biceps ~ पाखुराको मांसपेशी, Heart wall ~ मुटुको भित्ता, Gut wall ~ आन्द्राको भित्ता | It can shorten and pull. ~ यो खुम्चिएर तान्न सक्छ।
Which one is an epithelial tissue? ~ आवरण तन्तु कुन हो? | Outer skin ~ बाहिरी छाला, Lining of the mouth ~ मुखको भित्री तह, Lining of blood vessels ~ रक्तनलीको भित्री तह | It covers or lines. ~ यसले ढाक्छ वा अस्तर बन्छ।`,m:[
 what([['Squamous','स्क्वामस',['Flat cells, like tiles','टायलजस्ता चेप्टा कोष']],['Columnar','स्तम्भाकार',['Tall cells, like pillars','खम्बाजस्ता अग्ला कोष']],['Cuboidal','घनाकार',['Box-like cells','बाकसजस्ता कोष']],['Ciliated','रोमक',['Cells with moving hairs','चल्ने रौँ भएका कोष']]],'microscope'),
 pairs([['Skeletal muscle','कङ्काल मांसपेशी',['Striped, we control it','धर्के, हाम्रो नियन्त्रणमा']],['Smooth muscle','चिल्लो मांसपेशी',['No stripes, works by itself','धर्का नभएको, आफैँ चल्ने']],['Heart muscle','मुटुको मांसपेशी',['Striped, branched, never tires','धर्के, हाँगे, नथाक्ने']]],e=>`${e}: what is it like?`,k=>`${k} कस्तो हुन्छ?`,'flexed-biceps')],f:`
A tendon joins... ~ टेन्डनले के जोड्छ? |flexed-biceps| Muscle to bone ~ मांसपेशी र हाड | Bone to bone ~ हाड र हाड | Skin to hair ~ छाला र कपाल
A ligament joins... ~ लिगामेन्टले के जोड्छ? |bone| Bone to bone ~ हाड र हाड | Muscle to bone ~ मांसपेशी र हाड | Nerve to skin ~ स्नायु र छाला
The long arm of a nerve cell is the... ~ स्नायु कोषको लामो हाँगो के हो? |brain| Axon ~ एक्जोन | Dendrite ~ डेन्ड्राइट | Nucleus ~ न्युक्लियस
Which fatty cover makes signals fast? ~ सन्देश छिटो बनाउने बोसे आवरण कुन हो? |high-voltage| Myelin ~ माइलिन | Keratin ~ केराटिन | Chitin ~ काइटिन
Bone gets its hardness from salts of... ~ हाड केको लवणले कडा हुन्छ? |bone| Calcium ~ क्याल्सियम | Iron ~ फलाम | Iodine ~ आयोडिन
Which cells keep a bone alive? ~ हाडलाई जीवित राख्ने कोष कुन हुन्? |bone| Osteocytes ~ अस्टियोसाइट | Neurons ~ न्युरोन | Platelets ~ प्लेटलेट`}),
wk('From one cell to a frog ~ एक कोषदेखि भ्यागुतासम्म','Zygote → morula → blastula → gastrula → tadpole. ~ जाइगोट → मोरुला → ब्लास्टुला → ग्यास्ट्रुला → चेपागाँडा।','frog',{m:[
 nxt([['Zygote','जाइगोट'],['Morula','मोरुला'],['Blastula','ब्लास्टुला'],['Gastrula','ग्यास्ट्रुला'],['Neurula','न्युरुला'],['Tadpole','चेपागाँडा'],['Frog','भ्यागुता']],e=>`In a frog, what comes right after ${/^[aeiou]/i.test(e)?'an':'a'} ${e.toLowerCase()}?`,k=>`भ्यागुतामा ${k} पछि लगत्तै के आउँछ?`,'frog'),
 pairs([['Ectoderm','एक्टोडर्म',['Skin and nerves','छाला र स्नायु']],['Mesoderm','मेसोडर्म',['Muscle, bone and blood','मांसपेशी, हाड र रगत']],['Endoderm','एन्डोडर्म',['Lining of the gut','आन्द्राको भित्री तह']]],e=>`What does the ${e.toLowerCase()} become?`,k=>`${k} बाट के बन्छ?`,'microscope'),
 ()=>{const k=R(1,6);return n([`A zygote divides ${k} times. How many cells?`,`जाइगोट ${k} पटक विभाजन भयो। कति कोष भए?`],2**k,[1,2,k],[`2^${k} = ${2**k}`],'microscope')},
 ()=>{const k=R(2,25);return n([`${k} sperm mother cells finish meiosis. How many sperms form?`,`${k} शुक्र मातृकोषले मियोसिस सके। कति शुक्रकीट बन्छन्?`],4*k,[1,2,k],[`4 × ${k} = ${4*k}`],'microscope')},
 ()=>{const k=R(2,25);return n([`${k} egg mother cells finish meiosis. How many eggs form?`,`${k} अण्ड मातृकोषले मियोसिस सके। कति अण्डा बन्छन्?`],k,[1,2,k],[['Each makes one egg and small polar bodies.','हरेकबाट एक अण्डा र साना पोलार बडी बन्छन्।']],'egg')}],s:`
What does a tadpole have? ~ चेपागाँडामा के हुन्छ? | Gills ~ गिल, A tail ~ पुच्छर, A two-part heart ~ दुई कोठे मुटु | It lives like a fish. ~ यो माछाजस्तै बाँच्छ।
What does a grown frog have? ~ वयस्क भ्यागुतामा के हुन्छ? | Lungs ~ फोक्सो, Four legs ~ चार खुट्टा, A three-part heart ~ तीन कोठे मुटु | It can live on land. ~ यो जमिनमा बस्न सक्छ।`,f:`
Which hormone turns a tadpole into a frog? ~ चेपागाँडालाई भ्यागुता बनाउने हर्मोन कुन हो? |frog| Thyroxine ~ थाइरोक्सिन | Insulin ~ इन्सुलिन | Adrenaline ~ एड्रिनालिन
Tadpoles in water with no iodine... ~ आयोडिन नभएको पानीमा चेपागाँडा... || Stay tadpoles ~ चेपागाँडै रहन्छन् | Grow wings ~ पखेटा उम्रन्छ | Turn to fish ~ माछा बन्छन्
A tadpole eats mostly... ~ चेपागाँडाले मुख्यतः के खान्छ? |leafy-green| Water plants ~ पानीका बिरुवा | Mice ~ मुसा | Bread ~ रोटी`}),
wk('Digestion ~ पाचन','Mouth → stomach → small gut → large gut. ~ मुख → पेट → सानो आन्द्रा → ठुलो आन्द्रा।','fork-and-knife-with-plate',{m:[
 pairs([['Salivary amylase','स्यालाइभरी एमाइलेज',['Starch','स्टार्च']],['Pepsin','पेप्सिन',['Protein','प्रोटिन']],['Lipase','लाइपेज',['Fat','बोसो']],['Lactase','ल्याक्टेज',['Milk sugar','दुधको चिनी']]],e=>`What does ${e.toLowerCase()} break down?`,k=>`${k} ले के टुक्र्याउँछ?`,'fork-and-knife-with-plate'),
 pairs([['Starch','स्टार्च',['Glucose','ग्लुकोज']],['Protein','प्रोटिन',['Amino acids','एमिनो अम्ल']],['Fat','बोसो',['Fatty acids and glycerol','फ्याटी अम्ल र ग्लिसेरोल']]],e=>`What does ${e.toLowerCase()} become at last?`,k=>`${k} अन्त्यमा के बन्छ?`,'bread'),
 nxt([['Mouth','मुख'],['Food pipe','खाना नली'],['Stomach','पेट'],['Small intestine','सानो आन्द्रा'],['Large intestine','ठुलो आन्द्रा'],['Rectum','मलाशय']],e=>`Where does food go right after the ${e.toLowerCase()}?`,k=>`${k} पछि खाना कहाँ जान्छ?`,'bowl-with-spoon'),
 ()=>{const [t,k,a]=pick([['incisors','छेउने दाँत',8],['canines','कुकुर दाँत',4],['premolars','अघिल्लो बङ्गारा',8],['molars, with wisdom teeth','बङ्गारा, बुद्धि बङ्गारासहित',12]]);return n([`How many ${t} has a grown-up?`,`वयस्कका ${k} कति हुन्छन्?`],a,[2,4,1],['8 + 4 + 8 + 12 = 32'],'tooth')}],f:`
Where is bile made? ~ पित्त कहाँ बन्छ? || Liver ~ कलेजो | Stomach ~ पेट | Lungs ~ फोक्सो
What does bile do to fat? ~ पित्तले बोसोलाई के गर्छ? || Breaks it into tiny drops ~ साना थोपा बनाउँछ | Burns it ~ जलाउँछ | Turns it to sugar ~ चिनी बनाउँछ
Which acid is in the stomach? ~ पेटमा कुन अम्ल हुन्छ? |lemon| HCl | H₂SO₄ | HNO₃
Tiny fingers that take in food are the... ~ खाना सोस्ने मसिना औँलाजस्ता भाग के हुन्? || Villi ~ भिलाई | Alveoli ~ एल्भिओलाई | Nephrons ~ नेफ्रोन
Most water is taken back in the... ~ पानी सबैभन्दा बढी कहाँ फिर्ता सोसिन्छ? |droplet| Intestines ~ आन्द्रा | Mouth ~ मुख | Food pipe ~ खाना नली
Jaundice shows trouble in the... ~ कमलपित्तले कुन अङ्गको समस्या देखाउँछ? |yellow-circle| Liver ~ कलेजो | Ear ~ कान | Skin ~ छाला`}),
wk('Breathing ~ श्वासप्रश्वास','Oxygen goes in and CO₂ comes out in the alveoli. ~ एल्भिओलाईमा अक्सिजन भित्र र CO₂ बाहिर जान्छ।','lungs',{m:[
 ()=>{const r=R(12,20),v=500;return n([`${r} breaths a minute, 500 mL each. How much air a minute?`,`मिनेटमा ${r} सास, हरेकमा 500 मिलि। मिनेटमा कति हावा?`],r*v/1000,[.5,1,2],[`${r} × 500 = ${r*v}`],'lungs',x=>[`${x} L`,`${x} लिटर`])},
 pairs([['Normal breath','सामान्य सास',['About 500 mL','करिब 500 मिलि']],['Biggest breath out after a big breath in','पूरा सास तानेर पूरा फाल्दा',['About 4,600 mL','करिब 4,600 मिलि']],['Air that always stays','सधैँ रहिरहने हावा',['About 1,200 mL','करिब 1,200 मिलि']]],e=>`${e}: how much air?`,k=>`${k}: कति हावा?`,'lungs'),
 nxt([['Nose','नाक'],['Throat','घाँटी'],['Voice box','स्वरयन्त्र'],['Windpipe','श्वासनली'],['Bronchi','ब्रोन्काई'],['Alveoli','एल्भिओलाई']],e=>`Where does air go right after the ${e.toLowerCase()}?`,k=>`${k} पछि हावा कहाँ जान्छ?`,'lungs')],s:`
What happens when we breathe in? ~ सास तान्दा के हुन्छ? | The diaphragm goes down ~ डायफ्राम तल झर्छ, Ribs go up ~ करङ माथि उठ्छ, The chest gets bigger ~ छाती फैलिन्छ | Air rushes into the bigger space. ~ ठुलो ठाउँमा हावा पस्छ।
What happens when we breathe out? ~ सास फाल्दा के हुन्छ? | The diaphragm goes up ~ डायफ्राम माथि उठ्छ, Ribs go down ~ करङ तल झर्छ, The chest gets smaller ~ छाती खुम्चिन्छ | Air is pushed out. ~ हावा बाहिर निस्कन्छ।`,f:`
What carries most oxygen in blood? ~ रगतमा अक्सिजन मुख्यतः के ले बोक्छ? |drop-of-blood| Haemoglobin ~ हेमोग्लोबिन | Plasma ~ प्लाज्मा | Platelets ~ प्लेटलेट
Most CO₂ travels in blood as... ~ CO₂ रगतमा धेरैजसो के बनेर जान्छ? || HCO₃⁻ | CO | O₂
Why is carbon monoxide deadly? ~ कार्बन मोनोअक्साइड किन घातक छ? |warning| It grabs haemoglobin ~ हेमोग्लोबिन समात्छ | It is cold ~ चिसो हुन्छ | It is loud ~ चर्को हुन्छ
Smoking harms the... of the lungs ~ धूमपानले फोक्सोको के बिगार्छ? |cigarette| Alveoli ~ एल्भिओलाई | Bones ~ हाड | Teeth ~ दाँत
Which part of the brain sets our breathing? ~ सासको गति मस्तिष्कको कुन भागले मिलाउँछ? |brain| Medulla ~ मेडुला | Cerebellum ~ सेरेबेलम | Eye ~ आँखा
People who live high in the Himalaya have... ~ हिमाली उच्च भेगमा बस्नेलाई के ले मद्दत गर्छ? |snow-capped-mountain| Bodies that use thin air well ~ पातलो हावा राम्ररी चलाउने शरीर | No lungs ~ फोक्सो नहुनु | Gills ~ गिल`}),
wk('Heart and blood ~ मुटु र रगत','Right side to the lungs, left side to the body. ~ दायाँपट्टि फोक्सो, बायाँपट्टि शरीर।','anatomical-heart',{m:[
 ()=>{const r=R(60,90),v=70;return n([`${r} beats a minute, 70 mL each. How much blood a minute?`,`मिनेटमा ${r} धड्कन, हरेकमा 70 मिलि। मिनेटमा कति रगत?`],r*v,[70,700,100],[`${r} × 70 = ${r*v}`],'anatomical-heart',x=>[`${x} mL`,`${x} मिलि`])},
 ()=>{const k=R(6,20);return n([`${k} beats in 15 seconds. How many a minute?`,`15 सेकेन्डमा ${k} धड्कन। मिनेटमा कति?`],4*k,[2,4,k],[`${k} × 4 = ${4*k}`],'beating-heart')},
 pairs([['A','A',['A and AB','A र AB']],['B','B',['B and AB','B र AB']],['AB','AB',['AB only','AB मात्र']],['O','O',['Everyone','सबैलाई']]],e=>`Group ${e} can give red cells to... (Rh the same)`,k=>`समूह ${k} ले कसलाई रगत दिन सक्छ? (RH उस्तै)`,'drop-of-blood'),
 nxt([['Right atrium','दायाँ एट्रियम'],['Right ventricle','दायाँ भेन्ट्रिकल'],['Lungs','फोक्सो'],['Left atrium','बायाँ एट्रियम'],['Left ventricle','बायाँ भेन्ट्रिकल'],['Aorta','महाधमनी']],e=>`Where does blood go right after the ${e.toLowerCase()}?`,k=>`${k} पछि रगत कहाँ जान्छ?`,'anatomical-heart')],s:`
Which one is true of arteries? ~ धमनीबारे सत्य कुन हो? | Thick walls ~ बाक्लो भित्ता, Carry blood away from the heart ~ मुटुबाट रगत लैजाने, High pressure ~ उच्च चाप | We feel the pulse in them. ~ नाडी यसैमा छामिन्छ।
Which one is true of veins? ~ शिराबारे सत्य कुन हो? | Thin walls ~ पातलो भित्ता, Have valves ~ भल्भ हुने, Bring blood to the heart ~ मुटुमा रगत ल्याउने | Valves stop blood going back. ~ भल्भले रगत फर्कन दिँदैन।`,f:`
What is the natural pacemaker of the heart? ~ मुटुको प्राकृतिक पेसमेकर कुन हो? || SA node ~ SA नोड | Aorta ~ महाधमनी | Rib ~ करङ
Healthy blood pressure is about... ~ स्वस्थ रक्तचाप करिब कति हुन्छ? |stethoscope| 120/80 | 200/150 | 60/10
Which cells help blood to clot? ~ रगत जमाउन मद्दत गर्ने कुन हो? |adhesive-bandage| Platelets ~ प्लेटलेट | Red cells ~ रातो रक्तकोष | Nerve cells ~ स्नायु कोष
Which cells fight germs? ~ रोगाणुसँग लड्ने कोष कुन हुन्? |shield| White blood cells ~ सेतो रक्तकोष | Red cells ~ रातो रक्तकोष | Platelets ~ प्लेटलेट`}),
wk('Blood, clotting and lymph ~ रगत, जमाइ र लिम्फ','Blood is about 55% plasma and 45% cells. ~ रगतमा करिब 55% प्लाज्मा र 45% कोष हुन्छन्।','drop-of-blood',{m:[
 what([['Plasma','प्लाज्मा',['Yellow liquid that carries food','खाना बोक्ने पहेँलो तरल']],['Red cells','रातो रक्तकोष',['Carry oxygen','अक्सिजन बोक्ने']],['White cells','सेतो रक्तकोष',['Fight germs','रोगाणुसँग लड्ने']],['Platelets','प्लेटलेट',['Start a clot','रगत जमाउन सुरु गर्ने']],['Lymph','लिम्फ',['Clear liquid round the cells','कोष वरिपरिको सफा तरल']]],'drop-of-blood'),
 nxt([['A vessel is cut','रक्तनली काटिन्छ'],['Platelets gather','प्लेटलेट जम्मा हुन्छन्'],['Thrombin forms','थ्रोम्बिन बन्छ'],['Fibrin threads form','फाइब्रिनका धागा बन्छन्'],['A clot closes the cut','थक्काले घाउ बन्द गर्छ']],e=>`Clotting: what comes right after “${e.toLowerCase()}”?`,k=>`रगत जम्दा “${k}” पछि के हुन्छ?`,'adhesive-bandage'),
 ()=>{const v=R(2,12)*500;return n([`A person has ${v} mL of blood in a test sum. Plasma is 55%. How much plasma?`,`हिसाबमा ${v} मिलि रगत छ। प्लाज्मा 55% हुन्छ। कति प्लाज्मा?`],v*55/100,[25,100,50],[`${v} × 55 ÷ 100 = ${v*55/100}`],'drop-of-blood',x=>[`${x} mL`,`${x} मिलि`])}],s:`
Which organ belongs to the lymph system? ~ लिम्फ प्रणालीको अङ्ग कुन हो? | Spleen ~ फियो, Tonsils ~ टन्सिल, Thymus ~ थाइमस | It helps to fight germs. ~ यसले रोगाणुसँग लड्न मद्दत गर्छ।
Which organ does not belong to it? ~ लिम्फ प्रणालीमा नपर्ने अङ्ग कुन हो? | Kidney ~ मिर्गौला, Eye ~ आँखा, Stomach ~ पेट | It has another job. ~ यसको काम अर्कै छ।`,f:`
Where are red blood cells made in a grown-up? ~ वयस्कमा रातो रक्तकोष कहाँ बन्छ? |bone| Bone marrow ~ हाडको मासी | Heart ~ मुटु | Skin ~ छाला
How long does a red blood cell live? ~ रातो रक्तकोष कति दिन बाँच्छ? |calendar| About 120 days ~ करिब 120 दिन | 2 days ~ 2 दिन | 10 years ~ 10 वर्ष
Which vitamin helps blood to clot? ~ रगत जम्न कुन भिटामिनले मद्दत गर्छ? |broccoli| Vitamin K ~ भिटामिन K | Vitamin A ~ भिटामिन A | Vitamin C ~ भिटामिन C
Too little iron in food can cause... ~ खानामा फलाम कम हुँदा के हुन सक्छ? |leafy-green| Anaemia ~ रक्तअल्पता | Goitre ~ गलगाँड | Night blindness ~ रतन्धो
A nosebleed: what do you do? ~ नाकबाट रगत आयो। के गर्ने? |nose| Lean forward and pinch the nose ~ अगाडि झुकेर नाक च्याप्ने | Lie flat and swallow ~ उत्तानो पल्टेर निल्ने | Run about ~ दौडने
Fat from food first enters the... ~ खानाको बोसो पहिले कहाँ पस्छ? || Lymph vessels ~ लिम्फ नली | Nerves ~ स्नायु | Bones ~ हाड
Why do people give blood? ~ मानिसहरू रक्तदान किन गर्छन्? |red-heart| To save lives ~ ज्यान बचाउन | To lose teeth ~ दाँत झार्न | To grow tall ~ अग्लो हुन`}),
back('Practice stop 2 ~ दोहोर्‍याऔँ २',12,21,'star'),
/* ---- third term ---- */
wk('Kidneys ~ मिर्गौला','Each nephron filters blood, then takes back what is good. ~ हरेक नेफ्रोनले रगत छान्छ र राम्रो कुरा फिर्ता लिन्छ।','droplet',{m:[
 ()=>{const u=pick([1,1.5,2]),f=180;return n([`Kidneys filter 180 L a day and ${u} L leaves as urine. How much goes back?`,`दिनमा 180 लिटर छानिन्छ, ${u} लिटर पिसाब बन्छ। कति फिर्ता जान्छ?`],180-u,[1,10,20],[`180 − ${u} = ${180-u}`],'droplet',x=>[`${x} L`,`${x} लिटर`])},
 nxt([['Bowman’s capsule','बोम्यान क्याप्सुल'],['First coiled tube','पहिलो घुमेको नली'],['Loop of Henle','हेन्ले लुप'],['Second coiled tube','दोस्रो घुमेको नली'],['Collecting duct','सङ्कलन नली']],e=>`In a nephron, what comes right after the ${e[0]==='B'?e:e[0].toLowerCase()+e.slice(1)}?`,k=>`नेफ्रोनमा ${k} पछि के आउँछ?`,'droplet'),
 pairs([['Fish','माछा',['Ammonia','अमोनिया']],['Humans','मान्छे',['Urea','युरिया']],['Birds','चरा',['Uric acid','युरिक अम्ल']]],e=>`${e} get rid of nitrogen mostly as...`,k=>`${k} ले नाइट्रोजन मुख्यतः के बनाएर फाल्छ?`,'droplet')],s:`
What goes back into the blood? ~ रगतमा के फिर्ता जान्छ? | Glucose ~ ग्लुकोज, Amino acids ~ एमिनो अम्ल, Most water ~ धेरैजसो पानी | The body still needs it. ~ शरीरलाई यो चाहिन्छ।
What leaves in urine? ~ पिसाबमा के निस्कन्छ? | Urea ~ युरिया, Extra salt ~ बढी नुन, Extra water ~ बढी पानी | The body has no use for it. ~ शरीरलाई यो चाहिँदैन।`,f:`
Where is urea made? ~ युरिया कहाँ बन्छ? || Liver ~ कलेजो | Kidney ~ मिर्गौला | Skin ~ छाला
Which hormone saves water in the kidney? ~ मिर्गौलामा पानी जोगाउने हर्मोन कुन हो? || ADH | Insulin ~ इन्सुलिन | Thyroxine ~ थाइरोक्सिन
Which tube goes from kidney to bladder? ~ मिर्गौलादेखि पिसाबथैलीसम्मको नली कुन हो? || Ureter ~ युरेटर | Aorta ~ महाधमनी | Windpipe ~ श्वासनली
A machine that cleans blood when kidneys fail does... ~ मिर्गौला नचल्दा रगत सफा गर्ने मेसिनको काम के हो? |hospital| Dialysis ~ डायलाइसिस | Surgery ~ शल्यक्रिया | An X-ray ~ X किरण
Sugar in urine may be a sign of... ~ पिसाबमा चिनी देखिनु केको सङ्केत हुन सक्छ? |candy| Diabetes ~ मधुमेह | A cold ~ रुघा | Good health ~ राम्रो स्वास्थ्य
What helps to keep kidneys well? ~ मिर्गौला स्वस्थ राख्न के ले मद्दत गर्छ? |cup-with-straw| Enough water, less salt ~ पर्याप्त पानी, कम नुन | No water ~ पानी नपिउनु | Much salt ~ धेरै नुन`}),
wk('Nerves and brain ~ स्नायु र मस्तिष्क','Sensory nerves bring news in; motor nerves send orders out. ~ संवेदी स्नायुले खबर ल्याउँछ, चालकले आदेश लैजान्छ।','brain',{m:[
 pairs([['Cerebrum','सेरेब्रम',['Thinking and memory','सोच र सम्झना']],['Cerebellum','सेरेबेलम',['Balance','सन्तुलन']],['Medulla','मेडुला',['Heartbeat and breathing','धड्कन र सास']],['Hypothalamus','हाइपोथालामस',['Hunger, thirst and heat','भोक, तिर्खा र ताप']]],e=>`What does the ${e.toLowerCase()} look after?`,k=>`${k} ले के हेर्छ?`,'brain'),
 nxt([['Receptor in the skin','छालाको संवेदक'],['Sensory nerve','संवेदी स्नायु'],['Spinal cord','मेरुदण्ड नसा'],['Motor nerve','चालक स्नायु'],['Muscle','मांसपेशी']],e=>`In a reflex, what comes right after the ${e.toLowerCase()}?`,k=>`प्रतिवर्त क्रियामा ${k} पछि के आउँछ?`,'high-voltage'),
 ()=>{const v=pick([50,100,120]),t=R(2,9);return n([`A signal goes ${v} m each second. How far in ${t} hundredths of a second?`,`सन्देश सेकेन्डमा ${v} मिटर जान्छ। ${t} शतांश सेकेन्डमा कति?`],v*t,[50,v,100],[`${v} × 100 × ${t} ÷ 100 = ${v*t}`],'high-voltage',x=>[`${x} cm`,`${x} सेमी`])},
 ()=>{const [a,k,b]=pick([['resting','विश्राम',-70],['firing','सक्रिय',30]]);return c([`About what is the voltage inside a ${a} nerve cell?`,`${k} स्नायु कोषभित्रको भोल्टेज करिब कति हुन्छ?`],a==='resting'?'−70 mV':'+30 mV',a==='resting'?['+70 mV','0 mV']:['−70 mV','+300 mV'],[['Rest: −70 mV. Firing: +30 mV.','विश्राम: −70 mV। सक्रिय: +30 mV।'].map((x,i)=>i?x.replaceAll('mV','MV'):x)],'high-voltage')}],s:`
Which one is a reflex? ~ प्रतिवर्त क्रिया कुन हो? | Blinking at dust ~ धुलोमा आँखा झिम्काउनु, Pulling a hand from fire ~ आगोबाट हात तान्नु, Sneezing ~ हाच्छिउँ गर्नु | It happens before you think. ~ सोच्नुअघि नै हुन्छ।
Which one do you choose to do? ~ आफ्नो इच्छाले गर्ने कुन हो? | Writing ~ लेख्नु, Kicking a ball ~ बल हान्नु, Singing ~ गाउनु | The brain plans it. ~ मस्तिष्कले योजना गर्छ।`,f:`
The gap between two nerve cells is a... ~ दुई स्नायु कोषबिचको खाली ठाउँ के हो? || Synapse ~ साइन्याप्स | Valve ~ भल्भ | Tendon ~ टेन्डन
How many pairs of cranial nerves have we? ~ हाम्रा कपाल स्नायु कति जोडी छन्? || 12 | 31 | 4
How many pairs of spinal nerves have we? ~ हाम्रा मेरु स्नायु कति जोडी छन्? || 31 | 12 | 100`}),
wk('Eye and ear ~ आँखा र कान','Rods see dim light; cones see colour. ~ रड कोषले मधुरो प्रकाश, कोन कोषले रङ देख्छ।','eye',{m:[
 what([['Cornea','कोर्निया',['Clear window at the front','अगाडिको पारदर्शी झ्याल']],['Iris','आइरिस',['Coloured ring','रङ्गीन घेरा']],['Pupil','पुतली',['Hole that lets light in','प्रकाश छिर्ने प्वाल']],['Retina','रेटिना',['Screen at the back','पछाडिको पर्दा']],['Lens','लेन्स',['Changes shape to focus','आकार फेरेर केन्द्रित गर्ने']]],'eye'),
 what([['Eardrum','कानको जाली',['Shakes when sound hits it','आवाजले हल्लिने']],['Cochlea','कक्लिया',['Snail shape that hears','शङ्खे किराजस्तो, सुन्ने भाग']],['Stirrup','स्टेप्स',['Smallest bone in the body','शरीरको सबैभन्दा सानो हाड']],['Semicircular canals','अर्धवृत्ताकार नली',['Keep our balance','सन्तुलन राख्ने']]],'ear'),
 pairs([['Short sight','निकटदृष्टि',['A lens that curves in','अवतल लेन्स']],['Far sight','दूरदृष्टि',['A lens that curves out','उत्तल लेन्स']],['Cataract','मोतिबिन्दु',['An operation','शल्यक्रिया']]],e=>`${e}: what puts it right?`,k=>`${k}: के ले ठिक हुन्छ?`,'glasses')],s:`
Which one is true of rods? ~ रड कोषबारे सत्य कुन हो? | Work in dim light ~ मधुरो प्रकाशमा काम गर्ने, See black and white ~ कालो सेतो देख्ने | They hold rhodopsin. ~ यसमा रोडोप्सिन हुन्छ।
Which one is true of cones? ~ कोन कोषबारे सत्य कुन हो? | See colour ~ रङ देख्ने, Need bright light ~ चर्को प्रकाश चाहिने, Packed in the yellow spot ~ पीत बिन्दुमा थुप्रिएका | There are red, green and blue ones. ~ रातो, हरियो र नीलो थरी हुन्छन्।`,f:`
Night blindness comes from too little... ~ रतन्धो केको कमीले हुन्छ? |carrot| Vitamin A ~ भिटामिन A | Vitamin C ~ भिटामिन C | Iron ~ फलाम
Where the optic nerve leaves, there is a... ~ आँखाको स्नायु निस्कने ठाउँलाई के भनिन्छ? |eye| Blind spot ~ अन्ध बिन्दु | Yellow spot ~ पीत बिन्दु | Pupil ~ पुतली
Which tube joins the ear and the throat? ~ कान र घाँटी जोड्ने नली कुन हो? |ear| Eustachian tube ~ युस्टेसियन नली | Windpipe ~ श्वासनली | Ureter ~ युरेटर
Who brought cheap cataract surgery to many in Nepal? ~ नेपालमा सस्तो मोतिबिन्दु शल्यक्रिया धेरैसम्म पुर्‍याउने को हुन्? |eye| Dr Sanduk Ruit ~ डा. सन्दुक रुइत | Sir Edmund Hillary ~ एडमन्ड हिलारी | Louis Pasteur ~ लुई पास्चर
Very loud music for hours can harm... ~ घण्टौँ धेरै चर्को सङ्गीतले के बिगार्छ? |headphone| Hair cells in the ear ~ कानका रोम कोष | The nose ~ नाक | The lens ~ लेन्स`}),
wk('Glands and hormones ~ ग्रन्थि र हर्मोन','Hormones travel in blood to a far target. ~ हर्मोन रगतबाट टाढाको अङ्गमा पुग्छ।','drop-of-blood',{m:[
 pairs([['Insulin','इन्सुलिन',['Pancreas','प्यान्क्रियाज']],['Thyroxine','थाइरोक्सिन',['Thyroid','थाइरोइड']],['Adrenaline','एड्रिनालिन',['Adrenal','एड्रिनल']],['Growth hormone','वृद्धि हर्मोन',['Pituitary','पिट्युटरी']],['Melatonin','मेलाटोनिन',['Pineal','पिनियल']]],e=>`Which gland makes ${e.toLowerCase()}?`,k=>`${k} कुन ग्रन्थिले बनाउँछ?`,'drop-of-blood'),
 what([['Insulin','इन्सुलिन',['Lowers blood sugar','रगतको चिनी घटाउने']],['Glucagon','ग्लुकागन',['Raises blood sugar','रगतको चिनी बढाउने']],['Adrenaline','एड्रिनालिन',['Gets you ready to run or fight','भाग्न वा लड्न तयार पार्ने']],['Parathormone','पाराथर्मोन',['Raises calcium in blood','रगतको क्याल्सियम बढाउने']],['Melatonin','मेलाटोनिन',['Sets the sleep clock','निद्राको घडी मिलाउने']]],'candy'),
 pairs([['Too little insulin','इन्सुलिन कम',['Diabetes','मधुमेह']],['Too little iodine','आयोडिन कम',['Goitre','गलगाँड']],['Too much growth hormone in a child','बच्चामा वृद्धि हर्मोन धेरै',['Gigantism','राक्षसकायता']],['Too little growth hormone in a child','बच्चामा वृद्धि हर्मोन कम',['Dwarfism','बौनापन']]],e=>`${e} can cause...`,k=>`${k} भए के हुन सक्छ?`,'stethoscope')],s:`
Which gland has no duct? ~ नली नभएको ग्रन्थि कुन हो? | Thyroid ~ थाइरोइड, Pituitary ~ पिट्युटरी, Adrenal ~ एड्रिनल | It sends hormones straight into blood. ~ यसले हर्मोन सिधै रगतमा पठाउँछ।
Which gland has a duct? ~ नली भएको ग्रन्थि कुन हो? | Salivary gland ~ र्‍याल ग्रन्थि, Sweat gland ~ पसिना ग्रन्थि, Tear gland ~ आँसु ग्रन्थि | Its juice runs down a tube. ~ यसको रस नलीबाट निस्कन्छ।`,f:`
Which gland is called the master gland? ~ मालिक ग्रन्थि भनेर कुनलाई भनिन्छ? |crown| Pituitary ~ पिट्युटरी | Liver ~ कलेजो | Sweat gland ~ पसिना ग्रन्थि
Which gland works both with and without a duct? ~ नलीसहित र नलीरहित दुवै काम गर्ने कुन हो? || Pancreas ~ प्यान्क्रियाज | Thyroid ~ थाइरोइड | Pineal ~ पिनियल
The state gives cheap iodised salt to stop... ~ सस्तो आयोडिनयुक्त नुन के रोक्न दिइन्छ? |salt| Goitre ~ गलगाँड | Fever ~ ज्वरो | Colds ~ रुघा`}),
wk('Reproduction and population ~ प्रजनन र जनसङ्ख्या','A baby grows in the womb for about nine months. ~ बच्चा करिब नौ महिना पाठेघरमा हुर्कन्छ।','baby',{m:[
 what([['Ovary','अण्डाशय',['Makes egg cells','अण्डा बनाउने']],['Womb','पाठेघर',['Where a baby grows','बच्चा हुर्कने ठाउँ']],['Placenta','सालनाल',['Brings food and oxygen to the baby','बच्चालाई खाना र अक्सिजन दिने']],['Testis','अण्डकोष ग्रन्थि',['Makes sperm cells','शुक्रकीट बनाउने']]],'baby'),
 pairs([['Oestrogen','इस्ट्रोजन',['Body changes in girls','किशोरीमा शारीरिक परिवर्तन']],['Testosterone','टेस्टोस्टेरोन',['Body changes in boys','किशोरमा शारीरिक परिवर्तन']],['Oxytocin','अक्सिटोसिन',['Helps the birth','जन्मिन मद्दत']],['Prolactin','प्रोल्याक्टिन',['Makes milk','दुध बनाउने']]],e=>`What does ${e.toLowerCase()} do?`,k=>`${k} को काम के हो?`,'baby-bottle'),
 ()=>{const p=R(2,20)*1000,b=R(20,35),d=R(5,15);return n([`A town of ${p} has ${b} births and ${d} deaths for each 1,000 people. How many more people in a year?`,`${p} जनाको सहरमा प्रतिहजार ${b} जन्म र ${d} मृत्यु। वर्षमा कति थपिन्छन्?`],(b-d)*p/1000,[10,p/1000,5],[`(${b} − ${d}) × ${p/1000} = ${(b-d)*p/1000}`],'busts-in-silhouette')},
 ()=>{const r=pick([1,2,5,7,10]);return n([`A population grows ${r}% a year. About when does it double? Use 70 ÷ rate.`,`जनसङ्ख्या वर्षमा ${r}% बढ्छ। दोब्बर हुन करिब कति वर्ष? 70 ÷ दर।`],70/r,[5,7,2],[`70 ÷ ${r} = ${70/r}`],'chart-increasing',x=>[`${x} years`,`${x} वर्ष`])}],f:`
Where do egg and sperm usually meet? ~ अण्डा र शुक्रकीट प्रायः कहाँ भेटिन्छन्? || Fallopian tube ~ डिम्बवाहिनी नली | Stomach ~ पेट | Kidney ~ मिर्गौला
How many chromosomes has a human egg cell? ~ मान्छेको अण्डामा कति क्रोमोजोम हुन्छन्? || 23 | 46 | 92
Periods are... ~ महिनावारी के हो? |calendar| Healthy and natural ~ स्वस्थ र प्राकृतिक | A disease ~ रोग | A sin ~ पाप
A pregnant mother needs... ~ गर्भवती आमालाई के चाहिन्छ? |stethoscope| Check-ups, good food and rest ~ जाँच, राम्रो खाना र आराम | Heavy loads ~ गह्रौँ भारी | Smoke ~ धुवाँ
The lawful age to marry in Nepal is... ~ नेपालमा विवाहको कानुनी उमेर कति हो? |ring| 20 years ~ 20 वर्ष | 16 years ~ 16 वर्ष | 12 years ~ 12 वर्ष
A graph with a wide base shows many... ~ फेद फराकिलो भएको जनसङ्ख्या पिरामिडले के देखाउँछ? |bar-chart| Children ~ बालबालिका | Old people ~ वृद्धवृद्धा | Visitors ~ पर्यटक`}),
wk('Health and harmful drugs ~ स्वास्थ्य र लागुपदार्थ','Say no, walk away, tell someone you trust. ~ नाइँ भन, हिँडिहाल, भरपर्दो मान्छेलाई भन।','stethoscope',{s:`
Which disease can spread? ~ सर्ने रोग कुन हो? | Tuberculosis ~ क्षयरोग, Hepatitis B ~ हेपाटाइटिस B, Typhoid ~ टाइफाइड | A germ passes from one to another. ~ रोगाणु एकबाट अर्कोमा सर्छ।
Which disease does not spread? ~ नसर्ने रोग कुन हो? | Diabetes ~ मधुमेह, Asthma ~ दम, High blood pressure ~ उच्च रक्तचाप | You cannot catch it from a friend. ~ साथीबाट सर्दैन।
Which one does NOT pass on HIV? ~ HIV नसर्ने कुन हो? | Shaking hands ~ हात मिलाउनु, Eating together ~ सँगै खानु, A mosquito bite ~ लामखुट्टेको टोकाइ | You can be a friend with no fear. ~ नडराई साथी बन्न सकिन्छ।
Which one can pass on HIV? ~ HIV सर्न सक्ने कुन हो? | A shared needle ~ एउटै सुई, Unchecked blood ~ नजाँचेको रगत | The virus gets into the blood. ~ भाइरस रगतमा पुग्छ।`,m:[
 pairs([['Alcohol','रक्सी',['Liver','कलेजो']],['Smoking','धूमपान',['Lungs','फोक्सो']],['Chewing tobacco','सुर्ती चपाउनु',['Mouth','मुख']]],e=>`${e} harms which part most?`,k=>`${k} ले सबैभन्दा बढी के बिगार्छ?`,'no-smoking'),
 ()=>{const w=R(9,17)*5,h=pick([1.5,1.6,2]),b=w/h/h,s=b.toFixed(1);return q([`Weight ${w} kg, height ${h} m. What is the BMI?`,`तौल ${w} किलो, उचाइ ${h} मिटर। BMI कति?`],s,[(b+4).toFixed(1),(b-3).toFixed(1)],[`${w} ÷ (${h} × ${h}) = ${s}`],'balance-scale')}],f:`
Needing a drug again and again is called... ~ लागुपदार्थ बारम्बार चाहिनुलाई के भनिन्छ? |warning| Addiction ~ लत | Fitness ~ तन्दुरुस्ती | Allergy ~ एलर्जी
A friend offers you a drug. You... ~ साथीले लागुपदार्थ दियो। तिमी के गर्छौ? || Say no and walk away ~ नाइँ भनेर हिँड्छौ | Try a little ~ अलिकति चाख्छौ | Hide it at home ~ घरमा लुकाउँछौ
A person who is addicted needs... ~ लतमा परेको व्यक्तिलाई के चाहिन्छ? |red-heart| Treatment and care ~ उपचार र माया | Shame ~ लाज | A beating ~ कुटाइ
Cells that divide without control cause... ~ कोष नियन्त्रणबिना विभाजन हुँदा के हुन्छ? || Cancer ~ क्यान्सर | A cold ~ रुघा | Goitre ~ गलगाँड
What helps the heart stay well? ~ मुटु स्वस्थ राख्न के ले मद्दत गर्छ? |running-shoe| Moving each day and less salt ~ दैनिक व्यायाम र कम नुन | Sitting all day ~ दिनभरि बस्नु | Fried food ~ तारेको खाना`}),
wk('How animals behave ~ जनावरको व्यवहार','Some acts are born in, some are learnt. ~ कुनै व्यवहार जन्मजात, कुनै सिकेको।','bird',{s:`
Which one is born in (innate)? ~ जन्मजात व्यवहार कुन हो? | A spider spinning a web ~ माकुराले जालो बुन्नु, A baby sucking milk ~ बच्चाले दुध चुस्नु, A moth flying to light ~ पुतली बत्तीतिर जानु | No one teaches it. ~ यो कसैले सिकाउँदैन।
Which one is learnt? ~ सिकेको व्यवहार कुन हो? | A dog sitting when told ~ भनेपछि कुकुर बस्नु, A parrot saying hello ~ सुगाले नमस्ते भन्नु, You riding a bicycle ~ साइकल चलाउनु | It comes with practice. ~ अभ्यासले आउँछ।`,m:[
 pairs([['Towards or away from light','प्रकाशतिर वा टाढा',['Phototaxis','फोटोट्याक्सिस']],['Towards or away from chemicals','रसायनतिर वा टाढा',['Chemotaxis','केमोट्याक्सिस']],['Towards or away from water flow','पानीको बहावतिर वा उल्टो',['Rheotaxis','रियोट्याक्सिस']],['Towards or away from heat','तापतिर वा टाढा',['Thermotaxis','थर्मोट्याक्सिस']]],e=>`Moving ${e.toLowerCase()} is...`,k=>`${k} जाने चाल कुन हो?`,'butterfly'),
 pairs([['Pavlov','पाभ्लोभ',['Dogs and a bell','कुकुर र घण्टी']],['Lorenz','लोरेन्ज',['Goslings that follow him','पछि लाग्ने हाँसका चल्ला']],['Von Frisch','फोन फ्रिस',['The dance of bees','मौरीको नाच']]],e=>`What is ${e} known for?`,k=>`${k} केका लागि चिनिन्छन्?`,'dog')],f:`
A round dance of a bee says food is... ~ मौरीको गोलो नाचले खाना कहाँ छ भन्छ? |honeybee| Near ~ नजिक | Far ~ टाढा | Bad ~ नराम्रो
A waggle dance of a bee says food is... ~ मौरीको ढाड हल्लाउने नाचले खाना कहाँ छ भन्छ? |honeybee| Far ~ टाढा | Near ~ नजिक | Gone ~ सकियो
Chicks follow the first moving thing they see. This is... ~ चल्लाले पहिले देखेको चल्ने चीज पछ्याउनु के हो? |baby-chick| Imprinting ~ इम्प्रिन्टिङ | Printing ~ छपाइ | Hibernation ~ शीतनिद्रा
Moving far each season is... ~ हरेक ऋतुमा टाढा जानुलाई के भनिन्छ? |bird| Migration ~ बसाइँसराइ | Mimicry ~ नक्कल | Moulting ~ काँचुली फेर्नु
Which birds fly over the Himalaya each year? ~ हरेक वर्ष हिमाल नाघ्ने चरा कुन हो? |snow-capped-mountain| Demoiselle cranes ~ कर्‍याङकुरुङ | Penguins ~ पेन्गुइन | Ostriches ~ अस्ट्रिच
Which chemical do ants use to leave a trail? ~ कमिलाले बाटो छाड्न के प्रयोग गर्छ? |ant| Pheromone ~ फेरोमोन | Paint ~ रङ | Sugar ~ चिनी
If a harmless noise is heard again and again, animals... ~ हानि नगर्ने आवाज बारम्बार सुन्दा जनावरले के गर्छन्? || Stop taking notice ~ वास्ता गर्न छाड्छन् | Fall ill ~ बिरामी पर्छन् | Grow bigger ~ ठुला हुन्छन्`}),
wk('Pollution ~ प्रदूषण','Reduce, reuse, recycle, and care for air, water and soil. ~ घटाऔँ, फेरि चलाऔँ, पुनःप्रयोग गरौँ।','factory',{m:[
 pairs([['CO₂','CO₂',['Warming of the Earth','पृथ्वी तात्नु']],['SO₂','SO₂',['Acid rain','अम्लीय वर्षा']],['CFC','CFC',['Hole in the ozone layer','ओजोन तहमा प्वाल']],['Very small dust','अति मसिनो धुलो',['Sick lungs','फोक्सोको रोग']],['Fertiliser in a lake','तालमा मल',['Too much algae','लेउ बढी हुनु']]],e=>`${e} is a main cause of...`,k=>`${k} के को मुख्य कारण हो?`,'factory'),
 ()=>{const a=R(1,9),k=R(2,3);return n([`Water has ${a} units of a poison. Each of ${k} steps up the food chain has 10 times more. How much at the top?`,`पानीमा विष ${a} एकाइ छ। ${k} चरणमा हरेक पटक 10 गुणा बढ्छ। माथि कति?`],a*10**k,[10,100,a],[`${a} × 10^${k} = ${a*10**k}`],'eagle')},
 ()=>{const a=pick([60,70,80]);return n([`Sound is ${a} dB. It gets 10 times stronger. How many dB now?`,`आवाज ${a} dB छ। 10 गुणा तीव्र भयो। अब कति?`.replace('dB','डेसिबल')],a+10,[10,5,20],[['10 times stronger adds 10 dB.','10 गुणा तीव्र भए 10 डेसिबल थपिन्छ।']],'loudspeaker',x=>[`${x} dB`,`${x} डेसिबल`])}],s:`
Which one makes the air cleaner? ~ हावा सफा बनाउने कुन हो? | Electric buses ~ विद्युतीय बस, Planting trees ~ रुख रोप्नु, Cycling ~ साइकल चलाउनु | It makes less smoke. ~ यसले धुवाँ घटाउँछ।
Which one makes the air dirtier? ~ हावा फोहोर बनाउने कुन हो? | Burning plastic ~ प्लास्टिक जलाउनु, Old diesel trucks ~ पुराना डिजेल ट्रक, Brick kiln smoke ~ इँटाभट्टाको धुवाँ | It puts poison in the air. ~ यसले हावामा विष हाल्छ।`,f:`
High BOD means the water is... ~ BOD धेरै हुनु भनेको पानी कस्तो हुनु हो? |fish| Dirty ~ फोहोर | Clean ~ सफा | Salty ~ नुनिलो
Which layer shields us from ultraviolet light? ~ पराबैजनी किरणबाट कुन तहले जोगाउँछ? |sun| Ozone ~ ओजोन | Soil ~ माटो | Cloud ~ बादल
Which river of Kathmandu needs our care? ~ काठमाडौँको कुन नदीलाई हाम्रो हेरचाह चाहिएको छ? |water-wave| Bagmati ~ बागमती | Thames ~ थेम्स | Nile ~ नाइल`}),
wk('New tools for life ~ जीवनका नयाँ प्रविधि','A new organ must match the body. ~ नयाँ अङ्ग शरीरसँग मिल्नुपर्छ।','hospital',{m:[
 what([['Transplant','प्रत्यारोपण',['A sick organ is changed for a healthy one','बिग्रेको अङ्ग फेर्नु']],['IVF','IVF',['Egg and sperm meet in a dish','अण्डा र शुक्रकीट भाँडोमा मिलाउनु']],['Amniocentesis','एम्नियोसेन्टेसिस',['Testing the water round an unborn baby','गर्भको पानी जाँच्नु']],['Transgenic animal','ट्रान्सजेनिक जनावर',['It carries a gene from another kind','अर्को जातको जिन बोकेको']]],'hospital'),
 pairs([['Broiler','ब्रोइलर',['Meat','मासु']],['Layer','लेयर',['Eggs','अण्डा']],['Cow such as Jersey','जर्सी गाई',['Milk','दुध']]],e=>`${e}: what is it kept for?`,k=>`${k} केका लागि पालिन्छ?`,'chicken'),
 ()=>{const k=pick([21]),d=R(1,20);return n([`A hen’s egg hatches in 21 days. ${d} days have gone. How many are left?`,`कुखुराको अण्डा 21 दिनमा कोरलिन्छ। ${d} दिन गयो। कति बाँकी?`],21-d,[1,2,3],[`21 − ${d} = ${21-d}`],'hatching-chick')},
 ()=>{const p=R(2,20),y=pick([200,300,250]);return n([`Each hen lays ${y} eggs a year. How many from ${p} hens?`,`हरेक कुखुराले वर्षमा ${y} अण्डा दिन्छ। ${p} वटाले कति?`],p*y,[y,100,50],[`${y} × ${p} = ${p*y}`],'egg')}],s:`
Which one is a major carp? ~ मुख्य कार्प माछा कुन हो? | Rohu ~ रहु, Catla ~ भाकुर, Mrigal ~ नैनी | It lives well in warm ponds. ~ यो न्यानो पोखरीमा राम्ररी बाँच्छ।
Which fish likes cold water? ~ चिसो पानी मन पराउने माछा कुन हो? | Rainbow trout ~ रेन्बो ट्राउट, Asala ~ असला | It is found in hill rivers. ~ यो पहाडी नदीमा पाइन्छ।`,f:`
The body attacking a new organ is called... ~ शरीरले नयाँ अङ्गलाई नस्वीकार्नुलाई के भनिन्छ? || Rejection ~ अस्वीकार | Digestion ~ पाचन | Migration ~ बसाइँसराइ
In Nepal, using a test to learn a baby’s sex to end the pregnancy is... ~ नेपालमा लिङ्ग पहिचान गरी गर्भपतन गराउनु के हो? |balance-scale| Against the law ~ गैरकानुनी | Needed ~ आवश्यक | Free ~ निःशुल्क
The first animal cloned from a grown cell was the sheep... ~ वयस्क कोषबाट बनेको पहिलो क्लोन भेडाको नाम के हो? |ewe| Dolly ~ डली | Molly ~ मोली | Polly ~ पोली
Bird flu is a disease of... ~ बर्डफ्लु केको रोग हो? |chicken| Poultry ~ कुखुरापङ्क्षी | Fish ~ माछा | Rice ~ धान
Raising several kinds of fish in one pond makes use of... ~ एउटै पोखरीमा धेरै जातका माछा पाल्दा के को प्रयोग हुन्छ? |fish| Food at every depth ~ हरेक गहिराइको खाना | One food only ~ एउटै खाना | No food ~ खानै नचाहिने`}),
wk('Microbes: harm and help ~ सूक्ष्मजीव: हानि र लाभ','Wash hands, drink safe water and take vaccines. ~ हात धोऔँ, सफा पानी पिऔँ, खोप लगाऔँ।','microbe',{m:[
 pairs([['Typhoid','टाइफाइड',['A bacterium','जीवाणु']],['Measles','दादुरा',['A virus','भाइरस']],['Malaria','मलेरिया',['A protozoan','प्रोटोजोआ']],['Ringworm','दाद',['A fungus','ढुसी']],['Roundworm illness','जुकाको रोग',['A worm','जुका']]],e=>`What causes ${e.toLowerCase()}?`,k=>`${k} के ले लाग्छ?`,'microbe'),
 pairs([['Malaria','मलेरिया',['Anopheles mosquito','एनोफिलिज लामखुट्टे']],['Dengue','डेङ्गु',['Aedes mosquito','एडिस लामखुट्टे']],['Cholera','हैजा',['Dirty water','फोहोर पानी']],['Tuberculosis','क्षयरोग',['Coughs in the air','हावामा खोकी']],['Kala-azar','कालाजार',['Sandfly','भुसुना']],['Rabies','रेबिज',['Bite of a sick dog','रोगी कुकुरको टोकाइ']]],e=>`How does ${e.toLowerCase()} spread?`,k=>`${k} कसरी सर्छ?`,'mosquito'),
 pairs([['BCG','BCG',['Tuberculosis','क्षयरोग']],['OPV','OPV',['Polio','पोलियो']],['MR','MR',['Measles and rubella','दादुरा र रुबेला']],['HPV','HPV',['Cervical cancer','पाठेघरको मुखको क्यान्सर']]],e=>`What does the ${e} vaccine stop?`,k=>`${k} खोपले के रोक्छ?`,'syringe'),
 first([['Screens catch big waste','जालीले ठुलो फोहोर रोक्छ'],['Mud settles down','हिलो थिग्रिन्छ'],['Microbes eat the waste','सूक्ष्मजीवले फोहोर खान्छन्'],['Chlorine kills germs','क्लोरिनले रोगाणु मार्छ']],'Cleaning dirty water: which step comes first?','फोहोर पानी सफा गर्दा पहिले के हुन्छ?','droplet')],s:`
Which food needs microbes? ~ सूक्ष्मजीव चाहिने खाना कुन हो? | Curd ~ दही, Gundruk ~ गुन्द्रुक, Bread ~ पाउरोटी, Cheese ~ चिज | Tiny living things change it. ~ मसिना जीवले यसलाई फेर्छन्।
Which food does not need microbes? ~ सूक्ष्मजीव नचाहिने खाना कुन हो? | Boiled rice ~ भात, Fried egg ~ तारेको अण्डा, Orange juice ~ सुन्तलाको रस | We only cook or press it. ~ हामी पकाउँछौँ वा निचोर्छौँ मात्र।`,f:`
Who made the first vaccine, for smallpox? ~ बिफरको पहिलो खोप कसले बनाए? |syringe| Edward Jenner ~ एडवर्ड जेनर | Albert Einstein ~ अल्बर्ट आइन्स्टाइन | Gregor Mendel ~ ग्रेगर मेन्डेल
Antibodies are made by... ~ एन्टिबडी के ले बनाउँछ? |shield| B cells ~ B कोष | Red cells ~ रातो रक्तकोष | Skin ~ छाला
A dog bites you. First you... ~ कुकुरले टोक्यो। पहिले के गर्ने? |dog| Wash with soap 15 minutes, see a doctor ~ साबुनपानीले 15 मिनेट धुने, अस्पताल जाने | Wait a month ~ महिना दिन कुर्ने | Put chilli on it ~ खुर्सानी लगाउने`})
];
}
