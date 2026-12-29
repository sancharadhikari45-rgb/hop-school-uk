/* FRENCH, A WHOLE SCHOOL YEAR for Year 3. 39 weeks, one lesson a week.
   wk(title, tip, picture, WORDS, FACTS)
   WORDS one word a line:      French = English = how to say it
   FACTS one question a line:  question | right | wrong | wrong | how to work it out     with French inside { } so that a French voice reads it
   Never move a week: saved progress uses its number. */
{
const {R,pick,shuf,how}=KIT, {back}=KIT.weeks('french',3);
const up=s=>s[0].toUpperCase()+s.slice(1), marks=s=>[...s.matchAll(/\{([^}]+)\}/g)].map(m=>m[1]), bare=s=>s.replace(/[{}]/g,'');
const wk=(t,tip,pic,words,facts)=>{
  const W=words.trim().split('\n').map(l=>l.split('=').map(x=>x.trim())), F=facts.trim().split('\n').map(l=>l.split('|').map(x=>x.trim()));
  const word=()=>{const [a,x,y]=shuf(W), h=[`“${a[0]}” means ${a[1]}.`,`Say it like this: ${a[2]}.`];
    return R(0,1)?{...how({q:`What does “${a[0]}” mean?`,a:up(a[1]),w:[up(x[1]),up(y[1])]},h),fr:[a[0]]}
                 :{...how({q:`How do you say “${a[1]}” in French?`,a:up(a[0]),w:[up(x[0]),up(y[0])]},h),fr:[a[0]]}};
  const fact=()=>{const f=pick(F);return{...how({q:bare(f[0]),a:up(bare(f[1])),w:[up(bare(f[2])),up(bare(f[3]))]},[bare(f[4])]),fr:f.flatMap(marks)}};
  return{t,tip,pic,make:()=>R(0,2)?word():fact()}};
KIT.frenchWeek=wk; // Year 4 and above use the same line format

COURSE[3].french=[
/* ---- autumn term ---- */
wk('Hello and goodbye','Bonjour means hello. Au revoir means goodbye.','waving-hand',`
bonjour = hello = bon-zhoor
salut = hi = sa-loo
au revoir = goodbye = oh ruh-vwar
bonsoir = good evening = bon-swar
bonne nuit = good night = bon nwee
à demain = see you tomorrow = ah duh-man
madame = Mrs or madam = ma-dam
monsieur = Mr or sir = muh-syuh`,`
You meet your teacher in the morning. What do you say?|{Bonjour}|{Bonne nuit}|{Au revoir}|{Bonjour} is polite and works all day.
Who do you say {salut} to?|A friend|The king|A judge|{Salut} is for people you know well.
You go to bed. What do you say?|{Bonne nuit}|{Bonjour}|{Salut}|{Nuit} means night.
Which meal do you say {bonsoir} close to?|Dinner|Breakfast|Lunch|{Soir} means evening.`),
wk('What is your name?','Je m’appelle means my name is.','label',`
je m’appelle = my name is = zhuh ma-pell
comment t’appelles-tu ? = what is your name? = com-mon ta-pell too
et toi ? = and you? = ay twa
enchanté = pleased to meet you = on-shon-tay
moi = me = mwa
un ami = a friend (boy) = an a-mee
une amie = a friend (girl) = oon a-mee`,`
Someone asks {Comment t’appelles-tu ?} What do they want to know?|Your name|Your age|The time|Answer with {Je m’appelle} and your name.
How do you say My name is Zoe?|{Je m’appelle Zoe}|{Au revoir Zoe}|{Merci Zoe}|{Je m’appelle} means I call myself.
What does {Je m’appelle Marc. Et toi ?} ask at the end?|And you?|And him?|Is it far?|{Toi} means you.
What do French people often do when they meet friends?|Kiss on the cheek|Bow to the floor|Clap|It is called {la bise}.`),
wk('How are you?','Ça va? Ça va bien, merci.','grinning-face',`
ça va ? = how are you? = sa va
ça va bien = I am well = sa va byan
ça va mal = I am not well = sa va mal
comme ci comme ça = so-so = com see com sa
merci = thank you = mair-see
très bien = very well = tray byan
je suis fatigué = I am tired = zhuh swee fa-tee-gay
je suis content = I am happy = zhuh swee kon-ton`,`
You feel great. What do you say?|{Ça va très bien}|{Ça va mal}|{Comme ci comme ça}|{Très bien} means very well.
You have a cold. What do you say?|{Ça va mal}|{Ça va très bien}|{Bonjour}|{Mal} means badly.
What does the little tail under the c in {ça} do?|It makes it sound like s|It makes it silent|It makes it louder|It is called a cedilla.
What is polite to add after {Ça va bien}?|{Merci}|{Non}|{Salut}|{Merci} means thank you.`),
wk('Please and thank you','S’il te plaît to a friend, s’il vous plaît to an adult.','folded-hands',`
oui = yes = wee
non = no = non, through your nose
s’il te plaît = please (to a friend) = seel tuh play
s’il vous plaît = please (to an adult) = seel voo play
merci beaucoup = thank you very much = mair-see boh-koo
de rien = you are welcome = duh ryan
pardon = sorry or excuse me = par-don
d’accord = OK = da-kor`,`
You ask the baker for bread. Which please is right?|{S’il vous plaît}|{S’il te plaît}|{De rien}|Use {vous} with adults you do not know.
A friend says {merci}. What do you answer?|{De rien}|{Pardon}|{Bonsoir}|It means it is nothing.
You bump into someone. What do you say?|{Pardon}|{Oui}|{Salut}|It means sorry.
How do you say Yes, please to an adult?|{Oui, s’il vous plaît}|{Non, merci}|{Oui, de rien}|{Oui} means yes.`),
wk('Numbers 1 to 6','Un, deux, trois, quatre, cinq, six.','input-numbers',`
un = one = an, through your nose
deux = two = duh
trois = three = trwa
quatre = four = katr
cinq = five = sank
six = six = seess`,`
What is {un} + {deux}?|{trois}|{quatre}|{cinq}|1 + 2 = 3, and 3 is {trois}.
What is {deux} + {deux}?|{quatre}|{six}|{un}|2 + 2 = 4, and 4 is {quatre}.
What comes after {quatre}?|{cinq}|{trois}|{six}|{Un, deux, trois, quatre, cinq}
What comes before {deux}?|{un}|{trois}|{six}|{Un, deux}
What is {six} − {trois}?|{trois}|{un}|{cinq}|6 − 3 = 3, and 3 is {trois}.
Which number is spelt the same in French and English?|six|deux|trois|But the French word sounds like seess.`),
wk('Numbers 7 to 12','Sept, huit, neuf, dix, onze, douze.','abacus',`
sept = seven = set
huit = eight = weet
neuf = nine = nuhf
dix = ten = deess
onze = eleven = onz
douze = twelve = dooz
combien ? = how many? = kom-byan
zéro = zero = zay-roh`,`
What is {cinq} + {trois}?|{huit}|{sept}|{neuf}|5 + 3 = 8, and 8 is {huit}.
What is {dix} + {deux}?|{douze}|{onze}|{huit}|10 + 2 = 12, and 12 is {douze}.
Which letter is silent in {sept}?|p|s|t|You say set.
What comes after {dix}?|{onze}|{neuf}|{douze}|{Neuf, dix, onze}
How many months are in a year?|{douze}|{dix}|{sept}|12 months.
How many days are in a week?|{sept}|{huit}|{six}|7 days.
How many legs does a spider have?|{huit}|{neuf}|{dix}|8 legs.`),
wk('How old are you?','In French you say I have 7 years.','birthday-cake',`
quel âge as-tu ? = how old are you? = kel ahzh a-too
j’ai sept ans = I am seven = zhay set on
j’ai huit ans = I am eight = zhay weet on
j’ai neuf ans = I am nine = zhay nuhv on
un an = one year = an on
bon anniversaire = happy birthday = bon a-nee-vair-sair
un cadeau = a present = an ka-doh
un gâteau = a cake = an ga-toh`,`
What does {j’ai} really mean?|I have|I am|I go|In French you have years. You do not be them.
Someone asks {Quel âge as-tu ?} What do they want to know?|Your age|Your name|Your job|{Âge} looks like age.
Léa says {J’ai dix ans}. How old is Léa?|10|6|12|{Dix} is ten.
What do you sing at a party?|{Joyeux anniversaire}|{Bonne nuit}|{Au revoir}|It has the same tune as Happy Birthday.`),
wk('Colours','Rouge, bleu, vert, jaune.','artist-palette',`
rouge = red = roozh
bleu = blue = bluh
vert = green = vair
jaune = yellow = zhohn
noir = black = nwar
blanc = white = blon
orange = orange = o-ronzh
rose = pink = rohz
marron = brown = ma-ron
gris = grey = gree`,`
What colour is the grass?|{vert}|{rouge}|{noir}|{L’herbe est verte.}
What colour is snow?|{blanc}|{jaune}|{marron}|{La neige est blanche.}
What are the colours of the French flag?|{bleu, blanc, rouge}|{vert, blanc, noir}|{jaune, rouge, bleu}|Blue, white and red, from left to right.
What colour do you get from {bleu} and {jaune}?|{vert}|{rose}|{gris}|Blue and yellow make green.
What does {De quelle couleur est-ce ?} ask?|What colour is it?|How many are there?|Where is it?|{Couleur} looks like colour.
Which letter do you not say in {vert}?|t|v|r|Many last letters are silent in French.`),
wk('In my pencil case','Un and une both mean a.','pencil',`
un crayon = a pencil = an kray-on
un stylo = a pen = an stee-loh
une gomme = a rubber = oon gom
une règle = a ruler = oon regl
un livre = a book = an leevr
un cahier = an exercise book = an ka-yay
une trousse = a pencil case = oon trooss
des ciseaux = scissors = day see-zoh`,`
Why is it {un livre} but {une règle}?|French words are masculine or feminine|One is bigger|It is a mistake|{Un} is for masculine words and {une} is for feminine words.
What does {J’ai un stylo} mean?|I have a pen|I am a pen|I like pens|{J’ai} means I have.
What does {Je n’ai pas de gomme} mean?|I do not have a rubber|I have a rubber|I want a rubber|{Je n’ai pas} means I do not have.
You need to draw a straight line. What do you ask for?|{une règle}|{une gomme}|{un livre}|It means a ruler.
{Un crayon} is not a crayon. What is it?|A pencil|A pen|A box|It is a false friend.`),
wk('Classroom words','Listen, look, sit down!','school',`
écoutez = listen = ay-koo-tay
regardez = look = ruh-gar-day
répétez = repeat = ray-pay-tay
asseyez-vous = sit down = a-say-ay voo
levez-vous = stand up = luh-vay voo
silence = quiet = see-lonss
venez ici = come here = vuh-nay ee-see
ouvrez = open = oo-vray`,`
Your teacher says {Levez-vous !} What do you do?|Stand up|Sit down|Sing|{Levez} is about lifting.
Your teacher says {Répétez !} What do you do?|Say it again|Close the door|Write|It looks like repeat.
Your teacher says {Silence !} What do you do?|Stop talking|Shout|Run|It is spelt the same in English.
What does {Ouvrez les livres} mean?|Open the books|Close the books|Buy the books|{Livres} are books.
What does {la maîtresse} mean in a French primary school?|The teacher (a woman)|The mattress|The map|A man is {le maître}.`),
wk('Days of the week','Lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche.','calendar',`
lundi = Monday = lun-dee
mardi = Tuesday = mar-dee
mercredi = Wednesday = mair-kruh-dee
jeudi = Thursday = zhuh-dee
vendredi = Friday = von-druh-dee
samedi = Saturday = sam-dee
dimanche = Sunday = dee-monsh
aujourd’hui = today = oh-zhoor-dwee`,`
What comes after {lundi}?|{mardi}|{jeudi}|{samedi}|{Lundi, mardi}
What comes before {vendredi}?|{jeudi}|{samedi}|{mercredi}|{Jeudi, vendredi}
Do French days start with a capital letter?|No|Yes|Only Sunday|In the middle of a sentence you write {lundi}.
Which day do many French primary schools have off or half off?|{mercredi}|{lundi}|{mardi}|It is Wednesday.
Which days are the weekend?|{samedi et dimanche}|{lundi et mardi}|{jeudi et vendredi}|{Le week-end} is French too.`),
wk('Animals','Le chat, le chien, le lapin.','cat',`
un chat = a cat = an sha
un chien = a dog = an shyan
un lapin = a rabbit = an la-pan
un poisson = a fish = an pwa-sson
un oiseau = a bird = an wa-zoh
un cheval = a horse = an shuh-val
une vache = a cow = oon vash
une souris = a mouse = oon soo-ree
un cochon = a pig = an ko-shon`,`
What does {J’ai un chien noir} mean?|I have a black dog|I have a white dog|I have a black cat|The colour comes after the animal.
Which animal says {meuh} in French?|{la vache}|{le chat}|{le chien}|A cow says moo in English.
Which animal says {cocorico} in French?|The cockerel|The pig|The duck|In English it says cock-a-doodle-doo.
What does {As-tu un animal ?} ask?|Do you have a pet?|Are you an animal?|Do you like meat?|{As-tu} means do you have.
How do you write two cats?|{deux chats}|{deux chat}|{un chats}|Add an s, but do not say it.`),
wk('Christmas in France','Joyeux Noël!','christmas-tree',`
joyeux Noël = Merry Christmas = zhwa-yuh no-el
le père Noël = Father Christmas = luh pair no-el
un sapin = a fir tree = an sa-pan
une étoile = a star = oon ay-twal
un ange = an angel = an onzh
la neige = snow = la nezh
un cadeau = a present = an ka-doh
une bougie = a candle = oon boo-zhee`,`
What is {une bûche de Noël}?|A cake that looks like a log|A stocking|A song|It is made of chocolate sponge.
What do French children often put out for presents?|Their shoes|Their hats|A bucket|They leave them by the tree or the fire.
What does {Bonne année} mean?|Happy New Year|Happy birthday|Good night|{Année} means year.
What is the big meal on Christmas Eve called?|{le réveillon}|{le petit déjeuner}|{la récré}|Families eat late at night.
What do people find in a {galette des rois} in January?|A tiny figure|A star|A letter|Whoever finds it wears a crown.`),
back('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
wk('My family','Ma mère, mon père, ma sœur, mon frère.','house',`
ma mère = my mother = ma mair
mon père = my father = mon pair
ma sœur = my sister = ma sur
mon frère = my brother = mon frair
ma grand-mère = my grandmother = ma gron-mair
mon grand-père = my grandfather = mon gron-pair
un bébé = a baby = an bay-bay
la famille = the family = la fa-mee`,`
When do you use {ma}?|With feminine words|With masculine words|With all words|{Ma sœur}, but {mon frère}.
What does {J’ai deux frères} mean?|I have two brothers|I have two sisters|I am two|{Deux} is two.
What does {Je n’ai pas de sœur} mean?|I do not have a sister|I have a sister|I like my sister|{Pas} makes it not.
What does {Voici ma mère} mean?|Here is my mother|Where is my mother?|I love my mother|{Voici} means here is.
What do French children often call their mum?|{Maman}|{Madame}|{Moi}|And dad is {Papa}.`),
wk('My body','La tête, les épaules, les genoux et les pieds.','ear',`
la tête = the head = la tet
les épaules = the shoulders = lay zay-pohl
les genoux = the knees = lay zhuh-noo
les pieds = the feet = lay pyay
les yeux = the eyes = lay zyuh
les oreilles = the ears = lay zo-ray
la bouche = the mouth = la boosh
le nez = the nose = luh nay
la main = the hand = la man`,`
What do you see with?|{les yeux}|{les pieds}|{la bouche}|They are your eyes.
What do you smell with?|{le nez}|{la main}|{les genoux}|It is your nose.
What does {Touchez la tête} mean?|Touch your head|Wash your hands|Close your eyes|{Touchez} looks like touch.
You say {J’ai mal à la tête}. What is wrong?|You have a headache|You are hungry|You have big feet|{J’ai mal à} means it hurts.
What are {les} words?|More than one thing|Only one thing|Verbs|{Les pieds} means the feet.`),
wk('Faces and hair','J’ai les yeux bleus.','eyes',`
j’ai les yeux verts = I have green eyes = zhay lay zyuh vair
j’ai les cheveux noirs = I have black hair = zhay lay shuh-vuh nwar
les cheveux blonds = blond hair = lay shuh-vuh blon
les cheveux longs = long hair = lay shuh-vuh lon
les cheveux courts = short hair = lay shuh-vuh koor
des lunettes = glasses = day loo-net
grand = tall or big = gron
petit = small or short = puh-tee`,`
Where does the colour go in French?|After the word|Before the word|At the start|{Les yeux bleus} is eyes blue.
Which is right for blue eyes?|{les yeux bleus}|{les bleus yeux}|{le yeux bleu}|The colour goes after and gets an s.
What does {Il est grand} mean?|He is tall|She is tall|He is small|{Il} means he.
What does {Elle est petite} mean?|She is small|He is small|She is old|{Elle} means she. The word gets an e.
What does {Je porte des lunettes} mean?|I wear glasses|I carry a moon|I have long hair|{Je porte} means I wear.`),
wk('Months','Janvier, février, mars, avril, mai, juin...','spiral-calendar',`
janvier = January = zhon-vyay
février = February = fay-vryay
avril = April = a-vreel
mai = May = may
juin = June = zhwan
juillet = July = zhwee-yay
août = August = oot
septembre = September = sep-tombr
décembre = December = day-sombr`,`
In which month is Christmas?|{décembre}|{juin}|{mars}|{Noël est en décembre.}
Which month comes after {mars}?|{avril}|{janvier}|{août}|{Mars, avril, mai}
On which date is France’s national day?|14 July|5 November|1 January|It is called {le quatorze juillet}.
What does {Mon anniversaire est en mai} mean?|My birthday is in May|I may have a party|It is May today|{Mon anniversaire} is my birthday.
Which month has only 28 or 29 days?|{février}|{juillet}|{octobre}|It is February.`),
wk('Numbers 13 to 20','Treize, quatorze, quinze, seize, dix-sept, dix-huit, dix-neuf, vingt.','input-numbers',`
treize = thirteen = trez
quatorze = fourteen = ka-torz
quinze = fifteen = kanz
seize = sixteen = sez
dix-sept = seventeen = dee-set
dix-huit = eighteen = deez-weet
dix-neuf = nineteen = deez-nuhf
vingt = twenty = van`,`
{Dix-sept} is made from which two numbers?|10 and 7|6 and 7|10 and 8|{Dix} is 10 and {sept} is 7.
What is {dix} + {cinq}?|{quinze}|{vingt}|{treize}|10 + 5 = 15, and 15 is {quinze}.
What is {vingt} − {deux}?|{dix-huit}|{douze}|{dix-neuf}|20 − 2 = 18, and 18 is {dix-huit}.
What comes after {quinze}?|{seize}|{treize}|{quatorze}|{Quatorze, quinze, seize}
Which letters are silent in {vingt}?|g and t|v and i|n and v|You say van through your nose.
What is double {huit}?|{seize}|{dix-huit}|{quatorze}|8 + 8 = 16, and 16 is {seize}.`),
wk('Numbers 21 to 31 and the date','Vingt et un, vingt-deux, trente, trente et un.','calendar',`
vingt et un = twenty-one = van tay an
vingt-deux = twenty-two = vant duh
vingt-cinq = twenty-five = vant sank
trente = thirty = tront
trente et un = thirty-one = tron tay an
le premier = the first = luh pruh-myay
la date = the date = la dat
demain = tomorrow = duh-man
hier = yesterday = ee-air`,`
What does {le premier mai} mean?|The first of May|May is best|Five in May|Only the first of a month uses {premier}.
What does {le dix juin} mean?|10 June|2 June|10 July|{Dix} is 10 and {juin} is June.
What is {vingt} + {dix}?|{trente}|{vingt-deux}|{quinze}|20 + 10 = 30, and 30 is {trente}.
How many days are in December?|{trente et un}|{trente}|{vingt-huit}|31 days.
Today is {lundi}. What is {demain}?|{mardi}|{dimanche}|{jeudi}|{Demain} is tomorrow.`),
wk('Weather','Il fait beau. Il pleut.','sun',`
il fait beau = the weather is nice = eel fay boh
il fait mauvais = the weather is bad = eel fay moh-vay
il fait chaud = it is hot = eel fay shoh
il fait froid = it is cold = eel fay frwa
il pleut = it is raining = eel pluh
il neige = it is snowing = eel nezh
il y a du vent = it is windy = eel ya doo von
il y a du soleil = it is sunny = eel ya doo so-lay`,`
What does {Quel temps fait-il ?} ask?|What is the weather like?|What time is it?|How old is he?|{Temps} means weather here.
You need an umbrella. Why?|{Il pleut}|{Il fait chaud}|{Il y a du soleil}|It is raining.
You can build a snowman. Why?|{Il neige}|{Il pleut}|{Il fait beau}|{La neige} is snow.
You fly a kite. What do you need?|{du vent}|{de la neige}|{du pain}|It means wind.
Which part of France is often the hottest in summer?|The south|The north|The top|It is by the Mediterranean Sea.`),
wk('Clothes','Je porte means I wear.','t-shirt',`
un pantalon = trousers = an pon-ta-lon
une jupe = a skirt = oon zhoop
une robe = a dress = oon rob
un pull = a jumper = an pool
des chaussures = shoes = day shoh-soor
un manteau = a coat = an mon-toh
un chapeau = a hat = an sha-poh
des chaussettes = socks = day shoh-set
une écharpe = a scarf = oon ay-sharp`,`
{Il fait froid.} What do you wear?|{un manteau}|{un maillot de bain}|{un short}|It means a coat.
What does {Je porte une robe rouge} mean?|I wear a red dress|I wear a red coat|I carry a red bag|{Rouge} comes after the dress.
What does {un maillot de bain} mean?|A swimsuit|A bath|A shirt|{Bain} means bath.
{Une robe} is not a robe. What is it?|A dress|A rope|A hat|It is a false friend.
What goes on your head?|{un chapeau}|{des chaussettes}|{un pantalon}|It is a hat.`),
wk('Fruit and vegetables','Une pomme, une banane, une carotte.','red-apple',`
une pomme = an apple = oon pom
une banane = a banana = oon ba-nan
une fraise = a strawberry = oon frez
une poire = a pear = oon pwar
une carotte = a carrot = oon ka-rot
une pomme de terre = a potato = oon pom duh tair
un oignon = an onion = an on-yon
des petits pois = peas = day puh-tee pwa
des haricots verts = green beans = day a-ree-koh vair`,`
What does {pomme de terre} mean word for word?|Apple of the earth|Apple of the tree|Apple of the sea|{Terre} means earth or ground.
What does {Je voudrais trois pommes} mean?|I would like three apples|I have three apples|I eat two apples|{Je voudrais} means I would like.
{Un raisin} is not a raisin. What is it?|A grape|A plum|A nut|Raisins are dried grapes.
Which one is yellow?|{une banane}|{une fraise}|{une carotte}|{La banane est jaune.}
Which one grows under the ground?|{une carotte}|{une pomme}|{une fraise}|You eat the root.`),
wk('I like, I do not like','J’aime. Je n’aime pas.','red-heart',`
j’aime = I like = zhem
je n’aime pas = I do not like = zhuh nem pa
j’adore = I love = zha-dor
je déteste = I hate = zhuh day-test
le fromage = cheese = luh fro-mazh
le chocolat = chocolate = luh sho-ko-la
le poulet = chicken = luh poo-lay
le poisson = fish = luh pwa-sson`,`
Which two little words make it not?|{ne} and {pas}|{un} and {une}|{le} and {la}|{Je n’aime pas}: they go round the verb.
What does {Tu aimes le chocolat ?} ask?|Do you like chocolate?|Do you have chocolate?|Is it chocolate?|{Tu aimes} means you like.
You love cheese. What do you say?|{J’adore le fromage}|{Je déteste le fromage}|{Je n’aime pas le fromage}|{J’adore} is stronger than {j’aime}.
What does {mais} mean in {J’aime le lait, mais je n’aime pas le thé}?|But|And|Or|The two parts are different.
What does {et} mean?|And|But|Not|You say it like ay.`),
wk('Easter in France','Bells bring the eggs!','hatching-chick',`
Pâques = Easter = pak
un œuf = an egg = an uhf
une cloche = a bell = oon klosh
une poule = a hen = oon pool
un poussin = a chick = an poo-san
le printemps = spring = luh pran-ton
une fleur = a flower = oon flur
le jardin = the garden = luh zhar-dan`,`
Who brings chocolate eggs to many French children?|Flying bells|A fox|Father Christmas|People say the church bells fly back from Rome.
What does {Joyeuses Pâques} mean?|Happy Easter|Happy birthday|Good luck|{Joyeux} and {joyeuses} mean happy.
What do French children stick on people’s backs on 1 April?|A paper fish|A star|An egg|They shout {Poisson d’avril !}
What does {Où est l’œuf ?} ask?|Where is the egg?|Who has the egg?|What is an egg?|{Où} means where.
Two eggs are {deux œufs}. What happens to the f sound?|You do not say it|It gets louder|It becomes s|You say duh zuh.`),
back('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
wk('At the café','Je voudrais... s’il vous plaît.','hot-beverage',`
je voudrais = I would like = zhuh voo-dray
de l’eau = some water = duh loh
un jus d’orange = an orange juice = an zhoo do-ronzh
un chocolat chaud = a hot chocolate = an sho-ko-la shoh
une glace = an ice cream = oon glass
une crêpe = a pancake = oon krep
un croque-monsieur = a cheese and ham toastie = an krok muh-syuh
l’addition = the bill = la-dee-syon`,`
How do you ask politely for a pancake?|{Je voudrais une crêpe, s’il vous plaît}|{Donne une crêpe}|{Je suis une crêpe}|{Je voudrais} means I would like.
What does {C’est combien ?} ask?|How much is it?|Where is it?|Who is it?|You ask it in a shop.
What money do people use in France?|Euros|Pounds|Dollars|One euro is 100 cents.
What does {Bon appétit} mean?|Enjoy your meal|Good night|The bill, please|You say it before you eat.
You are thirsty. What do you ask for?|{de l’eau}|{une crêpe}|{l’addition}|It means water.`),
wk('Breakfast, lunch and dinner','Le petit déjeuner, le déjeuner, le dîner.','croissant',`
le petit déjeuner = breakfast = luh puh-tee day-zhuh-nay
le déjeuner = lunch = luh day-zhuh-nay
le dîner = dinner = luh dee-nay
le goûter = afternoon snack = luh goo-tay
le pain = bread = luh pan
le beurre = butter = luh bur
la confiture = jam = la kon-fee-toor
le lait = milk = luh lay`,`
What is a {baguette}?|A long thin loaf|A small bag|A hat|Many people buy one each day.
What does {J’ai faim} mean?|I am hungry|I am famous|I am tired|You say I have hunger.
What does {J’ai soif} mean?|I am thirsty|I am soft|I am seven|You say I have thirst.
When do children have {le goûter}?|After school|At midnight|Before breakfast|It is often bread and chocolate at about 4 o’clock.
Which shop sells bread?|{la boulangerie}|{la pharmacie}|{la banque}|{Le boulanger} is the baker.`),
wk('In town','La boulangerie, le parc, l’école.','cityscape',`
la boulangerie = the baker’s = la boo-lon-zhree
l’école = the school = lay-kol
le parc = the park = luh park
la piscine = the swimming pool = la pee-seen
la gare = the railway station = la gar
le marché = the market = luh mar-shay
la bibliothèque = the library = la bee-blee-oh-tek
la plage = the beach = la plazh
le magasin = the shop = luh ma-ga-zan`,`
You want to swim. Where do you go?|{la piscine}|{la gare}|{la banque}|It is the pool.
You want to take a train. Where do you go?|{la gare}|{le parc}|{l’école}|It is the station.
{La librairie} is not a library. What is it?|A bookshop|A lorry|A bank|The library is {la bibliothèque}.
What does {Où est le parc ?} ask?|Where is the park?|Who is in the park?|Is the park big?|{Où} means where.
What does {Je vais à l’école} mean?|I go to school|I like school|I see the school|{Je vais} means I go.`),
wk('Which way?','À gauche, à droite, tout droit.','compass',`
à gauche = left = ah gohsh
à droite = right = ah drwat
tout droit = straight on = too drwa
ici = here = ee-see
là-bas = over there = la ba
la rue = the street = la roo
près = near = pray
loin = far = lwan`,`
What does {Tournez à droite} mean?|Turn right|Turn left|Stop|{Tournez} looks like turn.
What does {Allez tout droit} mean?|Go straight on|Go right|Go home|Careful: {droite} is right and {tout droit} is straight on.
You turn {à gauche}, then {à gauche} again. Which way do you face?|Back the way you came|The same way|To the right|Two quarter turns make a half turn.
What does {C’est loin ?} ask?|Is it far?|Is it a lion?|Is it left?|{Loin} means far.
On which side of the road do cars drive in France?|The right|The left|The middle|In the UK they drive on the left.`),
wk('How do you travel?','En voiture, en bus, à vélo, à pied.','bicycle',`
en voiture = by car = on vwa-toor
en bus = by bus = on booss
en train = by train = on tran
en avion = by plane = on a-vyon
en bateau = by boat = on ba-toh
à vélo = by bike = ah vay-loh
à pied = on foot = ah pyay
je vais = I go = zhuh vay`,`
What does {Je vais à l’école à pied} mean?|I walk to school|I go to school by bus|I run home|{À pied} means on foot.
How can you go from England to France under the sea?|By train in a tunnel|By bike|On foot|The Channel Tunnel is about 50 km long.
What is the fast French train called?|The TGV|The VIP|The BBC|It can go at 320 km an hour.
What is the famous bike race in France?|{Le Tour de France}|{Le Grand Prix}|{Le marathon}|The leader wears a yellow jersey.
Which one has wings?|{un avion}|{un vélo}|{un bus}|It is a plane.`),
wk('What I do','J’écoute, je regarde, je joue, je mange.','open-book',`
je joue = I play = zhuh zhoo
je mange = I eat = zhuh monzh
je bois = I drink = zhuh bwa
je lis = I read = zhuh lee
j’écris = I write = zhay-kree
je chante = I sing = zhuh shont
je danse = I dance = zhuh donss
je nage = I swim = zhuh nazh
je dors = I sleep = zhuh dor`,`
What does {je} mean?|I|You|He|It becomes {j’} before a vowel.
What does {tu} mean?|You|I|She|Use it with a friend.
What does {Il mange une pomme} mean?|He eats an apple|She eats an apple|I eat an apple|{Il} means he.
What does {Elle chante} mean?|She sings|He sings|She dances|{Elle} means she.
Why is it {j’écris} and not je écris?|Two vowels do not like to meet|It is shorter to spell|It is a mistake|The e drops and an apostrophe takes its place.`),
wk('Sports and games','Je joue au foot.','soccer-ball',`
le foot = football = luh foot
le tennis = tennis = luh tay-neess
la natation = swimming = la na-ta-syon
la danse = dancing = la donss
le vélo = cycling = luh vay-loh
l’équitation = horse riding = lay-kee-ta-syon
le jeu vidéo = the video game = luh zhuh vee-day-oh
les cartes = cards = lay kart`,`
What does {Je joue au tennis} mean?|I play tennis|I watch tennis|I like tennis|{Je joue au} is for sports with a ball.
What does {On joue ?} mean?|Shall we play?|Who won?|Is it ours?|{On} often means we.
What is {pétanque}?|A game with metal balls|A pancake|A dance|You throw your ball close to a small one.
What does {J’ai gagné !} mean?|I won!|I fell!|I am hungry!|And {J’ai perdu} is I lost.
What does {C’est à moi} mean in a game?|It is my turn|It is over|It is his|{Moi} means me.`),
wk('My home','La maison, la chambre, la cuisine.','house',`
la maison = the house = la may-zon
la chambre = the bedroom = la shombr
la cuisine = the kitchen = la kwee-zeen
le salon = the living room = luh sa-lon
la salle de bains = the bathroom = la sal duh ban
la porte = the door = la port
la fenêtre = the window = la fuh-netr
le lit = the bed = luh lee
la chaise = the chair = la shez`,`
Where do you cook?|{dans la cuisine}|{dans la chambre}|{dans le lit}|{Dans} means in.
Where do you sleep?|{dans la chambre}|{dans la cuisine}|{dans la salle de bains}|{La chambre} is not any chamber. It is a bedroom.
What does {J’habite à Londres} mean?|I live in London|I like London|I go to London|{Londres} is London.
What does {J’habite dans un appartement} mean?|I live in a flat|I live in a house|I live on a farm|It looks like apartment.
What does {Le chat est sous le lit} mean?|The cat is under the bed|The cat is on the bed|The cat likes bed|{Sous} is under and {sur} is on.`),
wk('France and places where people speak French','La tour Eiffel, Paris, et le monde.','globe-showing-europe-africa',`
la France = France = la fronss
Londres = London = londr
l’Angleterre = England = long-gluh-tair
la tour Eiffel = the Eiffel Tower = la toor ay-fel
la Manche = the English Channel = la monsh
le monde = the world = luh mond
je suis anglais = I am English (boy) = zhuh sweez ong-glay
je suis anglaise = I am English (girl) = zhuh sweez ong-glez`,`
What is the capital of France?|Paris|Lyon|Nice|It is on the River Seine.
Which river runs through Paris?|The Seine|The Thames|The Severn|Boats take people past Notre-Dame.
Which country outside Europe has many French speakers?|Senegal|Japan|Brazil|Also Canada, Haiti and many countries in Africa.
What is the very high mountain on the edge of France?|Mont Blanc|Ben Nevis|Snowdon|Its name means white mountain.
Which famous painting is in the Louvre in Paris?|The Mona Lisa|Sunflowers|The Scream|In French she is {La Joconde}.
How tall is the Eiffel Tower?|About 330 m|About 33 m|About 3,000 m|It is made of iron and opened in 1889.`),
wk('A story: the very hungry caterpillar','Lundi, elle mange une pomme.','butterfly',`
une chenille = a caterpillar = oon shuh-nee
un papillon = a butterfly = an pa-pee-yon
la lune = the moon = la loon
une feuille = a leaf = oon fuh-ee
elle a faim = she is hungry = el a fam
elle mange = she eats = el monzh
gros = fat or big = groh
beau = beautiful = boh`,`
{Lundi, elle mange une pomme.} What does she eat on Monday?|An apple|A pear|A plum|{Une pomme} is an apple.
{Mardi, elle mange deux poires.} How many pears?|2|3|12|{Deux} is two.
{Jeudi, elle mange quatre fraises.} What does she eat?|Four strawberries|Three plums|Five oranges|{Fraises} are strawberries.
{Elle a encore faim.} How does she feel?|Still hungry|Full|Asleep|{Encore} means still or again.
What does the caterpillar turn into?|{un papillon}|{un poisson}|{un oiseau}|It is a butterfly.
What do you do if you do not know a word in a story?|Look at the pictures and words you know|Give up|Skip the story|Many words look like English.`),
wk('Songs and sounds','Frère Jacques, dormez-vous?','musical-notes',`
une chanson = a song = oon shon-son
la musique = music = la moo-zeek
le pont = the bridge = luh pon
frère Jacques = brother Jack = frair zhak
dormez-vous ? = are you sleeping? = dor-may voo
les matines = the morning bells = lay ma-teen
sur = on = soor
tous en rond = all in a circle = tooss on ron`,`
In the song {Sur le pont d’Avignon}, what do people do on the bridge?|Dance|Sleep|Fish|{On y danse.}
What does the bell say in {Frère Jacques}?|{Din, dan, don}|{Cocorico}|{Meuh}|In English it says ding, dang, dong.
How does {oi} sound, as in {trois}?|wa|oy|ee|{Trois, noir, moi}
How does {ou} sound, as in {rouge}?|oo|ow|oh|{Rouge, bonjour, vous}
How does {eau} sound, as in {gâteau}?|oh|ee-ow|you|{Gâteau, oiseau, chapeau}
How does {ch} sound, as in {chat}?|sh|ch as in cheese|k|{Chat, chien, cheval}
How does {é} sound, as in {bébé}?|ay|ee|oh|The mark is called an acute accent.`),
wk('All about me','Put it all together.','speech-balloon',`
je suis = I am = zhuh swee
j’ai = I have = zhay
j’habite = I live = zha-beet
mon frère s’appelle = my brother is called = mon frair sa-pell
ma couleur préférée = my favourite colour = ma koo-lur pray-fay-ray
mon animal préféré = my favourite animal = mon a-nee-mal pray-fay-ray
c’est super = it is great = say soo-pair
à bientôt = see you soon = ah byan-toh`,`
{Bonjour ! Je m’appelle Léo. J’ai huit ans.} How old is Léo?|8|7|10|{Huit} is eight.
{Je m’appelle Mia. J’ai un chat et un lapin.} How many pets does Mia have?|2|1|3|{Un chat} and {un lapin}.
{J’habite à Paris. J’aime la natation.} What does this person like?|Swimming|Dancing|Paris only|{La natation} is swimming.
{Ma couleur préférée est le bleu.} What is the favourite colour?|Blue|Green|Red|{Bleu} looks like blue.
What does {Qu’est-ce que c’est ?} ask?|What is it?|Who is it?|How is it?|You say kess kuh say.
You do not understand. What can you say?|{Je ne comprends pas}|{Je mange}|{J’ai gagné}|It means I do not understand.`),
back('The whole year look back',1,38,'trophy','This is everything you learned in Year 3 French. Bravo!')
];
COURSE[3].french.days=1;
}
