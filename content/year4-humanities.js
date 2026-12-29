/* YEAR 4 HISTORY AND GEOGRAPHY (ages 8 to 9), A WHOLE SCHOOL YEAR. 39 weeks each, one lesson a week.
   History: Anglo-Saxons and Scots, Vikings, Ancient Greece. Geography: Europe, North America, resources and our changing world.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:h,back:hb}=KIT.weeks('history',4), {wk:g,back:gb}=KIT.weeks('geography',4);
COURSE[4].history=[
/* ---- autumn term: Anglo-Saxons and Scots ---- */
h('The Romans leave Britain','In AD 410 the last Roman soldiers had gone.','shield',`
is a reason the Romans left|Rome was under attack, soldiers were needed at home, the empire was too big|They had to defend Rome.
is something that happened in Britain after they left|towns fell empty, roads were not mended, raiders came from the sea|There was no army to keep order.`,`
AD 410 = the year Rome told Britain to defend itself
empire = many lands ruled by one power
raider = someone who attacks and steals
Picts = people who lived in the north of Scotland`,`
Who ruled Britain for nearly 400 years before AD 410?|The Romans|The Vikings|The Greeks|They came in AD 43.
What did Britons lose when the army left?|Protection|Rain|Farms|There were no trained soldiers.
What happened to stone villas?|They fell into ruin|They got bigger|They were painted|Few people knew how to mend them.
How do we know about this time?|Finds in the ground and a few old books|Photos|Films|Very little was written down.`),
h('Who were the Anglo-Saxons?','Angles, Saxons and Jutes came by boat across the North Sea.','canoe',`
is a tribe that came to Britain|the Angles, the Saxons, the Jutes|They came from what is now Germany, Denmark and the Netherlands.
is a place they came to|Kent, Sussex, East Anglia|It is in the south or east of England.`,`
settler = someone who moves to a new place to live
invader = someone who comes with an army to take land
tribe = a group of families who live together
North Sea = the sea they crossed
England = means land of the Angles`,`
When did many Anglo-Saxons arrive?|About AD 450|AD 43|1066|It was soon after the Romans left.
Which county name means south Saxons?|Sussex|Kent|Devon|Essex means east Saxons.
Why did some of them leave home?|Floods spoiled their farms|It was too hot|To see the king|The land by the sea was low and wet.
What did their boats have to move them?|Oars|Engines|Wheels|They rowed across the sea.`),
h('Scots and Picts','Scots came from Ireland to the west of Scotland.','national-park',`
is linked to the Picts|carved stones, the north of Scotland, painted skin|Pict may mean painted people.
is linked to the first Scots|boats from Ireland, the kingdom of Dal Riata, the Gaelic language|They gave Scotland its name.`,`
Dal Riata = the kingdom of the Scots in the west
Gaelic = the language the Scots brought
Iona = an island where monks lived
Kenneth MacAlpin = a king who joined Scots and Picts`,`
Where did the first Scots come from?|Ireland|France|Rome|They sailed a short way across the sea.
What did the Picts leave behind?|Carved stones|Books|Castles|The pictures show animals and warriors.
Which wall had the Romans built to keep the north out?|Hadrian’s Wall|The Great Wall|The Berlin Wall|It still runs across the north of England.
Who took Christian teaching to Iona?|Saint Columba|Julius Caesar|King Arthur|He came from Ireland in AD 563.`),
h('The seven kingdoms','England was not one country yet.','crown',`
was an Anglo-Saxon kingdom|Mercia, Wessex, Northumbria, Kent, East Anglia|Each one had its own king.
was not an Anglo-Saxon kingdom|Egypt, Athens, Norway|It is not in England.`,`
kingdom = land ruled by a king or queen
Mercia = the kingdom in the middle
Wessex = the kingdom in the south-west
Northumbria = the kingdom in the north
thane = a rich man who fought for the king`,`
How many main kingdoms were there?|7|2|20|We call them the heptarchy.
Which king of Mercia built a long earth wall by Wales?|Offa|Arthur|Harold|You can still walk along Offa’s Dyke.
Why did kingdoms fight?|To win land and power|For fun|To get cold|The strongest king was called bretwalda.
Who was at the bottom of society?|Slaves|Thanes|Churls|Churls were free farmers.`),
h('A Saxon village','Wood, straw and mud, with one big hall.','hut',`
was in a Saxon village|a wooden hall, a thatched roof, a pigpen, a loom|They made nearly all they needed.
was not in a Saxon village|a brick factory, glass windows, a clock tower|These came much later.`,`
thatch = a roof made of straw or reeds
hall = the big house where the chief lived
loom = a frame for making cloth
wattle and daub = sticks covered with mud
churl = a free farmer`,`
What was in the middle of the house?|A fire|A bath|A stove with a chimney|Smoke went out through the roof.
Why did they build near a river?|For water and fish|To have a view|To keep warm|It was also good for boats.
Why did they not live in Roman towns?|They were farmers who liked villages|They hated stone|They had no feet|Many thought the ruins were haunted.
What does -ham mean at the end of a place name?|Village or home|River|Pig|Think of Birmingham.`),
h('Food, work and fun','Everyone worked, even children.','bread',`
did Saxons eat|bread, onions, eel stew, honey, cheese|They grew it or caught it.
did Saxons not eat|potatoes, tomatoes, chocolate, bananas|These came from far away much later.`,`
mead = a drink made from honey
feast = a huge meal with music
lyre = a small harp
riddle = a puzzle in words
plough = turns over the soil`,`
What did a Saxon use to sweeten food?|Honey|Sugar|Syrup from a shop|There was no sugar in England.
Who told stories at a feast?|A poet called a scop|A teacher|A newsreader|He sang to a harp.
What job did many girls learn?|Spinning and weaving|Driving|Typing|They made all the clothes.
Why did they drink weak beer?|Water was often dirty|It was free|To stay awake|Brewing made it safer.`),
h('Beowulf and other tales','A hero, a monster and a big fight.','dragon',null,`
Beowulf = the hero of the oldest long poem in English
Grendel = the monster who came at night
mere = the lake where Grendel’s mother lived
legend = an old story that may be partly true
Heorot = the king’s great hall`,`
How did Beowulf beat Grendel?|He tore off his arm|With a gun|He sang|He used no sword.
Who came next to attack?|Grendel’s mother|A lion|The king|She was angry about her son.
What killed Beowulf in the end?|A dragon|Old age only|A wolf|He was an old king by then.
How were stories kept before books?|People learned them by heart|On tapes|On film|Rhythm helped them to remember.
What does the poem tell us about Saxons?|They admired bravery|They hated stories|They lived in caves|A good leader was brave and gave gifts.`),
h('Sutton Hoo','A ship full of treasure under a hill.','sailboat',`
was found at Sutton Hoo|a helmet, gold buckles, silver bowls, a sword|They were buried with a rich man.
was not found at Sutton Hoo|a mummy, a chariot, a marble statue|These come from other lands.`,`
burial = when the dead are put in the ground
archaeologist = someone who digs to learn about the past
mound = a small hill made by people
grave goods = things buried with a dead person`,`
Where is Sutton Hoo?|Suffolk, in the east of England|Wales|Rome|It is near the coast.
When was the ship found?|1939|1066|AD 410|It was just before the Second World War.
Who dug it up first?|Basil Brown|Howard Carter|King Raedwald|Edith Pretty owned the land.
Who may have been buried there?|King Raedwald|King Alfred|Julius Caesar|He was a king of East Anglia.
Why was there no body?|The soil had eaten it away|It walked off|It was stolen|The soil there is full of acid.`),
h('Gods of the week','We still say the names of Saxon gods.','calendar',null,`
Woden = the chief god: Wednesday
Thunor = the god of thunder: Thursday
Tiw = the god of war: Tuesday
Frige = the goddess of love: Friday
pagan = someone who believes in many gods of nature`,`
Which day is named after Woden?|Wednesday|Sunday|Monday|Woden’s day.
Which day is named after Thunor?|Thursday|Friday|Saturday|He is like Thor.
Which festival’s name may come from a Saxon goddess?|Easter|Christmas|Diwali|Bede wrote that she was called Eostre.
What did pagans wear for good luck?|Charms|Watches|Badges|They believed charms kept evil away.
Which day is named after Tiw?|Tuesday|Sunday|Friday|Tiw’s day.`),
h('Becoming Christian','In AD 597 a monk called Augustine came to Kent.','church',`
is something a monk did|copied books, prayed, cared for the sick, taught boys|He lived in a monastery.
is something a warrior did|carried a spear, guarded the king, held a shield|He fought in battles.`,`
missionary = someone who travels to spread a faith
monk = a man who gives his life to God
monastery = the place where monks live
nun = a woman who gives her life to God
convert = change to a new faith`,`
Who sent Augustine to England?|The Pope|King Alfred|The Vikings|He was Pope Gregory in Rome.
Which king did Augustine meet?|Ethelbert of Kent|Offa|Harold|His wife Bertha was already a Christian.
Where was the first cathedral he set up?|Canterbury|London|York|The archbishop still sits there.
Which abbess ran a famous monastery in Whitby?|Hilda|Boudica|Matilda|Kings asked her for advice.`),
h('Books of gold','Monks wrote each word by hand.','open-book',`
was used to make a book|goose feathers, calf skin, coloured ink, gold leaf|Each book took months or years.
was not used to make a book then|a printer, paper from a mill, a biro|They had not been invented or had not come here.`,`
manuscript = a book written by hand
illuminated = decorated with bright colours and gold
vellum = calf skin used like paper
Lindisfarne Gospels = a famous book made on Holy Island
Bede = the monk who wrote the first history of the English`,`
Who wrote a history of the English people?|Bede|Beowulf|Boudica|He lived in Jarrow.
What is the first big letter on a page often like?|Full of patterns and animals|Very small|Missing|It shows where a part begins.
Why were books so rare?|They took so long to make|Nobody liked them|They were illegal|One book could cost as much as a farm.
What language were most books in?|Latin|French|Greek|The Church used Latin.`),
h('Crime and punishment','No police, no prisons, but many rules.','balance-scale',`
was a Saxon punishment|pay a fine, lose a hand, be sent away|There were no prisons.
was a trial by ordeal|hold a hot iron, take a stone from boiling water, be thrown in cold water|They believed God would show the truth.`,`
wergild = money paid to a family for hurting someone
ordeal = a painful test to see who was guilty
tithing = ten men who watched over each other
outlaw = a person with no protection from the law`,`
What happened to a burn after a hot iron trial?|It was checked after 3 days|It was ignored|It was kissed|If it healed well, you were innocent.
Whose wergild was higher?|A thane’s|A churl’s|A slave’s|The richer you were, the more you were worth.
Who caught a thief?|Everyone who heard the shout|The police|The king|This was called the hue and cry.
Is trial by ordeal fair?|No, it does not show who did it|Yes|Only on Sundays|Today we look at evidence.`),
h('What the Saxons gave us','Look at our words and place names.','speech-balloon',`
is an Old English word|house, water, bread, sun|We still use it each day.
is a place name from the Saxons|Birmingham, Nottingham, Hastings|-ham, -ing and -ton are Saxon endings.`,`
Old English = the language of the Anglo-Saxons
-ton = a farm or village
-ford = a place to cross a river
-ley = a clearing in the woods
shire = a part of the country with its own officer`,`
What does Oxford mean?|Where oxen cross the river|A big ox|A new road|-ford is a crossing.
What does the word sheriff come from?|Shire reeve|Sharp knife|Sherbet|He kept order in a shire.
Which of these comes from the Saxons?|The name England|The word pizza|The Colosseum|Land of the Angles.
Which kind of place is a -ton?|A farm or village|A river|A hill|Think of Brighton.`),
hb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: Vikings and the road to 1066 ---- */
h('Who were the Vikings?','They came from Norway, Sweden and Denmark.','crossed-swords',`
is a land the Vikings came from|Norway, Denmark, Sweden|We call it Scandinavia.
is a place Vikings sailed to|Iceland, Greenland, York, Newfoundland|They were superb sailors.`,`
Viking = a sea raider or trader from the north
Scandinavia = Norway, Sweden and Denmark
fjord = a deep narrow bay between cliffs
Norse = the language Vikings spoke`,`
Did real Vikings wear horns on helmets?|No|Yes|Only kings|Artists made that up long after.
What work did most Vikings do at home?|Farming|Raiding|Painting|Raids happened mostly in summer.
Why did they leave home?|There was not enough good land|It was too warm|They were lost|Younger sons got no farm.
When was the Viking age?|About AD 790 to 1066|About 500 BC|1500 to 1600|It lasted nearly 300 years.`),
h('The raid on Lindisfarne','In AD 793 Vikings attacked a holy island.','fire',`
is a reason monasteries were attacked|they had gold and silver, they had no soldiers, they were near the sea|They were easy to rob.
is something Vikings took|silver cups, food, people to sell as slaves|They sold it or kept it.`,`
Lindisfarne = Holy Island, off Northumberland
AD 793 = the year of the first famous raid
monk = a holy man who had no weapons
longship = a fast Viking boat`,`
Who wrote about the raid?|Monks|Vikings|Romans|So we hear only one side.
Why did monks call them wicked?|They had been attacked|They were jealous|They liked them|Think who wrote it.
What did people see in the sky, they said?|Dragons|Planes|Rockets|They thought it was a bad sign.
Would a Viking tell the same story?|No, he might say it was brave|Yes|He could not talk|History has more than one side.`),
h('Longships','Fast, light and able to land on a beach.','canoe',`
was part of a longship|a square sail, oars, a dragon head, a steering oar|It helped it to go fast and scare enemies.
was not part of a longship|an engine, a glass cabin, a steel hull|These came much later.`,`
prow = the front of a ship
hull = the body of a ship
oar = a long pole with a flat end for rowing
knarr = a wide trading ship
sunstone = a crystal that may have helped them find the Sun`,`
Why could longships sail up rivers?|They sat high in the water|They were heavy|They had wheels|They needed only about a metre of water.
Why put a dragon on the front?|To scare people|To breathe fire|To keep warm|It also kept bad spirits away.
What were the planks made of?|Oak|Iron|Paper|They overlapped to keep water out.
How did sailors find their way?|Sun, stars and birds|Satnav|Road signs|Birds showed that land was near.`),
h('The Great Heathen Army','In AD 865 they came to stay.','shield',`
is a kingdom the Vikings took|Northumbria, East Anglia, much of Mercia|Wessex was the last one left.
is linked to Jorvik|York, a busy market, craftsmen|It was the Viking capital in England.`,`
Jorvik = the Viking name for York
conquer = take over by force
Ivar the Boneless = a leader of the great army
Edmund = the king of East Anglia the Vikings killed`,`
What was new about the army of 865?|It came to win land, not just to rob|It had horns|It came by train|They stayed for the winter.
Which was the only kingdom not beaten?|Wessex|Kent|Mercia|Alfred was its king.
What do we find under York today?|Shoes, combs and even poo|Dinosaurs|Roman phones|Wet soil kept them safe.
What does -by mean in a place name such as Derby?|Village or farm in Norse|By the sea|Goodbye|Look for Whitby and Grimsby.`),
h('Alfred the Great','The king who would not give up.','crown',null,`
Alfred = the king of Wessex who fought back
Guthrum = the Viking leader he beat
Edington = the battle Alfred won in AD 878
Athelney = the marsh where Alfred hid
burh = a town with strong walls
Anglo-Saxon Chronicle = a year by year history of England`,`
Which tale is told about Alfred in hiding?|He let the cakes burn|He slept for 100 years|He flew|He was thinking about his battle.
What did Guthrum agree to do?|Become a Christian|Give up food|Move to France|Alfred was his godfather.
What did Alfred build to defend the land?|Burhs, an army and ships|Pyramids|Motorways|No one lived more than a day’s walk from a burh.
Why did he have books put into English?|So more people could learn|To save ink|To hide them|Few could read Latin.
How many English kings are called the Great?|Only Alfred|All|Ten|Cnut had that name too, but he was a Dane.`),
h('Danelaw','Two peoples, one island.','world-map',`
was in the Danelaw|York, Derby, Lincoln, Nottingham|The north and east had Viking laws.
was in Saxon England|Winchester, Exeter, Bath|The south and west were ruled by Wessex.`,`
Danelaw = the part of England with Viking laws
treaty = an agreement to stop fighting
Watling Street = the old Roman road on the border
Danegeld = money paid to make Vikings go away`,`
Which old road was part of the border?|Watling Street|The M1|Oxford Street|The Romans built it.
What was the trouble with Danegeld?|They came back for more|It was heavy|It was fake|Paying once did not stop them.
Did Vikings and Saxons only fight?|No, they traded and married too|Yes|They never met|Many families were mixed.
Which word came from the Vikings?|Egg|Pizza|Banana|Sky, knife and window did too.`),
h('Viking homes and families','A longhouse with a fire in the middle.','hut',`
is a job for a Viking woman|run the farm, spin wool, keep the keys, make cheese|She was in charge when men were away.
is a Viking pastime|a board game called hnefatafl, skating on bone skates, telling sagas|They had long winters.`,`
longhouse = a long home for a family and its animals
saga = a long story of heroes
karl = a free farmer
jarl = a rich lord
thrall = a slave`,`
Why did animals share the house in winter?|They helped to keep it warm|To watch TV|To cook|It also kept them safe.
What could a Viking woman do that many others could not?|Own land and divorce|Vote online|Fly|She had more rights than most.
What were combs made from?|Antler and bone|Plastic|Glass|Vikings liked to be clean.
How were sagas passed on?|Told by the fire, then written down|By phone|In newspapers|They were written in Iceland later.`),
h('Norse gods and runes','Odin, Thor, Freya and Loki.','hammer',null,`
Odin = the chief god, with one eye
Thor = the god of thunder with a hammer
Freya = the goddess of love and war
Loki = the trickster god
Valhalla = the hall for brave dead warriors
runes = letters made of straight lines`,`
Why do runes have straight lines?|They were cut into wood and stone|They look fast|They are Latin|Curves are hard to carve.
What gave Odin his wisdom?|He gave up an eye for it|He read a lot|He asked Thor|He drank from a magic well.
What is Thor’s hammer called?|Mjolnir|Excalibur|Heorot|It always came back to him.
What was the end of the world called?|Ragnarok|Valhalla|Danelaw|Gods and giants would fight.
What was the bridge to the gods?|A rainbow|A rope|A ship|It was called Bifrost.`),
h('Explorers and traders','From Baghdad to America.','globe-showing-americas',`
did Vikings sell|furs, amber, walrus ivory, slaves|They came from the cold north.
did Vikings buy|silk, spices, silver coins, wine, glass|These came from the south and east.`,`
Leif Erikson = sailed to North America about AD 1000
Erik the Red = started a colony in Greenland
Vinland = the name for the land in America
trade = buying and selling
hoard = hidden treasure`,`
Who reached America first, Leif or Columbus?|Leif Erikson|Columbus|They came together|He was about 500 years earlier.
Why did Erik call it Greenland?|To make people want to come|It is a jungle|It was painted|Most of it is ice.
Arab coins were found in Viking graves. What does this tell us?|They traded a long way off|They liked maths|They made them|Silver came from Baghdad.
Why bury a hoard?|To keep it safe|To grow more|To feed worms|Some people never came back for it.`),
h('One England','Athelstan was the first king of all England.','crown',`
was a king of England|Athelstan, Edgar, Ethelred, Cnut|He ruled the whole land.
was a battle|Edington, Brunanburh, Stamford Bridge|Two armies met there.`,`
Athelstan = Alfred’s grandson, the first king of England
Ethelred the Unready = the king who paid the Vikings
Cnut = a Danish king of England
Aethelflaed = Alfred’s daughter, who led Mercia in war
unite = join together`,`
When did Athelstan rule all England?|From AD 927|From AD 43|From 1939|He took York from the Vikings.
What was Aethelflaed called?|Lady of the Mercians|Queen of Rome|The Boneless|She built forts and won back towns.
What did Cnut show with the waves?|Even a king cannot stop the sea|He could swim|He was cold|He wanted to teach people who praised him too much.
What does Unready mean here?|Badly advised|Late for school|Asleep|It comes from Old English for no advice.`),
h('1066','One year, three kings, two big battles.','crossed-swords',`
wanted the crown in 1066|Harold Godwinson, William of Normandy, Harald Hardrada|King Edward died with no son.
is linked to the battle of Hastings|a shield wall, Norman horsemen, archers|It lasted all day on 14 October.`,`
Edward the Confessor = the king who died in January 1066
Harold Godwinson = the last Saxon king
William = the Duke of Normandy who won
Bayeux Tapestry = 70 metres of sewn pictures of the story
Normans = Vikings who had settled in France`,`
Who did Harold beat at Stamford Bridge?|Harald Hardrada|William|Alfred|He was the king of Norway.
How far did Harold’s army march south after that?|About 400 km|4 km|4,000 km|They must have been very tired.
How is Harold shown to die in the tapestry?|An arrow near his eye|Old age|In bed|People still argue about it.
What did the Normans pretend to do?|Run away|Sleep|Sing|Saxons broke their shield wall to chase them.
Who made the tapestry?|Probably English women who sewed|Vikings|Harold|It was made for a Norman bishop.`),
hb('Spring look back',15,25,'tulip'),
/* ---- summer term: Ancient Greece ---- */
h('Welcome to Ancient Greece','City states, islands and mountains.','classical-building',`
was a Greek city state|Athens, Sparta, Corinth|Each had its own rules and army.
is true of the land of Greece|many islands, high mountains, hot dry summers|It made travel by sea important.`,`
city state = a city with its own land and laws
polis = the Greek word for city state
Aegean Sea = the sea between Greece and Turkey
colony = a place settled by people from another land
olive = a small fruit used for oil`,`
When was the great age of Greece?|About 500 BC|AD 500|1500|It was about 2,500 years ago.
Which came first?|Ancient Greece|Vikings|Anglo-Saxons|BC is before AD.
Why did Greeks travel by boat?|Mountains made roads hard|They hated walking|They had no feet|There are thousands of islands.
What did farmers grow?|Olives, grapes and wheat|Rice and tea|Potatoes|They like hot dry land.`),
h('Minoans and Mycenaeans','The first Greeks we know about.','ox',null,`
Minoans = people of the island of Crete
Knossos = a huge palace on Crete
Minotaur = half man, half bull
Mycenae = a rich city with gold masks
labyrinth = a maze`,`
Who killed the Minotaur in the myth?|Theseus|Zeus|Alexander|He used a ball of thread to get out.
Who gave him the thread?|Ariadne|Athena|Medusa|She was the king’s daughter.
What sport is in a wall painting at Knossos?|Leaping over a bull|Football|Tennis|It looks very risky.
Which wooden animal is in the Trojan War story?|A horse|A cow|A dog|Soldiers hid inside it.
Who tells us the story of Troy?|Homer|Shakespeare|Bede|His poems are the Iliad and the Odyssey.`),
h('Athens and democracy','The people vote.','raised-hand',`
could vote in Athens|a free man born in Athens, an adult male citizen|Only about 1 in 10 people could.
could not vote in Athens|a woman, a slave, a child, a foreigner|It was not fair by today’s rules.`,`
democracy = rule by the people
citizen = a person with rights in a city
assembly = the meeting where people voted
ostracism = voting to send someone away for 10 years
vote = choose by raising a hand or marking a paper`,`
What does demos mean?|People|Demon|Vote|Kratos means power.
How is our democracy different?|All adults can vote|Only men can vote|Nobody votes|We also choose MPs to vote for us.
What did they write names on to send someone away?|Broken pots|Phones|Paper|A piece was called an ostrakon.
Where did they meet?|On a hill called the Pnyx|In a church|In a shop|Thousands of men came.`),
h('Sparta','A city of soldiers.','shield',`
is true of Sparta|boys left home at 7, soldiers trained all day, girls did sport|It was made for war.
is true of Athens|theatre, schools for boys, great thinkers|It was famous for art and ideas.`,`
hoplite = a Greek foot soldier
phalanx = soldiers in tight rows with shields that overlap
helot = a slave in Sparta
barracks = where soldiers live`,`
What food did Spartan soldiers eat?|Black broth|Chocolate|Pizza|It had pig’s blood and vinegar in it.
Why were boys given too little food?|To make them tough and sly|There was none|By mistake|If they were caught stealing, they were beaten.
What could Spartan women do that Athenian women could not?|Own land|Vote|Fly|Many of them were rich.
Where would you prefer to live, and why? What is this question asking for?|An opinion with reasons|A date|A sum|There is no single right answer.`),
h('Greek gods','They lived on Mount Olympus.','high-voltage',null,`
Zeus = king of the gods, with a thunderbolt
Hera = queen of the gods
Poseidon = god of the sea
Athena = goddess of wisdom
Hades = god of the underworld
Apollo = god of the Sun and music`,`
Which city is named after Athena?|Athens|Sparta|Rome|She gave it an olive tree.
Who was the messenger with winged sandals?|Hermes|Ares|Hades|He was very fast.
Which god holds a trident?|Poseidon|Zeus|Apollo|It has three points.
What did Greeks do to please the gods?|Gave gifts at temples|Sent emails|Nothing|Some gave animals or food.
What is the Roman name for Zeus?|Jupiter|Mars|Neptune|Romans took many Greek gods.`),
h('Myths and heroes','A myth tries to explain something.','snake',null,`
Heracles = the hero with 12 hard tasks
Medusa = had snakes for hair and turned people to stone
Perseus = the hero who beat Medusa
Icarus = flew too close to the Sun
Pandora = opened a box of troubles
Odysseus = took ten years to sail home`,`
How did Perseus avoid looking at Medusa?|He used his shield as a mirror|He shut his eyes and ran|He wore a hat|He saw only her reflection.
Why did Icarus fall?|The wax on his wings melted|He was asleep|It rained|His father had warned him.
What was left in Pandora’s box?|Hope|Gold|A snake|It gave people a reason to carry on.
How did Odysseus beat the Cyclops?|He blinded its one eye|He ran|He sang|Then he hid under a sheep.
What does the myth of Persephone explain?|The seasons|The stars|Fire|Her mother makes it winter while she is away.`),
h('The Olympic Games','In 776 BC the first Games were held at Olympia.','trophy',`
was in the ancient Games|running, wrestling, chariot races, the long jump|They were held to honour Zeus.
was not in the ancient Games|swimming, football, cycling|These joined the modern Games.`,`
Olympia = the place of the first Games
truce = a promise to stop wars for the Games
olive wreath = the prize for a winner
pentathlon = five events in one
discus = a heavy disc to throw`,`
How often were the Games held?|Every 4 years|Every year|Every 10 years|It is still the same today.
Who could not watch the main Games?|Married women|Boys|Soldiers|Women had their own games for Hera.
What did the athletes wear?|Nothing|Trainers|Armour|It showed how fit they were.
When did the modern Games begin?|1896|1066|2012|They were held in Athens.`),
h('Greek theatre','Masks, a chorus and a big stone bowl of seats.','performing-arts',`
was in a Greek theatre|masks, a chorus, stone seats, a stage|Up to 15,000 people could watch.
was not in a Greek theatre|electric lights, microphones, women actors|Men played all the parts.`,`
tragedy = a sad play
comedy = a funny play
chorus = a group who spoke and danced together
amphitheatre = seats in a curve round a stage
actor = plays a part`,`
Why did actors wear big masks?|So people far away could see the feeling|To keep warm|To hide|The mouth also helped the voice carry.
Why did the shape of the theatre help?|Everyone could hear|It kept rain out|It was cheap|You can hear a coin drop at Epidaurus.
What is a play that makes you laugh?|A comedy|A tragedy|A myth|Tragedy is sad.
Who wrote funny plays?|Aristophanes|Alexander|Homer|One is about frogs.`),
h('Thinkers and inventors','They asked why.','thinking-face',null,`
philosopher = a person who loves to think
Socrates = taught by asking questions
Plato = wrote down what Socrates said
Aristotle = studied animals and taught Alexander
Archimedes = shouted Eureka! in the bath
Hippocrates = the father of medicine
Pythagoras = loved numbers and triangles`,`
What did Archimedes find out in his bath?|How to measure the space a thing takes up|Soap|How to swim|The water rose as he got in.
What promise do doctors still make from Hippocrates’ time?|To do no harm|To be rich|To be late|It is called the Hippocratic oath.
How did Eratosthenes measure the Earth?|With shadows|With a tape|By flying|He was very close to right.
What does Eureka mean?|I have found it|I am wet|Help|He ran down the street, the story says.`),
h('Everyday life in Athens','Homes, school and markets.','amphora',`
is something a Greek boy did|learned to read, learned poems by heart, wrestled|He went to school at 7.
is something a Greek girl did|learned to weave, helped to run the home, learned to cook|Most girls did not go to school.`,`
agora = the market place
tunic = a simple dress for men and women
symposium = a party for men with talk and wine
abacus = a frame with beads for counting
black-figure pot = a red clay pot with black pictures`,`
What do Greek pots tell us?|How people lived|The weather|Football scores|The pictures show sport, homes and myths.
What did they write on at school?|Wax tablets|Laptops|Paper|You could smooth it and start again.
What were houses made of?|Mud bricks|Gold|Ice|Thieves could dig through the walls.
Who did much of the hard work?|Slaves|Robots|Children only|Many had been taken in war.`),
h('Wars with Persia and Alexander','A small land against a huge empire.','horse',null,`
Marathon = the battle in 490 BC that Athens won
Thermopylae = where 300 Spartans held a narrow pass
Salamis = the sea battle where Greek ships won
trireme = a warship with three rows of oars
Alexander the Great = built an empire from Greece to India
Bucephalus = Alexander’s horse`,`
Why is a race called a marathon?|A man ran from Marathon to Athens with news|It is on Mars|It was a king|It is about 42 km.
How old was Alexander when he became king?|20|50|10|He was never beaten in battle.
How did he tame his horse?|He turned it away from its shadow|He shouted|He fed it cake|He saw that the shadow scared it.
What did Alexander name after himself?|Many cities|A pizza|A sea|Alexandria in Egypt is the most famous.
How did Greek ideas spread so far?|With Alexander’s army and trade|By phone|They did not|He also learned from the lands he took.`),
h('What the Greeks gave us','Look for them in words, buildings and sport.','olive',`
is an idea from the Greeks|democracy, theatre, the Olympics, geometry|We still use it.
is a word from Greek|telephone, alphabet, dinosaur, photograph|tele means far and photo means light.`,`
alphabet = from alpha and beta, the first two letters
column = a tall pillar
Parthenon = the temple to Athena in Athens
Doric = the plainest kind of column
geometry = the maths of shapes`,`
What does dinosaur mean?|Terrible lizard|Big egg|Old bird|deinos is terrible and sauros is lizard.
Where are some of the Parthenon carvings now?|The British Museum|The Moon|Sparta|Greece wants them back.
Which building looks like a Greek temple?|The British Museum|The Shard|A windmill|Look for columns and a triangle on top.
Is Greek still spoken?|Yes, in Greece and Cyprus|No|Only in books|It has changed a lot.`),
hb('The whole year look back',1,38,'trophy','This is everything you learned in Year 4. Well done for getting here!')
];
COURSE[4].history.days=1;

COURSE[4].geography=[
/* ---- autumn term: maps and Europe ---- */
g('Map skills: four and six figures','Six figures take you to one exact spot.','world-map',`
is a map symbol for|a church, a car park, a campsite, a railway station|A small picture saves space.
is not shown on a map|a person, a cloud, a smell|It moves or cannot be drawn.`,`
eastings = numbers along the bottom of a map
northings = numbers up the side of a map
key = tells you what the symbols mean
scale = how much smaller the map is than real life
six-figure grid reference = finds a place to within 100 metres`,`
Which do you read first?|Eastings|Northings|The key|Along the corridor, then up the stairs.
How many digits find one whole square?|4|6|1|Two along and two up.
On a map, 4 cm is 1 km. How far is 8 cm?|2 km|8 km|4 km|8 ÷ 4 = 2
In 6-figure 245 318, what is the easting?|245|318|24|It is the first three digits.`),
g('Hills on a flat map','Contour lines join places of the same height.','mountain',null,`
contour line = joins places that are the same height
steep = goes up fast
gentle = goes up slowly
summit = the very top
sea level = 0 metres high`,`
The lines are very close. What is the slope like?|Steep|Flat|Wet|You climb a lot in a short way.
The lines are far apart. What is the slope like?|Gentle|Steep|A cliff|You climb slowly.
Rings that get smaller show a...|hill|lake|road|The highest number is in the middle.
What does 978 by a triangle tell you?|The height in metres|The population|The bus number|It is the height of Scafell Pike.
What colour are contour lines on most OS maps?|Brown or orange|Blue|Green|Blue is for water.`),
g('Countries of Europe','More than 40 countries, big and small.','globe-showing-europe-africa',`
is a country in Europe|Spain, Poland, Greece, Sweden|Find it on a map of Europe.
is not a country in Europe|Brazil, Kenya, Japan, Peru|It is on another continent.`,`
border = the line between two countries
Vatican City = the smallest country in the world
Russia = the biggest country, partly in Europe and partly in Asia
landlocked = has no sea coast
euro = the money used in many countries of Europe`,`
Which country is landlocked?|Switzerland|Italy|Portugal|There is land on all sides.
Which country is shaped like a boot?|Italy|France|Norway|It looks as if it kicks Sicily.
Which country is nearest to Dover?|France|Germany|Spain|It is about 33 km away.
Which is an island country?|Iceland|Austria|Poland|Malta, Cyprus and Ireland are islands too.`),
g('Capital cities of Europe','Match the city to the country.','cityscape',null,`
Madrid = the capital of Spain
Berlin = the capital of Germany
Rome = the capital of Italy
Warsaw = the capital of Poland
Athens = the capital of Greece
Oslo = the capital of Norway
Lisbon = the capital of Portugal`,`
Which city has the Eiffel Tower?|Paris|Berlin|Rome|It is the capital of France.
Which city has the Colosseum?|Rome|Madrid|Oslo|It was built by the Romans.
Which city is furthest north?|Oslo|Rome|Athens|Norway is in the north.
What is a capital city?|Where the government is|The biggest shop|The oldest town|It is not always the biggest city.`),
g('The Alps','The highest mountains in the heart of Europe.','snow-capped-mountain',`
has part of the Alps|France, Switzerland, Austria, Italy|The Alps cross eight countries.
is something people do in the Alps|ski, hike, make cheese, climb|Snow, peaks and meadows bring visitors.`,`
Mont Blanc = the highest mountain in the Alps
glacier = a slow river of ice
avalanche = a sudden slide of snow
valley = low land between hills
tourism = when people visit for fun`,`
How high is Mont Blanc?|About 4,800 m|About 480 m|About 48,000 m|It is over 3 times higher than Ben Nevis.
How were the Alps made?|Two plates pushed together|Giants built them|Wind blew them up|Africa pushed into Europe.
Why are Alpine glaciers getting smaller?|The climate is getting warmer|People eat them|They are moving away|Some may be gone by 2100.
Why do cows go up in summer?|There is fresh grass|To ski|To see the view|They come down before the snow.`),
g('A river in Europe: the Rhine','From the Alps to the North Sea.','national-park',`
does the Rhine flow through|Switzerland, Germany, the Netherlands|It is about 1,230 km long.
uses the Rhine|barges with coal, tourist boats, factories that need water|It is one of the busiest rivers in the world.`,`
source = where a river starts
mouth = where a river meets the sea
tributary = a small river that joins a big one
barge = a long flat boat for goods
port = a place where ships load and unload`,`
Where does the Rhine start?|In the Alps|In Spain|In the sea|It begins as melting ice and snow.
Which huge port is at its mouth?|Rotterdam|London|Rome|It is the biggest port in Europe.
What was a problem in the 1970s and 80s?|Dirty water from factories|Too many fish|Ice|People worked together to clean it.
Why ship goods by barge?|One barge can carry as much as many lorries|It is faster than a plane|It is fun|It also makes less pollution.`),
g('Italy: north and south','One country, many places.','pizza',`
is in Italy|Venice, Mount Etna, the River Po, Sicily|Find it on the boot.
is not in Italy|the Eiffel Tower, the River Thames, Big Ben|It is in France or England.`,`
Venice = the city with canals for streets
Vesuvius = the volcano near Naples
Milan = a city famous for fashion
peninsula = land with sea on three sides
gondola = a long thin boat in Venice`,`
What is the north of Italy like?|Mountains, factories and big farms|Hot desert|Ice all year|The River Po runs across it.
What is the south like?|Hotter and drier, with olives and lemons|Covered in snow|Flat and frozen|It is nearer to Africa.
What danger does Venice face?|Floods|Lions|Sandstorms|The sea is rising and the city is sinking.
Which country is all inside Rome?|Vatican City|Malta|Greece|The Pope lives there.`),
g('Norway: life in the north','Fjords, snow and the midnight sun.','snowflake',`
would you see in Norway|a fjord, reindeer, the northern lights|It is far to the north.
would you not see in Norway|a camel train, a rice field, a rainforest|It is far too cold.`,`
fjord = a deep bay cut by a glacier
Arctic Circle = the line where the Sun does not set in midsummer
midnight sun = when the Sun shines all night
Sami = the people who herd reindeer in the north
northern lights = green lights in the night sky`,`
Why does the Sun not set in June in the north?|The Earth tilts towards the Sun|It is stuck|It is a lamp|In December it does not rise there.
Where does most of Norway’s electricity come from?|Falling water|Coal|Nuclear power|Rain, snow and hills are good for dams.
What has made Norway rich?|Oil and gas under the sea|Gold|Bananas|Fish helps too.
How were fjords made?|Glaciers cut deep valleys, then the sea came in|People dug them|A bomb|That was in the Ice Age.`),
g('Comparing the UK, Italy and Norway','Same continent, different lives.','bar-chart',`
is true of Norway only|the midnight sun, reindeer herders, fjords|It is in the far north.
is true of Italy only|olive groves, active volcanoes, pasta made at home|It is by the warm Mediterranean.
is true of the UK only|Big Ben, Welsh speakers, driving on the left|It is made of four nations.`,`
population = how many people live in a place
population density = how crowded a place is
climate = the usual weather over many years
latitude = how far north or south a place is`,`
Which has the fewest people?|Norway|Italy|The UK|It has only about 5 and a half million.
Which has the hottest summers?|Italy|Norway|The UK|It is the furthest south.
Why is Norway not crowded?|Much of it is mountain and very cold|It is tiny|It is closed|Most people live by the coast.
Which chart is best to compare rain in three places?|A bar chart|A story|A map key|One bar for each place.`),
g('Where people live','Water, flat land, roads and jobs.','houses',`
is a good place to start a town|by a river, on flat land, near a port, near good soil|People can drink, build, farm and trade.
is a poor place to start a town|on a steep cliff, in a marsh, in a dry desert|It is hard to build or find water.`,`
settlement = a place where people live
hamlet = a few houses and no shop
village = small, often with a church and a shop
town = bigger, with many shops and schools
city = very big, often with a cathedral
urban = in a town or city
rural = in the countryside`,`
Which is the smallest?|Hamlet|Town|City|Then village, town and city.
Why did castles stand on hills?|They were easy to defend|For the wind|For skiing|You could see who was coming.
Why do people move to cities?|For work and shops|For peace|For clean air|Some move out to have more space.
What does a linear village look like?|Houses along one road|Houses in a ring|One big block|Linear means in a line.`),
g('Trains, planes and ships','How people and goods move round Europe.','high-speed-train',`
carries people under the sea|the Eurostar, a car on Le Shuttle|The Channel Tunnel links England and France.
carries heavy goods best|a container ship, a freight train, a barge|It holds huge loads and costs less.`,`
Channel Tunnel = the rail tunnel from Folkestone to Calais
import = bring goods into a country
export = send goods out of a country
container = a huge metal box for goods
transport = how things are moved`,`
How long is the Channel Tunnel?|About 50 km|About 5 km|About 500 km|Most of it is under the sea.
Which makes the most pollution for each person?|A plane|A train|A bus|Trains and buses share it between many people.
The UK sells cars to Spain. For the UK this is...|an export|an import|a holiday|Ex means out.
The UK buys oranges from Spain. For the UK this is...|an import|an export|a gift|Im means in.`),
g('Fieldwork: traffic and streets','Ask, collect, show, explain.','clipboard',`
is a way to collect data|a tally of cars, a survey of shoppers, a photo, a sketch map|You find it out for yourself.
is a way to show data|a bar chart, a pie chart, a labelled map|Others can see what you found.`,`
fieldwork = finding things out outside
survey = asking many people the same questions
tally = marks in groups of five
sketch map = a quick map you draw yourself
land use = what land is used for`,`
You count cars for 10 minutes at 9 am. When should you count again?|At another time of day|Never|At the same second|Then you can compare.
What must you do before going out?|Think about safety|Run|Take off your shoes|Plan where to stand and stay with an adult.
Two streets: 80 cars and 12 cars. Where would you put a crossing?|The street with 80 cars|The one with 12|Neither|It is more dangerous.
What goes on every sketch map?|A title and a key|A poem|A price|North is useful too.`),
g('Europe quiz week','Bring it all together.','compass',null,`
Thames = the river in London
Danube = a river that flows through ten countries
Volga = the longest river in Europe
Mediterranean Sea = the warm sea south of Europe
Baltic Sea = the sea between Sweden and Poland
Atlantic Ocean = the ocean west of Ireland`,`
Which direction is Spain from the UK?|South|North|East|It is on the way to Africa.
Which two countries share the Pyrenees?|France and Spain|Italy and Austria|Norway and Sweden|The mountains are the border.
Which sea is between England and Denmark?|The North Sea|The Black Sea|The Red Sea|The Vikings crossed it.
Which country has tulips and windmills?|The Netherlands|Greece|Iceland|Much of it is below sea level.
Which country has Mount Olympus?|Greece|Norway|Poland|It was home to the gods in myths.`),
gb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: North America ---- */
g('North America','From icy Greenland to hot Panama.','globe-showing-americas',`
is a country in North America|Canada, Mexico, Jamaica, the USA, Cuba|It is north of Colombia.
is a country in South America|Brazil, Peru, Chile|It is on the continent below.`,`
continent = one of seven huge areas of land
Canada = the biggest country in North America
Mexico = the country south of the USA
Caribbean = the sea and islands to the south-east
Greenland = the biggest island in the world`,`
Which ocean is on the east side?|The Atlantic|The Pacific|The Indian|The UK is on the other side of it.
Which ocean is on the west side?|The Pacific|The Atlantic|The Southern|It is the biggest ocean.
Which three big countries share the mainland?|Canada, USA and Mexico|France, Spain and Italy|Peru, Chile and Cuba|Canada is at the top.
What are the main languages?|English, Spanish and French|Latin and Greek|Welsh and Hindi|Hundreds of native languages are spoken too.`),
g('The USA: fifty states','A country made of 50 states.','world-map',null,`
Washington DC = the capital of the USA
Alaska = the biggest state
Hawaii = a state made of islands in the Pacific
Texas = a huge state next to Mexico
Florida = a warm state with alligators
California = the state with Hollywood`,`
How many stars are on the US flag?|50|13|100|One for each state.
How many stripes are on the US flag?|13|50|7|One for each of the first colonies.
Which city is the biggest?|New York|Washington DC|Miami|It is not the capital.
Which state is not joined to the rest and is very cold?|Alaska|Florida|Texas|Canada is in between.
What is a state?|A part of a country with some of its own laws|A city|A river|Each one has a governor.`),
g('Rocky Mountains and Great Plains','High in the west, flat in the middle.','mountain',`
would you see on the Great Plains|wheat fields, bison, tornadoes|The land is wide and flat.
would you see in the Rocky Mountains|pine forests, grizzly bears, snowy peaks|The land is high and cold.`,`
Rocky Mountains = a long chain of mountains in the west
Great Plains = flat grassy land in the middle
bison = a huge wild ox
prairie = land covered in grass
tornado = a spinning tube of very fast wind`,`
How long are the Rockies?|About 4,800 km|About 48 km|About 480 km|They run from Canada to New Mexico.
Why is it called the breadbasket?|It grows so much wheat|It is brown|Bakers live there|Wheat makes flour.
What nearly happened to the bison?|Hunters killed almost all of them|They flew off|They froze|Now they are protected.
What do families do in a tornado?|Go to a cellar|Climb a tree|Go for a drive|Low down inside is safest.`),
g('Rivers, lakes and canyons','The Mississippi, the Great Lakes and the Grand Canyon.','desert',null,`
Mississippi = the great river that flows south to the Gulf of Mexico
Great Lakes = five huge lakes between the USA and Canada
Grand Canyon = a deep valley cut by the Colorado River
Niagara Falls = huge waterfalls on the border
erosion = when water, ice or wind wears away rock`,`
What made the Grand Canyon?|A river cutting down for millions of years|A meteor|Workers with drills|The Colorado River still flows there.
How deep is the Grand Canyon?|Over 1,600 metres|16 metres|160 metres|You could stack five Shards in it.
Which is a Great Lake?|Lake Superior|Lake Windermere|Loch Ness|It is the largest freshwater lake by area.
What is Niagara Falls also used for?|Making electricity|Washing cars|Making ice cream|Falling water turns turbines.
What do the layers in the canyon show?|How old the rocks are|How hot it is|Who lived there|The oldest rocks are at the bottom.`),
g('New York City','The city that never sleeps.','night-with-stars',`
would you see in New York|the Statue of Liberty, Central Park, yellow taxis, the Empire State Building|It is a famous sight.
would you see in London|Buckingham Palace, red buses, Big Ben|It is in the UK.`,`
skyscraper = a very tall building
Manhattan = the island at the heart of New York
subway = the underground trains
borough = one part of a city
immigrant = a person who comes to live in a new country`,`
Why build so high?|There is little land and it costs a lot|To touch the Sun|To hide|Manhattan is a narrow island.
Who gave the Statue of Liberty to the USA?|France|Spain|China|It was a gift in 1886.
Where did many new arrivals land?|Ellis Island|Alaska|Texas|About 12 million people came through.
How many people live there?|About 8 million|About 8,000|About 80 million|It is a bit smaller than London.`),
g('Native Americans','The first people of the land.','canoe',`
lived on the Great Plains|the Sioux, the Cheyenne|They followed the bison.
lived in the Arctic|the Inuit|They hunted seals on the ice.
lived in the south-west deserts|the Navajo, the Hopi|They farmed maize and made pots and rugs.`,`
tipi = a tent of poles and skins that is easy to move
reservation = land kept for Native Americans
totem pole = a carved pole that tells a family story
maize = another word for corn
ancestor = someone in your family from long ago`,`
How long have people lived in North America?|At least 15,000 years|200 years|500 years|They came long before Columbus.
Why did a tipi suit the plains?|It could be packed up fast|It was made of brick|It had stairs|The people moved with the bison.
What happened when settlers came from Europe?|Many native people lost their land|They all became rich|Nothing|Many were forced to walk far away on the Trail of Tears.
Are there Native Americans today?|Yes, millions|No|Only in films|Many keep their languages alive.`),
g('Canada','Second biggest country in the world.','maple-leaf',`
is linked to Canada|the maple leaf, ice hockey, moose, French and English|You will find it there.
is linked to Mexico|cactus, tacos, Aztec ruins, Spanish|You will find it further south.`,`
Ottawa = the capital of Canada
Toronto = the biggest city in Canada
Inuit = the people of the Arctic north
tundra = frozen land with no trees
maple syrup = sweet sap from a tree`,`
Where do most Canadians live?|Close to the US border|In the Arctic|On Greenland|It is warmer in the south.
Which part speaks mostly French?|Quebec|Alaska|Texas|French settlers came there long ago.
What is on the Canadian flag?|A red maple leaf|A bear|50 stars|The tree is common there.
Which country is bigger than Canada?|Russia|France|Mexico|Canada is number two.`),
g('Mexico','Mountains, deserts, beaches and old cities.','cactus',null,`
Mexico City = the capital, one of the biggest cities in the world
Aztecs = people who built a city on a lake
Maya = people who built pyramids in the jungle
Day of the Dead = a festival to remember family who have died
tortilla = flat bread made from maize`,`
Which language do most Mexicans speak?|Spanish|French|Mexican|Spain ruled there for 300 years.
What did the Aztecs drink?|Chocolate|Tea|Lemonade|It was bitter and spicy.
Which river is part of the border with the USA?|The Rio Grande|The Thames|The Nile|The name means big river.
What do people put on graves on the Day of the Dead?|Orange flowers, candles and food|Snow|Flags|It is a happy time, not a scary one.
Why does Mexico City sink a little each year?|It was built on an old lake|It is heavy with gold|It is on ice|The soft ground gets squashed.`),
g('Islands of the Caribbean','Warm seas, sugar, music and storms.','desert-island',`
is a Caribbean island|Jamaica, Barbados, Cuba, Trinidad|It is in the warm sea between the two Americas.
grows well in the Caribbean|bananas, sugar cane, coconuts|It is hot and wet.`,`
hurricane = a huge spinning storm from the sea
coral reef = a living wall under warm water
Kingston = the capital of Jamaica
tropical = hot all year and often wet
Windrush = the ship that brought people to Britain in 1948`,`
When is hurricane season?|June to November|December only|March|The sea is at its warmest.
Which music comes from Jamaica?|Reggae|Opera|Ceilidh|Bob Marley made it famous.
Why did people from the Caribbean come to Britain after 1948?|They were asked to help with work|For the snow|By mistake|Many were nurses and bus drivers.
What dark past do the sugar farms have?|People from Africa were made to work as slaves|They were made of ice|None|It was a terrible wrong.
Why do many tourists come?|Sun, beaches and reefs|Skiing|Volcanoes only|Tourism gives people jobs.`),
g('Extreme weather','Storms, floods and heat.','tornado',`
helps you stay safe in a hurricane|board up windows, listen to the radio, go to a shelter|You are ready before it comes.
is dangerous in a hurricane|walk on the beach, drive through a flood, stand by a window|Wind and water are very strong.`,`
eye = the calm middle of a hurricane
drought = a long time with no rain
flood = water covers dry land
wildfire = a fire that spreads fast in dry places
forecast = says what the weather will be`,`
What feeds a hurricane?|Warm sea water|Cold land|The Moon|It gets weaker over land.
How do we see a hurricane coming?|From satellites in space|With a mirror|We cannot|We can warn people days before.
Which is wider?|A hurricane|A tornado|They are the same|A hurricane can be 500 km across.
Where are wildfires common?|California|Greenland|Norway|It has long, dry summers.`),
g('My North America region: compare it','How is it like my home?','clipboard',`
is a physical feature|a river, a mountain, a desert, a coast|Nature made it.
is a human feature|a road, a bridge, a city, a farm|People made it.`,`
physical = made by nature
human = made by people
region = an area that has something in common
compare = say what is the same and what is different
economy = how people earn and spend money`,`
Which is a human feature of New York?|The Brooklyn Bridge|The Hudson River|The rock under it|People built it.
Which is a physical feature of Florida?|The Everglades swamp|Disney World|Miami airport|It is a wetland with alligators.
Florida: 28 °C in April. London: 13 °C. How much hotter is Florida?|15 °C|41 °C|5 °C|28 − 13 = 15
How can you find out about a far place?|Maps, books, photos and people who live there|Guess|Ask a cat|Use more than one source.`),
gb('Spring look back',15,25,'tulip'),
/* ---- summer term: resources and our changing world ---- */
g('Natural resources','Useful things from nature.','wood',`
will run out one day|coal, oil, natural gas|It took millions of years to make.
will not run out|wind, sunlight, waves|It keeps coming back.`,`
natural resource = something useful that nature gives us
renewable = can be used again and again
non-renewable = will run out
mineral = useful stuff dug out of the ground
mine = a place where minerals are dug up`,`
What is plastic made from?|Oil|Sand|Milk|So it uses up a resource.
What is glass made from?|Sand|Wood|Oil|It is melted at a very high heat.
Why should we recycle metal?|It saves energy and mines|It smells|It is the law of the sea|A can may be back on a shelf in 60 days.
Is wood renewable?|Yes, if we plant new trees|No|Only oak|FSC on a label means it was grown with care.`),
g('Water for all','Only a tiny part of Earth’s water is fresh and easy to reach.','potable-water',`
saves water|turn off the tap, take a short shower, use a water butt|Less is wasted.
wastes water|leave the tap on, run a half empty washing machine, water the garden at noon|Clean water runs away.`,`
fresh water = water with no salt
reservoir = a lake that stores water
dam = a wall across a river
well = a deep hole to reach water
sewage = dirty water from homes`,`
How much of Earth’s water is salty?|About 97%|About 10%|About 50%|That leaves very little to drink.
How is river water made safe?|It is filtered and treated|It is painted|It is frozen|Germs are killed.
What happens where there is no clean water?|People get ill|Nothing|They get rich|Children may walk for hours to fetch it.
How much water does a person in the UK use each day?|About 140 litres|About 2 litres|About 5,000 litres|Showers and toilets use the most.`),
g('Where our food comes from','Look at the label.','banana',`
grows in the UK|potatoes, wheat, apples, carrots|Our weather is cool and wet.
is brought to the UK from hot places|bananas, cocoa, rice, tea|It needs heat all year.`,`
food miles = how far food travels to reach you
seasonal = ready at a certain time of year
greenhouse = a glass house that keeps plants warm
Fairtrade = farmers get a fair price
arable farm = a farm that grows crops
pastoral farm = a farm that keeps animals`,`
Which has the most food miles in the UK?|Mangoes from India|Apples from Kent|Milk from Devon|India is about 7,000 km away.
When are British strawberries in season?|Summer|Winter|Autumn|In winter they come from hot places or greenhouses.
Why are sheep kept on hills?|It is too steep and wet for crops|They like views|To be near the Sun|Flat dry land in the east is used for wheat.
Which part of the UK grows the most wheat?|The east of England|The Scottish Highlands|Snowdonia|It is flat and drier there.`),
g('Forests of the world','Rainforest, woodland and cold pine forest.','deciduous-tree',`
grows in a cold forest|pine, spruce, fir|It has needles and cones.
grows in a UK woodland|oak, beech, ash|It drops its leaves in autumn.
grows in a rainforest|mahogany, kapok, rubber tree|It is hot and wet all year.`,`
taiga = the huge cold forest across the north
canopy = the roof of leaves in a forest
oxygen = the gas trees give out
deforestation = cutting down forests
evergreen = keeps its leaves all year`,`
Which is the biggest forest?|The taiga|The New Forest|Sherwood Forest|It covers much of Canada and Russia.
Why do we need forests?|They store carbon and give homes to animals|For shade only|To hide roads|They also hold soil in place.
What happens to soil when trees go?|Rain washes it away|It gets richer|It turns to gold|Roots hold it together.
What can you do to help?|Use less paper|Buy more paper|Cut a tree|Look for the FSC sign too.`),
g('Rubbish and recycling','Reduce, reuse, recycle.','recycling-symbol',`
can go in most recycling bins|a drinks can, a newspaper, a glass jar, a cardboard box|It can be made into something new.
belongs in the compost|an apple core, tea leaves, grass cuttings|It rots and feeds the soil.`,`
landfill = a huge hole full of rubbish
reduce = use less
reuse = use it again
recycle = make it into something new
compost = rotted food and plants`,`
Which is the best thing to do first?|Reduce|Recycle|Burn|The best rubbish is none.
How long does a plastic bottle last in the ground?|Hundreds of years|A week|A year|It breaks into tiny bits.
What can old bottles become?|Fleece jackets|Apples|Water|About 25 bottles make one jacket.
You have an old jam jar. How can you reuse it?|Keep pencils in it|Smash it|Bury it|No energy is needed.`),
g('Our warming planet','Greenhouse gases trap heat.','thermometer',`
adds greenhouse gas|driving a petrol car, burning coal, flying a plane|It puts carbon dioxide in the air.
cuts greenhouse gas|walking to school, wind power, planting trees|Less carbon dioxide stays in the air.`,`
climate change = a long-term change in the Earth’s weather
carbon dioxide = a gas that traps heat
greenhouse effect = gases keep heat in like a blanket
ice cap = thick ice near the poles
carbon footprint = how much carbon you cause`,`
Is weather the same as climate?|No, climate is over many years|Yes|Only in summer|Weather is what it is like today.
What happens when ice on land melts?|The sea rises|The sea falls|Nothing|Low islands may flood.
How do scientists know the past climate?|Bubbles in old ice|Old phones|They guess|Deep ice is thousands of years old.
What could a school do?|Switch off lights and walk to school|Leave the heating on|Buy more plastic|Small things add up.`),
g('The world’s oceans','Five oceans that cover most of the Earth.','water-wave',null,`
Pacific = the biggest and deepest ocean
Atlantic = between Europe and the Americas
Indian = between Africa and Australia
Arctic = the smallest and coldest ocean at the top
Southern = the ocean round Antarctica
Mariana Trench = the deepest place in the sea`,`
How much of the Earth is covered by water?|About 70%|About 10%|About 30%|That is why it looks blue from space.
What causes the tides?|The pull of the Moon|Whales|Wind|The Sun helps a little.
How deep is the Mariana Trench?|About 11 km|About 1 km|About 100 km|Mount Everest would fit inside.
What is harming coral reefs?|Warmer water|Too many fish|Rain|The coral turns white.
What does the Gulf Stream bring to the UK?|Warmer water|Ice|Sharks|It keeps our winters mild.`),
g('Volcanoes and people','Why live near one?','volcano',`
is a good reason to live near a volcano|rich soil for crops, hot water from the ground, tourists who spend money|It helps people earn a living.
is a danger of a volcano|hot ash, lava, poisonous gas|It can kill.`,`
Ring of Fire = the circle of volcanoes round the Pacific
magma = melted rock under the ground
lava = melted rock above the ground
dormant = asleep but could wake
extinct = will not erupt again
geothermal = heat from inside the Earth`,`
Where are most volcanoes?|Round the Pacific Ocean|In the UK|In deserts|They lie where plates meet.
Which country heats homes with hot water from the ground?|Iceland|Egypt|Poland|It sits on a gap between two plates.
Edinburgh’s Arthur’s Seat is...|extinct|active|dormant|It last erupted over 300 million years ago.
How can people stay safer?|Watch for signs and plan to leave|Stand close|Pour water on it|Small earthquakes can be a warning.`),
g('Deserts: hot and cold','A desert has very little rain.','camel',`
lives in a hot desert|a camel, a scorpion, a fennec fox|It can go a long time with little water.
lives in Antarctica|an emperor penguin, a leopard seal, krill|It can bear the cold.`,`
Sahara = the biggest hot desert
Antarctica = the biggest desert of all, and it is icy
oasis = a place with water in a desert
dune = a hill of sand
nomad = a person who moves from place to place`,`
Why is Antarctica a desert?|It has almost no rain or snow|It is full of sand|It is hot|Less than 25 cm falls in a year.
Why do fennec foxes have big ears?|To lose heat|To fly|To dig|Arctic foxes have small ears to keep heat in.
How cold can a hot desert be at night?|Close to 0 °C|40 °C|100 °C|There are no clouds to hold the heat.
What are most deserts covered in?|Rock and stones|Sand dunes|Water|Only about a fifth is sand.`),
g('A changing town','Compare an old map with a new one.','cityscape',`
might you see on a map from 1900|a coal mine, a mill, a tram line, a farm|Many of these have gone.
might you see on a map today|a motorway, a retail park, an airport, a housing estate|These are new.`,`
industry = the making of goods in factories
docklands = land by old docks, often rebuilt
regeneration = making an old area good again
green belt = land round a city where building is limited
canal = a river made by people`,`
An old mill is now flats. What is this called?|Regeneration|Erosion|Migration|An old place gets a new use.
Why were canals dug?|To carry heavy goods|For swimming|To water cows|Trains and lorries took over later.
Who should help decide on a new road?|People who live there|Only drivers|Nobody|They know what it will change.
What is good about a green belt?|It keeps open space|It is quick to drive on|It has shops|It stops towns joining up.`),
g('Design a green city','What would you put in it?','wind-face',`
makes a city greener|cycle lanes, trees on roofs, electric buses, solar panels|It means cleaner air and less waste.
makes a city dirtier|more cars, coal fires, no bins|It means more smoke and litter.`,`
sustainable = does not harm the future
solar panel = turns sunlight into electricity
cycle lane = a safe strip for bikes
green roof = a roof with plants on it
public transport = buses, trams and trains`,`
Which city is famous for bikes?|Amsterdam|Los Angeles|Rome|There are more bikes than people.
How do green roofs help?|They keep buildings cool and feed bees|They leak|They are loud|They soak up rain too.
Why put homes near shops and schools?|People can walk|To save paint|To make noise|Fewer car trips are needed.
Who has to live with what we build?|People in the future|Only us|Nobody|That is what sustainable means.`),
g('Round the world in a lesson','Continents, oceans, capitals and more.','globe-with-meridians',null,`
Asia = the biggest continent
Oceania = the smallest continent
Africa = the continent with the most countries
Equator = the line round the middle of the Earth
Prime Meridian = the line through Greenwich in London
Nile = the great river of Egypt`,`
What is the capital of Canada?|Ottawa|Toronto|Quebec|Toronto is bigger, but it is not the capital.
What is the highest mountain on Earth?|Everest|Mont Blanc|Ben Nevis|It is 8,849 metres high.
Which line has a latitude of 0°?|The Equator|The Arctic Circle|The Prime Meridian|The Prime Meridian is 0° longitude.
It is noon in London. Is it morning or evening in New York?|Morning|Evening|Midnight|New York is 5 hours behind.
Which continent has no countries?|Antarctica|Africa|Asia|Scientists from many lands work there.`),
gb('The whole year look back',1,38,'trophy','This is everything you learned in Year 4. Well done for getting here!')
];
COURSE[4].geography.days=1;
}
