/* YEAR 9 HISTORY AND GEOGRAPHY (ages 13 to 14). 39 weeks each, one lesson a week.
   History: 1900 to today, with two world wars, the Holocaust, the end of empire, the Cold War and civil rights.
   Geography: storms, rivers, ice, rainforests, deserts, development, cities, migration and the UK today.
   The line formats are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:h,back:hb}=KIT.weeks('history',9), {wk:g,back:gb}=KIT.weeks('geography',9);
COURSE[9]=COURSE[9]||{};
COURSE[9].history=[
/* ---- autumn term: 1900 to the 1920s ---- */
h('The world in 1900','New cars, old kings.','crown',`
was new around 1900|the aeroplane, the motor car, the cinema, the Labour Party|The Wright brothers flew in 1903.
was old by 1900|the steam train, the stagecoach, the penny post|They came from long before.`,`
Edwardian = from the time of King Edward VII, 1901 to 1910
empire = many lands ruled by one country
workhouse = where the very poor had to live and work
pension = money for people who are too old to work
suffragette = a woman who broke the law to win the vote
upper class = rich families with land and titles
strike = to stop work to get a better deal`,`
Who died in January 1901?|Queen Victoria|King George V|Winston Churchill|She had ruled for 63 years.
What sank in April 1912?|The Titanic|The Mary Rose|The Lusitania|It hit an iceberg.
Who paid for the first old age pensions?|The government|The King himself|The army|They began in 1909, for people over 70.
How much of the world was in the British Empire?|About a quarter|About half|A tenth|Most people in it had no vote.
Who led the suffragettes?|Emmeline Pankhurst|Florence Nightingale|Mary Seacole|Deeds, not words!`),
h('Why did war come?','MAIN: militarism, alliances, imperialism, nationalism.','military-helmet',`
was in the Triple Entente|Britain, France, Russia|They were friends by 1907.
was in the Triple Alliance|Germany, Austria-Hungary, Italy|Italy later changed sides.`,`
militarism = building up a big army and navy
alliance = a promise between countries to help each other
imperialism = taking over other lands
nationalism = believing your nation is best or should be free
arms race = each side tries to have more weapons
Kaiser = the ruler of Germany
Dreadnought = a new kind of huge battleship`,`
Which letters help you to recall the causes?|MAIN|WARS|HATE|Militarism, alliances, imperialism, nationalism.
Who was the Kaiser in 1914?|Wilhelm II|Otto von Bismarck|Franz Ferdinand|He was a grandson of Queen Victoria.
What did Britain and Germany race to build?|Battleships|Railways to the Moon|Castles|The first Dreadnought was built in 1906.
Why can alliances be dangerous?|One small war can pull in many countries|They cost nothing|They end trade|It is like falling dominoes.
Why was the area called the Balkans so tense?|Many groups there wanted to be free|It had no food|It was empty|Austria-Hungary and Russia both wanted power there.`),
h('1914: one shot','From Sarajevo to world war in five weeks.','collision',`
happened before war was declared|a murder in Sarajevo, a letter of demands to Serbia|It was the summer of 1914.
happened after war was declared|football on Christmas Day, trenches from the sea to Switzerland|It was the winter of 1914.`,`
archduke = a prince of Austria
heir = the person who is next to rule
assassin = a killer of a leader
ultimatum = do this, or else
neutral = not on any side
volunteer = someone who chooses to join
propaganda = messages made to change what you think`,`
Who was shot in Sarajevo on 28 June 1914?|Franz Ferdinand|Kaiser Wilhelm|King George V|His wife, Sophie, was killed too.
Who shot him?|Gavrilo Princip|Karl Marx|Benito Mussolini|He was 19.
Why did Britain join the war?|Germany marched into Belgium|Serbia asked first|France attacked us|Britain had promised to protect Belgium.
When did Britain declare war?|4 August 1914|11 November 1918|3 September 1939|Many thought it would be over by Christmas.
Whose face was on the “Your Country Needs You” poster?|Lord Kitchener|The King|Churchill|He points straight at you.`),
h('In the trenches','Mud, rats, boredom and fear.','umbrella-with-rain-drops',`
was a danger in the trenches|gas, snipers, shells, trench foot|Many died of disease, too.
helped men to cope|letters from home, tea, jokes, a hot meal|Small things mattered.`,`
trench = a long ditch where soldiers live and fight
no man’s land = the empty ground between two sides
parapet = the wall at the front of a trench
stalemate = when no side can win
shell shock = when war hurts the mind
trench foot = rotting feet from cold and wet
duckboard = a wooden path over the mud`,`
Why did trenches zigzag?|A blast could not travel far|To look nice|They dug in the dark|And enemies could not shoot along them.
Why was barbed wire used?|To slow down attackers|To hang up clothes|To send messages|It lay in thick coils.
What was going over the top?|Climbing out to attack|Being too loud|Flying|Men walked or ran into machine guns.
How long did most men stay in the front line at a time?|A few days|Four years|One hour|Then they moved back to rest.
What did soldiers use to stop gas?|Gas masks|Umbrellas|Blankets|The first ones were just wet cloth.`),
h('The Somme','A plan that went wrong.','military-medal',`
was used on the Western Front|machine guns, tanks, poison gas, shells|It was a war of machines.
was not used in the First World War|the atom bomb, the jet fighter|They came in the 1940s.`,`
artillery = big guns
offensive = a big attack
attrition = wearing the enemy down
casualty = a person killed, hurt or lost
Pals battalion = friends from one town who joined up together
general = a top army leader
interpretation = one view of what happened and why`,`
When did the Battle of the Somme begin?|1 July 1916|1 July 1914|11 November 1918|It went on until November.
How many British soldiers were hurt or killed on day one?|About 57,000|About 570|About 5 million|Over 19,000 of them died.
What was meant to cut the wire first?|A week of shelling|Horses|Rain|Much of the wire was still there.
Who led the British army then?|Douglas Haig|Winston Churchill|Lord Nelson|Some call him a butcher. Others say that he learned and won.
What was used for the first time on the Somme?|Tanks|Aeroplanes|Rifles|Many of them broke down.`),
h('Soldiers from the empire','They came from every land.','globe-showing-asia-australia',`
sent men to fight for Britain|India, Canada, Australia, Jamaica|Over 3 million came from the empire.
fought against Britain|Germany, Austria-Hungary, the Ottoman Empire|They were the Central Powers.`,`
ANZAC = the army of Australia and New Zealand
Sepoy = an Indian soldier in the British army
Ottoman Empire = the empire ruled from Turkey
Gurkha = a soldier from Nepal
campaign = a set of battles with one aim
front = a place where two armies meet
memorial = something built to remember people`,`
How many Indian soldiers and workers served?|Over 1 million|About 1,000|About 100|Over 70,000 of them died.
Who was Khudadad Khan?|The first Indian soldier to win the Victoria Cross|A film star|A king|It was in 1914.
Where did the ANZACs land in 1915?|Gallipoli, in Turkey|Paris|Dunkirk|ANZAC Day is on 25 April.
Who was Walter Tull?|One of the first Black officers in the British army|A German pilot|A poet|He had been a footballer for Spurs.
What did many hope for after helping Britain?|More rights and freedom|More war|New uniforms|Most were let down.`),
h('Women and work at war','Who will make the shells?','factory-worker',`
was a new job for many women|bus conductor, shell maker, police officer|The men were away.
was a job women did long before 1914|maid, nurse, dressmaker|A million and a half were servants.`,`
munitions = shells, bullets and bombs
rationing = giving everyone a fair, small share
conscription = making people join the army
conscientious objector = someone who will not fight because of what they believe
Zeppelin = a huge German airship
Land Army = women who worked on farms
home front = life at home in a war`,`
Why did shell makers’ skin go yellow?|From the chemicals|From the sun|From carrots|People called them canaries.
When did Britain start conscription?|1916|1914|1945|Too few men were joining by then.
What did Edith Cavell do?|Helped soldiers to escape from Belgium|Flew a plane|Led the navy|She was a nurse, and she was shot for it.
Who won the vote in 1918?|Women over 30 with some property, and men over 21|All women|Nobody|All women over 21 had to wait until 1928.
What often happened to women’s jobs after the war?|They went back to men|They paid double|They got easier|But ideas had begun to change.`),
h('How the war ended','The eleventh hour of the eleventh day.','peace-symbol',`
helped to end the war|the USA joining in, the blockade of Germany, German sailors rebelling|Germany was hungry and tired.
made the war last longer|trenches, machine guns, both sides being equally strong|It was easier to defend.`,`
armistice = an agreement to stop fighting
blockade = stopping ships from bringing goods
abdicate = give up the throne
U-boat = a German submarine
convoy = ships that travel together to be safe
Cenotaph = the war memorial in London
remembrance = thinking of those who died`,`
When did the fighting stop?|11 November 1918|28 June 1919|4 August 1914|At 11 in the morning.
Why did the USA join in 1917?|German U-boats sank its ships|It was bored|France attacked it|A secret telegram to Mexico made it angry too.
Which country left the war after a revolution?|Russia|Britain|Italy|It made peace with Germany in 1918.
About how many soldiers died in the war?|9 to 10 million|100,000|1 million|Millions of other people died as well.
Why do we wear red flowers in November?|They grew on the battlefields|Red is the King’s colour|They smell nice|John McCrae wrote a poem about them.`),
h('The Treaty of Versailles','A peace that made people angry.','handshake',`
was a part of the treaty|a small army for Germany, no air force, paying for the damage, losing land|Germany had to sign.
was not a part of the treaty|a gift of land to Germany, thanks to the Kaiser|Nobody was in the mood for that.`,`
treaty = a written deal between countries
reparations = money paid for war damage
war guilt = being told that you caused the war
League of Nations = a club of countries to keep the peace
diktat = something you are forced to accept
colony = a land ruled by another country
demilitarised = with no soldiers allowed`,`
Where was the treaty signed?|In the palace of Versailles, near Paris|In Berlin|In London|It was in the Hall of Mirrors, in June 1919.
Who were the Big Three?|Wilson, Clemenceau and Lloyd George|Hitler, Stalin and Churchill|Haig, Foch and Tull|The USA, France and Britain.
Who wanted to punish Germany the most?|Clemenceau|Wilson|Nobody|France had been wrecked by the war.
Why did the League of Nations struggle?|The USA never joined, and it had no army|It was too rich|It had too many soldiers|It was Wilson’s own idea, too!
How did many Germans feel about the treaty?|Angry and shamed|Pleased|They did not hear of it|Hitler used that anger later.`),
h('Ireland divided','One island, two states.','shamrock',`
wanted Ireland to rule itself|Nationalists, the Easter rebels, Sinn Féin|They wanted to leave the UK.
wanted to stay in the UK|Unionists, the Ulster Volunteers|Most were Protestants in the north.`,`
Home Rule = Ireland having its own parliament
republic = a country with no king or queen
partition = splitting a country in two
martyr = someone who dies for a cause
civil war = a war inside one country
Unionist = wants to stay in the United Kingdom
Dublin = the capital of the Republic of Ireland`,`
When was the Easter Rising?|1916|1845|1998|Rebels took over the Post Office in Dublin.
What changed many people’s minds after the Rising?|Britain shot the leaders|It rained|The King came|The rebels became heroes to many.
When was Ireland split in two?|1921|1801|1969|Six counties stayed in the UK.
What is the time from the late 1960s to 1998 called in Northern Ireland?|The Troubles|The Blitz|The Boom|More than 3,500 people were killed.
What helped to bring peace in 1998?|The Good Friday Agreement|The Magna Carta|The Easter Rising|Old enemies agreed to share power.`),
h('The Russian Revolution','Peace, land and bread.','old-key',`
was on the side of the Tsar|the secret police, rich landowners, the White Army|They had a lot to lose.
was on the side of the Bolsheviks|Lenin, Trotsky, the Red Army|They took power in October 1917.`,`
Tsar = the ruler of Russia
Bolshevik = a follower of Lenin
communism = a plan for sharing everything with no rich or poor
soviet = a council of workers and soldiers
peasant = a poor farm worker
revolution = a huge and fast change of power
Karl Marx = the thinker who wrote about workers and owners`,`
Who was the last Tsar?|Nicholas II|Peter the Great|Lenin|He gave up his throne in March 1917.
What was Lenin’s slogan?|Peace, land, bread|Keep calm and carry on|Deeds, not words|It was just what hungry people wanted.
Which monk did the Tsar’s wife trust?|Rasputin|Trotsky|Thomas Cromwell|She thought that he could heal her son.
What did Trotsky lead?|The Red Army|The White Army|The navy of Japan|The Reds won the civil war.
What was the new country called from 1922?|The USSR|The UN|The EU|It lasted until 1991.`),
h('Stalin’s Russia','Steel, fear and lies.','factory',`
was a part of life under Stalin|five-year plans, labour camps, faked photos, secret police|It was a country ruled by fear.
was not allowed under Stalin|free speech, a rival party|You could be sent away for a joke.`,`
dictator = a ruler with total power
five-year plan = targets for factories and farms
collective farm = farms joined into one for the state
Gulag = the Soviet prison camps
purge = getting rid of people you do not trust
censorship = cutting out what people may see or say
famine = when huge numbers of people have no food`,`
What does the name Stalin mean?|Man of steel|Man of peace|Little father|It was not his real name.
What happened in Ukraine in 1932 and 1933?|A famine that killed millions|A big party|A war with France|It is known as the Holodomor.
Who was killed in Mexico in 1940 on Stalin’s orders?|Trotsky|Lenin|Hitler|They had been rivals.
What did the five-year plans do?|Built industry fast at a huge human cost|Gave long holidays|Closed the mines|Workers were punished for missing targets.
How did Stalin change old photos?|He had people cut out of them|He added colour|He made them bigger|Historians have found the ones from before.`),
h('The Roaring Twenties','Jazz, cars and bootleg gin.','saxophone',`
was popular in the USA in the 1920s|jazz, the radio, silent films, the Model T Ford|Money was cheap to borrow.
was a dark side of 1920s America|the Ku Klux Klan, gangsters, very poor farms|Not everybody had fun.`,`
prohibition = a ban on alcohol
flapper = a young woman who broke the old rules
speakeasy = a secret bar
consumer = a person who buys things
mass production = making lots of the same thing fast
Harlem Renaissance = a burst of Black art and music in New York
hire purchase = buy now, pay bit by bit`,`
Who built cars on a moving line?|Henry Ford|Al Capone|Walt Disney|A Model T took only about 90 minutes.
When was prohibition in the USA?|1920 to 1933|1820 to 1833|1939 to 1945|People still drank, and gangs got rich.
Who was Al Capone?|A gangster in Chicago|A president|A jazz singer|He was jailed for not paying his tax.
What did the talkies change?|Films now had sound|Phones were free|Radio ended|The Jazz Singer came out in 1927.
Which fever ruled the stock market?|Buying shares with borrowed money|Selling gold|Saving coins|It could not last.`),
hb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: 1929 to 1948 ---- */
h('The Great Depression','Boom, then crash.','chart-decreasing',`
was caused by the Crash|banks closing, queues for soup, homes made of scrap|It was hard all over the world.
helped to end it|the New Deal, building dams, spending on weapons|Governments made jobs.`,`
Wall Street = where shares are bought and sold in New York
share = a small piece of a company
unemployment = having no paid work
New Deal = Roosevelt’s plan to make jobs
Dust Bowl = farms that turned to dust in the 1930s
means test = checking how poor you are before giving help
inflation = when prices go up`,`
When was the Wall Street Crash?|October 1929|July 1914|May 1945|Shares lost billions in days.
How many workers in the USA had no job by 1933?|About 1 in 4|About 1 in 100|All of them|Britain and Germany were hit too.
Who was the president behind the New Deal?|Franklin D. Roosevelt|Herbert Hoover|Abraham Lincoln|He said that we had nothing to fear but fear itself.
What was the Jarrow March of 1936?|Out-of-work men walked to London|A parade for a king|A race|They walked nearly 300 miles.
Why did the USA matter so much to Germany?|It had lent Germany money|It sold it soup|It was next door|When it wanted the money back, Germany fell.`),
h('How Hitler took power','He used votes, then he ended them.','warning',`
helped Hitler to win votes|six million out of work, anger at Versailles, fear of communists, clever posters|People wanted someone to fix it all.
helped Hitler to end democracy|a fire at the Reichstag, the Enabling Act, the death of Hindenburg|By August 1934 he was Führer.`,`
Weimar Republic = Germany’s democracy after 1919
Führer = leader in German
chancellor = Germany’s prime minister
hyperinflation = when prices go mad and money is worth nothing
fascism = harsh rule by a strong leader who puts the nation first
scapegoat = someone blamed for what is not their fault
Reichstag = the German parliament`,`
When did Hitler become chancellor?|January 1933|January 1923|January 1943|Hindenburg gave him the job.
What did he try in Munich in 1923?|To seize power by force|To paint a wall|To win a race|He went to jail and wrote a book there.
How much did a loaf cost in Berlin in late 1923?|Billions of marks|One mark|Ten marks|People pushed money in wheelbarrows.
What did the Enabling Act let Hitler do?|Make laws without parliament|Leave Germany|Hold more votes|It was the end of democracy.
Who was Hitler’s chief of propaganda?|Joseph Goebbels|Heinrich Himmler|Rudolf Hess|He ran the radio, films and newspapers.`),
h('Life in Nazi Germany','A whole country told what to think.','eyes',`
was used to control people|the Gestapo, the Hitler Youth, book burning, one cheap radio station|Neighbours told on neighbours.
stood up to the Nazis|the White Rose, the Edelweiss Pirates, some brave churchmen|Many paid with their lives.`,`
Gestapo = the Nazi secret police
SS = Hitler’s black-shirted elite guard
indoctrinate = teach people to believe without asking
Hitler Youth = a club that trained boys for war
rally = a huge meeting to show power
persecute = treat a group cruelly again and again
Aryan = the Nazis’ false idea of a master race`,`
What did the Nuremberg Laws of 1935 do?|Took rights away from Jewish people|Gave all people the vote|Banned cars|Jews could no longer be citizens.
What happened on 9 November 1938, or Kristallnacht?|Jewish shops, homes and synagogues were smashed|A new park opened|War ended|About 30,000 Jewish men were arrested.
Who was Sophie Scholl?|A student killed for giving out leaflets|A Nazi teacher|A pilot|She was in the White Rose group.
Who won four gold medals at the Berlin Olympics?|Jesse Owens|Usain Bolt|Mo Farah|A Black American beat the Nazi myth in 1936.
What did the Nazis want most women to do?|Stay at home and have many children|Run the army|Be judges|They gave medals to mothers.`),
h('The road to war again','Give in, or stand up?','umbrella',`
was a step towards war|taking Austria, taking the Czech lands, a deal with Stalin, attacking Poland|Each one came faster than the last.
was meant to keep the peace|the Munich deal, the League of Nations|Neither worked.`,`
appeasement = giving in to keep the peace
Anschluss = the joining of Austria to Germany
Sudetenland = the part of Czechoslovakia Hitler wanted first
pact = a deal between countries
invade = go into a country by force
rearm = build up weapons again
Axis = Germany, Italy and Japan`,`
Who said “Peace for our time” in 1938?|Neville Chamberlain|Winston Churchill|Hitler|He had just come back from Munich.
Why did many people like appeasement?|They dreaded another war|They loved Hitler|It was cheap to fly|1918 was only twenty years before.
When did Britain declare war on Germany?|3 September 1939|7 December 1941|4 August 1914|Two days after Poland was attacked.
What did Hitler and Stalin sign in August 1939?|A pact not to fight|A trade deal for cars|A peace with Britain|They secretly planned to split Poland.
Which war in Spain gave Hitler practice?|The Spanish Civil War|The Armada|The Peninsular War|His planes bombed the town of Guernica.`),
h('Dunkirk and the Battle of Britain','Never was so much owed by so many to so few.','airplane',`
helped the RAF to win|radar, fast factories, pilots from Poland, the Spitfire|It was the summer of 1940.
hurt the German air force|flying too far from home, short fuel, bad spying|Their fighters had only minutes over London.`,`
Blitzkrieg = lightning war
evacuate = move people out of danger
radar = finding planes with radio waves
RAF = the Royal Air Force
Luftwaffe = the German air force
occupy = take over and rule by force
Resistance = people who fought the Nazis in secret`,`
How many soldiers were saved at Dunkirk?|About 338,000|About 3,000|About 33|It took nine days, with ships big and small.
Who became prime minister in May 1940?|Winston Churchill|Neville Chamberlain|Clement Attlee|He promised blood, toil, tears and sweat.
When did France fall to Germany?|June 1940|June 1944|June 1914|It took only six weeks.
Which plane shot down the most Germans in the battle?|The Hurricane|The Lancaster|The Concorde|The Spitfire was more famous.
Which non-British group was the largest among the pilots?|The Poles|The Swiss|The Danes|Their 303 Squadron was one of the best.`),
h('The Blitz','Night after night, for 57 nights.','night-with-stars',`
helped to keep people safe|Tube stations, blackout curtains, sirens, steel shelters in the garden|Even a match could be seen from above.
helped to feed people|ration books, digging up lawns, dried egg|Dig for Victory!`,`
Blitz = the bombing of British cities
evacuee = a child sent away from the bombs
blackout = no lights at night
ration book = the coupons you need to buy food
air raid warden = checks the blackout and helps after bombs
gas mask = keeps poison gas out
morale = how hopeful people feel`,`
When did the London Blitz begin?|7 September 1940|1 July 1916|6 June 1944|It went on until May 1941.
Which city lost its cathedral in November 1940?|Coventry|York|Bath|The ruins still stand beside the new one.
When did rationing end in Britain?|1954|1945|1940|It went on nine years after the war!
How many people in Britain were killed by bombs in the Blitz?|About 40,000|About 400|About 4 million|Over a million homes were damaged in London.
Was everyone cheerful in the Blitz?|No, there was fear, and there was looting|Yes, always|Only on Sundays|Propaganda told only the brave stories.`),
h('A war of the whole world','From snow to jungle.','globe-with-meridians',`
was on the side of the Allies|Britain, the USSR, the USA, China|They were not all friends for long.
was on the side of the Axis|Germany, Italy, Japan|They fought on three continents.`,`
Allies = Britain, the USSR, the USA and their friends
siege = surrounding a city until it gives up
Pearl Harbor = the US base that Japan bombed
code-breaker = someone who reads secret messages
Enigma = a German coding machine
prisoner of war = a soldier who has been caught
turning point = when things start to change`,`
When did Germany invade the USSR?|June 1941|June 1914|June 1945|It was the biggest invasion in history.
Which city was the turning point in the USSR?|Stalingrad|Paris|Rome|The Germans there gave up in February 1943.
When was Pearl Harbor bombed?|7 December 1941|4 July 1776|1 September 1939|It brought the USA into the war.
Where did Alan Turing break codes?|Bletchley Park|Buckingham Palace|Hyde Park|His work saved many lives.
How many Indian soldiers served in the Second World War?|About 2.5 million|About 2,500|None|It was the largest volunteer army ever.`),
h('D-Day to victory','The longest day.','passenger-ship',`
is linked to D-Day|Utah Beach, gliders, floating harbours, fake tanks to fool the enemy|It took place in Normandy.
is linked to the very end|Hitler’s death in a bunker, street parties, the fall of Berlin|It was the spring of 1945.`,`
D-Day = the landings in France on 6 June 1944
Normandy = the part of France where they landed
bunker = a room deep underground
liberate = set free
surrender = give up
VE Day = victory in Europe, 8 May 1945
VJ Day = victory over Japan, 15 August 1945`,`
How many soldiers landed on D-Day?|About 156,000|About 1,560|About 15 million|They came by sea and by air.
Which two beaches did the Americans take?|Omaha and Utah|Gold and Sword|Juno and Gold|Omaha was the bloodiest.
Which Canadian beach had a girl’s name?|Juno|Utah|Sword|Gold and Sword were British.
Who took Berlin?|The Soviet Red Army|The British|The French|About 27 million Soviet people died in the war.
How many people died in the war in all?|60 to 80 million|1 million|6,000|More than half were not soldiers.`),
h('The Holocaust','Six million people. Each one had a name.','candle',`
came first, before the killing began|laws against Jews, yellow stars, being forced into ghettos|It happened step by step.
helped people to live or to be remembered|hiding a family, the Kindertransport, secret diaries, the Warsaw ghetto uprising|There was courage, too.`,`
Holocaust = the Nazi murder of six million Jewish people
Shoah = the Hebrew name, which means catastrophe
genocide = trying to destroy a whole people
antisemitism = hatred of Jewish people
ghetto = a walled part of a city where Jews were locked in
survivor = someone who lived through it
bystander = someone who sees and does nothing`,`
How many Jewish children were murdered?|About 1.5 million|About 1,500|About 150|Whole families were lost.
Which was the largest death camp?|Auschwitz-Birkenau|Colditz|Versailles|It is in Poland. It was freed on 27 January 1945.
Who else did the Nazis murder?|Roma, disabled people, gay men and many more|Only soldiers|Nobody|They wanted to control who could live.
What was the Kindertransport?|Trains that brought about 10,000 children to Britain|A school bus|A toy train|Most of them never saw their parents again.
Why do we learn about it?|So that it can never happen again|It is on TV|To blame one country for ever|Holocaust Memorial Day is on 27 January.`),
h('The atom bomb','Was it right?','radioactive',`
is an argument made for the bomb|it ended the war fast, an invasion could have cost more lives|Many leaders said so at the time.
is an argument made against the bomb|it killed children and old people, Japan was close to giving up, radiation went on killing|Many people still say so.`,`
Hiroshima = the first city hit by an atom bomb
Nagasaki = the second city hit by an atom bomb
Manhattan Project = the secret plan to build the bomb
radiation sickness = illness from nuclear rays
civilian = a person who is not a soldier
nuclear = using the power inside atoms
kamikaze = a pilot who crashes on purpose`,`
When was Hiroshima bombed?|6 August 1945|6 June 1944|8 May 1945|Nagasaki was hit three days later.
Who gave the order?|President Truman|President Lincoln|Churchill|Roosevelt had died that April.
How many died in Hiroshima by the end of 1945?|About 140,000|About 140|About 14 million|The exact number is not known.
Who led the science team?|Robert Oppenheimer|Alan Turing|Marie Curie|Later he feared what he had made.
What do paper cranes stand for?|Peace, after a girl called Sadako|Birds of war|Good luck in tests|She became ill from the radiation and died at 12.`),
h('Never again?','New rules for the world.','dove',`
is a human right|a fair trial, going to school, free speech, being safe from torture|They belong to everyone.
is not a human right|a free car, a win every time|You may want them, but that is not the same.`,`
United Nations = a club of nearly all countries, set up in 1945
human rights = what every person should have
war crime = breaking the rules of war
trial = when a court decides if someone is guilty
veto = the power to say no and stop it
refugee = a person who has fled from danger
Geneva Conventions = rules to protect people in war`,`
Where were top Nazis put on trial?|Nuremberg|Rome|New York|It began in November 1945.
Why was “I was just following orders” not accepted?|You still choose what you do|It was a lie|It was in German|The judges turned it down.
When was the Universal Declaration of Human Rights made?|1948|1918|1215|Eleanor Roosevelt led the team.
How many countries can veto in the Security Council?|5|1|50|China, France, Russia, the UK and the USA.
Who invented the word genocide?|Raphael Lemkin|Karl Marx|Winston Churchill|He was a Jewish lawyer from Poland.`),
hb('Spring look back',15,25,'tulip'),
/* ---- summer term: 1945 to today ---- */
h('The birth of the NHS','From the cradle to the grave.','hospital',`
came from the 1945 government|the NHS, more council houses, help for people out of work|Labour won by a landslide.
was there before 1945|state pensions, free primary schools, the Red Cross|Some help was already there.`,`
welfare state = the government looks after people in need
NHS = the National Health Service
Beveridge Report = the 1942 plan to beat five giants
nationalise = put under government control
council house = a home rented from the local council
free at the point of use = you do not pay when you are treated
landslide = a huge election win`,`
When did the NHS begin?|5 July 1948|11 November 1918|1 January 2000|The first patient was Sylvia Beckingham, aged 13.
Who set up the NHS?|Aneurin Bevan|Winston Churchill|Florence Nightingale|He was a miner’s son from Wales.
What were Beveridge’s five giants?|Want, disease, ignorance, squalor, idleness|War, wind, water, wood, wool|Hunger, thirst, fear, noise, dark|He wanted to beat them all.
Who was prime minister then?|Clement Attlee|Neville Chamberlain|Margaret Thatcher|He beat Churchill in 1945.
How did people pay for a doctor before?|Out of their own pocket, or with insurance|With stamps|It was always free|Many poor people just stayed ill.`),
h('Windrush','You called, and we came.','passenger-ship',`
was a job many did when they came|nurse, bus driver, factory worker, train guard|Britain needed workers badly.
was a problem many met|signs that said no, damp rooms, name-calling, low pay|Some people were kind. Many were not.`,`
Empire Windrush = the ship that came from Jamaica in 1948
migrant = a person who moves to live in a new place
Commonwealth = countries that were once in the British Empire
colour bar = keeping people out because of their skin
boycott = refusing to use something as a protest
Notting Hill Carnival = a street party with Caribbean roots
deport = force someone to leave a country`,`
When did the Windrush dock at Tilbury?|22 June 1948|6 June 1944|4 July 1976|There were hundreds of people from the Caribbean on board.
Were the people on it British citizens?|Yes|No|Only the captain|Their passports said so.
What was the Bristol Bus Boycott of 1963 about?|A bus firm that would not hire Black or Asian crew|High fares|Cold buses|They won! It helped to change the law.
Who was Claudia Jones?|She ran a newspaper and started a Caribbean carnival|A ship’s captain|A nurse in 1850|She is called the mother of Notting Hill Carnival.
What was the Windrush scandal of 2018?|People who had lived here for years were treated as illegal|A ship sank|A song was banned|Some lost homes and jobs. The government said sorry.`),
h('India and Pakistan, 1947','Free at midnight, torn in two.','peacock',`
wanted Indian freedom|Gandhi, Nehru, Jinnah, Sarojini Naidu|They did not agree on how.
belonged to British rule|the Viceroy, the salt tax, the soldiers at Amritsar in 1919|People wanted an end to this.`,`
independence = ruling yourselves
partition = splitting one land into two
non-violence = protest with no fighting
Salt March = Gandhi’s walk to the sea in 1930
Viceroy = the man who ruled India for the King
Quit India = the call for Britain to leave in 1942
border = the line between two countries`,`
When did India become free?|15 August 1947|4 July 1776|8 May 1945|Pakistan was made the day before.
Who drew the new border in five weeks?|Cyril Radcliffe|Gandhi|Lord Nelson|He had never been to India before.
How many people had to move?|About 15 million|About 15,000|About 150|Up to a million, or maybe more, were killed.
Who was the first prime minister of India?|Jawaharlal Nehru|Mahatma Gandhi|Muhammad Ali Jinnah|Jinnah led Pakistan.
What did East Pakistan become in 1971?|Bangladesh|Sri Lanka|Nepal|It won its freedom after a war.`),
h('The end of empire','The wind of change.','globe-showing-europe-africa',`
became free from Britain|Ghana, Kenya, Jamaica, Nigeria|Most did so between 1957 and 1965.
became free from France|Algeria, Sénégal, Vietnam|Algeria had to fight for eight years.`,`
decolonisation = when empires give up their colonies
Mau Mau = Kenyans who fought British rule
detention camp = where people are locked up with no trial
wind of change = a famous speech about African freedom
Suez Crisis = the 1956 row over a canal in Egypt
Commonwealth = a club of mostly former British lands
self-rule = running your own country`,`
Which was the first Black African colony of Britain to be free?|Ghana|Kenya|Nigeria|It was in 1957, and Kwame Nkrumah led it.
What did Britain pay Kenyans in 2013 for?|Torture in the 1950s|Tea|A stadium|It was for over 5,000 survivors.
What did the Suez Crisis show?|Britain was no longer a superpower|Britain was stronger than ever|Egypt had no canal|The USA made Britain pull out.
Who was Kenya’s first leader?|Jomo Kenyatta|Nelson Mandela|Kwame Nkrumah|He had been jailed by the British.
Which was given back to China in 1997?|Hong Kong|Singapore|India|Britain had held it for over 150 years.`),
h('The Cold War','Two giants, one button.','snowflake',`
was on the side of the USA|NATO, West Germany, Britain|They were capitalist countries.
was on the side of the USSR|the Warsaw Pact, East Germany, Cuba|They were communist countries.`,`
Cold War = rivals who threaten but do not fight each other directly
capitalism = private firms make and sell for profit
superpower = a country with huge power
Iron Curtain = the line that split Europe in two
NATO = the army club of the USA and its friends
Marshall Plan = US money to rebuild Europe
deterrence = stopping a war by being too scary to attack`,`
Who made the phrase Iron Curtain famous?|Winston Churchill|Stalin|Elvis Presley|He used it in a speech in 1946.
What did the Allies do when Stalin cut off Berlin in 1948?|Flew in food for almost a year|Went to war|Gave up the city|At times a plane landed every minute or so.
What does MAD stand for?|Mutually assured destruction|Make a deal|Men and danger|If one fires, both die.
Which war from 1950 to 1953 split a country?|The Korean War|The Boer War|The Crimean War|North and South are still apart.
How did they fight without fighting each other?|Spies, space, and wars in other lands|Chess only|They did not compete|These are called proxy wars.`),
h('A wall and thirteen days','How close can you get?','brick',`
is about the Berlin Wall|barbed wire in one night, watchtowers, families split apart|It went up in August 1961.
is about the Cuban Missile Crisis|spy plane photos, a ring of ships, Kennedy and Khrushchev|It was in October 1962.`,`
Berlin Wall = the barrier that split a city for 28 years
missile = a rocket that carries a bomb
crisis = a time of great danger
quarantine = Kennedy’s name for his ring of ships
hotline = a direct link between two leaders
defect = leave your country for the other side
espionage = spying`,`
Why did East Germany build the wall?|To stop its people from leaving|To keep out rain|For art|About 3 million had already left.
Where did the USSR put missiles in 1962?|Cuba|Canada|France|That is only about 90 miles from Florida.
How did the crisis end?|The missiles left Cuba, and the USA made promises|With a war|Nobody knows|The USA secretly took its own out of Turkey.
Who was the US president then?|John F. Kennedy|Richard Nixon|Harry Truman|He was shot the next year, in Dallas.
What did both sides set up after that?|A hotline between them|A new wall|A football match|They had seen how close it was.`),
h('Civil rights in the USA','I have a dream.','raised-fist',`
was a peaceful protest|the Montgomery bus boycott, sit-ins at lunch counters, the March on Washington|They broke unfair rules calmly.
was used to stop protesters|fire hoses, police dogs, burning crosses|TV showed it to the world.`,`
segregation = keeping races apart by law
Jim Crow = the unfair laws in the southern states
civil rights = the rights of every citizen
sit-in = sitting down and not leaving as a protest
Black Power = being proud, strong and in control
integrate = bring together
lynching = murder by a mob`,`
What did Rosa Parks refuse to do in 1955?|Give up her seat on a bus|Pay her fare|Leave a shop|People then stayed off the buses for 381 days.
Who gave the “I have a dream” speech?|Martin Luther King|Malcolm X|Barack Obama|It was on 28 August 1963.
What did the Brown case of 1954 decide?|Separate schools are not equal|Schools should close|Brown is a colour|Nine Black pupils had to be guarded at Little Rock.
What did the Civil Rights Act of 1964 do?|Banned segregation in public places|Ended slavery|Gave land to all|The Voting Rights Act came in 1965.
Who said “by any means necessary”?|Malcolm X|Martin Luther King|Rosa Parks|He was shot in 1965.`),
h('Apartheid in South Africa','A long walk to freedom.','key',`
was a rule of apartheid|separate beaches, pass books for Black people, no mixed marriages|It was the law from 1948.
helped to end apartheid|sports bans, strikes, songs, people refusing to buy South African fruit|The world joined in.`,`
apartheid = keeping races apart by law in South Africa
ANC = the party of Nelson Mandela
pass book = the papers Black people had to carry
township = where Black people were made to live
Robben Island = the prison where Mandela spent 18 years
sanctions = refusing to trade with a country
reconciliation = making peace after great wrongs`,`
How long was Nelson Mandela in prison?|27 years|7 years|2 years|He walked free on 11 February 1990.
What happened at Sharpeville in 1960?|Police shot 69 protesters|A treaty was signed|A mine opened|Most were shot in the back.
Why did pupils protest in Soweto in 1976?|They were forced to learn in Afrikaans|They wanted more maths|The food was cold|Police shot at them. Hundreds died.
When could everyone vote at last?|1994|1948|2010|Mandela became president.
What did the Truth and Reconciliation Commission do?|Let people tell what had happened|Built roads|Ran the police|Desmond Tutu led it.`),
h('Vietnam and the Sixties','The times, they are a-changing.','peace-symbol',`
is a sign of the Sixties|the Beatles, miniskirts, Moon rockets, student marches|Young people had money and a voice.
came later than the Sixties|the World Wide Web, the smartphone, the fall of the Berlin Wall|You would have to wait.`,`
guerrilla = a fighter who hides and attacks by surprise
napalm = a burning jelly dropped from planes
draft = being made to join the army
hippy = a young person for peace and love
Viet Cong = fighters for communism in South Vietnam
teenager = a word that became popular in the 1950s
protest song = music that calls for change`,`
Why did the USA fight in Vietnam?|To stop communism from spreading|For its gold|To win back a colony|They feared that lands would fall like dominoes.
Who won the Vietnam War?|North Vietnam|The USA|Britain|The south fell in April 1975.
Why did many Americans turn against the war?|They saw it on TV|It was too short|Nobody was hurt|A photo of a burned girl shocked the world.
When did people first walk on the Moon?|20 July 1969|4 October 1957|1 January 1960|Neil Armstrong went first.
Who was the first person in space?|Yuri Gagarin|Neil Armstrong|Laika|He was from the USSR, and it was in 1961.`),
h('Britain in the 70s and 80s','Strikes, punk and the Iron Lady.','flashlight',`
is linked to Margaret Thatcher|selling council houses, the Falklands War, fighting the miners’ union|She won three elections.
is linked to the 1970s|the three-day week, power cuts, joining the European club in 1973|Bring candles.`,`
trade union = workers who join up to get a fair deal
privatise = sell to private owners
picket line = strikers who stand at the gate
Falklands = islands Britain and Argentina fought over in 1982
inflation = rising prices
Race Relations Act = a law against unfair treatment by race
deindustrialisation = when factories and mines close`,`
Who was the first woman to be UK prime minister?|Margaret Thatcher|Theresa May|Liz Truss|She was in power from 1979 to 1990.
How long did the miners’ strike last?|About a year|A week|Ten years|It was from 1984 to 1985.
What did the Ford workers in Dagenham win?|A step towards equal pay for women|A free car|A song|The Equal Pay Act came in 1970.
What was Section 28?|A law that stopped schools from talking about gay people|A road|A tax|It ended in 2003 in England and Wales, and in 2000 in Scotland.
What was the poll tax?|A tax with almost the same bill for rich and poor|A tax on voting|A tax on flags|Huge protests helped to end it.`),
h('From the Wall to 9/11','A new world, with new fears.','hammer',`
happened in 1989|the fall of the Berlin Wall, protests in Tiananmen Square, the invention of the Web|What a year!
happened after 2000|the 9/11 attacks, the war in Iraq, the first iPhone|You may know people who remember.`,`
glasnost = openness in the USSR under Gorbachev
World Wide Web = the pages that run on the internet
terrorism = using fear and violence for a cause
9/11 = attacks on the USA on 11 September 2001
Brexit = the UK leaving the European Union
globalisation = the world getting more joined up
devolution = giving power to Scotland, Wales and Northern Ireland`,`
When did the Berlin Wall open?|9 November 1989|11 September 2001|6 June 1944|People danced on top of it.
Who invented the World Wide Web?|Tim Berners-Lee|Bill Gates|Alan Turing|He gave it away for free.
When did the USSR come to an end?|December 1991|December 1941|December 2001|It broke into 15 countries.
What happened in Rwanda in 1994?|A genocide that killed about 800,000 people|A World Cup|A gold rush|The world was too slow to act.
When did the UK leave the EU?|31 January 2020|23 June 2016|1 January 1973|The vote was in 2016.`),
h('Be the historian','Who made it? When? Why?','magnifying-glass-tilted-left',`
is a primary source|a soldier’s letter, a 1940 poster, a photo from the day, a ration book|It was made at the time.
is a secondary source|a textbook, a film made last year, a modern history website|It was made later.`,`
provenance = who made a source, when and why
bias = leaning to one side
reliable = you can trust it
cause = why something happened
consequence = what happened because of it
significance = how much it matters, and to whom
chronology = putting things in time order`,`
Is a biased source useless?|No, it shows what someone wanted us to think|Yes|Only if it is old|Ask why it is biased.
Which came first?|The Treaty of Versailles|The NHS|The Berlin Wall|1919, 1948 and 1961.
Which came last?|Apartheid ends|D-Day|The Russian Revolution|1994, 1944 and 1917.
Why do historians disagree?|They ask different things and use different sources|One is lying|They cannot read|New finds change the story.
What is the best answer to why the war began?|Many causes, linked together|One man did it|Bad luck|Say which mattered most, and prove it.`),
hb('The whole year look back',1,38,'trophy','This is everything you learned in Year 9. Well done for getting here!')
];
COURSE[9].history.days=1;

COURSE[9].geography=[
/* ---- autumn term: maps, storms, rivers, ice and living worlds ---- */
g('Maps like a pro','Along the corridor, then up the stairs.','world-map',`
is found on an OS map|contour lines, grid squares, a church symbol, footpaths|They show the land from above.
is found on a satellite photo and not on an OS map|clouds, parked cars, crops of many colours|A photo shows one moment.`,`
contour line = joins places of the same height
grid reference = numbers that tell you where a place is
relief = the shape and height of the land
scale = how a map shrinks real life
cross-section = a side view of the land
bearing = a direction in degrees from north
choropleth map = a map shaded darker for more`,`
On a 1:25,000 map, what is 4 cm in real life?|1 km|4 km|100 m|4 × 25,000 cm = 1 km.
On a 1:50,000 map, what is 2 cm in real life?|1 km|2 km|50 km|2 × 50,000 cm = 1 km.
What do contour lines close together show?|A steep slope|A flat field|A lake|Far apart means gentle.
What does a six-figure grid reference find?|A spot 100 m across|A whole city|One tree|A four-figure one finds a 1 km square.
What is a line of latitude?|A line that goes round, side to side|A line from pole to pole|A river|The Equator is at 0°.`),
g('How a tropical storm is born','Warm sea, spinning air.','cyclone',`
is needed for a tropical storm|sea at 27 °C or more, damp rising air, the spin of the Earth|It can only start over the ocean.
makes a tropical storm weaker|moving over land, cool water|It has lost its fuel.`,`
hurricane = a tropical storm in the Atlantic
typhoon = a tropical storm in the west Pacific
cyclone = a tropical storm in the Indian Ocean
eye = the calm middle of the storm
eye wall = the ring with the strongest wind
storm surge = a rise in the sea pushed by wind
Saffir-Simpson scale = rates hurricanes from 1 to 5`,`
What is it like in the eye of the storm?|Calm, with little wind|The windiest part|Full of snow|Do not go out. The other half is coming.
Why do tropical storms not form on the Equator?|The Earth’s spin has too little effect there|It is too hot|There is no sea|They need at least about 5° north or south.
Which is the strongest hurricane?|Category 5|Category 1|Category 3|Its wind is over 157 miles an hour.
Which kills the most people?|The storm surge and floods|The thunder|The wind chill|Water is the great danger.
How might climate change affect these storms?|More of the very strong ones|None at all|They will go to the Moon|Warmer sea means more energy.`),
g('Typhoon Haiyan','The Philippines, November 2013.','umbrella-with-rain-drops',`
was an immediate response|flying in food and water, finding the lost, setting up tents|In the first days.
was a long-term response|building stronger homes, planting mangroves, new storm shelters|Over months and years.`,`
primary effect = harm done by the storm itself
secondary effect = harm that comes later because of it
response = what people do about it
evacuation = moving people to a safe place
aid = help sent to people in need
mangrove = trees that grow in salty water and calm the waves
forecast = saying what the weather will do`,`
About how many people died in Haiyan?|Over 6,000|About 6|Over 6 million|About 4 million had to leave their homes.
How high was the storm surge at Tacloban?|About 5 metres|About 5 cm|About 50 metres|Many people did not know what storm surge meant.
Which one is a secondary effect?|Disease from dirty water|A roof blown off|A tree blown down|It comes later.
How do mangroves help?|They take power from the waves|They stop the rain|They make wind|Some had been cut down.
How does planning save lives?|Warnings, drills and shelters|Bigger windows|Fewer maps|Bangladesh has cut its deaths a lot like this.`),
g('Wild weather in the UK','Where five kinds of air meet.','cloud-with-lightning-and-rain',`
is extreme weather in the UK|the 40 °C day in 2022, the Beast from the East, Storm Arwen, the Somerset floods|It is getting more common.
is not found in the UK|a hurricane off a 28 °C sea, a sandstorm in the Sahara|Our seas are too cold.`,`
air mass = a huge block of air that is all alike
depression = low pressure that brings wind and rain
anticyclone = high pressure that brings calm, clear skies
front = where warm air meets cold air
drought = a long time with too little rain
prevailing wind = the wind that blows most often
flash flood = water that rises in minutes`,`
What was the UK’s first day over 40 °C?|19 July 2022|1 January 2000|19 July 1922|It was 40.3 °C at Coningsby.
Which way does our most common wind come from?|The south-west|The north-east|The east|It brings mild, wet air from the Atlantic.
What does high pressure bring in winter?|Cold, clear, frosty days|Heavy rain|Hurricanes|In summer it brings heat.
Which side of the UK is wetter?|The west|The east|They are the same|Hills make the air rise and drop its rain.
What do we call dry land behind the hills?|A rain shadow|A sun trap|A flood plain|The rain has already fallen.`),
g('River shapes','From a trickle to the sea.','water-wave',`
is found in the upper course|V-shaped valleys, waterfalls, gorges, interlocking spurs|The river cuts down.
is found in the lower course|deltas, levees, wide flood plains|The river drops its load.`,`
source = where a river starts
mouth = where a river meets the sea
meander = a bend in a river
oxbow lake = a cut-off bend
abrasion = rocks in the water scraping the bed
deposition = when a river drops what it carries
tributary = a small river that joins a big one`,`
Where does the water in a meander go fastest?|On the outside of the bend|On the inside|In the mud|So it cuts a river cliff there.
What is left when a waterfall wears back?|A gorge|A delta|A beach|High Force on the Tees has one.
What makes a waterfall?|Hard rock on top of soft rock|Sand on sand|A strong wind|The soft rock is worn away beneath.
What does attrition do to stones?|Makes them small and round|Makes them bigger|Makes them sharp|They knock each other.
What happens to a river’s size as it goes downstream?|It gets wider and deeper|It gets thinner|It stays the same|Tributaries add more water.`),
g('When rivers flood','Fast runoff, high peak.','house',`
makes a flood more likely|concrete, steep land, soaked soil, cut-down trees|The rain runs straight into the river.
makes a flood less likely|woodland, sandy soil, a flood plain left empty|The water soaks in or waits.`,`
hydrograph = a graph of a river after rain
discharge = how much water goes past each second
lag time = the wait between most rain and most river
hard engineering = walls, dams and concrete
soft engineering = working with nature
flood plain = the flat land by a river that floods
embankment = a raised bank`,`
What does a short lag time mean?|The river rises fast|The river is short|There is no risk|Towns have short lag times.
What is flood plain zoning?|Not building homes where it floods|Colouring a map|Digging a canal|Put playing fields there.
Which is hard engineering?|A dam|Planting trees|A flood warning|It costs a lot and changes the river.
How do beavers help?|Their dams slow the water|They drink it|They dig canals to the sea|They are back in parts of the UK.
What is a problem with making a river straight?|It can flood people further down|It is too pretty|Fish love it|The water gets there faster.`),
g('Ice on the move','It carves like a giant file.','ice',`
is a way ice wears rock away|plucking, abrasion, freeze-thaw|It takes thousands of years.
is left behind by ice|moraine, erratics, drumlins|The ice melted, and dropped its load.`,`
glacier = a slow river of ice
ice age = a very cold time when ice spread
plucking = ice freezes to rock and pulls it off
abrasion = rocks in the ice scraping like sandpaper
moraine = rocks dropped by ice
erratic = a rock carried far from home by ice
interglacial = a warm time between cold ones`,`
How long ago did ice last cover much of Britain?|About 20,000 years ago|About 200 years ago|About 65 million years ago|It reached as far as the Midlands and Wales.
How does a glacier move?|It slides and bends downhill|It is pushed by wind|It floats|Meltwater helps it to slip.
What makes a glacier shrink?|It melts more than it gains|Too much snow|Bears|Most of the world’s glaciers are shrinking now.
What are striations?|Scratches in rock made by ice|A cloud|A kind of snow|They show which way the ice went.
What fraction of the world’s fresh water is ice?|About two thirds|About a tenth|All of it|Most of it is in Antarctica.`),
g('Mountains made by ice','Corrie, arête, pyramid.','snow-capped-mountain',`
is made by ice wearing rock away|a corrie, an arête, a U-shaped valley, a pyramidal peak|They are up in the mountains.
is made by rivers|a V-shaped valley, an oxbow lake, a delta|No ice is needed.`,`
corrie = an armchair-shaped hollow in a mountain
arête = a sharp ridge between two corries
pyramidal peak = a point where three or more corries meet
tarn = a small lake in a corrie
ribbon lake = a long thin lake in a valley
hanging valley = a side valley left high up
truncated spur = a hill end cut off by ice`,`
What shape is a valley cut by ice?|U|V|O|It has steep sides and a flat floor.
Which is a pyramidal peak?|The Matterhorn|Ayers Rock|The White Cliffs|It is on the border of Switzerland and Italy.
Which is a ribbon lake?|Windermere|The Serpentine|Loch Ness Monster|It is England’s longest lake.
What often falls from a hanging valley?|A waterfall|A castle|Lava|The big glacier cut deeper than the small one.
Which is a famous arête in Wales?|Crib Goch|Pen y Pass car park|Offa’s Dyke|It is on the way up Snowdon, or Yr Wyddfa.`),
g('Who uses the mountains?','Farmers, walkers, power and wild things.','hiking-boot',`
is good about tourism in the Lake District|jobs in cafés, money for shops, buses that locals can use|It brings in billions of pounds.
is bad about tourism in the Lake District|full car parks, worn paths, homes too dear for locals|Over 15 million people a year come.`,`
honeypot site = a place that gets too many visitors
national park = land looked after for people and nature
footpath erosion = paths worn away by boots
conflict = when groups want different things
hill farming = raising animals on poor high land
quarry = a big hole where rock is dug out
second home = a house used just for holidays`,`
Which was the first national park in the UK?|The Peak District|The Lake District|Snowdonia|It was in 1951.
How do you fix a worn path?|Lay stone and add steps|Paint it|Shut the hill for ever|Volunteers do much of this work.
Why do farmers and walkers fall out?|Open gates and loose dogs|They like the same hat|Farms are noisy at night|A dog can scare animals and hurt their young.
What does a speed limit on a lake protect?|Banks, birds and swimmers|The boats’ paint|The sun|Windermere has one of 10 knots.
Why do mountains suit hydroelectric power?|Steep land and lots of rain|It is warm|There are few clouds|Dinorwig in Wales is inside a mountain.`),
g('Ecosystems','Pull one thread, and all of it moves.','butterfly',`
is a biotic part of an ecosystem|plants, animals, bacteria|Biotic means living.
is an abiotic part of an ecosystem|sunlight, soil water, temperature, rock|Abiotic means not living.`,`
ecosystem = living things and their surroundings working together
biome = a huge ecosystem, like desert or tundra
decomposer = breaks down dead things
nutrient cycle = goodness moving from soil to plants and back
food web = many food chains linked together
climate zone = a belt of the world with one kind of climate
biodiversity = how many kinds of living things there are`,`
Where are most tropical rainforests?|Near the Equator|Near the Poles|At 30° north|It is hot and wet all year.
Where are most hot deserts?|About 30° north and south|On the Equator|At the Poles|Dry air sinks there.
Which biome has frozen ground?|Tundra|Savanna|Rainforest|The ground under it is called permafrost.
What happens if you take away a top predator?|Its prey grows in number and eats too much|Nothing|The sun gets hotter|Wolves changed Yellowstone when they came back.
Which layer of a rainforest gets the least light?|The forest floor|The canopy|The tallest trees|Only about 2% of the light gets down.`),
g('Inside the rainforest','Half of all kinds of life on 6% of the land.','parrot',`
is how a rainforest plant copes|drip tips on leaves, buttress roots, climbing up other trees|Too much rain, too little light.
is how a rainforest animal copes|bright warning skin, a tail that grips, being still like a leaf|Everyone is hunting or hiding.`,`
canopy = the leafy roof of the forest
emergent = a tree taller than all the rest
buttress root = a wide root that holds a tall tree up
drip tip = a pointed leaf that lets rain run off
camouflage = colours that help you to hide
leaching = rain washing goodness out of soil
epiphyte = a plant that grows on another plant`,`
Which is the biggest rainforest?|The Amazon|The Congo|The New Forest|Most of it is in Brazil.
Is rainforest soil rich?|No, it is thin and poor|Yes, very|It has no soil|Most of the goodness is in the living things.
Why do drip tips help?|The leaf dries and does not rot|They catch flies|They store water|It rains nearly every day.
How much rain falls in a year there?|Over 2,000 mm|About 200 mm|About 20 mm|London gets about 600 mm.
How often do new medicines come from plants?|About a quarter of our drugs began with plants|Never|All of them|Very few forest plants have been tested.`),
g('Saving the rainforest','Who cuts, and who pays?','axe',`
is a cause of deforestation|cattle farms, soy farms, logging, gold mines|Cattle is the biggest cause in the Amazon.
is a way to use forest without killing it|ecotourism, picking nuts, cutting only a few old trees, planting new ones|This is sustainable.`,`
deforestation = cutting down forests
logging = cutting trees to sell the wood
subsistence farming = growing food just for your family
ecotourism = travel that protects a place
selective logging = cutting only some trees
debt swap = a debt is dropped if forest is saved
indigenous = the first people of a place`,`
What happens to the climate when forests burn?|More carbon dioxide goes into the air|It cools|It snows|Trees had stored that carbon.
What happens to bare soil in heavy rain?|It washes away|It gets richer|It turns to rock|There are no roots to hold it.
What does the FSC logo on paper mean?|It is from a well-run forest|It is free|It is plastic|Look on the back of a notebook.
Who often protects forest best?|The people who live in it|Tourists in cars|Nobody|Land run by indigenous people is often less damaged.
What can you do at home?|Buy less, and choose FSC wood|Buy more|Burn paper|Food choices matter as well.`),
g('Hot deserts','Dry, not empty.','cactus',`
helps a camel in the desert|long eyelashes, wide feet, a hump of fat, closing its nose|It can go a week or more with no water.
helps a cactus in the desert|spines in place of leaves, a thick waxy skin, a fat stem full of water|It loses very little water.`,`
arid = very dry
oasis = a place with water in a desert
nocturnal = awake at night
irrigation = bringing water to crops
sand dune = a hill of sand built by wind
adaptation = a feature that helps something live there
solar farm = a field of panels that make power`,`
How little rain makes a desert?|Less than 250 mm a year|Less than 2,500 mm a year|None at all|Antarctica is a desert too!
Which is the largest hot desert?|The Sahara|The Thar|The Gobi|It is nearly as big as the USA or China.
Why are desert nights so cold?|There are no clouds to hold in the heat|The wind stops|It snows|It can drop below 0 °C.
What is one way to earn money in the Sahara?|Solar power|Ski slopes|Rice fields on hills|Morocco has a huge solar plant.
What did the Aswan High Dam give Egypt?|Water and power all year|A new sea|More sand|It made Lake Nasser, one of the biggest man-made lakes.`),
gb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: development, power and people on the move ---- */
g('Deserts that grow','Keep the soil alive.','desert',`
is a cause of desertification|too many animals, cutting trees for fuel, longer droughts, farming with no rest|Bare soil blows away.
is a way to stop desertification|planting trees, rows of stones across a slope, better stoves|Small and cheap can be best.`,`
desertification = land turning into desert
overgrazing = too many animals eating the plants
soil erosion = soil being carried off
Sahel = the dry belt south of the Sahara
Great Green Wall = a plan to plant across Africa
appropriate technology = simple tools that suit the place
fallow = land left to rest`,`
Where is the Sahel?|Just south of the Sahara|In Peru|In Norway|It runs from Sénégal to Sudan and beyond.
How do rows of stones help a farm?|They slow the rain so that it soaks in|They keep out lions|They look nice|Crops can grow far better.
Why do people cut so many trees there?|To cook|To build ships|To make paper|A better stove needs less wood.
How long is the Great Green Wall meant to be?|About 8,000 km|About 8 km|About 80 km|It is a patchwork of green land now.
Who is hit first when land turns to dust?|Poor farmers and herders|Bankers|Pilots|Many have to move to cities.`),
g('Cold lands','Life at minus thirty.','snowflake',`
helps a building in the cold|legs that lift it off the ground, triple glazing, a steep roof|Heat from a floor would melt the frozen soil.
helps an animal in the cold|thick fur, a layer of fat, white hair, small ears|It keeps heat in and hides it.`,`
tundra = cold flat land with no trees
permafrost = ground that stays frozen
polar = near the North or South Pole
Svalbard = cold islands that belong to Norway
wilderness = wild land that people have not changed
fragile = easy to break and slow to mend
geothermal = power from the heat inside the Earth`,`
Why are there so few trees in the tundra?|The ground is frozen and summers are short|It is too wet|Bears eat them|Plants stay low to hide from the wind.
How does the Alaska oil pipeline cross frozen land?|It stands on legs|It floats|It is under the sea|Hot oil would melt the ground, and herds can walk under it.
What do people do for a living in Svalbard?|Tourism and research|Growing rice|Making cars|Coal mining there has nearly ended.
Why is cold land called fragile?|Plants take many years to grow back|It is made of glass|It is loud|Tyre marks can last for decades.
Which treaty protects Antarctica?|The Antarctic Treaty|The Treaty of Rome|The Treaty of Versailles|It bans mining and war there.`),
g('How do you measure a life?','Money is only one clue.','chart-increasing',`
is high in a rich country|life expectancy, adults who can read, doctors for each 1,000 people|More money for health and schools.
is high in a poor country|babies who die, births for each 1,000 people|Health care is hard to reach.`,`
development = how life gets better in a country
GNI per head = a country’s income shared by its people
HDI = a score for income, health and schooling
literacy rate = how many adults can read and write
infant mortality = how many babies die in every 1,000
life expectancy = how long people live on average
average = one number that can hide big gaps`,`
What goes into the HDI?|Income, health and schooling|Rain, wind and sun|Cars, phones and pets|It goes from 0 to 1.
Why is GNI per head not enough?|It hides the gap between rich and poor|It is a big word|It is always zero|A few rich people pull it up.
What does HIC mean?|High-income country|Hot island country|Home in China|There are LICs and NEEs, too.
What is an NEE?|A newly emerging economy|A new European engine|No extra energy|Brazil, India and Nigeria are some.
What was the old line between rich north and poor south called?|The Brandt Line|The Equator|The Iron Curtain|It is out of date now.`),
g('Why is there a gap?','History, land, trade and luck.','balance-scale',`
is a physical cause of being poor|no coast, long droughts, many earthquakes|Nature makes it harder.
is a human cause of being poor|war, slave trade and empire in the past, unfair trade, corrupt leaders|People made these.`,`
development gap = the space between rich and poor countries
landlocked = with no sea coast
colonialism = one country ruling and using another
primary product = raw stuff like cocoa or copper
corruption = leaders taking money for themselves
debt = money that is owed
cycle of poverty = being poor makes it hard to stop being poor`,`
Why is it hard to be landlocked?|Trade by sea costs more|There is no rain|People cannot swim|Goods must cross other countries.
Why does selling only raw goods keep a country poor?|The price is low and jumps about|They are heavy|Nobody wants them|Chocolate earns more than cocoa beans.
How did empire hold colonies back?|Riches went to the ruling country|It gave too many schools|It gave them all the money|Railways often just ran to the ports.
How does illness slow a country down?|People cannot work or learn|Hospitals are free|It makes it richer|Malaria costs Africa billions.
What did the slave trade take from Africa?|Over 12 million people|A few ships|Only gold|It hurt families and lands for centuries.`),
g('Closing the gap','What really works?','handshake',`
is a way to close the gap|fair trade, small loans, cancelling debt, new industry|Each has its strengths.
can go wrong with aid|leaders stealing it, goods that nobody needs, a country relying on it|It has to be planned with people.`,`
fair trade = a fair price for the farmer
microfinance = tiny loans to start a business
debt relief = cancelling what a country owes
bilateral aid = help from one government to another
NGO = a charity that is not run by a government
intermediate technology = simple tools people can fix
investment = money put in to help something grow`,`
Who made small loans famous in Bangladesh?|Muhammad Yunus|Nelson Mandela|Bill Gates|His Grameen Bank won the Nobel Peace Prize in 2006.
What is a good simple tool for a village?|A hand pump that locals can mend|A jet engine|A machine with no spare parts|If it breaks, they can fix it.
How can tourism help Kenya or Jamaica?|Jobs and money from visitors|It makes it colder|It ends all debt|But some of the money leaks out to foreign firms.
What are the UN’s goals for 2030 called?|The Sustainable Development Goals|The Olympic Goals|The Millennium Bugs|There are 17 of them.
Which often lifts a country most?|Sending all girls to school|Building a palace|Buying tanks|They earn more and have healthier children.`),
g('One small world','Your phone has been to more places than you.','globe-with-meridians',`
made globalisation faster|container ships, the internet, cheap flights, free trade deals|The world feels smaller.
can slow globalisation down|taxes on imports, a pandemic, war|Trade can stop overnight.`,`
globalisation = the world becoming more linked
container ship = carries thousands of big metal boxes
import = something brought into a country
export = something sold to another country
tariff = a tax on goods from abroad
supply chain = all the steps from raw stuff to shop
interdependent = needing each other`,`
Why did the container change trade?|It is quick to load and all one size|It is pretty|It floats|It first set sail in 1956.
What part of world trade goes by sea?|About 80%|About 8%|None|Nearly everything you own came by ship.
Who can lose from globalisation?|Workers whose factory moves away|Nobody|Only pilots|Wages may be lower somewhere else.
Who can win from globalisation?|People who get new jobs and cheaper goods|Nobody|Only fish|Millions in Asia left poverty.
What did one stuck ship in the Suez Canal show in 2021?|How linked we all are|Ships can fly|Canals are useless|It held up billions of dollars of goods each day.`),
g('Giant companies','Some are richer than countries.','office-building',`
is a good side of a TNC|new jobs, new roads, training for workers|Local shops may get more trade, too.
is a bad side of a TNC|low pay, long hours, dirty rivers, profits that leave|Laws can be weak.`,`
TNC = a company that works in many countries
headquarters = the main office of a company
sweatshop = a factory with bad pay and conditions
multiplier effect = one new job leads to more jobs
profit = what is left after all the costs
outsource = pay others, often abroad, to do the work
brand = the name and look people know`,`
Why do firms make goods in poorer countries?|Lower wages and new customers|Better weather|It is the law|Some governments cut their taxes as well.
Where is the head office of most TNCs?|In rich countries|In deserts|At sea|The best-paid jobs are there.
What happened at Rana Plaza in 2013?|A clothes factory fell and killed over 1,100 people|A bank opened|A film was made|It was in Bangladesh.
What is the multiplier effect?|A new factory means more shops, homes and jobs|Prices double|Twins are born|Money goes round and round.
Which oil firm harmed the Niger Delta?|Shell|Nike|Lego|Spills hurt farms and fishing.`),
g('Superpowers','Who has the biggest say?','chess-pawn',`
is hard power|tanks, warships, stopping trade|You make others do it.
is soft power|films, music, sport, famous universities|You make others want it.`,`
superpower = a country that can shape the whole world
BRICS = Brazil, Russia, India, China, South Africa and others
soft power = getting your way by being liked
hard power = getting your way by force or money
G7 = seven of the richest countries
Belt and Road = China’s plan of ports and railways
sphere of influence = where one country has a big say`,`
Which country spends the most on its army?|The USA|France|Brazil|It spends more than the next several put together.
Which has the most people?|India|The USA|Russia|It passed China in 2023.
Which is an example of soft power?|K-pop|A tank|A tax on steel|Fans want to learn Korean.
What does the Belt and Road build?|Ports, roads and railways|Belts|Spaceships|Some countries now owe China a lot.
Is the UK still a big voice?|Yes, in the UN Security Council and in culture|No voice at all|It is number one|It can veto, too.`),
g('Brazil','Forest, football, favelas.','soccer-ball',`
is true of Brazil|people speak Portuguese, it is the largest country in South America, it sells coffee and iron ore|It is an NEE.
is not true of Brazil|people speak mostly Spanish, its capital is Rio|Its capital is Brasília.`,`
favela = a crowded settlement people built themselves in Brazil
inequality = a big gap between rich and poor
Brasília = the capital city, built in the 1950s
Amazon = the river and forest in the north
rural-to-urban migration = moving from the country to the city
sugar loaf = a famous steep rock in Rio
informal job = work with no contract or tax`,`
About how many people live in Brazil?|Over 200 million|About 2 million|Over 2 billion|Most of them live near the coast.
Which is Brazil’s biggest city?|São Paulo|Rio de Janeiro|Brasília|Over 20 million live in and around it.
Why do people build favelas on steep hills?|Nobody else wants the land, and it is near work|For the view only|It is safer|Landslides are a danger.
What did the Favela-Bairro project do?|Brought paved roads, water and a cable car|Knocked all of it down|Built a palace|It made life better, but upkeep was a problem.
What is Brazil’s money called?|The real|The peso|The euro|You say it: ray-al.`),
g('People on the move','Push, pull and hope.','luggage',`
is a push factor|war, no jobs, crop failure, fear|It makes you leave.
is a pull factor|good schools, family there, higher pay, safety|It draws you in.`,`
migration = moving to live somewhere else
push factor = a reason to leave
pull factor = a reason to come
emigrant = a person who leaves a country
immigrant = a person who comes into a country
remittance = money sent home by migrants
net migration = people coming in minus people going out`,`
500,000 come and 300,000 leave. What is net migration?|200,000|800,000|300,000|500,000 − 300,000.
What is good for the country they leave?|Money sent home|Losing its doctors|Empty schools|In Nepal it is about a quarter of the income.
What is brain drain?|Skilled people leaving|A headache|A river|It can hurt a poor country’s hospitals.
What do migrants bring to the UK?|Skills, taxes, food, music, new ideas|Nothing|Only suitcases|About 1 in 5 NHS workers in England is not British.
Do most migrants cross the world?|No, most move inside their own country|Yes, all|Only by boat|The biggest moves ever have been to China’s own cities.`),
g('Refugees','Nobody leaves home for fun.','tent',`
is true of a refugee|they fled war or cruelty, they cannot safely go home, the law protects them|The rules were set in 1951.
helps refugees|clean water, a school in the camp, a warm welcome, language lessons|Hope matters as much as food.`,`
refugee = someone who fled their country from danger
asylum seeker = someone who has asked to be safe and is waiting
UNHCR = the UN team for refugees
displaced = forced from your home
camp = where people who have fled can stay for a time
host country = the country that takes people in
smuggler = takes money to move people in secret`,`
Where do most refugees go?|To the country next door|To the UK|To the North Pole|Most of the hosts are not rich.
Which country did over 6 million leave because of war from 2011?|Syria|Spain|Sweden|Turkey took in the most.
How many people in the world have been forced from home?|Over 100 million|About 1 million|About 10,000|Many are still in their own country.
Is it a crime to ask for asylum?|No, it is a right|Yes|Only at night|Each case is then checked.
Which Olympic team began in 2016?|The Refugee Team|The Moon Team|The Teachers’ Team|It gives athletes a flag to march behind.`),
gb('Spring look back',15,25,'tulip'),
/* ---- summer term: cities, the UK today and shared resources ---- */
g('Cities that explode','More than half of us live in one.','cityscape',`
is a megacity|Tokyo, Delhi, São Paulo, Lagos|Each one has over 10 million people in its wider area.
is not a megacity|Leeds, Oslo, Kathmandu|They are smaller than 10 million.`,`
urbanisation = more and more people living in cities
megacity = a city with over 10 million people
natural increase = more births than deaths
rural = in the countryside
urban = in a town or city
infrastructure = roads, pipes, wires and rails
sprawl = a city spreading out`,`
When did more than half the world live in cities?|About 2007|1807|1707|It will be about two thirds by 2050.
Where are cities growing fastest now?|Africa and Asia|Europe|Antarctica|Rich countries grew theirs long ago.
Why do young people move to cities?|Jobs, schools and a better life|Fresh air|Quiet nights|Then they have children there.
Which city sinks as it pumps up its groundwater?|Jakarta|Madrid|Nairobi|Indonesia is building a new capital.
What is counter-urbanisation?|People leaving cities for the country|Counting people|A new shop|It happens in rich countries. Working from home helps.`),
g('Lagos: a city of hustle','Problems and energy in one place.','bus',`
is a chance in Lagos|the film industry, tech start-ups, the port, more schools than in villages|Nollywood makes thousands of films.
is a problem in Lagos|traffic jams for hours, homes on stilts in dirty water, power cuts, heaps of rubbish|It grew faster than its pipes.`,`
squatter settlement = homes built on land people do not own
Makoko = a settlement on stilts in Lagos
self-help scheme = people get tools and help to improve their homes
sanitation = clean toilets and safe sewage
informal economy = work with no tax or contract
recycling = turning waste into something new
upgrade = make better`,`
What was the capital of Nigeria before Abuja?|Lagos|Kano|Accra|The capital moved in 1991.
What do people in Makoko use to get about?|Canoes|Trams|Trains|Some children go to school by boat.
What did Lagos build to beat the traffic?|Bus lanes and a new railway|A wall|A ski lift|The first metro line opened in 2023.
Why is knocking down a slum a poor fix?|People lose homes and just build again|It is too quick|It is loved by all|Upgrading keeps jobs and friends close.
What does Nollywood mean?|Nigeria’s film industry|A forest|A dance|It makes more films a year than Hollywood.`),
g('A UK city: London','Old and new, rich and poor, side by side.','bridge-at-night',`
is a chance that London offers|many jobs, theatre, over 300 languages, fast trains|It draws people in.
is a problem in London|very dear homes, dirty air, a big gap between rich and poor|Life can change in one Tube stop.`,`
CBD = the central business district
inner city = the old area just round the centre
suburb = the edge where many families live
green belt = land kept free from building
commuter = travels to work each day
gentrification = when rich people move in and prices go up
brownfield = land that was built on before`,`
How many people live in London?|About 9 million|About 900,000|About 90 million|It is the biggest city in the UK.
What does the green belt do?|Stops the city from spreading|Holds up trousers|Grows all our food|Some say that it makes homes dearer.
Which is better for saving fields?|Building on brownfield|Building on greenfield|Building on the sea|But it can cost more to clean up.
What is the ULEZ?|A zone where dirty cars must pay|A football ground|A train|It helps to clean the air.
What happened to the London docks?|Ships got too big, and they closed|They burned in 1666|They are the main port still|Canary Wharf now stands there.`),
g('New life for old places','Knock it down, or do it up?','building-construction',`
was made new again|the Olympic Park in Stratford, Liverpool’s Albert Dock, Salford Quays|They had been left empty.
is a worry about regeneration|rents go up, small shops close, old neighbours leave|Ask who it is really for.`,`
regeneration = giving a run-down place new life
derelict = left empty and falling down
legacy = what is left behind for the future
affordable housing = homes that people can pay for
mixed use = homes, shops and offices together
deprivation = being without the basics
stakeholder = anyone with an interest in a plan`,`
What did London host in 2012?|The Olympic Games|The World Cup|The Eurovision final|The site had been dirty industrial land.
Which TV company moved to Salford Quays?|The BBC|Netflix|Disney|MediaCity opened in 2011.
What is the main shopping centre at the Olympic Park?|Westfield Stratford|The Trafford Centre|Bluewater|Thousands work there.
Who should planners listen to?|The people who live there|Only the builders|Nobody|They know what is needed.
Why keep an old warehouse?|It has history and saves on new bricks|It is haunted|It is always free|Many are now flats.`),
g('Cities that last','Live well, waste less.','bicycle',`
makes a city greener|bike lanes, trams, roof gardens, saving rainwater|Freiburg in Germany does a lot of this.
makes a city less green|one person in each car, homes that leak heat, no parks|It is a waste.`,`
sustainable city = meets our needs and leaves enough for later
Freiburg = a green city in Germany
congestion charge = paying to drive in the centre
urban greening = more trees and parks in a city
integrated transport = buses, trains and bikes that link up
grey water = used water from sinks and baths
carbon neutral = adds no extra carbon dioxide`,`
Which city is known for its bikes?|Amsterdam|Dubai|Los Angeles|It has more bikes than people.
How do trees help a hot city?|Shade and cool air|They heat it|They block rain|They trap dirt from the air as well.
What is an urban heat island?|A city that is hotter than the land around it|A volcano|A beach|Dark roads soak up heat.
What does park and ride do?|You leave your car outside and take a bus in|You ride a horse|You park for ever|It means fewer cars in the centre.
Which plan puts all you need near home?|The 15-minute city|The 15-hour city|The flying city|Shops, school and work are close.`),
g('How the UK earns its money','From coal to coffee to code.','factory',`
is a tertiary job|teacher, bus driver, shop worker, nurse|They give a service.
is a primary job|farmer, miner, fisher|They take it from land or sea.
is a quaternary job|scientist, app developer, researcher|They work with knowledge.`,`
primary sector = getting raw things from nature
secondary sector = making things
tertiary sector = giving a service
quaternary sector = research, data and new ideas
deindustrialisation = when factories close
post-industrial = when most jobs are services
science park = high-tech firms close to a university`,`
What part of UK jobs are in services?|About 80%|About 8%|All of them|It was very different in 1900.
Why did many mines and mills close?|Cheaper goods came from abroad, and machines took over|People were bored|They ran out of names|Whole towns lost their work.
Where is a famous science park?|Cambridge|The Orkneys|Land’s End|It opened in 1970.
How can a quarry be made greener?|Plant it up when it is done|Dig faster|Paint the rocks|Some become lakes for birds.
What is the gig economy?|Short jobs, often by app|Rock bands only|A bank|It is flexible, but it is not very safe.`),
g('North, south and links','One country, many stories.','high-speed-train',`
is a way to spread wealth|better trains, moving offices out of London, new ports, city mayors|Every region should have a chance.
is a sign of a north-south gap|different house prices, different pay, different life expectancy|It is an average. Rich and poor live everywhere.`,`
north-south divide = the gap in wealth across England
HS2 = a new fast railway from London to Birmingham
Northern Powerhouse = a plan to boost northern cities
enterprise zone = a place with lower taxes for new firms
freeport = a port with special tax rules
regional = to do with one part of a country
rural broadband = fast internet in the countryside`,`
What did the government cut from HS2 in 2023?|The part north of Birmingham|The part in London|The engine|It had become too expensive.
Which is the UK’s busiest airport?|Heathrow|Manchester|Luton|It is one of the busiest in the world.
What is a problem for some villages?|Shops, buses and schools close|Too many trains|Too much noise|Young people move away.
Which union did the UK leave in 2020?|The European Union|The United Nations|NATO|It changed trade and travel.
Who can make laws for Scotland on schools and health?|The Scottish Parliament|Only London|The EU|This is devolution.`),
g('Japan','Four big islands on the edge of plates.','mount-fuji',`
is true of Japan|its people live very long lives, it has many earthquakes, its trains are on time|It is an HIC.
is a problem for Japan|too few babies, little flat land, few raw materials|Its population is falling.`,`
Honshu = the biggest island of Japan
Shinkansen = the bullet train
ageing population = when more and more people are old
Ring of Fire = the belt of quakes round the Pacific
reclaimed land = new land made from the sea
Fukushima = where a nuclear plant was hit by a tsunami in 2011
population density = how many people live in each square km`,`
How much of Japan is mountains?|About three quarters|About a tenth|None|So people crowd on the flat land by the coast.
What happened on 11 March 2011?|A huge earthquake and a tsunami|A volcano made an island|The Olympics|Nearly 20,000 people died or were lost.
Why does an ageing population matter?|Fewer workers must pay for more pensions|There is more noise|There are too many schools|Robots help in some care homes.
How do tall buildings in Tokyo cope with quakes?|They can sway and soak up the shake|They are made of paper|They float|Some have giant weights inside.
How do the islands rank from biggest?|Honshu is first|Okinawa is first|Shikoku is first|Hokkaido is second.`),
g('Feeding ten billion','Soil is not dirt.','sheaf-of-rice',`
raises how much food we grow|irrigation, better seeds, greenhouses, vertical farms|Each one has a cost, too.
looks after the soil|resting the land, planting beans, adding compost|Good soil takes centuries to form.`,`
food security = always having enough safe food
undernourished = not getting enough food to be healthy
Green Revolution = new seeds and sprays from the 1960s
organic = grown with no man-made sprays
food miles = how far food has come
hydroponics = growing plants in water with no soil
agribusiness = farming on a huge scale for profit`,`
How much of the world’s food is wasted?|Between a quarter and a third|About 1%|All of it|In rich countries, much of it is wasted at home.
How many people may live on Earth in the 2050s?|Nearly 10 billion|1 billion|100 billion|There were 8 billion in 2022.
Which uses the most fresh water?|Farming|Washing up|Factories|It takes about 70%.
Why are bees so important?|They help to make fruit and seeds|They eat weeds|They water crops|About a third of our food needs them.
What did the Green Revolution do in India?|Grew far more wheat and rice|Painted farms|Ended farming|But it used lots of water and sprays.`),
g('Water: too much, too little','Every drop has a neighbour.','droplet',`
is a way to move or save water|a dam, a canal from a wet region, mending leaks, a drip pipe for crops|More supply, or less waste.
is a cause of water shortage|more people, long dry spells, dirty rivers, pumping wells too fast|It may be nature, or it may be us.`,`
water stress = not enough clean water for all
aquifer = rock that holds water underground
water transfer = moving water from one area to another
groundwater = water under the land
reservoir = a lake made to store water
transboundary river = a river that crosses borders
water security = always having enough safe water`,`
Which part of the UK is short of water?|The south-east|The north-west|The Scottish Highlands|Many people live there, and it is the driest part.
Why do Egypt and Ethiopia argue?|Over a huge dam on the Nile|Over a flag|Over football|Egypt gets nearly all its water from the river.
What does China’s giant transfer scheme do?|Takes water from the south to the north|Sells ice|Makes rain|It cost tens of billions of dollars, and many had to move.
How do cheap sand dams help in Kenya?|They keep water under the sand, away from the sun|They stop lions|They make salt|Local people can build them.
How much of the world’s water is fresh?|About 3%|About 50%|About 97%|And most of that is ice.`),
g('Who owns the Arctic?','Ice, oil and new sea roads.','polar-bear',`
wants the Arctic for its riches|oil firms, shipping firms, mining firms|Less ice makes it easier to reach.
has most to lose in the Arctic|polar bears, Inuit hunters, reindeer herders|Their home is melting.`,`
Arctic = the frozen ocean round the North Pole
Inuit = people of Arctic Canada and Greenland
Northwest Passage = a sea route through Arctic Canada
exclusive economic zone = 200 nautical miles of sea a country can use
permafrost = ground that stays frozen
sea ice = frozen sea water that floats
resource = something people can use`,`
How many countries have land in the Arctic Circle?|8|2|50|They meet in the Arctic Council.
What did Russia put on the seabed at the Pole in 2007?|A metal flag|A house|A fish|It does not mean that they own it.
How is the Arctic different from Antarctica?|It is an ocean with ice on top|It is land under ice|It has penguins|Antarctica is land.
Why is thawing permafrost a worry?|It lets out methane and buildings sink|It makes gold|It cools us|Methane traps a lot of heat.
How fast is the Arctic warming?|Much faster than the world average|Slower than the rest|It is cooling|Dark sea soaks up more heat than white ice.`),
g('The big decision','There is no perfect answer. Give a good one.','ballot-box-with-ballot',`
is an economic point|it brings in jobs, it costs £2 billion|Economic means money.
is a social point|people lose their homes, children get a new school|Social means people.
is an environmental point|a wood is cut down, the river is cleaner|Environmental means nature.`,`
enquiry = finding an answer to a real question
hypothesis = an idea you can test
sample = a small part that stands for the whole
justify = give reasons for your choice
stakeholder = someone the plan affects
sustainable = fair to people now and later
evaluate = weigh up good and bad`,`
Which is the best end to a decision?|I choose B. It costs more, but it protects the most homes|I like B|B is nice|Say what you chose, why, and what you gave up.
What is a systematic sample?|Every tenth person|Only your friends|Anyone who smiles|It is neat and fair.
Which graph is best to show parts of a whole?|A pie chart|A line graph|A map|A line graph shows change over time.
You measure a river three times. Why?|To take a mean|To get wet|To make it move|It makes one odd result matter less.
What makes a good geographer?|Asking why there, and why care|Knowing all capitals|Good boots only|You have done a whole year of it!`),
gb('The whole year look back',1,38,'trophy','This is everything you learned in Year 9. Well done for getting here!')
];
COURSE[9].geography.days=1;
}
