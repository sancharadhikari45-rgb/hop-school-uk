/* YEAR 7 FRENCH (ages 11 to 12). 39 weeks, one lesson a week.
   Words are written as: French = English = how to say it. French inside { } is read out in a French voice.
   Never move a week: saved progress uses its number. */
{
const wk=KIT.frenchWeek, {back}=KIT.weeks('french',7);
COURSE[7].french=[
/* ---- autumn term: me, my family, my school ---- */
wk('Bonjour, secondary school!','Say hello, spell your name, ask back.','school',`
je m’appelle = my name is = zhuh ma-pel
comment ça s’écrit = how is it spelt = kom-on sa say-cree
enchanté = pleased to meet you = on-shon-tay
ça va bien = I am well = sa va bee-an
et toi = and you = ay twa
à plus tard = see you later = ah ploo tar
monsieur = sir = muh-syuh`,`
You meet your new head teacher. What do you say?|{Bonjour, madame}|{Salut}|{Coucou}|{Salut} is for friends.
What does {Comment ça va ?} ask?|How are you?|What is your name?|Where are you?|You can answer {Ça va bien, merci}.
In French, the letter {g} sounds like...|zhay|jee|gay|And {j} sounds like zhee.
Which one means you for a teacher?|{vous}|{tu}|{toi}|{Tu} is for friends and family.
How do you ask a friend back?|{Et toi ?}|{Et vous tous ?}|{Et moi ?}|It keeps the chat going.`),
wk('Avoir: what I have','J’ai, tu as, il a, elle a.','backpack',`
j’ai = I have = zhay
tu as = you have = too ah
il a = he has = eel ah
nous avons = we have = noo za-von
vous avez = you have, to more than one = voo za-vay
ils ont = they have = eel zon
une trousse = a pencil case = oon trooss`,`
How do you say I am 12?|{J’ai douze ans}|{Je suis douze}|{J’ai douze}|In French you have years.
{Elle ___ un frère.}|{a}|{as}|{ai}|She has a brother.
Which one means we have?|{nous avons}|{vous avez}|{ils ont}|Listen for the z sound: noo za-von.
What does {Je n’ai pas de stylo} mean?|I do not have a pen|I have a pen|I want a pen|After {pas}, {un} turns into {de}.
{Ils ont} or {ils sont}: which means they have?|{ils ont}|{ils sont}|both|A z sound is have. An s sound is are.`),
wk('Être: what I am','Je suis, tu es, il est.','grinning-face',`
je suis = I am = zhuh swee
tu es = you are = too ay
elle est = she is = el ay
nous sommes = we are = noo som
vous êtes = you are, to more than one = voo zet
elles sont = they are, all girls = el son
timide = shy = tee-meed`,`
{Nous ___ amis.}|{sommes}|{sont}|{êtes}|We are friends.
Which one means they are?|{ils sont}|{ils ont}|{il est}|An s sound: eel son.
A girl is tall. How do you say it?|{Elle est grande}|{Elle est grand}|{Elle a grande}|Add an e for a girl.
What does {Tu es sportif ?} ask a boy?|Are you sporty?|Do you like sport?|Where is sport?|For a girl it is {sportive}.
A group has 9 girls and 1 boy. Which word do you use for they?|{ils}|{elles}|{il}|One boy makes it {ils}.`),
wk('My family','Mon père, ma mère, mes grands-parents.','house',`
mon beau-père = my stepdad = mon bo-pair
ma belle-mère = my stepmum = ma bel-mair
un demi-frère = a half-brother or stepbrother = un duh-mee frair
une tante = an aunt = oon tont
un cousin = a boy cousin = un koo-zan
fils unique = only child, a boy = feess oo-neek
l’aîné = the oldest = lay-nay`,`
Which word goes with {mère}?|{ma}|{mon}|{mes}|{Mère} is feminine.
Which word goes with {parents}?|{mes}|{ma}|{mon}|It is plural.
Why do you say {mon amie} for a girl?|{Amie} begins with a vowel|She is a boy|By mistake|{Ma amie} would be hard to say.
What does {Il s’appelle Karim} mean?|He is called Karim|I am called Karim|She is called Karim|{Elle s’appelle} is for a girl.
How do you say his sister and her sister?|Both are {sa sœur}|{son sœur} and {sa sœur}|{ses sœur}|The word fits the sister, not the owner.`),
wk('Describe a person','Les yeux, les cheveux, la taille.','eyes',`
les cheveux longs = long hair = lay shuh-vuh lon
bouclés = curly = boo-klay
roux = red, for hair = roo
les yeux verts = green eyes = lay zyuh vair
des lunettes = glasses = day loo-net
de taille moyenne = of medium height = duh tie mwa-yen
une barbe = a beard = oon barb`,`
Where does the colour go in French?|After the noun|Before the noun|Anywhere|{Les yeux bleus}.
{J’ai les cheveux ___.} I have brown hair.|{bruns}|{brun}|{brune}|{Cheveux} is plural, so add an s.
What does {Il est petit et mince} mean?|He is short and slim|He is tall and slim|He is old|{Grand} means tall.
Which adjectives go before the noun?|{petit, grand, beau}|{bleu, vert}|{timide}|{Une petite maison}.
Does {marron} change with {les yeux}?|No, never|Yes, add s|Yes, add e|It is really a chestnut.`),
wk('My school day','À huit heures et demie, j’ai maths.','calendar',`
l’emploi du temps = the timetable = lom-plwa doo ton
la récréation = break = la ray-kray-ass-yon
la cantine = the canteen = la kon-teen
les devoirs = homework = lay duh-vwar
le lundi = on Mondays = luh lun-dee
d’abord = first of all = da-bor
ensuite = next = on-sweet`,`
What does {J’ai français à neuf heures et quart} mean?|I have French at 9.15|I have French at 9.45|I have French at 8.45|{Et quart} is quarter past.
How do you say 10.45?|{onze heures moins le quart}|{dix heures et quart}|{onze heures et quart}|Eleven less a quarter.
Days of the week in French begin with...|a small letter|a capital|a star|{lundi, mardi}.
Which afternoon have many French pupils off?|Wednesday|Monday|Friday|{Le mercredi après-midi}.
Where do most French pupils eat?|{à la cantine}|{au lit}|{dans le bus}|Lunch often has a starter, a main and a pudding.`),
wk('School subjects: I like it because','J’adore, j’aime, je déteste.','books',`
les sciences = science = lay see-onss
l’histoire-géo = history and geography = leess-twar zhay-o
la technologie = technology = la tek-no-lo-zhee
c’est facile = it is easy = say fa-seel
c’est nul = it is rubbish = say nool
utile = useful = oo-teel
le prof est sympa = the teacher is nice = luh prof ay sam-pa`,`
{J’aime le dessin parce que c’est ___.} It is fun.|{amusant}|{nul}|{difficile}|{Difficile} is hard.
Why is it {j’aime} and not {je aime}?|Two vowels meet|It is old|It is slang|{Je} loses its e.
What does {Ma matière préférée, c’est l’anglais} mean?|My favourite subject is English|I hate English|I have English now|{Matière} is a subject.
Put them in order: love, like, hate.|{adorer, aimer, détester}|{aimer, détester, adorer}|{détester, adorer, aimer}|Use all three when you write.
After {j’aime}, what do you need in front of the subject?|{le, la, les}|nothing|{un, une}|{J’aime la musique}.`),
wk('-er verbs: the big pattern','Je joue, tu joues, nous jouons.','gear',`
parler = to speak = par-lay
je parle = I speak = zhuh parl
nous parlons = we speak = noo par-lon
vous parlez = you speak, to more than one = voo par-lay
ils parlent = they speak = eel parl
habiter = to live = a-bee-tay
écouter = to listen = ay-koo-tay`,`
What is the ending for {tu}?|{-es}|{-e}|{-ent}|{Tu parles}.
{Nous ___ de la musique.} We listen.|{écoutons}|{écoutez}|{écoutent}|{Nous} takes {-ons}.
Which letters are silent in {ils parlent}?|{ent}|{par}|{ils}|It sounds just like {il parle}.
Which one is not an {-er} verb?|{finir}|{chanter}|{danser}|It ends in {-ir}.
{Je mange} can mean I eat and also...|I am eating|I ate|I will eat|French has one present tense for both.`),
wk('Free time','Je fais du vélo. Je joue au foot.','bicycle',`
je fais du vélo = I go cycling = zhuh fay doo vay-lo
je fais de la natation = I go swimming = zhuh fay duh la na-ta-syon
je joue aux échecs = I play chess = zhuh zhoo o zay-shek
faire les magasins = to go shopping = fair lay ma-ga-zan
souvent = often = soo-von
quelquefois = sometimes = kel-kuh-fwa
jamais = never = zha-may`,`
{Je fais ___ équitation.} I go riding.|{de l’}|{du}|{de la}|{Équitation} begins with a vowel.
{Je joue ___ tennis.}|{au}|{du}|{à la}|{Jouer à} is for games.
What does {tous les jours} mean?|every day|today|all night|{Tous les samedis} is every Saturday.
How do you say I never play rugby?|{Je ne joue jamais au rugby}|{Je joue jamais pas rugby}|{Je ne jamais joue}|{Ne ... jamais} wraps the verb.
Which one is {faire} for he?|{il fait}|{il fais}|{il font}|{Je fais, tu fais, il fait}.`),
wk('What is the weather like?','Quand il pleut, je reste à la maison.','umbrella-with-rain-drops',`
il fait beau = the weather is fine = eel fay bo
il y a du vent = it is windy = eel ee a doo von
il y a du brouillard = it is foggy = eel ee a doo broo-yar
il gèle = it is freezing = eel zhel
quand = when = kon
s’il pleut = if it rains = seel pluh
la météo = the weather report = la may-tay-o`,`
How do you say it is hot?|{il fait chaud}|{il est chaud}|{il a chaud}|Weather uses {il fait}.
{Quand il neige, je fais du ___.}|{ski}|{natation}|{vélo d’été}|{Neige} is snow.
What does {Il y a des orages} mean?|There are storms|There are oranges|It is orange|Listen for thunder!
{25 degrés} in Paris is...|warm|freezing|icy|French people use Celsius.
What does {en hiver} mean?|in winter|in summer|yesterday|{Au printemps} is the odd one: in spring.`),
wk('Food I like and do not like','Du, de la, des.','baguette-bread',`
du pain = some bread = doo pan
de la confiture = some jam = duh la kon-fee-toor
des œufs = some eggs = day zuh
je prends = I have, to eat or drink = zhuh pron
le petit déjeuner = breakfast = luh puh-tee day-zhuh-nay
j’ai soif = I am thirsty = zhay swaf
épicé = spicy = ay-pee-say`,`
{Je voudrais ___ eau.}|{de l’}|{du}|{des}|{Eau} begins with a vowel.
What does {Je ne mange pas de viande} mean?|I do not eat meat|I eat meat|I like meat|After a negative use {de}.
{J’ai faim.} What do you want?|food|water|sleep|You have hunger in French.
Which word is for lunch?|{le déjeuner}|{le dîner}|{le goûter}|{Le goûter} is the after-school snack.
How do you say I love chocolate in general?|{J’adore le chocolat}|{J’adore du chocolat}|{J’adore chocolat}|All of it, so {le}.`),
wk('In town','Où est la gare ?','cityscape',`
la mairie = the town hall = la may-ree
le marché = the market = luh mar-shay
la gare = the station = la gar
en face de = opposite = on fass duh
entre = between = on-truh
tout droit = straight on = too drwa
il n’y a pas de = there is no = eel nee a pa duh`,`
{La poste est ___ de la banque.} The post office is next to the bank.|{à côté}|{en face}|{loin}|{Loin} is far.
What does {Tournez à gauche} mean?|Turn left|Turn right|Go back|{À droite} is right.
What is {à} + {le}?|{au}|{à le}|{aux}|{Je vais au cinéma}.
What is {de} + {le}?|{du}|{de le}|{des}|{À côté du parc}.
How do you ask politely where a place is?|{Pardon, où est la gare ?}|{Gare !}|{Je suis la gare}|Start with {pardon} or {excusez-moi}.`),
wk('Noël and the new year','Joyeux Noël et bonne année !','wrapped-gift',`
le réveillon = the big meal on Christmas Eve = luh ray-vay-yon
la bûche de Noël = the Christmas log cake = la boosh duh no-el
un cadeau = a present = un ka-do
le sapin = the Christmas tree = luh sa-pan
la veille = the day before = la vay
offrir = to give as a gift = o-freer
bonne année = happy new year = bon a-nay`,`
When do many French families have the big Christmas meal?|On the night of 24 December|On 26 December|On 1 January|It can last for hours.
Which cake is eaten on 6 January?|{la galette des rois}|{la bûche}|{un croissant}|Find the tiny charm and be king or queen.
What does {J’offre un livre à mon père} mean?|I give my dad a book|My dad buys me a book|I read a book|{Offrir} acts like an {-er} verb.
Where do children put out shoes?|By the tree|In the oven|At school|{Le père Noël} fills them.
What is the plural of {un cadeau}?|{des cadeaux}|{des cadeaus}|{des cadeau}|{-eau} takes an x.`),
back('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: home, going out, holidays ---- */
wk('Where I live','J’habite un appartement en ville.','house-with-garden',`
un appartement = a flat = un a-par-tuh-mon
à la campagne = in the country = ah la kom-pan-yuh
au bord de la mer = by the sea = oh bor duh la mair
un quartier = a part of a town = un kar-tyay
au premier étage = on the first floor = oh pruh-myay ray-tazh
tranquille = quiet = tron-keel
le salon = the living room = luh sa-lon`,`
How do you say I live in France?|{J’habite en France}|{J’habite à France}|{J’habite au France}|Most countries that end in e take {en}.
How do you say I live in Paris?|{J’habite à Paris}|{J’habite en Paris}|{J’habite au Paris}|Towns take {à}.
{Il y a trois chambres.} What are there three of?|bedrooms|rooms of any kind|chairs|A false friend: {chambre} is a bedroom.
Which one is plus point?|{C’est calme}|{C’est bruyant}|{C’est sale}|{Bruyant} is noisy and {sale} is dirty.
How do you say I live in Wales?|{J’habite au pays de Galles}|{J’habite en Galles}|{J’habite à Galles}|{Au} is for masculine countries.`),
wk('My bedroom: prepositions','Sur, sous, dans, devant, derrière.','bed',`
sur = on = soor
sous = under = soo
devant = in front of = duh-von
derrière = behind = deh-ryair
une armoire = a wardrobe = oon arm-war
une étagère = a shelf = oon ay-ta-zhair
le tapis = the rug = luh ta-pee`,`
{Le chat est ___ le lit.} The cat is under the bed.|{sous}|{sur}|{dans}|{Sur} is on. One sound changes it all.
What does {Je partage ma chambre} mean?|I share my room|I paint my room|I leave my room|{Avec mon frère}, perhaps.
How do you say there is a desk?|{Il y a un bureau}|{Il est un bureau}|{Il a bureau}|{Il y a} is there is or there are.
What does {rangé} mean?|tidy|orange|empty|{En désordre} is messy.
Where is {entre la porte et la fenêtre}?|between the door and the window|on the door|under the window|{Entre} is between.`),
wk('Aller: I am going to','Je vais au parc. Je vais jouer.','motorway',`
je vais = I go or I am going = zhuh vay
tu vas = you go = too va
il va = he goes = eel va
nous allons = we go = noo za-lon
vous allez = you go, to more than one = voo za-lay
ils vont = they go = eel von
demain = tomorrow = duh-man`,`
{Demain, je vais ___ au foot.}|{jouer}|{joue}|{joué}|After {aller} use the full verb.
What does {Nous allons manger} mean?|We are going to eat|We ate|We eat every day|It is the near future.
{Ils ___ à la piscine.}|{vont}|{va}|{allons}|They are going to the pool.
How do you say I am not going to go out?|{Je ne vais pas sortir}|{Je vais ne sortir pas}|{Je ne sortir vais}|{Ne ... pas} goes round {vais}.
Which words show the future?|{demain, ce soir, la semaine prochaine}|{hier, l’année dernière}|{jamais}|{Hier} is yesterday.`),
wk('Making plans with friends','Tu veux venir ? Oui, je veux bien !','clapper-board',`
tu veux = do you want = too vuh
je peux = I can = zhuh puh
je dois = I must = zhuh dwa
désolé = sorry = day-zo-lay
on se retrouve = we meet = on suh ruh-troov
devant le cinéma = in front of the cinema = duh-von luh see-nay-ma
bonne idée = good idea = bon ee-day`,`
What does {Je ne peux pas, je dois ranger ma chambre} mean?|I can’t, I must tidy my room|I can, my room is tidy|I don’t want to|{Pouvoir} and {devoir} in one line.
What comes after {je veux}?|a verb ending in {-er, -ir} or {-re}|{je}|nothing|{Je veux sortir}.
In chat, {on} often means...|we|it|he|{On va au parc ?}
How do you ask at what time?|{À quelle heure ?}|{Quel temps ?}|{Où ?}|{À dix-neuf heures}, 7 pm.
Which one is a polite no?|{Désolé, je ne peux pas}|{Non}|{Jamais}|Then say why.`),
wk('At the café','Vous désirez ?','hot-beverage',`
un chocolat chaud = a hot chocolate = un sho-ko-la sho
un croque-monsieur = a hot ham and cheese toast = un krok muh-syuh
une limonade = a fizzy lemonade = oon lee-mo-nad
l’addition = the bill = la-dee-syon
ça coûte = it costs = sa koot
un parfum = a flavour, or a scent = un par-fun
bon appétit = enjoy your meal = bon a-pay-tee`,`
The waiter says {Vous désirez ?} What does it mean?|What would you like?|Are you well?|Where are you?|Start with {Je voudrais}.
{Ça fait douze euros cinquante.} How much is it?|€12.50|€2.50|€15|{Douze} is 12.
How do you ask for the bill?|{L’addition, s’il vous plaît}|{La carte bleue}|{Le menu}|{La carte} is the menu.
What is a {citron pressé}?|fresh lemon juice with water|a lemon cake|a tea|You add the sugar.
{Une glace, quel parfum ?} What do you answer?|{fraise}|{grande}|{oui}|They want the flavour.`),
wk('Holidays: where and with whom','L’été, on va en Bretagne.','beach-with-umbrella',`
les vacances = the holidays = lay va-konss
à l’étranger = abroad = ah lay-tron-zhay
en avion = by plane = on av-yon
en voiture = by car = on vwa-toor
pendant = during or for = pon-don
une semaine = a week = oon suh-men
rester = to stay = res-tay`,`
How do you say on foot?|{à pied}|{en pied}|{par pied}|{À vélo} works too.
What does {On passe deux semaines en Espagne} mean?|We spend two weeks in Spain|We pass by Spain|We go for two days|{Passer} means to spend time.
How do you say to the USA?|{aux États-Unis}|{en États-Unis}|{à États-Unis}|It is plural, so {aux}.
{Rester} is a false friend. It means...|to stay|to rest|to leave|To rest is {se reposer}.
Which place is in the north-west of France?|{la Bretagne}|{la Provence}|{la Corse}|{Corse} is Corsica, an island.`),
wk('My morning: reflexive verbs','Je me lève, je me lave, je m’habille.','shower',`
je me réveille = I wake up = zhuh muh ray-vay
je me lève = I get up = zhuh muh lev
je me douche = I have a shower = zhuh muh doosh
je m’habille = I get dressed = zhuh ma-bee
je me brosse les dents = I brush my teeth = zhuh muh bross lay don
je me couche = I go to bed = zhuh muh koosh
tôt = early = toe`,`
{Tu ___ lèves à quelle heure ?}|{te}|{me}|{se}|{Je me, tu te, il se}.
{Elle ___ couche à dix heures.}|{se}|{te}|{me}|She goes to bed at ten.
How do you say I do not get up early?|{Je ne me lève pas tôt}|{Je me ne lève pas tôt}|{Je me lève ne pas tôt}|{Ne} goes before {me}.
What does {s’appeler} mean?|to be called|to phone|to apply|So {je m’appelle} is I call myself.
Put them in order.|{je me réveille, je me lève, je m’habille}|{je m’habille, je me réveille, je me lève}|{je me couche, je me lève, je me réveille}|Wake, get up, dress.`),
wk('Numbers to 100 and prices','Soixante-dix, quatre-vingts, quatre-vingt-dix.','input-numbers',`
soixante = 60 = swa-sont
soixante-dix = 70 = swa-sont deess
quatre-vingts = 80 = kat-ruh van
quatre-vingt-dix = 90 = kat-ruh van deess
cent = 100 = son
quatre-vingt-dix-neuf = 99 = kat-ruh van deez-nuhf
combien = how much or how many = kom-byan`,`
What is {soixante-quinze}?|75|65|85|60 + 15
What is {quatre-vingt-un}?|81|91|71|4 × 20 + 1
What is {quatre-vingt-quinze}?|95|85|75|80 + 15
How do people in Belgium say 70?|{septante}|{soixante-dix}|{huitante}|And {nonante} for 90.
A phone number in French is read in...|pairs|single digits|threes|{zéro six, douze, quarante...}`),
wk('Comparing: more, less, as','Plus grand que, moins cher que.','balance-scale',`
plus ... que = more than = ploo kuh
moins ... que = less than = mwan kuh
aussi ... que = as ... as = oh-see kuh
meilleur = better = may-yer
le plus grand = the biggest = luh ploo gron
cher = expensive, or dear = shair
vite = fast = veet`,`
How do you say Paul is taller than Marc?|{Paul est plus grand que Marc}|{Paul est grand plus Marc}|{Paul est moins grand que Marc}|{Plus ... que}.
How do you say better?|{meilleur}|{plus bon}|{mieux bon}|{Plus bon} is wrong.
What does {Le train est moins rapide que l’avion} mean?|The train is slower than the plane|The train is faster|They are the same|Less fast.
{Lucie est aussi ___ que Léa.} Lucie is as sporty.|{sportive}|{sportif}|{sportifs}|She is a girl.
What does {la plus belle ville} mean?|the most beautiful city|a more beautiful city|the biggest city|{Le, la, les} + {plus}.`),
wk('Films, TV and series','Je préfère les films d’action.','television',`
une série = a TV series = oon say-ree
un dessin animé = a cartoon = un day-san a-nee-may
les infos = the news = lay zan-fo
effrayant = scary = ay-fray-on
émouvant = moving = ay-moo-von
à mon avis = in my view = ah mon a-vee
regarder = to watch = ruh-gar-day`,`
What kind of film is {un film d’horreur}?|a scary film|a love film|a cartoon|{Effrayant !}
{Je ___ les comédies.} I prefer.|{préfère}|{préféré}|{préfères}|The accent flips: {je préfère, nous préférons}.
What does {Je trouve ça ennuyeux} mean?|I find it boring|I found it|It is funny|{Drôle} is funny.
What are {sous-titres}?|subtitles|titles|songs|{Sous} is under.
Who made Astérix?|{Goscinny et Uderzo}|{Hergé}|{Saint-Exupéry}|Hergé, from Belgium, made Tintin.`),
wk('Easter and a trip to the zoo','Les cloches apportent les œufs.','ewe',`
une cloche = a bell = oon klosh
Pâques = Easter = pak
un singe = a monkey = un sanzh
un ours = a bear = un oorss
une tortue = a tortoise = oon tor-too
nourrir = to feed = noo-reer
sauvage = wild = so-vazh`,`
Who brings Easter eggs in France?|flying bells from Rome|a fox|the king|{Les cloches}, the story says.
What does {Il est interdit de nourrir les animaux} mean?|Do not feed the animals|Feed the animals|The animals are hungry|{Interdit} is forbidden.
What is the plural of {un animal}?|{des animaux}|{des animals}|{des animales}|{-al} often turns into {-aux}.
What is {le poisson d’avril}?|April Fools’ Day|a fish soup|a spring day off|Stick a paper fish on a friend’s back.
{L’ours est ___ que le singe.} The bear is bigger.|{plus grand}|{moins grand}|{aussi grand}|{Plus} is more.`),
back('Spring look back',15,25,'tulip'),
/* ---- summer term: past, world, stories ---- */
wk('Yesterday: avoir + past','J’ai joué, tu as mangé, il a fini.','film-frames',`
j’ai joué = I played = zhay zhoo-ay
j’ai fini = I finished = zhay fee-nee
j’ai attendu = I waited = zhay a-ton-doo
j’ai fait = I did or I made = zhay fay
j’ai bu = I drank = zhay boo
j’ai pris = I took = zhay pree
hier soir = last night = ee-air swar`,`
{Hier, j’___ regardé un film.}|{ai}|{as}|{suis}|{Avoir} helps to make the past.
How do {-er} verbs end in the past?|{-é}|{-er}|{-ez}|All three sound the same!
{Nous avons ___ (choisir) un cadeau.}|{choisi}|{choisé}|{choisir}|{-ir} turns into {-i}.
{Ils ont ___ (vendre) la maison.}|{vendu}|{vendé}|{vendi}|{-re} turns into {-u}.
How do you say I did not eat?|{Je n’ai pas mangé}|{Je n’ai mangé pas}|{Je ne mangé pas}|{Ne ... pas} goes round {ai}.`),
wk('Yesterday: être + past','Je suis allé, elle est arrivée.','train',`
je suis allé = I went, a boy says = zhuh swee za-lay
je suis allée = I went, a girl says = zhuh swee za-lay
il est parti = he left = eel ay par-tee
elle est arrivée = she arrived = el ay ta-ree-vay
nous sommes restés = we stayed = noo som res-tay
elle est née = she was born = el ay nay
il est tombé = he fell = eel ay ton-bay`,`
Which verbs use {être} in the past?|going, coming, staying, being born|eating and drinking|all verbs|About 14 verbs, and the reflexive ones.
A girl writes I went. Which is right?|{Je suis allée}|{Je suis allé}|{J’ai allée}|Add an e for a girl.
{Ils sont ___ .} They (boys) left.|{partis}|{parti}|{parties}|Add an s for more than one.
How do you say she fell?|{Elle est tombée}|{Elle a tombé}|{Elle est tombé}|{Tomber} uses {être}.
What does {Je suis né à Lyon} mean?|I was born in Lyon|I live in Lyon|I went to Lyon|A boy or man is speaking.`),
wk('My last holiday','D’abord... puis... enfin...','camera',`
l’année dernière = last year = la-nay dair-nyair
j’ai visité = I visited = zhay vee-zee-tay
j’ai acheté = I bought = zhay ash-tay
puis = then = pwee
enfin = at last = on-fan
c’était super = it was great = say-tay soo-pair
il y avait = there was or there were = eel ee a-vay`,`
Put these in order.|{d’abord, puis, enfin}|{enfin, d’abord, puis}|{puis, enfin, d’abord}|First, then, last.
{Il ___ chaud.} It was hot.|{faisait}|{fait}|{va faire}|{Il fait} is now.
What does {J’ai acheté des souvenirs} mean?|I bought souvenirs|I lost my memory|I sold gifts|{Acheter} is to buy.
Which one gives a view of the past?|{C’était génial}|{C’est génial}|{Ce sera génial}|{Était} is was.
Which sentence has three tenses in it?|{D’habitude je vais en Espagne, mais je suis allé en Grèce et je vais aller en Italie}|{Je vais en Espagne}|{Je suis allé en Grèce}|Now, past, future: teachers love it.`),
wk('Sport and heroes','Il s’entraîne tous les jours.','sports-medal',`
s’entraîner = to train = son-tray-nay
gagner = to win = gan-yay
perdre = to lose = pair-druh
une équipe = a team = oon ay-keep
courageux = brave = koo-ra-zhuh
une médaille d’or = a gold medal = oon may-die dor
né en = born in = nay on`,`
{Elle a ___ la course.} She won the race.|{gagné}|{perdu}|{gagner}|{Perdu} is lost.
What is the feminine of {courageux}?|{courageuse}|{courageuxe}|{courage}|{-eux} turns into {-euse}.
Which race goes round France each July?|{le Tour de France}|{Roland-Garros}|{le Mans}|The leader wears yellow: {le maillot jaune}.
Which sport is {Roland-Garros}?|tennis|football|rugby|It is on red clay in Paris.
What does {Je m’entraîne deux fois par semaine} mean?|I train twice a week|I train for two weeks|I take two trains|{Une fois} is once.`),
wk('Clothes and what to wear','Je porte un jean et des baskets.','t-shirt',`
un jean = a pair of jeans = un jeen
des baskets = trainers = day bas-ket
une veste = a jacket = oon vest
un pull = a jumper = un pool
à la mode = in fashion = ah la mod
porter = to wear, or to carry = por-tay
trop petit = too small = tro puh-tee`,`
{Une veste} is a false friend. It is...|a jacket|a vest|a shirt|A vest is {un maillot de corps}.
{Des chaussures ___.} White shoes.|{blanches}|{blancs}|{blanc}|Feminine plural: {blanche} + s.
How do you say this skirt?|{cette jupe}|{ce jupe}|{ces jupe}|{Ce, cet, cette, ces}.
What does {C’est trop cher} mean?|It is too expensive|It is very cheap|It is my dear|{Trop} is too much.
Do most French state schools have a uniform?|No|Yes|Only for boys|Some schools began to test one in 2024.`),
wk('The body and feeling ill','J’ai mal à la tête.','thermometer',`
j’ai mal à = my ... hurts = zhay mal ah
la gorge = the throat = la gorzh
le dos = the back = luh doe
un rhume = a cold = un room
de la fièvre = a temperature = duh la fyev-ruh
un médicament = a medicine = un may-dee-ka-mon
se reposer = to rest = suh ruh-po-zay`,`
{J’ai mal ___ tête.}|{à la}|{au}|{aux}|{La tête} is feminine.
{J’ai mal ___ dents.}|{aux}|{au}|{à la}|{Les dents}: {à} + {les} is {aux}.
What does {Je suis malade depuis deux jours} mean?|I have been ill for two days|I will be ill in two days|I was ill twice|{Depuis} with the present tense.
What is {la pharmacie} sign in France?|a green cross|a red bus|a blue star|They can check your mushrooms too!
The doctor says {Buvez beaucoup d’eau.} What do you do?|Drink lots of water|Wash|Swim|{Buvez} is an order from {boire}.`),
wk('French around the world','Le français, une langue de cinq continents.','globe-showing-europe-africa',`
francophone = French-speaking = fron-ko-fon
le Sénégal = Senegal = luh say-nay-gal
la Suisse = Switzerland = la sweess
le Maroc = Morocco = luh ma-rok
la langue = the language, or the tongue = la long
un pays = a country = un pay-ee
la capitale = the capital city = la ka-pee-tal`,`
Which continent has most French speakers?|Africa|Europe|Asia|More than half of them.
Which city is the capital of Senegal?|{Dakar}|{Rabat}|{Bruxelles}|It is the most westerly city in Africa.
How many people speak French, more or less?|Over 300 million|3 million|3 billion|It is one of the top five languages.
How do you say to Morocco?|{au Maroc}|{en Maroc}|{à Maroc}|{Le Maroc} is masculine.
Which one is not a French-speaking place?|{le Brésil}|{la Belgique}|{le Québec}|Brazil speaks Portuguese.`),
wk('Asking questions','Qui, que, où, quand, pourquoi, comment ?','thinking-face',`
qui = who = kee
pourquoi = why = poor-kwa
où = where = oo
est-ce que = turns a line into a question = ess kuh
quel = which or what = kel
depuis quand = since when = duh-pwee kon
qu’est-ce que = what = kess kuh`,`
How many ways can you ask Do you like tea?|three|one|ten|{Tu aimes le thé ? Est-ce que tu aimes le thé ? Aimes-tu le thé ?}
{___ tu habites ?} Where?|{Où est-ce que}|{Qui est-ce que}|{Quand est-ce que}|{Ou} with no accent means or.
{___ âge as-tu ?}|{Quel}|{Quelle}|{Quels}|{Âge} is masculine.
What does {Pourquoi pas ?} mean?|Why not?|Why me?|Because|{Parce que} answers it.
Someone says a thing you miss. What do you say?|{Vous pouvez répéter ?}|{Au revoir}|{Merci}|Can you say it again?`),
wk('Saving the planet at home','Je trie, j’éteins, j’économise.','recycling-symbol',`
trier = to sort = tree-ay
éteindre la lumière = to turn off the light = ay-tan-druh la loo-myair
recycler = to recycle = ruh-see-klay
gaspiller = to waste = gas-pee-yay
il faut = you must, or it is needed = eel fo
on devrait = we should = on duh-vray
les déchets = waste = lay day-shay`,`
What comes after {il faut}?|the full verb|{je}|the past|{Il faut trier}.
How do you say you must not waste water?|{Il ne faut pas gaspiller l’eau}|{Il faut gaspiller l’eau}|{Il ne gaspille pas l’eau}|{Ne ... pas} goes round {faut}.
Which is stronger?|{il faut}|{on devrait}|{on peut}|Must beats should.
What does {Je prends une douche au lieu d’un bain} mean?|I have a shower and not a bath|I like baths|I shower in the sea|{Au lieu de} is instead of.
What must French shops not give for free since 2016?|thin plastic bags|receipts|bread|Bring {un sac}.`),
wk('A poem: Le Cancre and Déjeuner du matin','Il a mis le café dans la tasse...','feather',`
un cancre = the pupil who comes bottom = un kon-kruh
la craie = chalk = la cray
le bonheur = happiness = luh bon-er
la tasse = the cup = la tass
sans parler = with no words = son par-lay
la pluie = the rain = la plwee
pleurer = to cry = pluh-ray`,`
Who wrote these two poems?|{Jacques Prévert}|{Victor Hugo}|{Molière}|He used simple words for big feelings.
In {Déjeuner du matin}, which tense is used most?|the past with {avoir}|the future|orders|{Il a mis, il a bu, il a reposé}.
What does the person in it never do?|look at or speak to the other|drink|smoke|{Sans me parler}.
What does the boy draw in {Le Cancre}?|the face of happiness|a sum|a map|With chalk of all colours.
Why do poets repeat a word?|to make you feel it|to fill the page|by mistake|Read it out loud.`),
wk('Read a story: Le Corbeau et le Renard','Quel joli fromage !','fox',`
un corbeau = a crow = un kor-bo
un renard = a fox = un ruh-nar
un arbre = a tree = un ar-bruh
tenir = to hold = tuh-neer
un bec = a beak = un bek
flatter = to flatter = fla-tay
honteux = ashamed = on-tuh`,`
Who wrote it down in French in 1668?|{Jean de La Fontaine}|{Charles Perrault}|{Jules Verne}|He got it from Aesop.
What does the crow have in its beak?|{un fromage}|{un pain}|{une fleur}|The fox can smell it.
How does the fox get it?|He asks the crow to sing|He climbs|He throws a stone|The beak opens.
What is the moral?|Do not trust people who flatter you|Eat fast|Foxes like cheese|{Tout flatteur vit aux dépens de celui qui l’écoute}.
What does {Il ouvre son bec} mean?|He opens his beak|He shuts his beak|He loses a book|{Ouvrir} is to open.`),
wk('Year 7 French quiz','Tu parles français !','trophy',`
j’ai appris = I learned = zhay a-pree
bravo = well done = bra-vo
l’année prochaine = next year = la-nay pro-shen
se souvenir = to remember = suh soo-vuh-neer
réussir = to succeed = ray-oo-seer
bonnes vacances = have a good holiday = bon va-konss
à la rentrée = see you in September = ah la ron-tray`,`
Which one is the past?|{j’ai mangé}|{je mange}|{je vais manger}|I ate, I eat, I am going to eat.
{Elles ___ françaises.}|{sont}|{ont}|{est}|They are French.
What is {quatre-vingt-douze}?|92|82|72|80 + 12
How do you say my best friend, a boy?|{mon meilleur ami}|{ma meilleure amie}|{mon ami plus bon}|{Meilleur} goes first.
What does {Je voudrais apprendre l’espagnol aussi} mean?|I would like to learn Spanish too|I speak Spanish|I hate Spanish|{Pourquoi pas ?}`),
back('The whole year look back',1,38,'trophy','This is everything you learned in Year 7. Well done for getting here!')
];
COURSE[7].french.days=1;
}
