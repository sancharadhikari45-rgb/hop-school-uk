/* YEAR 7 HISTORY AND GEOGRAPHY (ages 11 to 12). 39 weeks each, one lesson a week.
   History: 1066 to about 1600, in Britain and the wider world. Geography: maps, rocks, weather, rivers, cities, people, Africa and ice.
   The line formats are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:h,back:hb}=KIT.weeks('history',7), {wk:g,back:gb}=KIT.weeks('geography',7);
COURSE[7].history=[
/* ---- autumn term: 1066 and the medieval world ---- */
h('What do historians do?','Ask, dig, check, argue.','magnifying-glass-tilted-left',`
is a primary source|a diary from the time, an old coin, a letter by a king, a pot from a dig|It was made at the time.
is a secondary source|a school textbook, a new film about knights, a history website|It was made later.`,`
chronology = putting events in time order
century = a hundred years
interpretation = one person’s view of the past
archaeologist = digs up the past
medieval = from the Middle Ages
provenance = who made a source, when and why
significance = why something still matters`,`
Which century is 1066 in?|The 11th|The 10th|The 16th|1001 to 1100 is the 11th century.
What does AD 500 mean?|500 years after the date given for Jesus’ birth|500 years ago|500 years before Jesus|CE means the same.
Two historians disagree. Why might that be?|They use different evidence|One must be lying|History has no facts|New finds can change minds too.
A king pays for a book about himself. What do you ask?|Is it one-sided?|How heavy is it?|Is it in colour?|He would want to look good.
When were the Middle Ages, more or less?|500 to 1500|1500 to 1900|1 to 500|They come between Rome and the Tudors.`),
h('1066: who should be king?','One throne and three hungry men.','crown',`
wanted the throne in 1066|Harold Godwinson, William of Normandy, Harald Hardrada|Each said it was his.
was never king of England in 1066|a pope, a monk, a miller|Only three great lords fought for it.`,`
Edward the Confessor = died in January 1066 with no child
Harold Godwinson = the most powerful earl in England
William = the Duke of Normandy
Harald Hardrada = the King of Norway
Witan = the council that chose Harold
heir = the person next in line
oath = a holy promise`,`
What did William say Harold had done?|Sworn to help him become king|Stolen his horse|Married his sister|It was a promise on holy bones, William said.
Who chose Harold as king?|The Witan|The Pope|William|He was crowned the day after Edward was buried.
What appeared in the sky in April 1066?|Halley’s Comet|A rainbow|A dragon|Many thought it was a bad sign.
Which one was English?|Harold Godwinson|William|Harald Hardrada|The others came from Normandy and Norway.
Who gave William a holy banner?|The Pope|Harold|A Viking|It made people think God was on his side.`),
h('The Battle of Hastings','Three battles in one autumn.','crossed-swords',`
helped William win|a trick retreat, archers, knights on horses, Harold’s tired men|It gave him the edge.
helped Harold at first|the top of the hill, the shield wall|It was hard to break.`,`
Stamford Bridge = where Harold beat the Norwegians
Senlac Hill = where the English stood at Hastings
housecarl = Harold’s best trained fighter
fyrd = ordinary men called up to fight
shield wall = shields locked side by side
cavalry = soldiers on horses
feigned retreat = pretending to run away`,`
When was the Battle of Hastings?|14 October 1066|25 December 1066|5 January 1066|It lasted most of a day.
Why were Harold’s men so tired?|They had just marched from the north|They had been at a feast|They had swum the sea|They won at Stamford Bridge only 19 days before.
Why did the shield wall break?|Men ran down the hill to chase the Normans|It rained|The shields were paper|The Normans turned and cut them down.
How did Harold die?|We are not sure: maybe an arrow, maybe swords|He drowned|He fell ill|The Bayeux Tapestry can be read in two ways.
When was William crowned?|Christmas Day 1066|The day of the battle|Easter 1070|It was in Westminster Abbey.`),
h('The Bayeux Tapestry','A comic strip 70 metres long.','thread',`
is in the Bayeux Tapestry|ships, horses, a comet, a feast|Look closely: there is so much to see.
is not in the Bayeux Tapestry|guns, trains, printed books|They had not been made yet.`,`
tapestry = a picture woven in cloth
embroidery = a picture sewn on cloth with a needle
Bishop Odo = William’s half-brother, who probably paid for it
Bayeux = a town in Normandy
bias = being on one side
border = the strip of small pictures at the edge
Latin = the language of the words on it`,`
What is it really, if not a tapestry?|An embroidery|A painting|A photo|Wool thread is sewn on linen.
Where was it probably made?|In England|In Norway|In Rome|English needlework was famous.
Whose side is it on?|Mostly the Normans’|Mostly Norway’s|Nobody’s at all|The winners paid for it.
Is it still useful if it is biased?|Yes, it shows what Normans wanted people to think|No|Only for sewing|It also shows clothes, ships and weapons.
Which part is missing?|The end|The start|The middle|It may have shown William’s crowning.`),
h('How William took control','Castles, fear, land and lists.','fire',`
is how William kept control|building castles, burning the north, giving land to Normans, making a great survey|It showed who was in charge.
is not how William kept control|holding a vote, giving land back, leaving England for good|He did none of that.`,`
rebellion = rising up against a ruler
Harrying of the North = William burned farms and thousands starved
Hereward the Wake = led rebels in the marshes of Ely
baron = a lord who got land from the king
conquest = taking over a land by force
famine = when there is no food
survey = a careful list of facts`,`
When did the Harrying of the North begin?|1069|1215|1348|It went on into 1070.
Why did William burn crops in the north?|So rebels could not live there|To make bread|By mistake|A monk wrote that he could never praise it.
Who got most of the English land?|Norman lords|Farmers|Vikings|By 1086 very few English lords were left.
Which language did the new lords speak?|French|Greek|Welsh|That is why we say beef and not just cow.
Where did Hereward hide?|The marshes near Ely|The Tower of London|Scotland|Boats and mud kept the Normans out for a time.`),
h('Castles: wood, then stone','Look at the hill, the wall, the water.','castle',`
is part of a motte and bailey castle|a mound, a wooden tower, a yard, a fence of stakes|It was quick to build.
is part of a later stone castle|a stone keep, a drawbridge, a moat with towers, thick walls|It was slow and strong.`,`
motte = a big mound of earth
bailey = the yard at the bottom
keep = the strong main tower
moat = a deep ditch, often with water
portcullis = a heavy gate that drops down
siege = surrounding a castle until it gives in
trebuchet = a giant machine that throws rocks`,`
Why were the first castles made of wood?|They were fast to build|Wood never burns|Stone was not found yet|One could be up in weeks.
What was wrong with wooden castles?|They burned and rotted|They were too tall|They were too warm|So stone took over.
Why are many towers round?|No weak corners|They are pretty|Round rooms are warm|Rocks bounce off a curve, and miners cannot bring down a corner.
How could you win a siege with no fight?|Wait until the food runs out|Sing|Send flowers|Some sieges lasted for months.
Which stone tower did William start in London?|The White Tower|Big Ben|The Shard|It is the heart of the Tower of London.
Why do spiral stairs often turn clockwise?|Nobody is sure: maybe to help defenders|To save stone|For dancing|Historians still argue about it.`),
h('Domesday Book and the feudal system','Who owns what, and who owes whom.','clipboard',`
was above a knight|the king, a baron, a bishop|They held more land.
was below a knight|a villein, a serf, a freeman farmer|They worked the land.`,`
feudal system = land in return for service
homage = kneeling to promise loyalty
knight = fights on a horse for his lord
villein = a peasant who could not leave the village
Domesday Book = a list of land and animals in 1086
manor = a lord’s house and land
tax = money paid to the king`,`
Who was at the top of the feudal system?|The king|The knights|The peasants|He owned all the land.
What did a baron give the king?|Knights and loyalty|A song|Nothing|In return he got land.
Why did William want Domesday Book?|To know what tax he could get|To find a friend|To learn to read|It covers more than 13,000 places.
Why was it called Domesday?|It was as final as Judgement Day|It was dark|It was a Monday|You could not argue with it.
What was missing from Domesday Book?|London and Winchester|All sheep|All mills|Parts of the north were missed as well.`),
h('Life in a medieval village','Up with the sun, to bed with the dark.','sheaf-of-rice',`
was eaten by peasants|pottage, rye bread, onions, ale|It was cheap and filling.
was eaten by rich lords|venison, white bread, spiced wine, swan|It cost a lot or was forbidden to others.`,`
pottage = thick vegetable stew
fallow = a field left to rest
strip = a long thin piece of a field
tithe = a tenth of your crop for the Church
reeve = the man who ran the lord’s farm work
harvest = when crops are cut
common land = land all could use for animals`,`
How many big fields did many villages have?|Three|One|Ten|One of them rested each year.
Why leave a field fallow?|To let the soil recover|To play games|For the king|They had no bags of fertiliser.
Where did the animals sleep in winter?|Often in the house|In a zoo|In the church|It helped keep the family warm.
Who had to use the lord’s mill?|The villagers|The king|The monks|And they had to pay for it.
What work did a villein owe?|Days on the lord’s land|A day at school|None|Two or three days a week was common.`),
h('Towns, guilds and markets','“Town air makes you free.”','baguette-bread',`
was a job in a medieval town|baker, tanner, weaver, goldsmith|Many streets are still named after them.
could not be a job then|bus driver, web designer, plumber of gas|Nobody had thought of it.`,`
guild = a group that ran one trade
apprentice = a young person learning a trade
journeyman = a worker paid by the day
master = made a masterpiece and ran a shop
charter = a paper that gave a town rights
curfew = when fires were covered at night
merchant = buys and sells goods`,`
How long was an apprentice trained?|About seven years|A week|One day|They lived with the master.
Why did shops hang a picture sign?|Few people could read|Paper was free|It was the law of art|A boot for a shoemaker, for example.
What did people throw in the street?|Waste of all kinds|Only flowers|Nothing|Towns did pay men to clear it, too.
A villein lives in a town for a year and a day. What happens?|They are free|They must go home|They become a lord|It was the custom in many towns.
What was England’s biggest export?|Wool|Tea|Coal|It made some towns very rich.`),
h('The power of the Church','Bells, tithes, monks and hell fire.','church',`
is what monks did|copied books, prayed at night, cared for the sick, kept bees|Their day was split by bells.
is not what monks did|got married, owned gold rings, led armies for fun|They made vows to God.`,`
monastery = where monks live
nun = a woman who gives her life to God
abbot = the head of a monastery
pilgrim = someone on a holy journey
Doom painting = shows heaven and hell on a church wall
relic = a holy object, like a saint’s bone
vow = a promise to God`,`
Why paint heaven and hell on a wall?|Most people could not read|To hide cracks|It was cheap wallpaper|You learned what might come after death.
What were the three vows of a monk?|Poverty, chastity, obedience|Faith, hope and chips|Sleep, eat, pray|No money, no marriage, do as the abbot says.
What did people pay the Church?|A tithe|A ticket|A toll|One tenth of all they grew.
Who was the head of the Church in Europe?|The Pope|The King of England|The Queen of Spain|He lived in Rome.
Who looked after the sick?|Monks and nuns|Hospitals of the NHS|Nobody at all|They grew herbs for medicine.`),
h('Murder in the cathedral','King Henry II against his old friend.','candle',`
was on the king’s side|the four knights, Henry II, Henry’s young heir|They wanted the king to rule the Church courts.
was on Becket’s side|the Pope, the monks of Canterbury, pilgrims|They said the Church was free of the king.`,`
Thomas Becket = Archbishop of Canterbury
Henry II = king from 1154 to 1189
archbishop = a top leader in the Church
martyr = dies for what they believe
exile = being sent or kept away from home
shrine = a holy place to visit
penance = something you do to say sorry to God`,`
When was Becket killed?|29 December 1170|14 October 1066|15 June 1215|It was inside his own cathedral.
Why did Henry choose Becket at first?|He thought a friend would obey him|He hated him|By drawing lots|But Becket changed and stood up for the Church.
What did they fight about?|Who should judge priests who broke the law|A horse|Food|Church courts were softer.
What did Henry do to say sorry?|Walked barefoot and was whipped by monks|Sent a card|Nothing|It was in 1174.
Which famous poem has pilgrims going to Becket’s shrine?|The Canterbury Tales|Beowulf|The Odyssey|Chaucer wrote it about 1390.`),
h('The Crusades: why go?','Holy war, or a hunt for land?','shield',`
was a reason to go on crusade|to have sins forgiven, to win land, for adventure, because the Pope asked|People had more than one reason.
was a danger on the way|thirst, disease, being robbed, shipwreck|Many never came home.`,`
crusade = a war the Pope called holy
Jerusalem = a city holy to Jews, Christians and Muslims
Pope Urban II = called the First Crusade in 1095
Seljuk Turks = Muslim rulers who held Jerusalem
pilgrimage = a journey to a holy place
Holy Land = the area round Jerusalem
Outremer = the lands the crusaders took`,`
When did the First Crusade take Jerusalem?|1099|1066|1215|Many people in the city were killed.
Who else suffered from crusaders in Europe?|Jewish people|The Vikings|The Romans|Mobs attacked them in towns on the Rhine.
What did Europeans learn from the Muslim world?|Medicine, maths and new foods|How to make fire|Nothing|Lemons, sugar and better maps came west.
How many main crusades to the Holy Land were there?|About eight or nine|One|A hundred|They went on for nearly 200 years.
Why must we read sources from both sides?|Each side tells it in its own way|To take longer|It is the law|Arab writers saw it as an invasion.`),
h('Saladin and Richard','Two leaders and one city.','horse-face',`
is true of Saladin|took Jerusalem in 1187, ruled Egypt and Syria, spared many people|He is a hero to many.
is true of Richard I|spent about six months of his reign in England, was called the Lionheart, was held for ransom|He loved war more than home.`,`
Saladin = the Muslim leader who won back Jerusalem
Richard the Lionheart = led the Third Crusade
sultan = a Muslim ruler
truce = an agreement to stop fighting
ransom = money paid to free a prisoner
chivalry = a code of honour for knights
Acre = a port taken by Richard in 1191`,`
Did Richard win Jerusalem?|No, but pilgrims were let in|Yes|He never tried|He made a truce in 1192.
Did Richard and Saladin ever meet?|No, as far as we know|Yes, for tea|They were brothers|They sent messages and even gifts.
What did Richard do at Acre that shocked people?|Killed about 2,700 prisoners|Sang all night|Gave away his crown|Chivalry was not for all.
Who paid Richard’s ransom?|The people of England, in tax|Saladin|The Vikings|It was a huge sum, 150,000 marks.
Which language did Richard mostly speak?|French|English|Arabic|His mother was Eleanor of Aquitaine.`),
hb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: kings, parliaments and nations ---- */
h('Bad King John?','Lost land, high tax, angry barons.','money-bag',`
made people angry with John|high taxes, losing Normandy, a row with the Pope, taking hostages|His barons turned on him.
is something John did well|working hard as a judge, building up a navy, keeping good records|Some historians say he was unlucky.`,`
King John = ruled from 1199 to 1216
interdict = the Pope shut the churches of England
Runnymede = the field where Magna Carta was agreed
clause = one part of a law or contract
civil war = a war inside one country
Robin Hood = a hero of legend, not proved to be real
Magna Carta = a list of rules even a king must keep`,`
Where did the Magna Carta agreement happen?|Runnymede, by the Thames|Hastings|York|It was in June 1215.
Did Magna Carta help all people at once?|No, mostly free men|Yes, all|Only women|Most peasants were not free.
Which idea from it still matters?|No prison without a fair trial|No homework|No tax ever|It is in the laws of many countries.
Did John keep his word?|No, war began within months|Yes, always|He forgot|The Pope let him off his oath.
Who writes the stories of “bad” King John?|Often monks who hated him|His mum|John|He had taken the Church’s money.`),
h('The first parliaments','From the king’s friends to towns and shires.','classical-building',`
came to Simon de Montfort’s parliament|barons, bishops, knights, men from towns|It was wider than before.
did not come to the first parliaments|women, poor peasants, children|They had no voice yet.`,`
parliament = a meeting to talk about laws and tax
Simon de Montfort = called a famous parliament in 1265
Henry III = John’s son, king for 56 years
Edward I = called the Model Parliament in 1295
House of Commons = where knights and townsmen met
House of Lords = where nobles and bishops met
represent = speak for other people`,`
What does the French word parler mean?|to speak|to vote|to pay|Parliament means a talk.
Why did kings call parliaments?|They needed money for war|To dance|To pick a queen|People wanted something back for their tax.
What happened to Simon de Montfort?|He was killed at Evesham in 1265|He became king|He went to space|But the idea lived on.
Who could vote for a knight of the shire?|Some men with land|All people|Only monks|Votes for all took another 660 years or so.
When did Commons and Lords begin to meet apart?|In the 1300s|In 1066|In 1900|They still do.`),
h('Women with power','Matilda, Eleanor and many without a crown.','princess',`
was a powerful medieval woman|Empress Matilda, Eleanor of Aquitaine, Hildegard of Bingen|She changed events or ideas.
was a job many medieval women did|brewing ale, spinning wool, selling at market|Most women worked hard.`,`
Empress Matilda = fought Stephen for the English crown
Eleanor of Aquitaine = queen of France, then of England
the Anarchy = the war between Matilda and Stephen
Hildegard = a nun who wrote music and science
dowry = money or land given at a wedding
regent = rules for a king who is away or too young
widow = a woman whose husband has died`,`
Why did some barons not want Matilda?|She was a woman|She was poor|She was French|They had sworn to accept her, then broke it.
How did Matilda escape from Oxford Castle?|In white, over the snow|By plane|In a barrel|It was in the winter of 1142.
Whose son became King Henry II?|Matilda’s|Stephen’s|Eleanor’s|That was the deal that ended the war.
Which women had most freedom?|Widows with land|Girls of ten|Married women|A husband controlled his wife’s goods.
What did Eleanor do when Richard was in prison?|Raised the ransom|Took his crown|Nothing|She was about 70 years old.`),
h('Wales: castles and princes','Edward I builds a ring of stone.','dragon',`
is a castle Edward I built in Wales|Conwy, Caernarfon, Harlech, Beaumaris|He built a ring of them.
is a castle in England|Dover, Warwick, Windsor|It is not in Wales.`,`
Llywelyn ap Gruffudd = the last native Prince of Wales to rule
Edward I = the king who conquered Wales
Owain Glyndŵr = led a Welsh revolt from 1400
Caernarfon = where Edward’s son was born in 1284
bard = a Welsh poet and singer
Prince of Wales = the title given to the king’s eldest son
concentric = walls inside walls`,`
When was Llywelyn killed?|1282|1066|1485|Wales then lost its own rule.
Why did Edward build castles by the sea?|Ships could bring food in a siege|For the beach|To fish|The Welsh could not block the water.
Who was the first English Prince of Wales?|Edward’s son, the later Edward II|King John|William I|He got the title in 1301.
What did Owain Glyndŵr want?|A free Wales with its own parliament and universities|To be King of France|A bigger castle|No one knows where he died.
What is a concentric castle?|One with rings of walls|One with no walls|One made of wood|Beaumaris is a near perfect one.`),
h('Scotland: Wallace and Bruce','A spider, a schiltron and a free nation.','flexed-biceps',`
is a battle the Scots won|Stirling Bridge, Bannockburn|The English lost.
is a battle the English won|Falkirk, Dunbar|The Scots lost.`,`
William Wallace = won at Stirling Bridge in 1297
Robert the Bruce = King of Scots who won at Bannockburn
schiltron = a tight ring of long spears
Bannockburn = the great Scottish win of 1314
Stone of Destiny = the stone Scottish kings sat on
Declaration of Arbroath = a letter in 1320 asking for freedom
Balliol = the king Edward I chose and then removed`,`
What did Edward I take to London in 1296?|The Stone of Destiny|A dragon|The Loch Ness Monster|It went back to Scotland in 1996.
How did Wallace win at Stirling Bridge?|He waited until half the enemy had crossed|He used guns|He hid in a horse|The bridge was very narrow.
What did Wallace’s death show?|How cruel Edward could be|That he was old|That Scotland gave up|He was killed in London in 1305.
What does the story of Bruce and the spider teach?|Keep trying|Clean your cave|Spiders bite|It was first told hundreds of years later.
Which king lost at Bannockburn?|Edward II|Edward I|Henry VIII|His army was much bigger.`),
h('The Black Death across the world','One tiny germ and three continents.','rat',`
is a cause people believed then|bad air, the planets, God’s anger, poisoned wells|They did not know about germs.
is a cause we know now|bacteria, flea bites, coughs from sick people|Science found it in the 1890s.`,`
bubonic plague = gives big black swellings
pneumonic plague = spreads by coughs
flagellant = whipped himself to say sorry to God
quarantine = being kept apart, from the Italian for forty days
Yersinia pestis = the germ that caused it
scapegoat = someone blamed for no good reason
labour shortage = not enough workers`,`
When did it reach England?|1348|1066|1666|It came by ship to Dorset.
About how many people in Europe died?|A third to a half|One in a hundred|All of them|Whole villages were left empty.
Which group was cruelly blamed in Europe?|Jewish people|Vikings|Farmers|Thousands were murdered. It was a lie.
What did the few workers left ask for?|Higher pay|Less food|More work|The king made a law to stop them in 1351.
Which places outside Europe were hit?|Egypt and Syria|Australia|Peru|Cairo was one of the biggest cities in the world.`),
h('Medieval doctors and medicine','Four humours, leeches and honey.','jar',`
is one of the four humours|blood, phlegm, black bile, yellow bile|People thought illness came when they were out of balance.
is something that did help|honey on a wound, willow bark, clean water, rest|We know why today.`,`
humours = four liquids people thought were in the body
bloodletting = letting blood out to make you well
leech = a worm that sucks blood
apothecary = sold herbs and medicines
barber-surgeon = cut hair and cut off limbs
Ibn Sina = a Persian doctor whose book was used for 600 years
Galen = an ancient doctor people trusted too much`,`
You are hot and red. What would a medieval doctor say?|You have too much blood|You have a virus|You need a scan|So he would take some out.
Why is honey good on a cut?|It kills germs|It is sweet|It is gold|It keeps the wound damp as well.
Why did doctors look at urine?|Its colour told them about the humours|To cook|For fun|They had charts of twenty colours.
Why did ideas change so slowly?|The Church backed Galen|People liked pain|Doctors were asleep|Cutting up bodies was often banned.
Where were some of the best hospitals?|Baghdad and Cairo|London|Paris|Doctors there had to pass exams.`),
h('Law and order in the Middle Ages','Hue, cry and hot iron.','balance-scale',`
is a medieval way to judge|trial by combat, trial by hot iron, a local jury|There were no police to look for clues.
is a medieval punishment|the stocks, a fine, hanging, the pillory|It was done where all could see.`,`
hue and cry = shouting so all chase a thief
tithing = ten men who watched over each other
trial by ordeal = God shows who is guilty
stocks = hold your feet so people can mock you
sanctuary = safety inside a church
sheriff = the king’s man in a shire
outlaw = has lost the help of the law`,`
In trial by cold water you sink. What does it mean?|You are innocent|You are guilty|You are a fish|They hoped to pull you out in time.
When did the Church stop trial by ordeal?|1215|1066|1666|Juries took over in England.
What happened if you did not join the hue and cry?|You were fined|You got a prize|Nothing|It was everyone’s job.
How long could you stay in sanctuary?|40 days|One hour|Ten years|Then you faced trial or left the country.
Who kept the peace before the police?|Ordinary people and the sheriff|Robots|The army|The police began in 1829.`),
h('The Hundred Years War','It lasted 116 years!','bow-and-arrow',`
was a win for England|Crécy, Poitiers, Agincourt|Longbows won the day.
was a win for France|Orléans, Castillon|France won the war in the end.`,`
longbow = a tall bow that could shoot 200 metres and more
Agincourt = Henry V’s win in 1415
Joan of Arc = a farm girl who led French soldiers
Henry V = the king who won at Agincourt
dauphin = the heir to the French throne
heretic = someone the Church says has false beliefs
Calais = the last French town England held`,`
When did the war begin and end?|1337 to 1453|1066 to 1166|1914 to 1918|There were long rests in between.
Why did Edward III say France was his?|His mother was a French princess|He won it at cards|He found it|French lords chose another king.
What slowed the French knights at Agincourt?|Thick mud|Snow|A wall|Arrows did the rest.
How old was Joan of Arc when she died?|About 19|About 50|About 8|She was burned in 1431, and made a saint in 1920.
What did the war do for England?|People began to feel more English|It won all France|It ended tax|Kings began to use English, not French.`),
h('The Mongol Empire','From tents on the grass to half the known world.','horse-face',`
is true of the Mongols|they rode small tough horses, they lived in round tents, they had a fast post system|They were nomads of the steppe.
is not true of the Mongols|they had a great wall, they hated trade, they never lost a battle|Check the facts.`,`
Genghis Khan = joined the tribes together in 1206
steppe = wide flat grassland
nomad = moves from place to place
ger = a round felt tent
Kublai Khan = the grandson who ruled China
yam = the Mongol horse post
khan = a Mongol leader`,`
What was Genghis Khan’s first name?|Temüjin|Marco|Kublai|Genghis Khan is a title.
How big was the empire?|The biggest joined-up land empire ever|As big as Wales|As big as Rome|It went from Korea to Hungary.
What happened to Baghdad in 1258?|The Mongols destroyed it|It was built|It voted|Books of the House of Wisdom were lost.
What good came of Mongol rule?|Safer trade across Asia|Free cars|No more war|It is called the Mongol Peace.
What did the Mongols do with new faiths?|Mostly let people keep their own|Banned them all|Made all pray to the Sun|Craft workers were often spared as well.`),
h('The Silk Road','Silk one way, gold the other, ideas both ways.','two-hump-camel',`
came west along the Silk Road|silk, paper, gunpowder, porcelain|It came from China.
went east along the Silk Road|horses, glass, gold, grapes|China wanted it.`,`
Silk Road = trade routes across Asia
caravan = traders who travel as a group
Marco Polo = a traveller from Venice who told of China
oasis = water in a desert
Samarkand = a rich trading city in Central Asia
Ibn Battuta = a Moroccan who travelled 117,000 km
porcelain = fine white pottery`,`
Why did traders go in groups?|For safety|To sing|To save camels|There were bandits and deserts.
Did most traders go all the way?|No, goods were passed on from town to town|Yes|Only on Sundays|Prices rose at each stop.
What else moved on the Silk Road?|Faiths and disease|Trains|Email|Buddhism spread, and so did the plague.
How long was Marco Polo away?|24 years|24 days|2 years|He told his story in prison.
Why did sea routes take over later?|Ships could carry more|Silk was banned|Camels left|Portuguese ships reached India in 1498.`),
hb('Spring look back',15,25,'tulip'),
/* ---- summer term: the wide world to 1600 ---- */
h('Mansa Musa of Mali','Perhaps the richest person ever.','coin',`
made Mali rich|gold, salt, taxes on trade|Caravans crossed its land.
is a place in the story of Mali|Timbuktu, Djenné, the River Niger, the Sahara|It is in West Africa.`,`
Mansa Musa = ruled Mali from about 1312 to 1337
Mali = a great empire in West Africa
Timbuktu = a city of books and learning
hajj = the journey to Makkah
Sundiata = the lion king who founded Mali
griot = keeps history in songs and stories
Catalan Atlas = a map of 1375 that shows Musa with gold`,`
What did Mansa Musa do in Cairo in 1324?|Gave away so much gold that its price fell|Lost his camel|Built a pyramid|It took years to recover.
Why was salt worth so much?|It kept food from going bad|It was blue|It was money for ghosts|People need it to live as well.
What did he build when he came home?|Mosques and places to study|A train|A wall|Scholars came from far away.
How do we know about Mali?|Arab writers, griots and old books|Films|Only guesses|Ibn Battuta went there in 1352.
What are the great mosques made of?|Mud brick|Glass|Steel|People still mend Djenné’s mosque each year.`),
h('Great Zimbabwe','Walls of stone and no mortar.','brick',`
was found at Great Zimbabwe|Chinese pottery, gold beads, soapstone birds, glass from Persia|It shows trade with far lands.
was not used at Great Zimbabwe|cement, steel, bricks from Rome|Stones were just stacked with skill.`,`
Great Zimbabwe = a stone city in southern Africa
Shona = the people whose ancestors built it
mortar = paste that holds stones together
Great Enclosure = a huge wall about 11 metres high
soapstone = a soft stone that is easy to carve
Kilwa = a rich trading port on the east coast
Zimbabwe bird = the carved bird now on the flag`,`
When was the city at its height?|1100 to 1450|500 BC|1900|About 10,000 or more people may have lived there.
Who did some Europeans wrongly say built it?|Anyone but Africans|The Shona|Robots|They were racist and did not want to believe the evidence.
What did its people trade?|Gold and ivory|Cars|Potatoes|Goods went to the coast and over the sea.
What does the name mean?|Houses of stone, more or less|Big river|Lost city|The country took its name in 1980.
Why might people have left?|The land and wood ran out|A flood of ice|They were bored|Trade also moved away.`),
h('Muslim Spain','Lights in the street and 400,000 books.','mosque',`
could be found in Córdoba|street lamps, public baths, a huge library, orange trees|It was one of Europe’s greatest cities.
came to Europe through Muslim Spain|paper making, new crops, Arabic numbers, the lute|Ideas crossed over.`,`
al-Andalus = Muslim Spain
Córdoba = its great capital city
Alhambra = a palace in Granada
Reconquista = when Christian kings took Spain back
Granada = the last Muslim city, lost in 1492
Moors = an old name for Muslims in Spain
Toledo = where books were put into Latin`,`
When did Muslim armies cross into Spain?|711|1066|1492|They came from North Africa.
Who lived in al-Andalus?|Muslims, Christians and Jews|Only Muslims|Only soldiers|At times they worked well together, and at times not.
What is special in the Mosque of Córdoba?|Hundreds of red and white arches|A clock|A rocket|It is a cathedral now.
What else happened in 1492?|Columbus sailed, and Jews were forced out of Spain|The Great Fire|The first train|One year, many changes.
Which word comes from Arabic?|algebra|window|knight|So do sugar, cotton and zero.`),
h('The Aztecs','A city on a lake.','ear-of-corn',`
was eaten by the Aztecs|maize, beans, chillies, chocolate|It grew in Mexico.
was new to the Aztecs when the Spanish came|horses, guns, wheat, smallpox|It came over the sea.`,`
Tenochtitlan = the Aztec capital, now Mexico City
chinampa = a garden built in a lake
Moctezuma II = the ruler when the Spanish came
Hernán Cortés = the Spanish leader who took the city
tribute = goods that beaten towns had to pay
codex = a folding picture book
Quetzalcoatl = the feathered serpent god`,`
Where was Tenochtitlan built?|On an island in a lake|On a cliff|In a desert|They saw an eagle on a cactus, the legend says.
How many people lived there, more or less?|200,000|2,000|20 million|It was bigger than London at that time.
What helped the Spanish most?|Other peoples joined them, and disease|Better food|Good weather|Smallpox killed huge numbers.
When did the city fall?|1521|1492|1066|It had been under siege for months.
Why did the Aztecs sacrifice people?|To keep the Sun moving, they believed|For sport only|To sell them|They thought gods had given their blood first.`),
h('The Inca','Roads, ropes and no writing.','llama',`
was used by the Inca|rope bridges, runners with messages, knotted strings, llamas|It held the empire together.
was not used by the Inca|wheels on carts, iron tools, an alphabet|They did it all without them.`,`
Cusco = the Inca capital
quipu = knotted strings that kept numbers
chasqui = a runner who carried messages
terrace = a flat step cut in a hill for farming
Atahualpa = the ruler the Spanish killed
Francisco Pizarro = the Spanish leader in Peru
Sapa Inca = the title of the ruler`,`
In which mountains did the Inca live?|The Andes|The Alps|The Himalayas|Their empire ran down the west of South America.
How many kilometres of road did they build?|About 40,000|About 40|About 4 million|That would go once round the Earth.
What did Atahualpa offer for his life?|A room full of gold|A llama|A song|The Spanish took it and killed him in 1533.
How do you keep food for years in the Andes?|Freeze and dry potatoes|Use a fridge|Bury it in sand|Cold nights and hot days do the work.
How did people pay tax?|With work|With coins|With paper|They built roads or served in the army.`),
h('Ming China and Zheng He','Treasure ships and a giraffe.','sailboat',`
was invented in China|paper, gunpowder, the compass, printing|Europe learned of it much later.
came home on Zheng He’s ships|a giraffe, spices, ivory, envoys|He sailed to Africa.`,`
Zheng He = the admiral of the treasure fleet
Ming = the family that ruled China from 1368 to 1644
Forbidden City = the emperor’s palace in Beijing
dynasty = rulers from one family
junk = a Chinese sailing ship
envoy = sent to speak for a ruler
Yongle = the emperor who sent the fleet`,`
How many voyages did Zheng He make?|Seven|One|Fifty|They ran from 1405 to 1433.
When did he sail, compared with Columbus?|About 90 years before|At the same time|200 years after|His ships were far bigger, too.
What was the giraffe thought to be?|A lucky magic beast|A horse|A joke|It came from the coast of East Africa.
Why did the voyages stop?|New rulers said they cost too much|All ships sank|They found nothing|Money went to the Great Wall instead.
What did Ming builders do to the Great Wall?|Rebuilt it in brick and stone|Knocked it down|Painted it|Most of what you see today is Ming.`),
h('The Renaissance','A rebirth of old ideas and bold new ones.','artist-palette',`
was a Renaissance artist or thinker|Leonardo da Vinci, Michelangelo, Raphael, Galileo|They came from Italy.
was a Greek or Roman they admired|Plato, Aristotle, Cicero|Their books were read again.`,`
Renaissance = rebirth of learning in Europe
Florence = the rich city where it took off
Medici = the banking family who paid artists
patron = pays an artist
humanism = thinking about people and what they can do
perspective = makes a flat picture look deep
anatomy = the study of how bodies are made`,`
Why did it begin in Italy?|Rich trading cities and Roman ruins|Good pizza|It was cold|Scholars from Constantinople came too.
Who painted the Sistine Chapel ceiling?|Michelangelo|Leonardo|Galileo|It took him about four years.
Who drew flying machines and cut up bodies to learn?|Leonardo da Vinci|Henry VIII|Pope Urban|He wrote backwards in his notebooks.
What did Galileo see with his telescope?|Moons going round Jupiter|Men on Mars|The edge of the world|So not all things go round the Earth!
What did the Church do to Galileo?|Put him under house arrest|Made him Pope|Gave him a prize|It said he was right in 1992.`),
h('Printing changes the world','From one book a year to hundreds a day.','books',`
became easier with printing|sharing new ideas, learning to read, making maps, cheap Bibles|Books cost much less.
was true before printing in Europe|monks copied books by hand, a book could cost as much as a farm|Books were rare.`,`
Johannes Gutenberg = printed with movable type in Germany
movable type = metal letters you can use again
William Caxton = brought printing to England in 1476
manuscript = a book written by hand
pamphlet = a short, cheap printed paper
vellum = calf skin used for pages
literacy = being able to read and write`,`
When did Gutenberg print his Bible?|About 1455|1066|1900|About 180 copies were made.
Who had movable type 400 years earlier?|China|Wales|Spain|Bi Sheng made it from clay about 1040.
How did printing change spelling?|It became more fixed|It vanished|It got longer|Caxton had to choose: egges or eyren?
Why did some rulers fear printing?|Ideas spread before they could stop them|It was loud|It used up trees|Some books were banned and burned.
What is most like printing in our time?|The internet|The car|The fridge|Both let one person reach millions.`),
h('Luther and the Reformation','One monk, 95 complaints.','hammer',`
is what Luther did not like|selling forgiveness, a rich Church, priests who could not preach|He said the Bible should come first.
is a Protestant idea|the Bible in your own language, plain churches, priests may marry|It spread over northern Europe.`,`
Martin Luther = the German monk who began the Reformation
indulgence = a paper sold to forgive sins
Reformation = when Protestants broke from the Pope
Protestant = a Christian who protested against the Pope
Catholic = a Christian who follows the Pope
95 Theses = Luther’s list of complaints in 1517
William Tyndale = put the Bible into English`,`
In what year did Luther share his 95 Theses?|1517|1215|1666|The story says he nailed them to a church door.
What helped Luther’s ideas to spread?|The printing press|The radio|The Pope|They went round Germany in weeks.
What happened to William Tyndale?|He was killed for his English Bible|He became Pope|He got rich|Many of his phrases are still used today.
What did churches lose in Protestant lands?|Statues and bright paint|Doors|Bells and roofs|Words mattered more than pictures.
Did Henry VIII agree with Luther at first?|No, he wrote against him|Yes|He never heard of him|He broke with Rome later, for his own reasons.`),
h('The end of the monasteries','800 closed in about four years.','derelict-house',`
gained from the closing|Henry VIII, rich buyers of land, Thomas Cromwell for a time|They got money or land.
lost from the closing|monks, the poor, the sick, old libraries|Help and homes were gone.`,`
dissolution = closing down
Thomas Cromwell = the minister who closed the monasteries
Pilgrimage of Grace = a big protest in the north in 1536
Robert Aske = the lawyer who led the protest
Valor Ecclesiasticus = a list of all the Church owned
Act of Supremacy = made Henry head of the Church
pension = money paid to someone who has stopped work`,`
When were they closed?|1536 to 1540|1066 to 1070|1914 to 1918|The last was Waltham Abbey.
Why did Henry want to close them?|For their wealth and to end loyalty to the Pope|To build schools for all|He was bored|They held about a quarter of the land.
How many joined the Pilgrimage of Grace?|Over 30,000|About 30|3 million|Henry made promises and then broke them.
What happened to Robert Aske?|He was hanged in York|He became king|He sailed off|About 200 others were killed.
What can we see today?|Ruins such as Fountains Abbey|Nothing|Monks in each town|People took the stone for houses.`),
h('Akbar and Mughal India','Peace between faiths, and a lot of elephants.','elephant',`
is true of Akbar|ended a tax on Hindus, held talks between faiths, could hardly read, loved art|He ruled for almost 50 years.
is a building of Mughal India|the Taj Mahal, the Red Fort, Humayun’s Tomb|People still visit it.`,`
Akbar = the great Mughal emperor from 1556 to 1605
Mughal = a Muslim family that ruled much of India
Babur = the first Mughal emperor
jizya = a tax on people who were not Muslim
miniature = a tiny detailed painting
tolerance = letting others live and believe as they wish
Shah Jahan = built the Taj Mahal`,`
Who ruled England for most of Akbar’s time?|Elizabeth I|William I|Victoria|He was far richer than she was.
How old was Akbar when he became emperor?|13|30|50|A guardian helped him rule at first.
Why was Akbar’s rule strong?|He gave jobs to people of all faiths|He had tanks|He stayed at home|Hindu princes led parts of his army.
Why was the Taj Mahal built?|As a tomb for a wife, Mumtaz Mahal|As a shop|As a fort|It was finished about 1653.
Which goods did Europe want from India?|Cotton, spices and jewels|Snow|Wool|The East India Company began in 1600.`),
h('Witches and fear','Why did sane people believe it?','cat-face',`
was a reason people blamed witches|bad harvests, sudden illness, old quarrels, fear of the devil|They looked for someone to blame.
was called proof of a witch|a mole on the skin, a pet cat, floating in water|None of it proves a thing.`,`
witch hunt = searching for people to blame
Matthew Hopkins = called himself Witchfinder General
familiar = an animal helper of a witch, people said
superstition = believing in luck and magic
James I = the king who wrote a book on witches
Pendle = where ten people were hanged in 1612
accuse = say someone did wrong`,`
Who was accused most?|Poor, older women|Rich men|Kings|Around four in five were women.
Matthew Hopkins was paid for each witch he found. What is the problem?|He had a reason to find more|He was slow|He was shy|He worked from 1645 to 1647.
When did England end its witch laws?|1736|1066|1980|Science and doubt had grown.
How many were killed in Europe, more or less?|40,000 to 60,000|About 40|Ten million|Old books gave numbers that were far too big.
What do we mean by a witch hunt today?|Blaming people unfairly|A game in a wood|A film|Always ask: where is the evidence?`),
hb('The whole year look back',1,38,'trophy','This is everything you learned in Year 7. Well done for getting here!')
];
COURSE[7].history.days=1;

COURSE[7].geography=[
/* ---- autumn term: maps, rocks, weather and rivers ---- */
g('What is geography?','Places, people and how they shape each other.','globe-showing-europe-africa',`
is physical geography|mountains, rivers, storms, volcanoes|Nature made it.
is human geography|cities, jobs, farms, migration|People made it.
is environmental geography|air pollution, saving forests, plastic in the sea|It is about people and nature together.`,`
physical geography = the natural world
human geography = how and where people live
environmental geography = how people change nature
location = where a place is
scale = small like a street, or big like the world
enquiry = a question you go out to answer
sustainable = meets our needs and leaves enough for later`,`
A flood hits a town. Which kind of geography is it?|Physical and human|Only physical|Only human|Rain is natural, but homes were built there.
Which one is a good enquiry question?|Is our high street busier on Saturday?|Do I like shops?|What is my name?|You can go and count.
Which one is on a global scale?|Climate change|A new zebra crossing|A village shop|It touches every country.
What do you call where a place is and what it is like?|Location and place|North and south|Then and now|Geographers look at both.
Which skill do geographers use least?|Playing the flute|Reading graphs|Using maps|Data, maps and good questions matter most.`),
g('Reading an OS map','Symbols, scale and a bit of string.','world-map',`
is on an Ordnance Survey map|a church with a tower, a footpath, a contour line, a bus station|It has its own symbol.
is not on an Ordnance Survey map|today’s weather, the names of people, house prices|It changes or is private.`,`
Ordnance Survey = makes detailed maps of Great Britain
key = tells you what the symbols mean
1:25,000 = 1 cm on the map is 250 m on the ground
1:50,000 = 1 cm on the map is 500 m on the ground
easting = the grid line number you read first
northing = the grid line number you read second
spot height = a dot with a height in metres`,`
On a 1:50,000 map two places are 4 cm apart. How far is it?|2 km|4 km|200 m|4 × 500 m = 2,000 m
On a 1:25,000 map two places are 8 cm apart. How far is it?|2 km|8 km|800 m|8 × 250 m = 2,000 m
How do you measure a winding road?|With a piece of string|With a guess|With a triangle|Then lay the string on the scale line.
PH on a map means...|public house (a pub)|police house|phone|P on its own means parking.
Which map shows more detail?|1:25,000|1:50,000|1:1,000,000|Walkers like it because it shows field edges.`),
g('Rocks: three families','Fire, layers and pressure.','rock',`
is an igneous rock|granite, basalt, pumice|It was once hot and melted.
is a sedimentary rock|chalk, sandstone, limestone|It was laid down in layers.
is a metamorphic rock|marble, slate|Heat and pressure changed it.`,`
igneous = made when melted rock cools
sedimentary = made from bits pressed in layers
metamorphic = changed by heat and pressure
magma = melted rock under the ground
fossil = the remains of old life in rock
crystal = has a regular shape and flat faces
permeable = lets water soak through`,`
Why does granite have big crystals?|It cooled slowly deep down|It cooled fast|It is young|Basalt cooled fast, so its crystals are tiny.
What does limestone turn into when it is heated and pressed?|Marble|Sand|Granite|Statues are often made of it.
Which kind of rock has fossils most often?|Sedimentary|Igneous|Metamorphic|Heat would destroy most of them.
What is chalk made of?|Shells of tiny sea creatures|Milk|Ash|The White Cliffs of Dover grew at the bottom of a sea.
Why is slate good for roofs?|It splits into thin sheets and keeps out water|It is soft|It floats|It was once mud.`),
g('The rock cycle and soil','Rocks never stop changing. They are just slow.','seedling',`
is found in soil|bits of rock, dead leaves, air, water, worms|All five make it good.
wears rocks down|frost, rain, wind, plant roots|It happens a tiny bit at a time.`,`
rock cycle = how rocks change from one kind to another
erosion = wearing away and carrying off
deposition = dropping bits
sediment = bits of rock, mud and sand
humus = dark rotted plants in soil
topsoil = the best layer, near the top
lava = melted rock on the surface`,`
What turns sediment into rock?|Being pressed and stuck together|Being painted|Being dried in an oven|It takes millions of years.
What turns metamorphic rock back into magma?|Melting|Freezing|Rain|It goes deep into the Earth.
How long may 1 cm of soil take to form?|100 years or more|A week|One day|So we must look after it.
What do earthworms do for soil?|Mix it and let air in|Eat it all up|Make it hard|Farmers love them.
Which soil drains fastest?|Sandy soil|Clay soil|Wet peat|Its bits are big, with gaps between.`),
g('Weathering','Rock falls apart where it stands.','ice',`
is physical weathering|water freezing in cracks, rock heating and cooling each day|The rock breaks but stays the same stuff.
is chemical weathering|acid rain on limestone, rusty iron in rock|The rock itself changes.
is biological weathering|tree roots in a crack, a rabbit digging|Living things do it.`,`
weathering = rock breaking down in one place
freeze-thaw = water freezes in cracks and pushes them open
scree = a pile of broken rock under a cliff
acid rain = rain with pollution in it
limestone pavement = flat rock with deep grooves
stalactite = hangs from a cave roof
stalagmite = grows up from a cave floor`,`
Water freezes. How much bigger does it get?|About 9%|About 90%|It shrinks|That is enough to split rock.
Which place has most freeze-thaw?|A mountain near 0 °C|A hot desert|A warm sea|It must go above and below freezing again and again.
How is weathering not the same as erosion?|Weathering does not carry rock away|It is faster|It needs a river|Erosion moves the bits.
Why can you not read some old gravestones?|Rain has dissolved the stone|Ghosts|Nobody wrote on them|Limestone and marble wear away fast.
Which one hangs down?|A stalactite|A stalagmite|A scree|C for ceiling, G for ground.`),
g('Measuring the weather','A little station can tell a big story.','thermometer',`
is a weather instrument|a rain gauge, a barometer, an anemometer, a thermometer|It measures one thing.
is something it measures|wind speed, air pressure, rainfall, temperature|It has a unit.`,`
barometer = measures air pressure
anemometer = measures wind speed
wind vane = shows wind direction
Stevenson screen = a white box that keeps instruments in shade
okta = eighths of the sky covered by cloud
Beaufort scale = wind force from 0 to 12
humidity = how much water is in the air`,`
Why is a Stevenson screen white with slats?|To reflect sun and let air through|To look clean|To keep birds in|So you measure the air and not the sunshine.
Where does a west wind come from?|The west|The east|The north|Winds are named after where they come from.
Half the sky is cloudy. How many oktas is it?|4|2|8|Half of 8 is 4.
Where should a rain gauge go?|Out in the open|Under a tree|By a wall|Leaves and walls would block the rain.
Low pressure usually brings...|cloud, wind and rain|sun and still air|snow each time|Low: air rises and cools. High: air sinks and it is calm.`),
g('Why does it rain?','Air goes up, cools down and lets go.','cloud-with-rain',`
is a kind of rainfall|relief, frontal, convectional|In all three, air rises and cools.
is a kind of cloud|cumulus, cirrus, stratus|You can spot it from the ground.`,`
relief rain = wet air is pushed up over hills
convectional rain = hot ground makes air rise fast
frontal rain = warm air climbs over cold air
rain shadow = the dry side of a mountain
condense = turn from vapour to drops
dew point = the temperature where drops form
front = where warm and cold air meet`,`
What must air do to make rain?|Rise and cool|Sink and warm|Stand still|Cool air holds less water vapour.
Why is Wales wetter than East Anglia?|Hills, and winds from the Atlantic|It is bigger|It is lower|East Anglia sits in the rain shadow.
Which rain gives sudden summer storms?|Convectional|Relief|Frontal|The ground gets hot by the afternoon.
What does a line with red half circles mean on a weather map?|A warm front|A cold front|A road|Blue triangles show a cold front.
Which cloud looks like cotton wool?|Cumulus|Cirrus|Stratus|Cirrus is wispy and stratus is a flat sheet.`),
g('The UK’s climate','Five kinds of air fight over one island.','umbrella-with-rain-drops',`
makes the UK mild|the North Atlantic Drift, winds from the sea, being an island|The sea warms us in winter.
makes a place colder|being high up, being further north, winds from the Arctic|Less heat gets there or stays.`,`
climate = usual weather over about 30 years
air mass = a huge body of air with the same feel
North Atlantic Drift = a warm ocean current
altitude = height above the sea
latitude = distance from the Equator
prevailing wind = the wind that blows most often
maritime = by the sea, with mild winters`,`
It is 15 °C at the foot of a hill 1,000 m high. What is it at the top, more or less?|8 or 9 °C|25 °C|15 °C|It falls about 6.5 °C for each 1,000 m.
Where does the UK’s main wind come from?|The south-west|The east|The north|It crosses the Atlantic and picks up water.
Which part of the UK is warmest in summer?|The south-east|The north-west|The far north|It is near the warm land of Europe.
Which part is mildest in winter?|The south-west|The north-east|The middle of Scotland|The sea keeps Cornwall warm.
An air mass comes from the Sahara. What is it like?|Hot and dry|Cold and wet|Cold and dry|It is called tropical continental.`),
g('Water in a river basin','Every drop has a path to the sea.','water-wave',`
is a way water moves|surface runoff, infiltration, throughflow, percolation|It takes water from one store to the next.
is a store of water|a lake, a glacier, rock under the ground, the sea|Water stays there for a time.`,`
drainage basin = all the land that drains into one river
watershed = the high edge between two basins
tributary = a small river that joins a bigger one
confluence = where two rivers meet
infiltration = water soaks into soil
transpiration = plants breathe out water vapour
interception = leaves catch the rain`,`
What happens when you cut down trees in a basin?|More floods|Fewer floods|No change|Less rain is caught by leaves, so it runs off fast.
Rain falls on tarmac. What happens to it?|It runs off fast|It soaks in|It stays|So towns can flood quickly.
Where is the source of a river?|Where it begins|Where it ends|Where it is widest|It is often a spring or bog on high ground.
What powers the water cycle?|The Sun|The Moon|The wind|Its heat makes water evaporate.
Which is the longest river in the UK?|The Severn|The Thames|The Trent|It is about 354 km long, a little longer than the Thames.`),
g('The upper river: waterfalls','Steep, narrow and full of boulders.','mountain',`
is found in the upper course|a V-shaped valley, a waterfall, a gorge, rapids|The river cuts down.
is a way a river erodes|abrasion, attrition, solution, hydraulic action|There are four ways.`,`
abrasion = stones scrape the river bed
attrition = stones hit each other and get round
hydraulic action = the force of water breaks the banks
solution = rock dissolves in the water
plunge pool = the deep pool under a waterfall
gorge = a steep narrow valley
interlocking spurs = hills that fit like a zip`,`
What do you need to make a waterfall?|Hard rock on top of soft rock|Only soft rock|Ice|The soft rock wears away first.
What happens to the hard rock ledge?|It hangs over, then falls|It grows|It melts|Then it starts again further back.
Which way does a waterfall move over time?|Upstream|Downstream|It never moves|It leaves a gorge behind.
Why is the valley shaped like a V?|The river cuts down and the sides slide in|A glacier did it|People dug it|Ice makes a U shape.
Why are pebbles near the sea small and round?|Attrition on the way|They are young|They are shells|They bumped into each other for years.`),
g('The middle river: meanders','Fast on the outside, slow on the inside.','snake',`
happens on the outside of a bend|fast water, erosion, a river cliff|The water is deep.
happens on the inside of a bend|slow water, deposition, a slip-off slope|It is shallow, with a small beach.`,`
meander = a bend in a river
river cliff = the steep bank on the outside
slip-off slope = the gentle bank on the inside
ox-bow lake = a cut-off bend
lateral erosion = wearing away sideways
bedload = stones rolled along the bottom
suspension = fine mud carried in the water`,`
Where would you stand to paddle safely in a meander?|On the inside|On the outside|In the middle|Still ask an adult first. Rivers can be cold and fast.
How does an ox-bow lake form?|The river cuts through the neck of a bend|A dam breaks|Rain fills a hole|It happens most often in a flood.
What happens to an ox-bow lake in the end?|It fills with mud and plants|It turns into sea|It moves away|Then it is only a mark on the map.
How do you measure how fast a river is?|Time a float over 10 metres|Look at it|Weigh it|Do it three times and find the mean.
What happens to a river as it goes down?|Wider and deeper|Narrower|Shorter|More tributaries join it.`),
g('Lower river, floods and defences','Flat land, rich soil and high risk.','cloud-with-lightning-and-rain',`
is hard engineering|a dam, a flood wall, a straightened channel|It is built and it costs a lot.
is soft engineering|planting trees, letting fields flood, warning people|It works with nature.`,`
floodplain = flat land beside a river
levee = a natural bank at the edge of a river
delta = land made of mud where a river meets the sea
estuary = a river mouth where the tide comes in
silt = fine rich mud
hydrograph = shows how a river rises after rain
lag time = the time from peak rain to peak river`,`
Why do people live on floodplains?|Flat land and rich soil|They like floods|It is free|It is easy to build on.
A short lag time means...|a higher risk of flood|a lower risk|no rain|The water gets to the river fast.
Which one makes lag time longer?|Woodland|Concrete|Steep bare rock|Trees slow the water.
Which famous river has a huge delta in Egypt?|The Nile|The Thames|The Amazon|Farmers have used its mud for thousands of years.
Why might a flood wall upset people downstream?|The water goes to them faster|It is ugly to fish|It smells|You have to think about the whole river.`),
g('River enquiry: be a geographer','Question, method, data, graph, answer.','clipboard',`
is a tool for a river study|a tape measure, a metre ruler, a float, a stopwatch|It gives you data.
is a safety step for a river study|checking the weather, wearing boots, working in threes, telling a teacher|Rivers can rise fast.`,`
hypothesis = a statement you can test
risk assessment = a list of dangers and how to avoid them
systematic sampling = every 10 metres, for example
random sampling = chosen by chance
velocity = how fast the water flows
cross-section = a slice across the river
evaluation = saying how you could do it better`,`
Which one is a hypothesis?|The river gets wider downstream.|I like rivers.|Where is the river?|You can go and test it.
A float goes 10 m in 20 s. What is the velocity?|0.5 m/s|2 m/s|200 m/s|10 ÷ 20 = 0.5
Depths are 10, 20, 30, 20 and 10 cm. What is the mean?|18 cm|20 cm|90 cm|90 ÷ 5 = 18
River width is 2 m and mean depth is 0.5 m. What is the area?|1 m²|2.5 m²|4 m²|2 × 0.5 = 1
Why do you measure at more than one place?|To see how it changes|To get wet|To take longer|One place cannot show a pattern.`),
gb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: places people live and work ---- */
g('Why here? The site of a town','Water, wood, a bridge or a hill.','houses',`
was a good reason to settle|fresh water, flat land, wood for fuel, a hill to defend|People long ago needed it.
was a bad place to settle|a marsh, a floodplain, a bare mountain top|Life would be hard.`,`
site = the land a settlement is built on
situation = where it is compared with other places
settlement = a place where people live
wet point = a site near water
dry point = a site safe from floods
bridging point = where you can cross a river
defensive site = easy to protect`,`
Why was Durham built in a loop of the river?|For defence|For boat races|By mistake|Water is on three sides.
Why did London grow where it did?|The Thames could be bridged there|It was high|It had gold|The Romans built the first bridge.
What does a place name with -ford tell you?|You could cross a river there|There was a car|There was a fort|Oxford is where oxen crossed.
What does -port tell you?|There was a harbour or market|There was a door|There was a hill|Newport and Stockport, for example.
What shape is a village along one road?|Linear|Nucleated|Dispersed|Nucleated means packed round a centre.`),
g('Hamlet to megacity','The bigger it is, the fewer there are.','cityscape',`
is smaller than a town|a hamlet, a village, a single farm|Few people live there.
is bigger than a town|a city, a conurbation, a megacity|It has many more services.`,`
hierarchy = things in order of size or importance
hamlet = a few homes and no shop
conurbation = towns that have grown into each other
service = something a place offers, like a school
sphere of influence = the area people come from
threshold = the fewest people a shop needs to survive
high-order good = something you buy rarely, like a sofa`,`
Order them, smallest first.|hamlet, village, town, city|village, hamlet, city, town|city, town, village, hamlet|There are lots of hamlets and few cities.
Which one is a low-order good?|Milk|A car|A wedding dress|You buy it often and close to home.
Which place has a big hospital, a university and a theatre?|A city|A village|A hamlet|It needs lots of users.
Which one is a UK conurbation?|Greater Manchester|Cornwall|Skye|It joins ten districts.
How far will people go for a new laptop?|Further than for bread|Not as far as for bread|The same|It is a high-order good.`),
g('What is where in a city?','Rings and slices.','office-building',`
is often in the city centre|big shops, offices, theatres, the main station|Land costs most there.
is often at the edge of a city|large gardens, retail parks, golf courses, new estates|There is more space.`,`
CBD = the central business district
inner city = old homes and factories near the centre
suburb = homes with gardens further out
rural-urban fringe = where the city meets the country
green belt = land round a city that is hard to build on
land use = what the land is used for
Burgess model = shows a city as rings`,`
Why are buildings tall in the CBD?|Land is very expensive|People like stairs|It is windy|So they build up, not out.
Why were terraces built near factories?|Workers walked to work|For the view|To be quiet|There were no cars or buses.
What does the green belt try to stop?|The city spreading for ever|Farming|Walking|It began to be used widely in the 1950s.
Is any city just like the Burgess model?|No, it is a simple picture|Yes, all of them|Only Paris|Models help us see patterns.
Why do shops move to the edge?|Cheap land and parking|To be alone|It is quieter for cows|City centres can suffer.`),
g('Bringing places back to life','From old docks to an Olympic park.','stadium',`
is a gain from regeneration|new parks, cleaner rivers, more jobs, better trains|Life gets better for many.
is a loss from regeneration|higher rents, old shops closing, neighbours moved away|Not everyone wins.`,`
regeneration = making a run-down place better
brownfield = land that was built on before
greenfield = land that was never built on
gentrification = richer people move in and prices rise
derelict = empty and falling down
deindustrialisation = when factories close
affordable housing = homes that people on low pay can rent or buy`,`
Which area of London was changed for the 2012 Olympics?|Stratford|Camden|Wimbledon|The park was built on old industrial land.
Why build on brownfield land?|It saves the countryside|It is always clean|It is brown|It can cost a lot to clean up.
Which city turned its docks into museums and shops?|Liverpool|Leicester|Luton|See the Royal Albert Dock.
Who should have a say?|People who live there|Only builders|Only tourists|A good plan listens first.
Which one is gentrification?|A café replaces a cheap market, and rents go up|A new tree is planted|A bus is late|Long-time residents may have to leave.`),
g('How many people, and where?','8 billion, but not spread out evenly.','globe-showing-asia-australia',`
is a densely populated place|Bangladesh, Singapore, the Nile valley, London|Lots of people live on each km².
is a sparsely populated place|the Sahara, Siberia, Greenland, the Amazon|Few people live there.`,`
population = the number of people in a place
population density = people per square kilometre
sparse = few and far apart
dense = close together
distribution = how things are spread out
choropleth map = darker colours mean more
birth rate = births for each 1,000 people in a year`,`
A town has 6,000 people on 3 km². What is its density?|2,000 per km²|18,000 per km²|6,003 per km²|6,000 ÷ 3 = 2,000
Which country has the most people now?|India|The UK|Canada|It passed China in 2023.
When did the world reach 8 billion?|2022|1950|1800|It was about 2.5 billion in 1950.
Why do few people live in Antarctica?|It is too cold to farm|It is too small|It is too hot|Only scientists stay there.
What is a weakness of a choropleth map?|It hides differences inside an area|It is too bright|It has no colours|It also jumps suddenly at a border.`),
g('Population pyramids','One picture tells you the age of a nation.','bar-chart',`
is true of a country with a wide base|many children, a high birth rate, need for more schools|Niger is one.
is true of a country with a narrow base|many older people, a low birth rate, need for more carers|Japan is one.`,`
population pyramid = a graph of ages, male and female
life expectancy = how long people live on average
death rate = deaths for each 1,000 people in a year
natural increase = births minus deaths
dependants = the young and the old who need support
ageing population = more and more older people
working age = about 16 to 64`,`
Which way up is the pyramid?|Youngest at the bottom|Oldest at the bottom|Tallest at the bottom|Males are on one side and females on the other.
Birth rate is 30 and death rate is 10 per 1,000. What is the natural increase?|20 per 1,000|40 per 1,000|3 per 1,000|30 − 10 = 20
What makes birth rates fall?|Girls stay longer at school|More rain|Fewer cars|Better health care helps too.
What does an ageing country need more of?|Carers and pensions|Nurseries|Playgrounds|Japan has more than one in four people over 65.
There is a dent in one age group. What may have caused it?|A war or famine long ago|A printing error|A holiday|History shows in the graph.`),
g('Moving to and from the UK','Push, pull and the paths between.','airplane',`
is a push factor|war, no jobs, drought, no schools|It makes you want to leave.
is a pull factor|safety, good pay, family already there, universities|It makes you want to go there.`,`
migrant = moves to live somewhere else
immigrant = comes into a country
emigrant = goes out of a country
asylum seeker = asks a country to keep them safe
net migration = people in minus people out
economic migrant = moves for work
remittance = money sent home to family`,`
700,000 people come and 500,000 leave. What is net migration?|200,000|1,200,000|500,000|700,000 − 500,000 = 200,000
A nurse moves from Kerala for a better job. What kind of migrant are they?|An economic migrant|An asylum seeker|A tourist|Many NHS staff were born abroad.
What can a country lose when people leave?|Skilled workers|Rain|Land|It is called a brain drain.
What can a country gain when people come?|Workers, taxes, food and ideas|Only cost|Nothing|People also need homes and schools.
Which one is internal migration?|Moving from Leeds to London|Moving from Spain to the UK|A trip to France|It stays inside one country.`),
g('Jobs: four sectors','Dig it, make it, serve it, think it.','factory',`
is a primary job|farmer, fisher, miner|It takes things from nature.
is a secondary job|car builder, baker in a factory, steel worker|It makes things.
is a tertiary job|nurse, teacher, shop worker|It is a service.
is a quaternary job|scientist, app designer, engineer in research|It uses knowledge.`,`
primary sector = gets raw materials
secondary sector = makes things
tertiary sector = gives a service
quaternary sector = research and new ideas
raw material = what you start with
employment = having a paid job
automation = machines take over the work`,`
In which sector do most people in the UK work?|Tertiary|Primary|Secondary|It is about four in five.
Where did most people work in 1700?|On farms|In offices|In shops|Then came the factories.
Which sector is biggest in a very poor country?|Primary|Quaternary|Tertiary|Many people grow their own food.
Order them for a loaf of bread.|farmer, miller, shop|shop, farmer, miller|miller, shop, farmer|Primary, then secondary, then tertiary.
Why did many UK factories close?|Goods were cheaper from abroad|No one wanted things|It got cold|Machines also took some of the jobs.`),
g('Globalisation','Your phone has been to more countries than you.','globe-with-meridians',`
makes the world feel smaller|jet planes, container ships, the internet, free trade|People, goods and ideas move fast.
is a problem of globalisation|low pay in factories, pollution from ships, local shops closing|Not all share the gains.`,`
globalisation = the world gets more connected
TNC = a company that works in many countries
container = a steel box that fits ships, trains and lorries
supply chain = all the steps from start to shop
import = bring goods in
export = send goods out
interdependent = countries need each other`,`
Which one is a TNC?|Nestlé|Your corner shop|A school|It works in more than 180 countries.
Why do TNCs often make things in poorer countries?|Wages are lower|It is warmer|It is closer|Design and head offices stay in rich countries.
What did the container do to trade?|Made it much cheaper and faster|Stopped it|Made it local|The first big trip was in 1956.
Most goods travel by...|sea|air|bike|More than 80% by weight or volume.
In 2021 one ship got stuck and held up world trade. Where?|The Suez Canal|The Thames|Loch Ness|It was the Ever Given.`),
g('Measuring a good life','Money is only one part of it.','chart-increasing',`
is used to work out the Human Development Index|years of life, years at school, income per person|It mixes health, learning and money.
is not in the Human Development Index|size of the land, number of cars, hours of sunshine|It says little about a good life.`,`
development = life getting better for people
HDI = a score from 0 to 1 for health, school and money
GNI per person = a country’s income shared out equally
literacy rate = how many adults can read and write
infant mortality = babies who die before they are one
inequality = a big gap between rich and poor
aid = help given by one country to another`,`
Country A has an HDI of 0.95 and B has 0.45. What is true?|Life is likely to be better in A|B is richer|They are the same|Closer to 1 is better.
Why is an average income not enough?|It hides the gap between rich and poor|It is always wrong|It is in dollars|One very rich person can pull it up.
Which one shows good health care?|Low infant mortality|A low literacy rate|High birth rate|More babies live and grow up.
What can hold a country back?|War, debt and past colonial rule|Mountains of gold|Good schools|History matters as well as nature.
Which aid lasts longest?|Training local nurses|A box of sweets|One lorry of food|People can carry on by themselves.`),
g('Africa: more than one story','54 countries, over 2,000 languages.','globe-showing-europe-africa',`
is a true fact about Africa|it has 54 countries, it has snow on mountains, it has megacities, it has the largest hot desert|It is full of contrasts.
is a wrong idea about Africa|it is one country, everyone is poor, it is all desert|One story is never enough.`,`
stereotype = a too simple idea about a group
continent = a huge area of land
Sahara = the largest hot desert
Kilimanjaro = the highest mountain in Africa
colony = a land ruled by another country
Berlin Conference = where Europe shared out Africa in 1884 to 1885
Lagos = a megacity in Nigeria`,`
How many times would the UK fit into Africa?|More than 100|About 4|About 10|Many maps make Africa look too small.
Which African country has the most people?|Nigeria|Egypt|South Africa|It has over 220 million.
Why are many borders straight lines?|Europeans drew them|Rivers are straight|Camels walk straight|They split some peoples apart.
Who said, “The single story creates stereotypes”?|Chimamanda Ngozi Adichie|Christopher Columbus|Queen Victoria|She is a writer from Nigeria.
What is the average age in Africa, more or less?|19|40|55|It is the youngest continent.`),
gb('Spring look back',15,25,'tulip'),
/* ---- summer term: hot lands, cold lands and fair futures ---- */
g('The Sahara and the Sahel','Where the desert meets the grass.','desert',`
is a cause of desertification|too many animals, cutting trees for fuel, drought, too much farming|The soil blows away.
helps to stop desertification|planting trees, stone lines to hold water, fewer animals|It keeps soil in place.`,`
Sahel = the dry strip south of the Sahara
desertification = good land turns to desert
overgrazing = too many animals eat the grass
Great Green Wall = a plan to plant a belt across Africa
nomadic herder = moves with animals to find grass
arid = very dry
oasis = a wet, green place in a desert`,`
How big is the Sahara, more or less?|As big as the USA or China|As big as Wales|As big as France|It covers about 9 million km².
Is the Sahara mostly sand?|No, mostly rock and gravel|Yes, all of it|It is mostly salt water|Only about a quarter is sand.
Why is it cold in the desert at night?|No clouds to keep heat in|The sand is wet|The Sun is blue|Heat escapes into the clear sky.
How do stone lines help farmers?|They slow the water so it soaks in|They scare goats|They look nice|Farmers in Burkina Faso use them.
How long is the Great Green Wall meant to be?|About 8,000 km|8 km|800,000 km|It goes from Senegal to Djibouti.`),
g('The savanna','Six wet months, six dry ones.','zebra',`
is adapted to the savanna|a baobab that stores water, an acacia with thorns, a zebra that walks to find rain|It can live through the dry months.
is a threat to the savanna|poaching, fires out of control, farms in the way of herds|People can also help fix it.`,`
savanna = tropical grassland with a few trees
baobab = a fat tree that stores water
migration = moving with the seasons
poaching = hunting against the law
ecotourism = tourism that helps nature and local people
Serengeti = famous grassland in Tanzania
Maasai = a herding people of Kenya and Tanzania`,`
Which animals make the Great Migration?|Wildebeest and zebra|Lions and hippos|Penguins|Over a million go round each year.
Why do acacia trees have flat tops and thorns?|To stop water loss and hungry animals|To hold birds|To look good|Giraffes still manage to eat them.
Where are most savannas?|Between rainforest and desert|At the poles|In Europe|About 5° to 20° from the Equator.
How can tourists help?|Pay local guides and keep to the tracks|Chase animals|Buy ivory|The money must reach local people.
What does fire do for the grass?|New shoots grow after it|Kills it for ever|Turns it blue|The roots stay alive under the ground.`),
g('Nairobi, Kenya','Lions, laptops and a crowded city.','cityscape',`
is found in Nairobi|a national park with lions, tech start-ups, the settlement of Kibera, tall banks|It is a city of contrasts.
is a problem in Kibera|too few toilets, dirty water, homes with no papers|People there work hard to fix it.`,`
Nairobi = the capital of Kenya
Kibera = a large informal settlement in Nairobi
informal settlement = homes built without permission
informal economy = work with no contract or tax
M-Pesa = sends money by mobile phone
Swahili = a language spoken across East Africa
rural-urban migration = moving from the country to the city`,`
Why do people move to Nairobi?|For jobs and schools|For the snow|To farm|The city has over 4 million people.
What did M-Pesa change?|People could pay by phone with no bank|People got cars|People got free food|It began in Kenya in 2007.
What does Kenya sell to the UK?|Tea and roses|Steel|Cheese|Look at the label on the flowers.
What helps a place like Kibera most?|Clean water and rights to the land|Knocking it all down|Ignoring it|Work with the people who live there.
Which line passes through Kenya?|The Equator|The Arctic Circle|The Greenwich line|Nairobi is just south of it, but it is high up and mild.`),
g('Ice ages and glaciers','A river of ice, slow but strong.','snowflake',`
is a way ice wears rock away|plucking, abrasion, freeze-thaw|Ice can move whole hills.
is a place with glaciers today|Antarctica, Iceland, the Himalayas, the Alps|It stays cold enough.`,`
glacier = a slow river of ice
ice age = a time when ice covers much of the land
plucking = ice freezes on to rock and pulls it out
striations = scratches made by stones in ice
moraine = rocks and mud dropped by ice
meltwater = water from melted ice
ice core = a long tube of old ice that scientists study`,`
When was the ice at its biggest in Britain?|About 20,000 years ago|200 years ago|65 million years ago|It reached as far as the Midlands and Wales.
How does snow turn into glacier ice?|It is pressed for many years|It is painted|It melts|The air is squeezed out.
Why does a glacier move?|Its own weight pulls it downhill|Wind blows it|Penguins push it|Water at the bottom helps it slide.
What can air bubbles in ice cores tell us?|What the air was like long ago|Who lived there|The time|Some are 800,000 years old and more.
Most glaciers today are...|shrinking|growing|on fire|The world is warming.`),
g('Shapes left by ice','U-shaped valleys, sharp peaks and deep lakes.','snow-capped-mountain',`
was made by ice wearing away|a corrie, an arête, a U-shaped valley, a pyramidal peak|Ice cut it out.
was made by ice dropping things|a drumlin, a moraine, an erratic|Ice left it behind.`,`
corrie = an armchair-shaped hollow in a mountain
arête = a sharp ridge between two corries
tarn = a round lake in a corrie
drumlin = a hill shaped like an egg
erratic = a big rock carried far from home
ribbon lake = a long thin lake in a valley
fjord = a U-shaped valley filled by the sea`,`
Which valley shape does ice make?|U|V|W|Rivers make a V.
Which mountain has a famous arête called Striding Edge?|Helvellyn|Snowdon|Ben Nevis|It is in the Lake District.
Which one is a ribbon lake?|Windermere|The Serpentine|Loch in a corrie|It is the longest lake in England.
Three corries cut back into one mountain. What is left?|A pyramidal peak|A drumlin|A cave|The Matterhorn is one.
How can you tell which way ice moved from a drumlin?|The gentle end points the way it went|By its colour|By its smell|The steep end faced the ice.`),
g('Iceland: land of fire and ice','A country being pulled in two.','volcano',`
is found in Iceland|geysers, glaciers, volcanoes, black beaches|It sits on a crack in the Earth.
is powered by hot rock in Iceland|home heating, warm greenhouses, some of the electricity|It is called geothermal energy.`,`
Reykjavík = the capital of Iceland
geyser = a hot spring that shoots up
geothermal = heat from inside the Earth
plate = a huge slab of the Earth’s crust
Mid-Atlantic Ridge = where two plates pull apart
northern lights = green light in the winter sky
Vatnajökull = the largest ice cap in Iceland`,`
How far do the plates move apart each year?|About 2 cm|About 2 m|About 2 km|It is as fast as your nails grow, more or less.
Which volcano stopped flights in Europe in 2010?|Eyjafjallajökull|Etna|Vesuvius|Its ash could harm jet engines.
Where do most Icelanders live?|In and near Reykjavík|On the ice|In the middle|The middle is cold and empty.
Which island rose from the sea in 1963?|Surtsey|Skye|Jersey|Scientists watch how life arrives there.
Why is Iceland warmer than its name?|A warm ocean current|It is small|It has no wind|It is the same current that warms the UK.`),
g('Inside a tropical rainforest','Four layers, millions of species.','parrot',`
is a layer of the rainforest|the canopy, the forest floor, the emergents, the under canopy|Each has its own light.
is a plant’s trick for the rainforest|drip tips, buttress roots, climbing up trees|It helps the plant get light or shed rain.`,`
emergent = a tree taller than all the rest
canopy = the thick roof of leaves
buttress root = a wide root that props up a tall tree
drip tip = a pointed leaf end that sheds water
epiphyte = a plant that grows on another plant
nutrient cycle = food goes from leaf to soil to root
biodiversity = the variety of living things`,`
Where do most animals live in the rainforest?|In the canopy|Under the ground|On the river bed|Most of the fruit is there.
Why is it dark on the forest floor?|The canopy blocks the light|It is always night|Smoke|Only about 2% of the light gets through.
Is rainforest soil rich?|No, most goodness is in the plants|Yes, very|There is no soil|Rain washes it out, so the cycle must be fast.
What is the weather like?|Hot and wet all year|Cold and dry|Four seasons|It is about 27 °C, with over 2,000 mm of rain.
How much of the Earth’s land species live there?|About half or more|About 1%|None|But it covers only a small part of the land.`),
g('Losing the forest, saving the forest','Who cuts it, and who says stop?','wood',`
is a cause of deforestation|cattle ranches, soya farms, logging, new roads, mines|It clears the trees.
helps to save the forest|replanting, protected parks, buying FSC wood, rights for local peoples|It can work.`,`
deforestation = cutting down forests
indigenous people = the first people of a place
selective logging = cutting only some trees
carbon sink = takes in more carbon than it gives out
FSC = a label for wood from cared-for forests
soil erosion = soil is washed or blown away
palm oil = found in many foods and soaps`,`
What is the biggest cause in the Amazon?|Cattle ranching|Tourism|Football|Beef and leather are sold all over the world.
What happens to the soil when trees go?|Rain washes it away|It gets richer|Nothing|The roots held it.
How does losing trees change the climate?|More carbon dioxide in the air|Less heat|More ice|Burning trees lets the carbon out.
Why is it hard to just say “stop”?|People need jobs and land|Nobody knows about it|Trees like it|Fair answers give people other ways to earn.
What can you check on wooden or paper things?|The FSC label|The weight|The smell|It means the forest is cared for.`),
g('Dubai: a city in the desert','From pearl divers to the tallest tower.','two-hump-camel',`
helped Dubai to grow|oil, a big airport, migrant workers, tourism|It planned for life after oil.
is a challenge for Dubai|very little rain, great heat, using lots of energy|Life there needs machines.`,`
United Arab Emirates = the country Dubai is in
Burj Khalifa = the tallest building in the world
desalination = making fresh water from sea water
expat = lives and works in a foreign country
Persian Gulf = the sea beside Dubai
oasis city = a green city in a dry land
economy = how a place makes and spends money`,`
How tall is the Burj Khalifa?|828 m|300 m|2 km|It opened in 2010.
How did people earn a living there before oil?|Pearls and fishing|Computers|Steel|Pearl divers held their breath for minutes.
Where does its water come from?|The sea, with salt taken out|Rain|Rivers|It uses lots of energy.
Who built much of the city?|Workers from South Asia|Robots|Tourists|Many worked in great heat for low pay.
What brings in most money now?|Trade, tourism and services|Oil alone|Farming|Dubai has less oil than its neighbour Abu Dhabi.`),
g('Greener cities','Bikes, trams and roofs that grow.','bicycle',`
makes a city greener|bike lanes, trams, green roofs, homes with good insulation|It cuts waste and carbon.
makes a city less green|traffic jams, empty lights left on, food thrown away|It wastes energy.`,`
sustainable city = good to live in now and later
insulation = keeps heat in
public transport = buses, trains and trams
congestion = too much traffic
district heating = one plant heats many homes
urban farm = food grown in a city
carbon footprint = all the carbon your life puts in the air`,`
Which city is famous for its bikes?|Copenhagen|Las Vegas|Dubai|It has more bikes than cars.
What does the ULEZ in London do?|Charges the dirtiest vehicles|Bans bikes|Sells cars|It is to make the air cleaner.
What does a green roof do?|Holds rain and cools the building|Turns the sky green|Makes electricity|Bees like it too.
Which trip has the smallest carbon footprint?|Walking|Driving alone|Flying|Then come bikes, trains and buses.
Which one is a social part of sustainability?|Fair homes for all|Solar panels|Less waste|There are three parts: people, planet and money.`),
g('Every map tells a fib','How do you flatten an orange?','compass',`
is a map projection|Mercator, Gall-Peters, Robinson, Winkel tripel|Each flattens the globe in its own way.
is a choice a map maker makes|what goes in the middle, which way is up, what to leave out|Maps are never neutral.`,`
projection = a way to show the round Earth on flat paper
Mercator = keeps direction right but stretches the poles
Gall-Peters = shows areas at their true size
distort = pull out of shape
globe = the only map with the right shape everywhere
atlas = a book of maps
cartographer = a person who makes maps`,`
On a Mercator map, Greenland looks as big as Africa. What is true?|Africa is about 14 times bigger|They are equal|Greenland is bigger|It is near the pole, so it is stretched.
Why did sailors like Mercator’s map?|A straight line keeps one compass direction|It was cheap|It was blue|He made it in 1569.
Why is Europe in the middle of many maps?|Europeans drew them|It is the middle of the Earth|It is the biggest|A ball has no middle on its surface.
Is a map with south at the top wrong?|No, it is just a choice|Yes|Only at night|Some old Arab maps did it.
Which one never distorts?|A globe|A wall map|A phone map|But you cannot fold it in your pocket.`),
g('Great geography decisions','No answer is perfect. Say why yours is best.','balance-scale',`
is a view for a new bypass|less traffic in town, faster trips, cleaner air on the high street|It is a gain.
is a view against a new bypass|lost woodland, noise near farms, high cost|It is a loss.`,`
stakeholder = anyone who has an interest in a plan
conflict = when people want different things
compromise = both sides give a little
cost-benefit = weigh the good against the bad
impact = the effect of something
social = to do with people
economic = to do with money and jobs`,`
Which one is an economic impact?|New jobs|More noise|Fewer birds|It is about money and work.
Which one is an environmental impact?|A hedge is cut down|A shop opens|A bus is faster|It is about nature.
Who is a stakeholder in a new wind farm?|Local people, the power firm and bird groups|Only the king|No one|Many groups care about it.
What makes a decision strong?|Reasons, evidence and the other side|A loud voice|A coin|Say what is bad about your choice too.
What is the best way to end your answer?|Overall, I think ... because ...|The end|I do not know|Pick a side and back it up.`),
gb('The whole year look back',1,38,'trophy','This is everything you learned in Year 7. Well done for getting here!')
];
COURSE[7].geography.days=1;
}
