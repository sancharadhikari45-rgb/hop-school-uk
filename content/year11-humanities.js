/* YEAR 11 HISTORY AND GEOGRAPHY (ages 15 to 16). 39 weeks each, one lesson a week.
   History: crime and punishment through time, people coming to Britain, peace and war 1919 to 1939, America 1920 to 1973, Henry VIII and his ministers, exam skills.
   Geography: map and number skills, hazards, UK land, living world, cities, development, resources, world issues, exam skills.
   The line formats are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:h,back:hb}=KIT.weeks('history',11), {wk:g,back:gb}=KIT.weeks('geography',11);
COURSE[11]=COURSE[11]||{};
COURSE[11].history=[
/* ---- autumn term: crime and punishment through time ---- */
h('Anglo-Saxon justice','No police. Your neighbours were the police.','balance-scale',`
was a way to keep order in Anglo-Saxon times|the hue and cry, the tithing|The whole village had to help.
was a trial by ordeal|holding hot iron, being put in cold water|People thought that God would show who was guilty.`,`
tithing = ten men who had to answer for each other
hue and cry = a shout for the whole village to chase a criminal
wergild = money paid to the family of a victim
blood feud = when families take revenge again and again
reeve = the king’s local officer
treason = a crime against the king
trial by ordeal = a painful test to let God be the judge`,`
Why was wergild a good idea?|It stopped families from taking revenge|It made the king rich|It paid for prisons|A nobleman’s wergild was much more than a peasant’s.
What happened if your tithing did not catch a criminal in it?|They all paid a fine|Nothing|They went to France|So everyone watched everyone.
Who took part in a trial by local jury?|Men who knew the accused|Trained lawyers|The king|If they could not agree, they left it to God.
Why were there few prisons?|They cost too much|There was no crime|They were not legal|You had to pay jailers and feed the prisoners.
What did the death penalty show?|That the king was in charge|That life was cheap|That priests were kind|It was meant to scare others. That is called a deterrent.`),
h('Norman law','A new king, and a very big forest.','deciduous-tree',`
was new under the Normans|trial by combat, the murdrum fine, Forest Laws|William wanted to keep control of an angry land.
stayed the same as before|tithings, the hue and cry|William kept what worked.`,`
Forest Laws = rules that kept hunting land for the king
poaching = hunting where you are not allowed
murdrum = a fine on a whole area when a Norman was killed
trial by combat = a fight to prove who was right
forester = a person who guarded the king’s hunting land
social crime = a crime that many people think is fair
mutilation = cutting off a part of the body as a punishment`,`
Why did people hate the Forest Laws?|They could not hunt or collect wood to live|Trees were ugly|They had to plant trees|So poaching was seen as a social crime.
What was the murdrum fine for?|To protect Normans|To help widows|To build castles|If no killer was found, the whole area paid.
What changed about wergild?|Fines now went to the king|It got bigger|It went to the Church|It showed that a crime was against the king himself.
What language did the courts start to use?|Norman French and Latin|Greek|Welsh|Most ordinary people could not follow it.
Why were so many castles built?|To watch over the people|For parties|To keep animals|They kept prisoners in some of them.`),
h('The Church and the courts','Can you read this verse?','church',`
was a way that the Church helped people to escape the law|sanctuary, benefit of the clergy|Church courts never gave the death penalty.
was a new kind of law officer|a coroner, a justice of the peace|They worked for the king in each county.`,`
sanctuary = safety inside a church
benefit of the clergy = the right to be tried in a Church court
neck verse = a Bible verse that could save you from hanging
coroner = an officer who looked into sudden deaths
justice of the peace = a local man who judged small crimes
heresy = beliefs that go against the Church
abjure the realm = promise to leave the country for ever`,`
How did you prove that you were a clergyman?|By reading a Bible verse|By your hat|By singing|Some people learned Psalm 51 by heart.
How long could you stay in sanctuary?|40 days|One hour|A year|Then you faced trial or left the country.
Which king tried to cut the power of Church courts?|Henry II|Harold|Edward VI|It led to his quarrel with Thomas Becket.
What ended trial by ordeal in 1215?|The Pope told priests to stop helping|A strike|A flood|Trial by jury took its place.
What was the punishment for heresy from 1401?|Being burned|A small fine|Extra prayers|The fire was meant to clean the soul.`),
h('Tudor crimes: beggars and heretics','Lose your job. Become a criminal.','coin',`
was a reason for more beggars in Tudor times|sheep farming, the monasteries closing, rising prices|People lost homes, jobs and help.
was a punishment for vagabonds|whipping, a burn through the ear|People thought that beggars were lazy and dangerous.`,`
vagabond = a person with no home or job who wanders about
enclosure = fencing off land that everyone used
house of correction = a place where the poor were made to work
pillory = a frame that locked your head and hands
recusant = a Catholic who would not go to the new church
high treason = plotting against the king or queen
parish = the area looked after by one church`,`
Which law of 1494 put vagabonds in the stocks?|The Vagabonds and Beggars Act|The Riot Act|The Poor Law|They got three days on bread and water.
What did the Vagrancy Act of 1547 allow?|Making a vagabond a slave|Free food|Paid holidays|It was so harsh that it was soon dropped.
Why was heresy also treason in Tudor times?|The king was head of the Church|The Pope lived in London|The Bible was lost|Your faith could cost you your life.
Who burned nearly 300 Protestants?|Mary I|Elizabeth I|James I|It earned her the name Bloody Mary.
What did the 1601 Poor Law do?|Each parish had to help its own poor|It shut all churches|It banned work|But the strong and jobless could still be whipped.`),
h('Smugglers, poachers and the Bloody Code','Two hundred ways to be hanged.','sailboat',`
was smuggled into Britain|tea, brandy, silk|The tax on them was high, so people bought them cheap at night.
made highway robbery easier|lonely roads, more coaches, no banks for many people|People carried cash across empty land.`,`
smuggling = bringing in goods in secret to avoid tax
highwayman = a robber who stopped coaches
Bloody Code = laws that gave the death penalty for many small crimes
turnpike = a road that you paid to use
Black Act = a law that made poaching at night punishable by death
gibbet = a cage where a dead criminal was shown
jury = 12 people who decide if someone is guilty`,`
Who was hanged in York in 1739 for stealing horses?|Dick Turpin|Robin Hood|Guy Fawkes|He was a violent thief, not a hero.
How many crimes had the death penalty by 1810?|Over 200|About 10|About 50|You could hang for stealing a rabbit.
Why did juries often let people off?|The punishment was too harsh|They were asleep|They were paid|So criminals thought that they could get away with it.
Why did people help smugglers?|They got cheap tea|They were afraid of the sea|It was the law|It was another social crime.
What helped to end smuggling?|Lower taxes on goods|Better boats|More tea|William Pitt cut the tax on tea in the 1780s.`),
h('Witch-hunts','Fear needs someone to blame.','black-cat',`
was used as proof of a witch|a mark that did not bleed, a pet cat, floating in water|None of it was real proof.
was a cause of the witch craze|civil war, bad harvests, a book by James I|People were frightened and looked for someone to blame.`,`
familiar = an animal that was thought to help a witch
Daemonologie = the book about witches by James I
Witchfinder General = the title that Matthew Hopkins gave himself
swimming test = tying up a suspect and throwing her in water
confession = saying that you did it
scapegoat = someone who is blamed for everything
widow = a woman whose husband has died`,`
Where did Matthew Hopkins hunt witches?|East Anglia|Cornwall|London|It was from 1645 to 1647, in the middle of the Civil War.
Who was most often accused?|Older, poor women on their own|Rich lords|Children|They had no one to stand up for them.
Why did Hopkins do so well from it?|Towns paid him|He was a judge|He could do magic|He kept people awake until they said yes.
How did people treat floating in the swimming test?|As a sign of guilt|As a sign of being good|As a sport|If you sank, you were innocent, but you might drown.
What helped to end the witch-hunts?|New ideas in science|More witches|Colder winters|Laws against witchcraft ended in 1736.`),
h('Sent to the other side of the world','Fourteen years, eight months at sea.','ship',`
was a place that convicts were sent to|Australia, the American colonies|America stopped taking them after 1776.
was a reason to use transportation|to scare others, to clear crowded jails, to build up new lands|It was seen as kinder than hanging.`,`
transportation = being sent to a colony as a punishment
hulk = an old ship used as a prison
convict = a person found guilty of a crime
colony = land ruled by a far-off country
ticket of leave = early freedom for good behaviour
penal colony = a settlement for criminals
reform = to change someone for the better`,`
When did the First Fleet reach Australia?|1788|1688|1888|It took over 700 convicts.
How many people were sent to Australia in all?|About 160,000|About 1,000|About 5 million|Most never came home.
Who were the Tolpuddle Martyrs?|Farm workers sent away for forming a union|Pirates|Priests|So many people protested that they were pardoned.
Why did transportation end?|Some saw it as a free trip to a better life|Ships ran out|Australia sank|Gold was found there in 1851. It ended by 1868.
Who already lived in Australia?|Aboriginal peoples|Nobody|Romans|They lost land and many lives.`),
h('Peel and the first police','Blue coats, top hats, no guns.','police-officer',`
was a rule for the first police|wear blue and not red, carry only a wooden stick|They must not look like soldiers.
was a way to catch thieves before Peel|the Bow Street Runners, a parish constable, a night watchman|There was no police force for the whole city.`,`
Robert Peel = the Home Secretary who set up the Metropolitan Police
Metropolitan Police = London’s police force from 1829
Bow Street Runners = the first paid thief takers
beat = the route that a police officer walks
Fielding brothers = the two men who ran the Bow Street Runners
CID = police who wear plain clothes and solve crimes
constable = an ordinary police officer`,`
What nicknames came from Robert Peel?|Bobbies and Peelers|Coppers and Runners|Reds and Blues|Bobby is short for Robert.
Why did many people not want a police force?|They feared for their freedom|They liked crime|They wanted more soldiers|France had police who spied for the king.
When did every county have to have police?|1856|1066|1945|Half of the pay came from the government if they did well.
What did Peel do to the Bloody Code?|He cut the number of crimes with the death penalty|He made it longer|He wrote it in Latin|By 1841, few crimes led to hanging.
What did the police mainly do at first?|Stop crime by being seen|Solve murders|Drive cars|Detectives came later, in 1842.`),
h('Prisons that change people','Silence, solitude and soup.','locked',`
was a prison reformer|Elizabeth Fry, John Howard|They said that dirt and cruelty changed nobody.
was hard labour in prison|the treadwheel, the crank, picking old rope|Most of it was useless on purpose.`,`
separate system = keeping prisoners alone in their cells
silent system = a ban on talking in prison
treadwheel = a giant wheel that prisoners had to climb
oakum = old rope that had to be picked apart
Pentonville = a model prison built in 1842
Gaols Act = Peel’s law of 1823 about prisons
solitary = all alone`,`
What did Elizabeth Fry do at Newgate?|She set up a school and gave women work|She locked the doors|She ran the kitchen|She read the Bible to them too.
How long did Pentonville prisoners spend alone each day?|About 23 hours|About 2 hours|None|Many became ill in the mind.
Why were cell walls so thick?|So that they could not talk to each other|To keep out rain|To look grand|They even wore masks when they went out.
What did Peel’s 1823 Gaols Act say?|Women prisoners must have women guards|All jails must close|Prisoners must pay rent|But there were few inspectors to check.
What changed in the 1860s?|Prisons became harsher again|Prisons became hotels|Prisons shut|The rule was: hard labour, hard fare, hard board.`),
h('Whitechapel, 1888','Fog, fear and a letter signed Jack.','night-with-stars',`
was a problem in Whitechapel|crowded lodging houses, dark alleys, few steady jobs|It was one of the poorest parts of London.
made the police’s work hard|fake letters, no fingerprints, newspapers that spread rumours|Science could not yet help them much.`,`
lodging house = a place to rent a bed for one night
rookery = a slum full of narrow streets
workhouse = a place where the very poor lived and worked
H Division = the police who looked after Whitechapel
sweatshop = a small hot room where people worked long hours
anarchist = a person who wants no government
Vigilance Committee = local men who made their own patrols`,`
Who was Jack the Ripper?|We do not know|A policeman called Abberline|A sailor called Turpin|Five women were killed in the autumn of 1888.
Why should we learn the names of the women who died?|They were real people with lives|It is a rule|They were famous|One of them was Mary Ann Nichols, a mother of five.
Which groups did people unfairly blame?|Jewish and Irish migrants|Rich bankers|Farmers|Fear of strangers made it worse.
What did the Peabody Trust build?|Better flats at a fair rent|Prisons|Theatres|They opened in Whitechapel in 1881.
Why did the two London police forces clash?|Each had its own area and its own ideas|They wore the same hat|They spoke Welsh|The City police and the Met did not share well.`),
h('New crimes, new police','From horse thieves to hackers.','police-car',`
is a new way to do an old crime|online fraud, car theft|Theft is old, but the tool is new.
is a tool of modern policing|DNA, fingerprints, CCTV|Science and cameras changed everything.`,`
conscientious objector = a person who will not fight because of beliefs
race hate crime = an attack because of someone’s race
domestic violence = hurting a person at home
Neighbourhood Watch = people who look out for crime near home
drink-driving = driving after too much alcohol
cybercrime = crime that uses computers
breathalyser = a tool that tests your breath for alcohol`,`
How were some conscientious objectors treated in the First World War?|Sent to prison|Given medals|Sent on holiday|In the Second World War, they were treated less harshly.
When was the first UK case solved with DNA?|In the 1980s|In 1829|In 2015|It cleared an innocent man and caught the guilty one.
What did women first do in 1919?|Join the Metropolitan Police as officers|Lead the army|Close prisons|At first they could not make arrests.
What did the 1967 breathalyser law help to cut?|Deaths on the road|Burglary|Smuggling|People’s views changed too.
Which law made it illegal to treat people badly because of race?|The Race Relations Act|The Black Act|The Riot Act|The first one was in 1965.`),
h('The end of hanging','What if the court is wrong?','scroll',`
was a case that made people doubt hanging|Derek Bentley, Timothy Evans, Ruth Ellis|Each one shocked the public.
is a punishment without prison|community service, an electronic tag|They try to help people to change.`,`
death penalty = being killed by law as a punishment
abolish = end something by law
pardon = to be forgiven by the law
probation = being watched and helped instead of locked up
borstal = a prison for young people that taught skills
open prison = a jail where people can go out to work
rehabilitate = to help someone to live without crime`,`
What did Derek Bentley’s case turn on?|The words: let him have it|A lost shoe|A photograph|He did not fire the gun. He was pardoned long after his death.
When did hanging for murder stop in Great Britain?|1965|1865|2005|It was made permanent in 1969.
What was wrong in the case of Timothy Evans?|He was innocent|He was too old|He was French|A neighbour was the real killer.
What was the idea behind borstals?|Keep the young apart from hardened criminals|To save food|To train soldiers|They began in 1902.
Why has the number of prisoners gone up since 1940?|Longer sentences and more crimes in law|Prisons are nicer|People asked to go in|People still argue about whether prison works.`),
h('What changes crime and punishment?','A thousand years in one page.','clipboard',`
is a reason that ideas about crime change|new beliefs, new science, wars, the government|Use these as the headings of your essay.
has stayed much the same for 1,000 years|people steal, people kill, the public is asked to help|Continuity is as important as change.`,`
deterrent = something that scares people away from crime
retribution = making a person pay for a crime
continuity = when things stay the same
turning point = a moment when things change direction
attitude = what people think about something
law enforcement = catching people who break the law
decriminalise = to make something no longer a crime`,`
Which is the best example of continuity?|Neighbours helping to catch thieves|Trial by hot iron|Transportation|The hue and cry is like Neighbourhood Watch.
Which was a turning point in law enforcement?|1829, the Metropolitan Police|1666, the Great Fire|1815, Waterloo|It was the first modern police force.
What was the aim of public punishment?|To scare the crowd|To save money|To cheer people up|The last public hanging was in 1868.
Which crime was new because of a change in religion?|Refusing to go to the new church|Theft|Murder|The government decides what counts as a crime.
How do you answer: how far do you agree?|Give both sides, and then judge|Say yes|Tell a story|Your last lines should weigh them up.`),
hb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: people coming to Britain, peace and war ---- */
h('Coming to Britain: 800 to 1500','Traders, settlers, weavers, bankers.','sailboat',`
came to medieval England|Vikings, Normans, Flemish weavers|Each group changed the way that people lived.
was left to us by the Vikings|place names that end in by, words such as sky and egg|Whitby and Derby are Viking names.`,`
Danelaw = the part of England ruled by Vikings
migrant = a person who moves to live in a new place
persecution = cruel treatment because of who you are
Hansa = a group of rich German traders
denizen = a foreigner who was given some rights
pogrom = a violent attack on Jewish people
expulsion = being thrown out of a country`,`
Which city was the Viking capital of the north?|York|Bath|London|They called it Jorvik.
Why did William I invite Jewish people to England?|To lend money for castles|To fight|To farm|Christians were not allowed to lend for profit.
What did Edward I do in 1290?|He threw out all the Jews|He built a synagogue|He became a monk|They were not let back for over 350 years.
What did the Flemish weavers bring?|Skills to make fine cloth|Potatoes|Gunpowder|England went from selling wool to selling cloth.
How should we describe Britain’s past?|People have always come and gone|No one came until 1948|Only soldiers came|Look at the names, the food and the words.`),
h('Coming to Britain: 1500 to 1900','Silk, sugar, sailors.','crown',`
came to escape cruelty over religion|Huguenots, Jews from Russia|They were not safe at home.
was a trade that Huguenots were good at|silk weaving, clock making|Their skills made Britain richer.`,`
Huguenot = a French Protestant
Spitalfields = the part of London where silk was woven
navvy = a worker who dug canals and railways
lascar = a sailor from India or nearby
Edict of Nantes = the law that had protected French Protestants
sweated trade = hard work for low pay in bad rooms
Aliens Act = the law of 1905 that first limited who could come in`,`
Why did 50,000 Huguenots come?|Louis XIV took away their rights|France was flooded|They wanted tea|It was in 1685. They gave us the word refugee.
Who dug many of the railways?|Irish navvies|Roman slaves|Dutch lords|Many had left because of the Great Hunger.
Who was Olaudah Equiano?|A freed slave whose book changed minds|A French king|A silk weaver|It was printed in 1789.
Where did many Jewish people settle in the 1880s?|The East End of London|The Lake District|Skye|They were running from pogroms in Russia.
What did people in the new cities often do to newcomers?|Blame them for low pay and bad housing|Give them houses|Ignore them|It is a pattern that we see again and again.`),
h('Coming to Britain: since 1900','Invited, needed, not always welcomed.','airplane',`
came to Britain after 1945|people from the Caribbean, people from India, people from Pakistan|Britain needed workers, and they were citizens.
was a law about race or entry|the Race Relations Act, the Commonwealth Immigrants Act|One helped people, and one kept people out.`,`
Windrush = the ship that came from the Caribbean in 1948
Commonwealth = a group of countries that were mostly in the empire
colour bar = keeping people out because of their skin
asylum = safety in another country
Kindertransport = trains that saved Jewish children in 1938 and 1939
boycott = refusing to use something as a protest
free movement = the right to live and work across the EU`,`
What was the Bristol Bus Boycott of 1963?|A protest because Black people could not be bus crew|A strike over fares|A race|Paul Stephenson led it, and it won.
Why did Ugandan Asians come in 1972?|Idi Amin threw them out|They won a prize|To study|They had 90 days to leave.
What was the 2018 Windrush scandal?|People with a right to stay were treated as illegal|A ship sank|A film was banned|Many had come as children and had no papers.
How many children came by Kindertransport?|About 10,000|About 100|About a million|Most never saw their parents again.
What did many migrants do for the NHS?|They worked as nurses and doctors|They closed it|Nothing|The NHS could not have run without them.`),
h('The peace of 1919','Three men, three wishes.','handshake',`
was one of the Big Three|Woodrow Wilson, Georges Clemenceau, David Lloyd George|The USA, France and Britain made the big choices.
was a loss for Germany in the treaty|Alsace-Lorraine, all its colonies, the Saar for 15 years|It lost land, people and coal.`,`
self-determination = the right of a people to rule themselves
Fourteen Points = Wilson’s plan for a fair peace
reparations = money paid for war damage
demilitarised = with no soldiers allowed
Anschluss = the joining of Germany and Austria
war guilt = being blamed for starting the war
diktat = a peace that is forced on you`,`
What did Clemenceau want most?|To make Germany too weak to attack|To be fair to all|To go home|France had suffered the most damage in the west.
What did Wilson want most?|A League of Nations|German gold|More colonies|He hoped that it would stop all wars.
How many soldiers could Germany keep?|100,000|1 million|None|It could have no tanks, planes or submarines.
How much did Germany have to pay?|£6.6 billion|£66|£1 million|It was set in 1921.
What did people argue in Germany?|We had no say in it|It is too kind|It is too short|They called it a stab in the back.`),
h('The League of Nations','A club with no army, and no America.','globe-showing-europe-africa',`
was a success for the League|the Aaland Islands, sending home prisoners of war, fighting malaria|It worked well when the countries were small, or the work was kind.
was a failure for the League|Vilna, Corfu|A stronger country just took what it wanted.`,`
collective security = keeping peace by acting together
covenant = the rules of the League
sanctions = punishing a country by stopping trade
council = the small group that met more often
veto = the power of one member to stop a plan
Locarno = the 1925 treaties where Germany agreed its western borders
Kellogg-Briand Pact = a promise by over 60 countries not to go to war`,`
Which big country never joined?|The USA|Italy|Japan|Its own Senate voted no, though Wilson had thought of the League.
Where did the League meet?|Geneva|Paris|New York|Switzerland did not take sides in wars.
What was a weak point in the rules?|Everyone had to agree|Too few pages|It was in code|One no could stop everything.
What did the League do about slavery?|It helped to free 200,000 people|Nothing|It made it legal|This was in Sierra Leone and other places.
Why did sanctions hurt so little?|Countries could still trade with the USA|They were a secret|They were in winter|And no one wanted to lose money.`),
h('Manchuria and Abyssinia','Two tests. Two fails.','crossed-swords',`
is about the crisis in Manchuria|Japan, the Lytton Report, a railway at Mukden|It began in 1931.
is about the crisis in Abyssinia|Italy, Haile Selassie, the Hoare-Laval Pact|It began in 1935.`,`
Manchuria = a part of northern China with coal and iron
Abyssinia = the old name for Ethiopia
Lytton Report = the League’s slow study of Japan’s attack
Hoare-Laval Pact = a secret plan to give Italy most of Abyssinia
Mussolini = the fascist leader of Italy
Suez Canal = the short cut that Britain could have shut to Italy
aggressor = the side that attacks first`,`
Why did Japan want Manchuria?|Its trade had collapsed in the Depression|It was near Rome|For a holiday|It needed land, coal and a market.
What did Japan do when the League said it was wrong?|It left the League|It said sorry|It paid a fine|The report had taken nearly a year.
What was left out of the sanctions on Italy?|Oil and coal|Gold|Rubber|They were afraid to upset their own trade.
What did Haile Selassie tell the League?|It is us today. It will be you tomorrow.|We surrender|Thank you|He was right.
What did Hitler learn from these two crises?|The League would not stop him|War is bad|Italy was weak|He sent troops into the Rhineland in 1936.`),
h('Hitler’s steps to war','One at a time. Each a little bigger.','military-helmet',`
was a step that Hitler took before 1939|putting troops in the Rhineland, joining with Austria, building a big army|Each one broke the Treaty of Versailles.
was an aim of Hitler abroad|living space in the east, all German speakers in one country|He had written it down in his book in the 1920s.`,`
Lebensraum = living space for Germans in the east
rearmament = building up weapons again
conscription = making people join the army
Rhineland = the part of Germany next to France
plebiscite = a vote by everyone on one question
Luftwaffe = the German air force
axis = the friendship of Germany and Italy`,`
What was the vote in the Saar in 1935?|About 90% chose to go back to Germany|A tie|They chose France|Hitler used it to look popular.
What were the troops told if France fought back in the Rhineland?|Turn round and leave|Fight to the end|Go to Paris|It was a gamble, and it paid off.
What stopped the first try at Anschluss in 1934?|Mussolini moved his army to the border|Snow|Britain|By 1938, he was Hitler’s friend.
What did the Anglo-German Naval Agreement of 1935 allow?|A German navy 35% of the size of Britain’s|No German ships|Free fishing|Britain itself was now breaking the treaty.
What did the Spanish Civil War let Hitler do?|Test his planes|Learn Spanish|Win Spain|They bombed the town of Guernica in 1937.`),
h('Munich and appeasement','A piece of paper, and peace for our time.','memo',`
was a reason for appeasement|fear of another war, an army that was not ready, the treaty seemed unfair|It made sense to many people at the time.
was a reason against appeasement|it made Hitler bolder, it left the Czechs alone|Churchill said so in Parliament.`,`
appeasement = giving in to demands to avoid a war
Sudetenland = the part of Czechoslovakia where many Germans lived
Neville Chamberlain = the British prime minister at Munich
Munich Agreement = the deal of September 1938
Czechoslovakia = the country that was cut up in 1938 and 1939
Edvard Beneš = the Czech president
ultimatum = do this, or else`,`
Who was not asked to the Munich meeting?|The Czechs|The French|The Italians|The USSR was left out too.
What did Hitler promise at Munich?|This is my last claim|I will leave Austria|I will retire|Six months later he took the rest.
What did Hitler do in March 1939?|He marched into Prague|He went home|He attacked Britain|Now even Chamberlain knew that he had lied.
What did most people in Britain feel in 1938?|Relief|Anger|Boredom|Crowds cheered Chamberlain at the airport.
How can we judge Chamberlain fairly?|Ask what he knew at the time|Use only what we know now|Look at his hat|Britain did use the year to build more planes.`),
h('1939: the pact and Poland','The two enemies shake hands.','bomb',`
was a gain for Stalin from the pact|half of Poland, time to build up his army|He did not trust Britain or France.
was a gain for Hitler from the pact|no war on two sides, a free hand in the west|He could take Poland without a fight with the USSR.`,`
Nazi-Soviet Pact = the deal in August 1939 not to fight each other
Polish Corridor = the land that gave Poland a way to the sea
Danzig = a port that Hitler wanted back
Blitzkrieg = lightning war
guarantee = a promise to defend a country
Ribbentrop = the German who signed the pact
Molotov = the Soviet who signed the pact`,`
When did Germany invade Poland?|1 September 1939|11 November 1918|7 December 1941|Britain declared war two days later.
Why was the pact such a shock?|Nazis and Communists hated each other|It was in rhyme|It was years late|Part of it was a secret plan to share Poland.
Why had talks between Britain and the USSR failed?|Neither side trusted the other|They lost the paper|It was a holiday|Britain sent someone by slow boat with no power to sign.
What is the best way to explain why war came?|Link long causes to short ones|Blame one person|List dates|The treaty, the League, the Depression, Hitler, appeasement, the pact.
What do historians still argue about?|Did Hitler plan it all, or take his chances?|Was there a war?|Where is Poland?|A. J. P. Taylor started the argument in 1961.`),
h('America booms','Cars, credit and jazz.','automobile',`
was a cause of the boom|the moving assembly line, buying on credit, low taxes|Each one fed the next.
missed out on the boom|farmers, coal miners, many Black Americans|Over half of the people were still poor.`,`
assembly line = a belt that brings the work to the worker
mass production = making huge numbers of the same thing
hire purchase = buying now and paying bit by bit
tariff = a tax on goods from abroad
laissez-faire = leaving business alone
shares = small parts of a company that you can buy
Model T = the cheap car made by Henry Ford`,`
How long did it take to build a Model T by 1914?|About an hour and a half|A week|One minute|Before the moving line it took over 12 hours.
What happened to the price of a Model T?|It fell to under $300|It doubled|It stayed the same|It had been $850 in 1908.
Which president said that the business of America is business?|Calvin Coolidge|Abraham Lincoln|John F. Kennedy|He believed in leaving it alone.
What other industries did cars help?|Steel, glass, rubber, roads|Horses and carts|Whaling|One new job makes many more.
What did buying on the margin mean?|Borrowing money to buy shares|Buying small things|Selling land|It works well, until prices fall.`),
h('America goes bust','October 1929.','chart-decreasing',`
was a sign of the Depression|bread lines, shanty towns, banks that shut|One in four workers had no job by 1933.
was a part of the New Deal|jobs building dams, old age pensions, help for farmers|Roosevelt said: action, and action now.`,`
Wall Street Crash = the fall in share prices in October 1929
Hooverville = a town of huts made by people with no home
New Deal = Roosevelt’s plan to end the Depression
alphabet agencies = groups such as the CCC and the TVA
Dust Bowl = the plains where the soil blew away
fireside chat = a radio talk by Roosevelt
Social Security Act = the law that began state pensions in the USA`,`
Why was a shanty town called a Hooverville?|People blamed President Hoover|He built it|It was his home|He was slow to help.
What did the TVA do?|Built dams in a poor valley|Sold cars|Ran schools|It gave jobs and power, and stopped floods.
What did Roosevelt do in his first days?|He closed the banks to check them|He went on holiday|He ended the army|People then trusted the banks again.
Who said the New Deal went too far?|Many rich business people|The jobless|Farmers|The Supreme Court stopped some of it as well.
What ended unemployment for good?|The Second World War|The Dust Bowl|A lottery|Factories had to make tanks and planes.`),
hb('Spring look back',15,25,'tulip'),
/* ---- summer term: America, Henry VIII, exam skills ---- */
h('Prohibition and gangsters','A ban that made criminals rich.','clinking-beer-mugs',`
was a reason for the ban on alcohol|drink hurt families, the Anti-Saloon League, many brewers were German|It began in January 1920.
was a result of the ban|speakeasies, gang wars, police who took bribes|Crime went up, not down.`,`
Prohibition = the ban on making and selling alcohol
speakeasy = a secret bar
bootlegger = a person who sold alcohol against the law
moonshine = strong drink made at home
Al Capone = a famous gangster in Chicago
corruption = when people in power take bribes
Volstead Act = the law that made the ban work`,`
How was Al Capone caught?|He had not paid his tax|He was shot|He gave himself up|No one dared to speak about the murders.
What was the St Valentine’s Day Massacre?|A gang killing in 1929|A big party|A card shop fire|Seven men were shot in a garage.
Who ended Prohibition?|Franklin D. Roosevelt|Herbert Hoover|Al Capone|It ended in 1933. The tax money was useful too.
Why was it so hard to enforce?|There were few agents and a long border|Nobody drank|It was too cold|Canada and Mexico were next door.
Which amendment banned alcohol?|The 18th|The 1st|The 100th|The 21st ended it.`),
h('Who belongs in America?','A land of the free, but not for all.','statue-of-liberty',`
was a target of hate in the 1920s|Black Americans, Jewish people, Catholics|The Ku Klux Klan attacked all of them.
was a part of the Harlem Renaissance|jazz, the poems of Langston Hughes, the Cotton Club|Black artists made New York sing.`,`
Ku Klux Klan = a racist group that used terror
Jim Crow laws = rules that kept Black and white people apart
Red Scare = the fear of communists
flapper = a young woman with short hair and new ideas
quota = a limit on how many could come in
Monkey Trial = a court case about teaching evolution
lynching = a killing by a mob with no trial`,`
Who were Sacco and Vanzetti?|Two Italians put to death on weak evidence|Two singers|Two presidents|They were anarchists, and the judge was against them.
How many members did the Klan claim in the mid-1920s?|Several million|About 100|None|A leader’s crime made many of them leave.
What did the 1924 law on immigration do?|It cut the numbers from southern and eastern Europe|It let everyone in|It paid people to come|People from Asia were shut out.
What was the Great Migration?|Black families moving north for work|Settlers going west|Birds flying south|They left the Jim Crow South.
What could American women do from 1920?|Vote in every state|Become priests everywhere|Join the army as generals|It was the 19th Amendment.`),
h('Fifties America','Fridges, rock and roll, and fear.','radio',`
was a part of the American dream in the 1950s|a house in the suburbs, a new television, a big car|Adverts told people what to want.
was a part of the fear of communists|McCarthy’s lists, the trial of the Rosenbergs|A second Red Scare spread after the war.`,`
suburb = homes on the edge of a city
consumer = a person who buys things
McCarthyism = blaming people as communists with no proof
teenager = a young person with money and a style of their own
Levittown = a town of cheap houses that all looked alike
rock and roll = new loud music that parents hated
blacklist = a list of people who may not work`,`
Who shocked parents by moving his hips?|Elvis Presley|Frank Sinatra|Bing Crosby|Television only showed him from the waist up.
What did Senator McCarthy claim to have?|A list of communists in the government|A magic pen|A tape of the president|He never proved it. He was shamed on live TV in 1954.
Who was kept out of Levittown?|Black families|Teachers|Soldiers|The dream was not for all.
What were many women told to be?|Perfect housewives|Pilots|Miners|They had done all sorts of jobs in the war.
Why did America get so rich in the war?|Factories worked hard, and no bombs fell there|It sold castles|It found oil in space|Other countries owed it money.`),
h('Civil rights: from the bus to the dream','Sit. March. Do not hit back.','raised-fist',`
was a peaceful protest|a bus boycott, a sit-in at a lunch counter, the Freedom Rides|The cameras showed who was violent.
was a win in law|the Brown case about schools, the Voting Rights Act|Courts and Congress had to act in the end.`,`
segregation = keeping races apart by law
Rosa Parks = the woman who would not give up her seat in 1955
Little Rock = the place where nine students faced a mob in 1957
sit-in = a protest where you sit and will not move
Freedom Riders = people who rode buses to test the law
Civil Rights Act = the law of 1964 that ended segregation in public places
non-violence = protest with no fighting`,`
How long did the Montgomery bus boycott last?|Over a year|One day|Ten years|The bus company lost most of its riders.
What did the Brown case decide in 1954?|Separate schools are not equal|Buses are free|Voting is a must|But many states did all that they could to delay it.
Where did Martin Luther King say I have a dream?|Washington DC|Atlanta|Birmingham|About 250,000 people came in August 1963.
What did Birmingham, Alabama do to child marchers in 1963?|It used dogs and fire hoses|It gave them lunch|It joined in|The pictures shocked the world.
Which law made it safe for Black people to vote?|The Voting Rights Act of 1965|The Volstead Act|The Monkey Law|It came after the march at Selma.`),
h('Black Power and the Great Society','Two answers to the same wrong.','megaphone',`
is linked to Black Power|Malcolm X, the Black Panthers, two raised fists in Mexico|They were proud, and tired of waiting.
was a part of the Great Society|health care for old people, money for poor schools|President Johnson began a war on poverty.`,`
Black Power = the idea of pride and self-help for Black people
Black Panthers = a group that watched the police and fed children
Malcolm X = a leader who said by any means necessary
Great Society = Johnson’s plan to end poverty
Medicare = health care for older Americans
ghetto = a poor area where one group has to live
Kerner Report = the study that blamed riots on racism`,`
What did the Black Panthers give to children?|Free breakfasts|Free cars|Free houses|They ran clinics too.
What happened at the 1968 Olympics?|Tommie Smith and John Carlos raised their fists|The USA left|It snowed|They were sent home.
When was Martin Luther King killed?|1968|1955|1980|Riots broke out in over 100 cities.
What was Medicaid for?|Poor people who needed a doctor|Astronauts|Soldiers only|It began in 1965 with Medicare.
What did the Vietnam War do to the Great Society?|It took the money|It paid for it|Nothing|Johnson chose not to stand again in 1968.`),
h('The women’s movement','The problem that has no name.','woman-office-worker',`
was a step forward for American women|the Equal Pay Act, the pill, the group called NOW|They came in the 1960s.
was a person in the fight over women’s rights|Betty Friedan, Gloria Steinem, Phyllis Schlafly|Not all of them were on the same side.`,`
Betty Friedan = the author of The Feminine Mystique
feminist = a person who wants equal rights for women
NOW = the National Organization for Women
Equal Rights Amendment = a change to the law that did not get enough states
Roe v. Wade = the 1973 court case about abortion
discrimination = treating a group unfairly
Stop ERA = Phyllis Schlafly’s campaign`,`
What did The Feminine Mystique say?|Many housewives were unhappy|Women love ironing|Men should cook|It came out in 1963.
What did the 1963 Equal Pay Act say?|The same pay for the same job|Women must work|No one gets paid|There were many ways round it.
What did Phyllis Schlafly argue?|The new law would take away women’s special place|Women should be soldiers|Men should not vote|She helped to stop the ERA.
What happened to Roe v. Wade in 2022?|The Supreme Court overturned it|It became a film|It was forgotten|Each state now sets its own rules.
What is true of all these protest groups?|They learned from each other|They never met|They used the same song|Sit-ins and marches spread from civil rights.`),
h('Vietnam, hippies and Watergate','The years when America stopped trusting.','peace-symbol',`
was a reason that people protested in the 1960s|the draft, pictures of burnt children on TV, the rising number of dead|Young men were being sent to a war far away.
was a part of the counterculture|long hair, the Woodstock festival, living in a commune|Young people turned away from their parents’ world.`,`
draft = being called up to fight by law
hippie = a young person who wanted peace and love
counterculture = a way of life that goes against the usual one
Watergate = the scandal that ended President Nixon
impeach = to put a president on trial
Kent State = the university where four students were shot in 1970
silent majority = Nixon’s name for the people who did not protest`,`
Why was TV so important in this war?|People saw it in their own homes|It was in colour for free|It sold guns|It is called the first television war.
What was found at the Watergate building?|Five burglars with bugging tools|A bomb|Lost gold|They were in the offices of Nixon’s rivals, in 1972.
What brought Nixon down?|Tapes of his own voice|A photograph|A vote|He had taped his own office. The Supreme Court made him hand them over.
What did Nixon do in August 1974?|He resigned|He won again|He went to the Moon|He is the only US president to do so.
What did all this leave behind?|Less trust in the government|More trust in leaders|A new flag|New laws made leaders show more of what they do.`),
h('Henry VIII and Wolsey','The butcher’s son who ran England.','crown',`
was a reason that Wolsey rose|hard work, he gave the king what he wanted|He organised the war in France in 1513.
was a reason that Wolsey fell|no divorce for Henry, the hate of the nobles, the Amicable Grant|He lost it all in 1529.`,`
Cardinal = a very high priest of the Catholic Church
Lord Chancellor = the king’s top minister
Amicable Grant = a tax in 1525 that led to protests
annulment = saying that a marriage was never real
Field of the Cloth of Gold = a grand meeting with the French king
Star Chamber = a royal court that could judge nobles
heir = the person who will rule next`,`
What was Wolsey’s father?|A butcher|A king|A bishop|The nobles never let him forget it.
Which palace did Wolsey build?|Hampton Court|Windsor|Buckingham|He gave it to Henry to please him.
Why could the Pope not give Henry his annulment?|He was in the power of Catherine’s nephew|He was asleep|He liked Anne|Emperor Charles V had taken Rome in 1527.
What did Henry want above all?|A son|A bigger hat|Peace|He and Catherine had one living child, Mary.
How did Wolsey die?|On the way to face trial|In battle|Of old age in Rome|He said: if I had served God as well as my king...`),
h('Thomas Cromwell','Clever, quiet and deadly.','memo',`
was a thing that Cromwell did|made Henry head of the Church, closed monasteries, used Parliament to make laws|He changed how England was run.
was a reason that Cromwell fell|the marriage to Anne of Cleves, enemies such as Norfolk|He was beheaded in 1540.`,`
Act of Supremacy = the law that made Henry head of the Church in 1534
Dissolution = the closing of the monasteries
Valor Ecclesiasticus = a survey of all that the Church owned
Privy Council = the small group that advised the king
Oath of Succession = a promise to accept Anne’s children as heirs
Anne of Cleves = Henry’s fourth wife
Thomas More = the man who died because he would not swear the oath`,`
What was Cromwell’s father?|A blacksmith and brewer|A duke|A monk|Like Wolsey, he rose by talent.
Why did Henry close the monasteries?|For their money, and because they were loyal to the Pope|They were cold|They sang badly|Over 800 were gone by 1540.
What did Cromwell do to Anne Boleyn?|He built the case that led to her death|He married her|He hid her|She was beheaded in 1536.
Why did Henry dislike Anne of Cleves?|She did not look like her picture, he said|She was French|She was his sister|The painter was Hans Holbein.
What did Henry say later about Cromwell?|He was the most faithful servant I ever had|Good riddance|Who?|By then it was too late.`),
h('The Pilgrimage of Grace','Thirty thousand people say no.','person-walking',`
was a cause of the Pilgrimage of Grace|the monasteries closing, new taxes, hatred of Cromwell|Faith and money were mixed together.
was a result of the Pilgrimage of Grace|over 200 people put to death, the big monasteries closed too|Henry had won time with false promises.`,`
Robert Aske = the lawyer who led the rebels
pilgrimage = a journey for God
Pontefract Articles = the list of what the rebels wanted
Duke of Norfolk = the man sent to deal with the rebels
rebellion = a rising against the ruler
Council of the North = the group that ruled the north for the king
Five Wounds of Christ = the picture on the rebels’ banner`,`
Where did it take place?|The north of England|Kent|Wales|It began in Lincolnshire and Yorkshire in 1536.
How many people joined?|Over 30,000|About 300|A million|It was the biggest rising against a Tudor king.
Why did Aske send his army home?|He trusted the king’s promises|They were hungry for war|He lost a battle|Henry broke his word.
What happened to Aske?|He was hanged in York|He became a lord|He sailed to France|It was in 1537.
Why did the king win?|He played for time|He had 100,000 men|The rebels fought each other|Norfolk’s army was much smaller at first.`),
h('Sources: ask them hard questions','Who? When? Why? For whom?','magnifying-glass-tilted-left',`
is about where a source comes from|who made it, when it was made, what it was made for|This is called provenance.
is about what is inside a source|what it says, what it shows, what it leaves out|This is called content.`,`
provenance = who made a source, when and why
utility = how useful a source is for a question
interpretation = a later view of the past
content = what a source says or shows
corroborate = to back up with another source
bias = leaning to one side
context = what was going on at the time`,`
Can a biased source be useful?|Yes, it shows what someone thought|No, never|Only if it is long|A Nazi poster tells us what the Nazis wanted people to feel.
Two historians disagree. What is a good reason?|They used different evidence|One is lying|One is older|Or they looked at different things.
What is missing in: Source A is useful because it is a photo?|A reason linked to the question|A date|A joke|Say what we learn, and test it with what you know.
What should you add to every point on a source?|Your own knowledge|Your own name|A drawing|Does it fit with what you know?
A source was made in 1970 about 1916. What might be a problem?|Memory can fade or change|It is in colour|It is too new|But the person may feel free to tell the truth by then.`),
h('Exam skills: your last history lesson','Because. This led to. As a result.','trophy',`
is a phrase that explains|this led to, as a result, this meant that|They turn a story into an answer.
is a phrase that judges|the main reason was, overall, most of all|They show that you have weighed it up.`,`
consequence = what happened because of something
significance = why something mattered
criteria = the tests that you use to judge
chronology = the order of time
causation = why things happened
narrative = a story told in order with links
analyse = to break something down and explain it`,`
What does explain two consequences need?|Two results, each with facts|Two causes|Two dates|One paragraph for each.
A 16-mark essay asks: how far do you agree? What should you do?|Argue for, argue against, then judge|Agree with all of it|Write all you know|Use facts of your own, not just the hints.
What is wrong with: loads of people were sad?|There are no facts in it|It is too long|It is rude|How many? Which people? When?
How do you make a judgement strong?|Say why one reason matters more|Say all are the same|Say you are not sure|For example: without it, the rest would not have happened.
Why does history matter after school?|It teaches you to ask: how do you know?|It is full of dates|It is over|You will need that every day.`),
hb('The whole year look back',1,38,'trophy','This is everything you learned in Year 11. Well done for getting here!')
];
COURSE[11].history.days=1;

COURSE[11].geography=[
/* ---- autumn term: skills, hazards, UK land ---- */
g('Maps in the exam','Along the corridor, up the stairs.','world-map',`
is found on an OS map|contour lines, grid lines, a scale|These help you to read the land.
is a sign of a steep slope on a map|contours close together, a cliff symbol|The closer they are, the steeper it is.`,`
six-figure grid reference = numbers that find a place to 100 metres
contour = a line that joins places of the same height
spot height = a dot with a number that gives the height
relief = the shape and height of the land
cross-section = a side view of the land
bearing = a direction in degrees from north
scale = how much smaller the map is than the land`,`
On a 1:50,000 map, how far is 2 cm in real life?|1 km|2 km|500 m|2 × 50,000 = 100,000 cm.
On a 1:25,000 map, how many cm is 1 km?|4 cm|2 cm|10 cm|1 km is 100,000 cm. Divide by 25,000.
In 354217, what is the easting?|354|217|3542|The first three go across.
Contours make a V shape that points uphill. What is it?|A valley|A hill top|A cliff|There may be a blue line for a river in it.
How do you describe a pattern on a map?|Say the general trend, a place, and what does not fit|List every dot|Give your opinion|GSE: general, specific, exception.`),
g('Graphs and numbers','Read it. Work it out. Say what it means.','bar-chart',`
is a map that shows data|a choropleth, a dot map, a flow line map|Each one suits a different kind of data.
is a graph for two linked sets of data|a scatter graph, a climate graph|Look for a pattern between them.`,`
choropleth = a map shaded by value
median = the middle value
interquartile range = the spread of the middle half
correlation = a link between two sets of data
isoline = a line that joins places of equal value
anomaly = a value that does not fit the pattern
population pyramid = a graph of age and sex`,`
A town grows from 40,000 to 50,000. What is the percentage change?|25% up|10% up|20% up|10,000 ÷ 40,000 × 100.
What is the median of 3, 9, 4, 7, 5?|5|4|5.6|In order: 3, 4, 5, 7, 9.
As one value goes up, the other goes down. What is it?|A negative correlation|A positive correlation|No link|Such as GNI and infant deaths.
What is a weakness of a choropleth map?|It hides differences inside each area|It has no colours|It is too small|The change at a border looks sudden, too.
What should you do with a line of best fit?|Have about as many points on each side|Join every dot|Start at 0 always|It helps you to predict.`),
g('Hazards: what makes a disaster?','A quake in a desert is only a shake.','warning',`
makes a hazard risk worse|poor buildings, crowded cities, cutting down trees|People can turn a hazard into a disaster.
is a tectonic hazard|an earthquake, a volcano|They come from moving plates.
is a weather hazard|a tropical storm, a heatwave, a blizzard|They come from the atmosphere.`,`
natural hazard = a natural event that threatens people
primary effect = something that happens at once
secondary effect = something that happens later because of the first
immediate response = help in the first hours and days
long-term response = rebuilding over months and years
magnitude = how strong an event is
frequency = how often an event happens`,`
What are the three Ps?|Prediction, protection, planning|People, places, prices|Plates, pressure, pumice|Monitoring helps as well.
Which is a primary effect?|A building falls down|A disease spreads in camps|Tourists stop coming|Primary means straight from the event.
Why do people live near volcanoes?|Good soil, hot water, jobs in tourism|They do not know|It is the law|Many think that the risk is worth it.
Which of these can we predict least well?|Earthquakes|Storms|Volcanoes|We know where, but not when.
Why do poorer places often lose more lives?|Weaker buildings and less money for rescue|Bigger quakes|Worse luck|Wealth changes the effects.`),
g('Volcanoes: living with fire','Gas, ash and good soil.','volcano',`
is a sign that a volcano may erupt|small quakes, more gas, the ground swelling|Scientists watch for these.
is a danger from a volcano|a pyroclastic flow, a lahar, falling ash|Lava is slow. These are not.`,`
shield volcano = a wide low volcano with runny lava
composite volcano = a steep volcano made of layers of ash and lava
pyroclastic flow = a fast cloud of hot gas and rock
lahar = a river of ash and water
hot spot = a place where magma rises in the middle of a plate
geothermal = using heat from the ground
caldera = a huge crater left when a volcano falls in`,`
What kind of plate edge makes composite volcanoes?|Destructive|Conservative|None|One plate sinks, melts and rises.
What kind of plate edge makes no volcanoes?|Conservative|Destructive|Constructive|The plates only slide past.
Which islands sit on a hot spot?|Hawaii|The British Isles|Japan|The plate moves, so a chain of islands is made.
What did the 2010 eruption in Iceland stop?|Flights across Europe|Ships in the Pacific|The Olympics|Ash can wreck a jet engine.
How do people cut the risk?|Exclusion zones and drills|Pouring sea water in|Moving the volcano|Satellites and tilt meters give a warning.`),
g('Tropical storms: the exam answer','Warm sea, spin, landfall.','cyclone',`
is needed for a tropical storm|sea over 27 °C, low wind shear, a spin from the Earth|Without all of these, no storm forms.
is an effect of a tropical storm|a storm surge, floods, wrecked crops|Wind, rain and sea all do harm.`,`
eye = the calm middle of a storm
eye wall = the ring with the worst wind and rain
storm surge = a rise in the sea pushed by the wind
Coriolis effect = the bend in moving air because the Earth spins
landfall = when a storm reaches the coast
Saffir-Simpson scale = a scale from 1 to 5 for storms
evacuate = move people to safety`,`
Why do storms not form on the Equator?|There is no spin there|It is too cold|There is no sea|The Coriolis effect is zero there.
Why does a storm weaken over land?|It loses its supply of warm wet air|It gets tired|Trees eat it|Friction slows it as well.
What may climate change do to storms?|Make the strongest ones more common|Stop them|Make them square|Warmer seas hold more energy.
What killed most people in Typhoon Haiyan?|The storm surge|Lightning|Snow|It was up to 5 metres high.
What is a good way to protect a coast like Bangladesh?|Shelters on stilts and early warnings|Bigger windows|Fewer trees|Deaths there have fallen a lot since 1970.`),
g('Droughts, heat and fire','Too little rain for too long.','fire',`
is a cause of drought|El Niño, using too much water, less rain than usual|It can be natural or human.
is an effect of drought|dead crops, dust storms, wildfires|One dry year leads to many problems.`,`
drought = a long time with less rain than usual
El Niño = a warming of the Pacific that changes the weather
wildfire = a fire that spreads out of control
high pressure = sinking air that brings clear dry days
heatwave = several days that are much hotter than usual
water restriction = a rule that limits how much you use
hosepipe ban = a rule that stops you watering your garden from a tap`,`
What happened in Australia in 2019 to 2020?|Huge bushfires|A deep freeze|A tsunami|It is called the Black Summer.
What does high pressure do in summer in the UK?|It brings hot dry weather|It brings gales|It brings snow|In winter it brings frost and fog.
What was the record UK temperature in July 2022?|Over 40 °C|32 °C|50 °C|It was 40.3 °C, in Lincolnshire.
Who is most at risk in a heatwave?|Old people and babies|Teenagers|Athletes only|Drink water, find shade, and check on neighbours.
How can farmers cope with drought?|Drip irrigation and tougher crops|More lawns|Bigger baths|Drips put the water right at the roots.`),
g('Water and carbon go round','Two cycles that keep us alive.','droplet',`
stores carbon for a long time|the ocean, peat, rocks|It can stay there for thousands of years.
puts carbon into the air|burning fuel, breathing, making cement|We now add it faster than nature takes it out.`,`
evaporation = when water turns to a gas
transpiration = water lost from leaves
infiltration = water soaking into the soil
interception = when leaves catch the rain
run-off = water that flows over the land
groundwater = water held in rock
carbon sink = something that takes in more carbon than it gives out`,`
What share of the Earth’s water is fresh?|About 3%|About 50%|About 30%|Most of that is ice.
What does a hard baked soil do to rain?|It makes it run off fast|It soaks it up|It freezes it|So a flash flood can follow a drought.
Why do cities flood quickly?|Concrete lets no water in|Cities are low|Rain likes roofs|Drains send it straight to the river.
Why does cutting a forest change the rain?|Less water goes back into the air|Trees make wind|Birds leave|A big part of the Amazon’s rain comes from its own trees.
Where is most of the world’s carbon?|In rocks|In people|In the air|Limestone is full of it.`),
g('Rivers: from hill to sea','Erode, carry, drop.','national-park',`
is a way that a river wears away its bed|abrasion, hydraulic action, attrition|The river uses water and stones as tools.
is a landform of the lower river|a levee, a floodplain, an estuary|It is made by dropping mud and silt.
is a landform of the upper river|a waterfall, a gorge, interlocking spurs|The river cuts down there.`,`
long profile = the slope of a river from source to mouth
discharge = how much water goes past each second
hydraulic action = the force of the water itself
attrition = when stones knock against each other and get smaller
saltation = small stones bouncing along the bed
ox-bow lake = a curved lake cut off from a river
levee = a raised bank made by floods`,`
A river is 5 m wide, 2 m deep and flows at 0.5 m/s. What is its discharge?|5 m³/s|7.5 m³/s|20 m³/s|5 × 2 × 0.5 = 5.
Where is the fastest flow in a meander?|On the outside|On the inside|In the mud|So the outside wears away and the inside builds up.
How does a waterfall make a gorge?|It undercuts hard rock, and the ledge falls again and again|It melts it|People dig it|Each fall moves it upstream.
Which waterfall is in the River Tees?|High Force|Niagara|Angel Falls|Hard whinstone lies on top of softer rock.
What happens to stones as they go downstream?|They get smaller and rounder|They get bigger|They get sharper|Attrition wears them down.`),
g('Floods: hold it back or let it go?','Hard wall, or soft field?','umbrella-with-rain-drops',`
is hard engineering on a river|a dam, a straightened channel, an embankment|It costs a lot, but it works fast.
is soft engineering on a river|planting trees, flood plain zoning, flood warnings|It works with nature.`,`
hydrograph = a graph of rain and river flow after a storm
lag time = the gap between peak rain and peak flow
rising limb = the steep part of a hydrograph
impermeable = letting no water through
flood plain zoning = keeping homes away from land that floods
flood relief channel = a second path for water
river restoration = giving a river back its bends`,`
A short lag time means what?|A higher risk of floods|A lower risk|No rain|The water gets to the river fast.
What makes the lag time longer?|Trees|Steep slopes|Roads|Leaves catch rain, and roots drink it.
What helped to flood the Somerset Levels in 2014?|Weeks of rain, high tides and rivers that had not been dredged|A tsunami|A burst dam|Villages were cut off for weeks.
What did the town of Banbury do about floods?|It built a storage area and raised a road|It moved away|It dried up the river|It opened in 2012.
What is a problem with straightening a river?|It can flood places downstream|It looks nice|It makes salt|The water rushes on to the next town.`),
g('Coasts: hold the line?','Every sea wall sends the problem somewhere.','water-wave',`
is hard engineering on a coast|a sea wall, groynes, rock armour|They are strong, but costly.
is soft engineering on a coast|beach nourishment, dune planting|They look natural, but need more care.`,`
longshore drift = sand moving along a beach in zigzags
fetch = how far the wind has blown over the sea
swash = water rushing up the beach
backwash = water running back down
managed retreat = letting the sea take low land
discordant = with bands of rock at right angles to the sea
spit = a finger of sand that grows out from the land`,`
Why does Holderness wear away so fast?|Soft boulder clay and strong waves|Hard rock|No waves|It loses nearly 2 metres a year.
What did Mappleton’s groynes do to places to the south?|They lost their sand and eroded faster|They got a new beach|Nothing|Stopping drift in one place starves the next.
What order do these come in?|Crack, cave, arch, stack, stump|Stack, arch, cave|Stump, cave, crack|Old Harry in Dorset shows them all.
What grows behind a spit?|A salt marsh|A volcano|A coral reef|Mud settles in the calm water.
Why might a council choose to do nothing?|The land is worth less than the wall|It is lazy|The sea is kind|It is called a cost-benefit analysis.`),
g('Ice in the UK','Ice carved this. Now we climb it.','snow-capped-mountain',`
is made by ice wearing away rock|a corrie, an arête, a U-shaped valley|Plucking and abrasion did the work.
is made by ice dropping rock|a drumlin, a moraine, an erratic|The ice melted and left its load.`,`
corrie = a deep hollow where a glacier began
arête = a sharp ridge between two corries
drumlin = a smooth egg-shaped hill of till
erratic = a big rock moved by ice to a strange place
ribbon lake = a long thin lake in a glacial valley
plucking = when ice freezes to rock and pulls it away
till = mixed clay and stones left by ice`,`
When was the last ice at its greatest?|About 20,000 years ago|About 200 years ago|65 million years ago|It reached as far south as Wales and the Midlands.
What does the blunt end of a drumlin tell you?|Which way the ice came from|Where the lake is|How old it is|The thin end points the way that it went.
Which UK peak has arêtes and corries?|Helvellyn|Ben Nevis only|The Shard|Striding Edge is a famous arête in the Lake District.
What is a honeypot?|A place that gets too many visitors|A bee farm|A warm valley|Bowness on Windermere is one.
How do parks mend worn paths?|Lay stone and fence it off for a while|Close the hill for ever|Paint it|Visitors can help to pay for it.`),
g('Britain’s rocks and landscapes','Old and hard in the north-west.','mountain',`
is an upland area of the UK|the Lake District, Snowdonia, the Cairngorms|The rocks there are old and hard.
is a lowland area of the UK|the Fens, East Anglia, the Thames valley|The rocks there are younger and softer.`,`
igneous = made from melted rock that has cooled
sedimentary = made from layers pressed together
metamorphic = changed by heat and pressure
upland = high land
lowland = low land
weathering = rock breaking down where it is
mass movement = rock and soil sliding down a slope`,`
Which line splits upland and lowland Britain?|The Tees-Exe line|The Equator|The M25|It runs from the River Tees to the River Exe.
What rock is under Dartmoor?|Granite|Chalk|Clay|It is igneous, and it makes tors.
What rock makes the White Cliffs of Dover?|Chalk|Granite|Slate|It is made of tiny sea creatures.
Why is clay land good for grass and cows?|It holds water|It is dry|It is hot|Chalk lets water through, so it is dry on top.
What is slate made from?|Mudstone|Sand|Lava|Heat and pressure changed it. It splits into thin sheets for roofs.`),
g('Paper 1 practice: the physical world','Name it. Explain it. Give a place.','pencil',`
is a command word that needs a reason|explain, suggest why|Use because and so.
is a command word that needs a judgement|to what extent, evaluate|Weigh up both sides.
is a command word that needs only facts|state, name, list|Do not waste time here.`,`
describe = say what it is like
assess = weigh up how important something is
justify = give reasons for your choice
compare = say what is the same and what is different
case study = a real place that you know well
named example = one real place used to back up a point
sketch map = a quick simple map with labels`,`
A question has 9 marks. What does a top answer have?|A real place, linked reasons and a judgement|A long list|A drawing only|There are extra marks for spelling on some of them.
A question says: use Figure 3. What must you do?|Quote from the figure|Ignore it|Copy it out|Give a number or a place from it.
What is a developed point?|A point and then: which means that|A photo|A long word|Keep asking: so what?
How long should you take for 4 marks?|About 4 or 5 minutes|About 20 minutes|10 seconds|Leave time for the 9-mark questions.
What makes a case study real?|Names, dates and numbers|Saying in some countries|Bright colours|Learn three facts for each place.`),
gb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: living world, cities, development ---- */
g('Rainforest: a case for saving it','Thin soil under tall trees.','palm-tree',`
is a cause of forest loss|cattle ranches, palm oil farms, mining, new roads|People clear the land to make money.
is a way to save a forest|selective logging, ecotourism, debt swaps|The forest can earn money while it stands.`,`
nutrient cycle = the way that food for plants goes round
leaching = when rain washes goodness out of the soil
emergent = a tree that is taller than all the rest
buttress root = a wide root that props up a tall tree
biodiversity = the variety of living things
selective logging = cutting only some of the trees
debt-for-nature swap = letting a country off debt if it saves its forest`,`
Why is rainforest soil poor?|Heavy rain washes out the nutrients|It is too cold|It is full of salt|Most of the goodness is in the living plants.
Which country has the biggest part of the Amazon?|Brazil|Peru|Spain|It has about 60% of it.
What has cut the forest in Malaysia?|Palm oil and logging|Penguins|Wheat|Palm oil is in biscuits, soap and more.
What does the FSC label mean?|The wood came from a well-run forest|It is free|It is plastic|Shoppers can help.
How do drip tips help leaves?|Water runs off, so mould does not grow|They catch flies|They hold food|It rains nearly every day.`),
g('Hot deserts: riches and limits','Heat, wells, solar panels.','cactus',`
is a chance to earn money in a desert|solar power, mining, tourism|There is sun, rock and space.
makes life in a desert hard|little water, great heat, long roads|People must plan every journey.`,`
arid = very dry
aquifer = rock that holds water underground
xerophyte = a plant that can live with little water
nocturnal = active at night
irrigation = bringing water to crops
salinisation = when salt builds up in the soil
oasis = a green place in a desert`,`
How much rain does a desert get in a year?|Less than 250 mm|Over 2,000 mm|About 1,000 mm|Some years there is none.
Why are desert nights cold?|No cloud to hold the heat in|The sand is wet|The Moon cools it|It can drop to near freezing.
Which desert lies between India and Pakistan?|The Thar|The Gobi|The Mojave|It is one of the most crowded deserts.
What does the Indira Gandhi Canal do?|It brings water to the Thar Desert|It carries ships to Delhi|It drains a swamp|Farmers can now grow wheat and cotton.
How does a camel cope?|It has fat in its hump and wide feet|It stores water in its hump|It never drinks|It can close its nose too.`),
g('Cold places: Alaska and Svalbard','Frozen ground, black gold.','polar-bear',`
is a way to earn money in a cold place|oil, fishing, cruise ships|But each one can harm the land and sea.
is a way to protect a cold place|raising pipes off the ground, bans on mining, limits on visitors|The land takes a very long time to heal.`,`
tundra = cold land with no trees
permafrost = ground that stays frozen all year
polar = near the North or South Pole
fragile = easy to damage and slow to mend
wilderness = a wild place that people have not changed
indigenous = the first people of a place
Antarctic Treaty = the deal that keeps Antarctica for peace and science`,`
Why is the Trans-Alaska pipe on stilts?|Warm oil would melt the permafrost|To let boats under|To look good|It also lets caribou walk under it.
What are buildings in Svalbard built on?|Posts, so that heat does not melt the ground|Ice|Boats|Pipes run above the ground too.
Why do few plants grow in the tundra?|Only a short summer and frozen soil|Too many animals|Too much sun|Moss and low shrubs keep out of the wind.
What was the Exxon Valdez?|A ship that spilled oil in Alaska in 1989|A mine|A polar bear|It killed huge numbers of seabirds.
What is happening to Arctic sea ice?|There is less of it in summer|There is more each year|It is turning to sand|It opens new sea routes, and new arguments.`),
g('When land turns to desert','Too many cows. Too few trees.','camel',`
is a cause of desertification|overgrazing, cutting trees for fuel, less rain|The bare soil then blows away.
is a way to stop desertification|planting trees, stone lines on slopes, terraces|They hold the soil and the water.`,`
desertification = when dry land turns to desert
overgrazing = too many animals eating the plants
soil erosion = when wind or rain takes the soil away
Sahel = the strip of dry land south of the Sahara
appropriate technology = simple tools that local people can use and mend
fallow = left to rest with no crop
Great Green Wall = a plan to plant across Africa`,`
How wide is Africa where the Great Green Wall will go?|About 8,000 km|About 80 km|About 800 km|It goes from Senegal to Djibouti.
How do stone lines help in Burkina Faso?|They slow the rain so that it soaks in|They keep out goats|They mark the road|Crops can grow by up to half as much again.
Why does population growth add to it?|More food and firewood are needed|People like sand|More rain falls|The land gets no time to rest.
How do tree roots help?|They hold the soil together|They drink salt|They heat it|The leaves shade the ground too.
Who loses most when land turns to desert?|Farmers with small plots|City banks|Fishermen|Many have to move away.`),
g('Rio: hill and beach','Two cities in one.','beach-with-umbrella',`
is a problem in Rio’s favelas|steep slopes, no sewers, crime|People built their homes with no plan.
is a way that Rio has made favelas better|cable cars, paved roads, new water pipes|This was the Favela-Bairro project.`,`
favela = a squatter settlement in Brazil
rural-urban migration = moving from the country to the city
informal economy = work with no contract or tax
squatter settlement = homes built on land that people do not own
natural increase = more births than deaths
pacification = police taking control of a favela
megacity = a city with over 10 million people`,`
Why do people move to Rio?|Jobs, schools and doctors|It is colder|It is empty|These are pull factors.
Which is the biggest favela in Rio?|Rocinha|Copacabana|Barra|It now has shops and even a TV station.
Why is water a problem in Rio?|Pipes leak, and some homes have none|It never rains|The sea is dry|Hundreds of km of new pipes were laid.
What is a weakness of Favela-Bairro?|Rents went up, and repairs cost money|It was too quick|No one came|Not all of the favelas were helped.
Which big events came to Rio in 2014 and 2016?|World Cup matches and the Olympics|The Winter Games|Expo|People still ask who gained most.`),
g('Bristol or your city: UK urban change','Old docks, new jobs.','cityscape',`
is a chance that comes with growth in a UK city|new jobs, more culture, better transport|New people bring new ideas.
is a problem in a UK city|house prices, air pollution, empty shops|Some areas do well while others do not.`,`
regeneration = making an old area better
brownfield = land that has been built on before
greenfield = land that has never been built on
urban sprawl = when a city spreads into the country
commuter = a person who travels to work
deprivation = lacking money, health or good homes
greenbelt = land round a city where building is limited`,`
Why did Bristol’s old docks close?|Ships got too big|The sea moved|Trade stopped|The port moved to Avonmouth.
What was built at Temple Quarter in Bristol?|Offices, homes and a creative hub|A zoo|A castle|It was old industrial land next to the station.
Why is brownfield land good to use?|It saves the countryside|It is always clean|It is free|But it can cost a lot to clean up.
How can a city cut traffic?|Buses, bike lanes and a clean air charge|Bigger car parks|Free petrol|Bristol began a Clean Air Zone in 2022.
Two areas of one city have very different life spans. What is this called?|Inequality|Sprawl|Tourism|Income, homes and schools all play a part.`),
g('Cities that could last','Trams, trees and sun on the roof.','tram',`
is a way to make a city sustainable|solar roofs, bike lanes, reusing rain|It saves energy, water or air.
makes a city less sustainable|more cars, burying all its rubbish|It uses things up and leaves a mess.`,`
sustainable city = a city that people can live in for ever without harm
Freiburg = a green city in Germany
Vauban = a part of Freiburg with very few cars
green space = parks, gardens and trees
rapid transit = fast buses or trains that beat the traffic
urban greening = adding plants to a city
congestion charge = a fee to drive in the city centre`,`
How do many people travel in Freiburg?|By tram, bike and on foot|By taxi|By boat|Parking there costs a lot, and trams are cheap.
How does Freiburg save water?|Green roofs and tanks that catch rain|It has no taps|It buys ice|The rain is used for toilets and gardens.
When did the London congestion charge begin?|2003|1903|2023|Money from it goes to buses and bikes.
Which city in Brazil is famous for its fast buses?|Curitiba|Rio|Brasília|They have their own lanes, like a train on wheels.
Why do trees help a city?|Shade, clean air and less flooding|They make parking|They use up rain for ever|A street with trees can be several degrees cooler.`),
g('Closing the gap: does it work?','Trade, aid, tourism, debt.','coin',`
is a way to close the development gap|fair trade, microfinance loans, debt relief|Each one has good and bad sides.
is a sign of low development|a high birth rate, many infant deaths|Look at more than one sign.`,`
GNI per head = the average income of a country’s people
HDI = a score for health, school and income
infant mortality = babies who die before they are one
microfinance = very small loans to start a business
fair trade = a deal that gives farmers a better price
multiplier effect = when one new job leads to many more
demographic transition = how births and deaths change as a country grows`,`
What does HDI go up to?|1|100|10|0 is the lowest.
How does a microfinance loan help?|A woman can buy a sewing machine and start to earn|She can buy gold|She pays no tax|Grameen Bank in Bangladesh made them famous.
How does tourism help Jamaica?|Jobs, and tax for roads and schools|It cools it down|It grows sugar|But much of the money goes to foreign firms.
What happens in stage 5 of the demographic transition?|Births fall below deaths|Everyone moves|Births shoot up|Japan and Italy are there.
What is one problem with GNI per head?|It hides the gap between rich and poor|It is a secret|It is only for cities|A few rich people pull up the average.`),
g('Nigeria: oil, films and growth','The giant of Africa.','oil-drum',`
is a good thing that oil has brought to Nigeria|tax for the government, jobs, new roads|Oil is most of what it sells abroad.
is a bad thing that oil has brought to Nigeria|spills in the Niger Delta, dead fish, gas flares|Farmers and fishers paid the price.`,`
NEE = a newly emerging economy
transnational corporation = a firm that works in many countries
Nollywood = Nigeria’s huge film industry
Niger Delta = the wet land where the oil is
raw material = something used to make goods
host country = a country where a foreign firm sets up
ECOWAS = a trade group of West African countries`,`
What is Nigeria’s biggest city?|Lagos|Abuja|Kano|Abuja is the capital.
Which TNC has drilled in the Niger Delta for years?|Shell|Nike|Lego|It has been taken to court over spills.
How has Nigeria’s economy changed?|More services and factories, less farming|More fishing|No change|Phones, banks and films are growing fast.
Why is the north of Nigeria poorer?|It is dry and far from the ports|It is too wet|It has all the oil|Most business is in the south.
What kind of aid gave out mosquito nets?|Aid that helps people directly|Military aid|No aid|Good aid reaches the people who need it.`),
g('The UK: a changing economy','From coal to code.','factory',`
is a growing part of the UK economy|finance, research, IT|These are tertiary and quaternary jobs.
has shrunk in the UK|coal mining, shipbuilding|Cheaper goods came from abroad.`,`
deindustrialisation = the loss of factory jobs
post-industrial = with most jobs in services
science park = a place where research firms sit near a university
quaternary = jobs in research and ideas
Northern Powerhouse = a plan to boost cities in the north
infrastructure = roads, rail, power and internet
rural depopulation = when people leave the countryside`,`
What share of UK workers are in services?|About 80%|About 20%|About 5%|Farming is only about 1%.
Why are science parks near universities?|To share ideas and hire graduates|For the parties|To be near the sea|Cambridge has a famous one.
What is the north-south divide?|Differences in jobs, health and house prices|A wall|A river|It is not true of every town.
Why did mines and mills close?|Goods and coal were cheaper from abroad|They were too clean|The weather changed|Machines did the work of many people too.
How can a quarry be more green?|Plant trees and make lakes when it closes|Dig deeper|Work at night|Lorries can be covered to stop the dust.`),
g('Resources in the UK','Your plate has crossed the sea.','shopping-cart',`
adds to our carbon footprint|flying in beans, heated greenhouses, long lorry trips|These are called food miles.
can save water|fixing leaks, a water meter, using grey water|The south-east needs it most.`,`
food miles = how far food travels to your plate
agribusiness = farming on a big scale like a factory
organic = grown without chemicals
grey water = used water from baths and sinks
water stress = when need is greater than supply
energy mix = the sources that a country uses
water transfer = moving water from wet areas to dry ones`,`
About how much of its food does the UK buy from abroad?|About 40%|About 5%|About 95%|We want fresh fruit all year.
Why does the south-east lack water?|Less rain and more people|Salt soil|No rivers|The wet north and west have fewer people.
What is a problem with moving water a long way?|It costs a lot and can harm rivers|It gets heavier|It turns to ice|It takes energy to pump.
Which fuel has nearly gone from UK electricity?|Coal|Gas|Wind|The last coal power station shut in 2024.
What is the good side of agribusiness?|Lots of cheap food|More hedges|More farm jobs|But hedges and wildlife are lost.`),
gb('Spring look back',15,25,'tulip'),
/* ---- summer term: resources, big issues, exam skills ---- */
g('Water for all?','A dam, a pipe, a pump.','potable-water',`
is a big plan to give more water|a dam, a desalination plant, a water transfer|They cost a lot, and can cause arguments.
is a small local way to give more water|a hand pump, a sand dam, catching rain from a roof|Local people can build and mend it.`,`
water security = having enough clean water
water insecurity = not having enough clean water
over-abstraction = taking water out of the ground too fast
waterborne disease = an illness from dirty water
sand dam = a wall in a dry river that holds wet sand
economic water scarcity = having water but no money to get it
physical water scarcity = having too little water in nature`,`
What does the Lesotho Highlands project do?|It sends water to South Africa|It makes ice|It feeds fish|Lesotho gets money and power, but villages were moved.
How does a sand dam work?|Sand holds water and keeps the sun off it|It dries the river|It makes glass|Kenya has many of them.
Why can water lead to conflict?|Rivers cross borders|It is blue|Boats fight|A dam in one country can cut the flow in the next.
Which places have the most physical water scarcity?|North Africa and the Middle East|Norway and Canada|The Congo|Little rain and many people.
How does dirty water keep people poor?|They are ill and cannot work or learn|It is heavy|It tastes bad|Girls may miss school to fetch it.`),
g('Food for all?','Enough is grown. Not all of it is shared.','sheaf-of-rice',`
is a way to grow more food|irrigation, better seeds, growing in water with no soil|It raises the yield.
is a reason that people go hungry|war, poverty, pests|There may be food near by that they cannot reach or buy.`,`
food security = when all people have enough good food
yield = how much a field gives
hydroponics = growing plants in water with no soil
Green Revolution = new seeds and fertiliser from the 1960s
famine = when many people die for lack of food
undernutrition = not getting enough of the right food
permaculture = farming that copies nature`,`
How much of the world’s food is lost or wasted?|About a third|None|About 1%|Some rots on farms, and some in our bins.
What happens to prices when food runs short?|They go up|They go down|They stay the same|The poor are hit first. It can lead to riots.
What does the Indus Basin scheme do in Pakistan?|It waters a huge area of farmland|It makes cars|It stops rain|It is the biggest irrigation network in the world.
What is a danger of too much irrigation?|Salt builds up in the soil|Plants fly away|It makes snow|The water dries, and the salt is left behind.
What is a sustainable way to farm in dry Mali?|Trees, crops and animals together|One huge field|Cutting all trees|Mixing crops, trees and animals keeps the soil rich.`),
g('Energy for all?','From a gas field to a mountain stream.','high-voltage',`
is non-renewable|oil, natural gas, coal|It took millions of years to form.
is a small-scale renewable project|micro-hydro in Nepal, solar lamps in Kenya|It brings light to places with no grid.`,`
energy security = having enough power at a fair price
fracking = breaking rock with water to get gas out
micro-hydro = a tiny power station on a stream
smart meter = a meter that shows how much you use
demand reduction = using less in the first place
exploit = to use a resource
fossil fuel = fuel made from things that lived long ago`,`
Why is Nepal good for micro-hydro?|It has steep mountain streams|It is flat|It has oil|Villages far from the grid can have power for light and mills.
What do lights at night change for a child?|Time to read and study|Nothing|The weather|It means less smoke from lamps, too.
What is one argument for fracking?|It gives a country its own gas|It is quiet|It makes water clean|Others say that it can cause small quakes and pollution.
Which region sells a lot of the world’s oil?|The Middle East|Western Europe|New Zealand|Trouble there can push up prices everywhere.
How can one home save most?|Better insulation|Leaving lights on|Opening windows|The cheapest energy is the energy you do not use.`),
g('People on the move today','Push, pull, and everything between.','luggage',`
pushes people away from a place|war, no jobs, drought|These are push factors.
pulls people to a place|safety, better pay, family|These are pull factors.`,`
economic migrant = a person who moves for work
refugee = a person who runs from danger and crosses a border
asylum seeker = a person who has asked for safety and is waiting
internally displaced = forced to move inside your own country
remittance = money sent home by a migrant
host country = the country that people move to
brain drain = when trained people leave a country`,`
Where do most of the world’s refugees live?|In countries next to their own|In the UK|In the USA|Most of them are in poorer countries.
What good can migrants do in a host country?|Fill jobs and pay tax|Stop the rain|Close schools|They bring food, music and ideas as well.
What can happen to the place that people leave?|It loses young workers|It gets hotter|It gets crowded|But money sent home can help a lot.
What did the word refugee get in law in 1951?|A clear meaning and rights|A new spelling|A flag|The UN agreed it after the Second World War.
How should you write about migration in an exam?|With facts and both sides|With anger|With no numbers|Think about the people behind the numbers.`),
g('Megaprojects: worth it?','Bigger. Better? For whom?','building-construction',`
is a possible gain from a megaproject|jobs, faster travel, cleaner power|Leaders like to point to these.
is a possible cost of a megaproject|homes lost, huge debts, harm to nature|Someone always pays.`,`
megaproject = a huge building scheme that costs a billion or more
stakeholder = anyone who is affected by a plan
cost-benefit analysis = weighing up good against bad
environmental impact assessment = a study of the harm a plan may do
Belt and Road = China’s plan for roads, rail and ports
compulsory purchase = when the state can make you sell your home
Three Gorges = the biggest hydro dam in the world`,`
How many people had to move for the Three Gorges Dam?|Over a million|About 100|None|Whole towns went under water.
What is a good question to ask about any project?|Who wins and who loses?|What colour is it?|Who drew it?|The people who gain may not be the ones who pay.
What do critics say about Belt and Road loans?|Poor countries may not be able to pay them back|They are too small|They are in gold|Others say that it builds what is needed.
What did the Channel Tunnel do?|It joined England and France by rail in 1994|It joined Spain and Africa|It carries oil|It is about 50 km long.
Why do megaprojects often cost more than planned?|Problems turn up, and people guess too low|Money shrinks|They are built twice|Always look at the final price, not the first.`),
g('Seas, borders and power','Who owns the sea?','ship',`
is a kind of power that a country can have|money, an army, films and music|Hard power and soft power both count.
is a reason that countries argue over the sea|fish, oil and gas, trade routes|A rock in the right place can be worth a lot.`,`
geopolitics = how place and power fit together
soft power = getting your way because people like you
hard power = getting your way by force or money
exclusive economic zone = the sea up to 200 miles from a coast
superpower = a country with power all over the world
territorial waters = the sea up to 12 miles from a coast
NATO = a group of countries that defend each other`,`
Why is the South China Sea so important?|A big part of world trade sails through it|It is warm|It is empty|Several countries claim the same islands.
How far out may a country control fishing and oil?|200 nautical miles|2 miles|2,000 miles|It is in a UN law of the sea.
Which is an example of soft power?|The Premier League on TV everywhere|A warship|A tariff|People begin to like the country behind it.
What does the UN Security Council have?|Five permanent members with a veto|One king|A football team|China, France, Russia, the UK and the USA.
What are the Falklands an example of?|Islands that two countries claim|A new country|A desert|The UK and Argentina fought there in 1982.`),
g('The world online','A phone, a chip, a ship.','mobile-phone',`
helps globalisation|container ships, the internet, cheap flights|They make the world feel smaller.
is a problem of globalisation|sweatshops, local shops that close, more pollution|Cheap for you may be costly for someone else.`,`
globalisation = how the world is getting more joined up
supply chain = all the steps from raw material to shop
outsourcing = paying a firm in another country to do a job
containerisation = moving goods in big metal boxes
time-space compression = when far places feel near
digital divide = the gap between those with internet and those without
localisation = buying and making things near home`,`
How does most trade between countries travel?|By sea|By plane|By lorry|One big ship can hold over 20,000 containers.
How did a stuck ship in 2021 hit the world?|It blocked the Suez Canal for six days|It sank|It lost its flag|Hundreds of ships had to wait.
Why are call centres often in India?|Many people speak English, and pay is lower|It is close|It is quiet|It gives good jobs there too.
What carries most internet traffic between continents?|Cables under the sea|Satellites|Pigeons|They are as thick as a garden hose.
What did mobile phones do in Kenya?|They let people send money with no bank|They ended farming|They cost a lot|It is called M-Pesa, and it began in 2007.`),
g('Climate: the big test','Cut it, and get ready for it.','thermometer',`
is mitigation|planting trees, wind farms, capturing carbon|It cuts the cause.
is adaptation|sea walls, crops that need less water, raised houses|It copes with the effects.`,`
mitigation = cutting the cause of climate change
adaptation = getting used to the effects
net zero = taking out as much carbon as we put in
Paris Agreement = the 2015 deal to limit warming
ice core = a tube of old ice that holds past air
orbital change = a slow change in the Earth’s path round the Sun
carbon footprint = the greenhouse gas that you cause`,`
What limit did the Paris Agreement aim for?|Well below 2 °C, and try for 1.5 °C|10 °C|5 °C|It is measured from before the age of factories.
What do ice cores tell us?|How much carbon dioxide was in the air long ago|Who lived there|The price of ice|Some ice is 800,000 years old.
Which natural things have changed the climate before?|Volcanoes, the Sun and the Earth’s orbit|Phones|Cows only|But they do not explain the fast change now.
Why is the Maldives at risk?|It is only a metre or two above the sea|It is in the Arctic|It has no fish|Building higher islands is one plan.
Who should do the most?|People argue: those who made the most gas, or those who make it now|Only children|Nobody|A good answer shows both views.`),
g('Fieldwork: the exam questions','What did you do? Why? Could you trust it?','clipboard',`
is primary data|a traffic count, a river depth, a survey of shoppers|You collected it yourself.
is secondary data|a census, an old map, a website|Somebody else collected it.`,`
hypothesis = an idea that you can test
random sampling = choosing places by chance
systematic sampling = choosing every tenth, or every 10 metres
stratified sampling = choosing a fair share of each group
risk assessment = a list of dangers and how to cut them
reliability = whether you would get the same again
conclusion = what your results tell you`,`
How do you measure how fast a river flows?|Time a float over 10 metres|Look at it|Weigh a stone|Do it three times and take a mean.
What is a good fieldwork question?|Does the river get wider downstream?|Are rivers nice?|What is water?|You can test it with a tape.
How could a survey be biased?|You asked only at 10 on a Monday morning|You asked everyone|You used a pen|Workers and pupils are not there then.
What is a good way to show how a river changes?|A line graph of width at each site|A pie chart of names|A poem|Distance goes along the bottom.
How do you make your results better?|More sites, more days, more repeats|A nicer cover|Fewer notes|That is what evaluate your methods asks for.`),
g('The issue paper: decide!','Read the booklet. Pick a side. Defend it.','thinking-face',`
is an economic point|new jobs, higher taxes for the town, the cost of a road|It is about money.
is a social point|better health, people losing their homes, more school places|It is about people.
is an environmental point|loss of habitat, cleaner air, noise for wildlife|It is about nature.`,`
sustainable = meeting needs now without harming the future
pre-release = a booklet that you get before the exam
option = one of the choices that you are given
conflict = when groups want different things
long-term = lasting for many years
opportunity cost = what you give up when you choose
viewpoint = how one person or group sees it`,`
Is there one right answer in a decision question?|No, you are marked on your reasons|Yes, option A|Yes, the cheapest|Choose the one that you can argue best.
What must you say about the options that you did not choose?|Why they are weaker|Nothing|They are silly|It makes your choice stronger.
Whose views should you think about?|All the groups in the booklet|Only yours|Only the mayor’s|Farmers, families, firms and wildlife.
What should you do with the booklet before the exam?|Look up every place and word in it|Lose it|Learn it in French|Guess the question that they may ask.
Which phrase helps to weigh things up?|In the short term... but in the long term|Obviously|I like|Time and place both change the answer.`),
g('Your world: a last tour','Five oceans, seven continents, one home.','globe-showing-asia-australia',`
is a mountain range|the Himalayas, the Andes, the Rockies|Plates pushed most of them up.
is a river|the Nile, the Amazon, the Yangtze|Great cities grew beside them.
is an ocean|the Pacific, the Atlantic, the Indian|There are five in all.`,`
Equator = the line at 0 degrees latitude
Prime Meridian = the line at 0 degrees longitude
Tropic of Cancer = the line at 23.5 degrees north
latitude = how far north or south you are
longitude = how far east or west you are
hemisphere = half of the Earth
time zone = an area that keeps the same time`,`
What is the highest mountain on Earth?|Mount Everest|K2|Mont Blanc|It is on the border of Nepal and China.
What is the biggest country by area?|Russia|China|Canada|It has 11 time zones.
Which country has the most people?|India|The USA|Russia|It passed China in 2023.
Which line passes through London?|The Prime Meridian|The Equator|The Tropic of Cancer|You can stand on it in Greenwich.
How many people are there on Earth?|Over 8 billion|About 1 billion|About 80 billion|It passed 8 billion in November 2022.`),
g('What can geography do for you?','It is the science of where, why and what next.','compass',`
is a job that uses geography|town planner, flood forecaster, map maker|They all ask where, and why there.
is a skill that geography gives you|reading data, seeing two sides, working in a team|You can use it in any job.`,`
GIS analyst = a person who works with maps on a computer
surveyor = a person who measures land
climatologist = a person who studies climate
conservation = looking after nature
urban planner = a person who decides how a city grows
humanitarian = a person who helps in a crisis
hydrologist = a person who studies water`,`
What does GIS do?|It lays data on top of a map|It gives you a tan|It digs holes|Your phone map is one.
Who uses geography after a quake?|Rescue teams with maps|Nobody|Only painters|Volunteers draw maps online to help them.
What might you study at A level?|Coasts, carbon, cities and power|Only capitals|Only rocks|You do your own project too.
What is the best way to be a good geographer?|Go outside and ask why|Stay in|Learn flags only|Look at a street, a hill or a river near you.
What is the most important question for your age?|How do we live well without wrecking the planet?|What is the capital of Peru?|How high is a hill?|Geography will not give one answer, but it helps you to choose.`),
gb('The whole year look back',1,38,'trophy','This is everything you learned in Year 11. Well done for getting here!')
];
COURSE[11].geography.days=1;
}
