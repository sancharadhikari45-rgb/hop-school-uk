/* YEAR 6 HISTORY AND GEOGRAPHY (ages 10 to 11), A WHOLE SCHOOL YEAR. 39 weeks each, one lesson a week.
   History: the First World War, votes for women, the Second World War, Britain since 1945, and three stories through time.
   Geography: trade, climate, energy, Eastern Europe and Russia, hazards, map skills and fieldwork.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:h,back:hb}=KIT.weeks('history',6), {wk:g,back:gb}=KIT.weeks('geography',6);
COURSE[6].history=[
/* ---- autumn term: 1900 to 1939 ---- */
h('Britain in 1900','A rich empire, with many poor people.','factory',`
was true for rich people in 1900|servants, big houses, long holidays, private schools|Money made life easy.
was true for poor people in 1900|crowded rooms, long work days, no sick pay, little meat|More than one in four in York was poor.`,`
Edwardian = from the time of King Edward VII
empire = many lands ruled by one country
suburb = homes at the edge of a town
servant = paid to cook and clean for others
pension = money for old people, first paid in 1909
Titanic = the great ship that sank in 1912`,`
Which queen died in 1901?|Victoria|Elizabeth I|Mary|Her son became Edward VII.
What killed so many on the Titanic?|Too few lifeboats and icy water|A fire|Pirates|About 1,500 people died.
How many hours a week might a maid work?|Over 80|20|35|She had one afternoon off a week.
What new thing did a few rich people drive?|A motor car|A tank|A tram pulled by dogs|There were about 8,000 cars in 1904.
Who could vote for Parliament in 1900?|Some men only|All adults|All women|About 4 men in 10 still could not.`),
h('Why did the First World War begin?','Alliances: if you fight my friend, you fight me.','globe-showing-europe-africa',`
was on the side of the Allies|Britain, France, Russia|They were linked by promises.
was one of the Central Powers|Germany, Austria-Hungary, Turkey|They fought the Allies.`,`
alliance = a promise to help each other in war
Franz Ferdinand = the prince who was shot in Sarajevo
assassination = the killing of a leader
neutral = on no side
Kaiser = the ruler of Germany
militarism = building up big armies`,`
When was Franz Ferdinand shot?|28 June 1914|11 November 1918|3 September 1939|Within six weeks much of Europe was at war.
Why did Britain join the war?|Germany marched into Belgium|Germany sank the Titanic|France asked for food|Britain had promised to keep Belgium safe.
What do the letters MAIN stand for?|Militarism, Alliances, Imperialism, Nationalism|Men, Arms, Iron, Navy|May, April, June, November|These are four long-term causes.
What did many people say in August 1914?|It will be over by Christmas|It will last four years|Nobody will fight|They were very wrong.
Was the shooting the only cause?|No, it was the spark|Yes|It had nothing to do with it|Tension had grown for years.`),
h('Joining up','Your country needs you!','military-medal',`
made men join up|posters, friends, a sense of duty, a steady wage|A million had joined by the end of 1914.
kept men from joining|beliefs against killing, a vital job, poor health|Some were called conscientious objectors.`,`
recruit = a new soldier
Lord Kitchener = the face on the famous poster
Pals battalion = friends from one town who fought together
conscription = you must join by law, from 1916
propaganda = news and pictures that push one view
white feather = given to shame men not in uniform`,`
How old did you have to be to join?|18|14|25|Many boys lied about their age.
What was the danger of Pals battalions?|A town could lose all its young men in a day|They sang too loudly|They had no boots|The Accrington Pals lost most of their men in half an hour.
Where did over a million soldiers come from to help Britain?|India|Norway|Brazil|Troops came from all over the Empire.
Who was Walter Tull?|One of the first Black officers in the British Army|A general|A poet|He had played for Spurs.
Why might a poster not tell the whole truth?|It wanted you to join|It was too small|It had no words|It is propaganda.`),
h('Life in the trenches','Mud, rats, noise and waiting.','brick',`
was in a trench|duckboards, sandbags, a fire step, a dugout|They kept men a bit safer and drier.
made life hard in a trench|rats, lice, trench foot, shell fire|Men took turns at the front line.`,`
trench = a long, deep ditch
no man’s land = the ground between the two sides
Western Front = trenches from the sea to Switzerland
trench foot = feet that rot from the wet
shell shock = when the mind is hurt by war
over the top = climb out to attack`,`
How long was the Western Front?|About 700 km|About 7 km|About 7,000 km|It hardly moved for over three years.
Why were trenches dug in zigzags?|So a blast could not travel far|To look good|To avoid trees|It also hid men from view.
What did soldiers put on their feet to fight trench foot?|Whale oil|Butter|Paint|They also changed their socks each day.
What did soldiers wait for most eagerly?|Letters from home|Rain|Exams|About 12 million letters a week went to the front.
What do we call men’s jokes, songs and drawings from the trenches?|Sources|Lies|Maps|The Wipers Times was a joke newspaper.`),
h('The Somme and new weapons','1 July 1916: the worst day in the British Army’s history.','hourglass-done',`
was a new weapon in this war|the tank, poison gas, the fighter plane, the flamethrower|Machines changed how war was fought.
was an old way to fight|a charge on horses, a sword, a bayonet|It was no match for machine guns.`,`
Battle of the Somme = lasted from July to November 1916
casualty = someone killed, hurt or missing
machine gun = fired hundreds of bullets a minute
stalemate = when neither side can win
Zeppelin = a huge German airship
Haig = the British general at the Somme`,`
How many British soldiers were killed or hurt on the first day of the Somme?|Over 57,000|About 570|About 5,000|Nearly 20,000 of them died.
Where was the tank first used?|At the Somme in 1916|At Hastings|At Waterloo|Many broke down in the mud.
What did soldiers wear to guard against gas?|A mask|A scarf|A crown|The first masks were just wet cloth.
Why do people argue about General Haig?|Some say he wasted lives, others say he had little choice|He was French|He won in a week|Historians use proof on both sides.
Why did Zeppelins frighten people in Britain?|They bombed towns at night|They were loud|They stole food|War had reached homes.`),
h('Women, children and the home front','The war was fought at home as well.','woman',`
was war work done by women|make shells, drive buses, farm the land, nurse|Over a million took new jobs.
was how children helped|collect conkers, knit socks, grow food, write letters|Conkers were used to make explosives.`,`
home front = life at home in a war
munitions = shells and bullets
canary girls = shell makers whose skin turned yellow
Women’s Land Army = grew food on farms
rationing = a fair share of food, from 1918
Edith Cavell = a nurse who helped soldiers escape`,`
Why was food short?|U-boats sank ships|It was too hot|Cows were in the army|Britain bought much of its food from overseas.
Why did canary girls turn yellow?|The chemicals in the shells|The sun|Paint for fun|It was dangerous work.
What was a woman paid for the same job, most of the time?|Less than a man|More than a man|The same|This made many ask for change.
Dogs, pigeons and horses all helped. What did pigeons do?|Carry messages|Pull guns|Find food|Cher Ami saved about 200 men.
What happened to many women’s jobs after the war?|They were given back to men|They kept them all|They were paid double|But ideas had begun to change.`),
h('Armistice and remembrance','The eleventh hour of the eleventh day of the eleventh month.','red-heart',`
helps us to remember|the Cenotaph, a two-minute silence, a war memorial, a red paper flower|We do it each November.
was part of the peace deal|Germany pays, Germany’s army is cut, Germany loses land|It was signed at Versailles in 1919.`,`
armistice = an agreement to stop fighting
Treaty of Versailles = the peace deal of 1919
reparations = money paid for war damage
Cenotaph = the empty tomb in London
Unknown Warrior = one soldier who stands for all
League of Nations = set up to keep the peace`,`
When did the guns stop?|11 am on 11 November 1918|Midnight on 1 January 1919|Noon on 4 August 1914|Each year we fall silent at that time.
Why did many Germans hate the treaty?|They thought it was unfair|It was in French|It was too kind|Anger helped Hitler later on.
Which flower grew on the battlefields?|The poppy|The rose|The tulip|John McCrae wrote a poem about them.
About how many people died in the war?|Over 15 million|15,000|1.5 million|Then a flu killed even more.
Who wrote poems about the horror of war?|Wilfred Owen|Roald Dahl|Shakespeare|He was killed a week before it ended.`),
h('Votes for women','Deeds, not words.','megaphone',`
was done by suffragists|petitions, peaceful marches, letters to MPs|They kept within the law.
was done by suffragettes|chain themselves to railings, break windows, go on hunger strike|They broke the law to be heard.`,`
suffrage = the right to vote
Emmeline Pankhurst = led the suffragettes
Millicent Fawcett = led the suffragists
Emily Davison = stepped in front of the King’s horse in 1913
hunger strike = refusing to eat
Sophia Duleep Singh = a princess who fought for the vote`,`
When did some women first get the vote?|1918|1818|1968|They had to be over 30 and meet a rule about property.
When could women vote on the same terms as men?|1928|1918|1945|From age 21.
Who was the first woman to sit as an MP?|Nancy Astor|Margaret Thatcher|Queen Mary|That was in 1919.
What were the suffragette colours?|Purple, white and green|Red, white and blue|Black and gold|They stood for dignity, purity and hope.
Did all women want the vote?|No, some spoke against it|Yes|Nobody did|Even Queen Victoria was against it.`),
h('The 1920s and 1930s','Jazz, then hard times.','radio',`
was new and fun in the 1920s|the radio, talking films, jazz, short hair|Some called them the Roaring Twenties.
was hard in the 1930s|no work, food queues, hunger marches|It was called the Great Depression.`,`
Wall Street Crash = when American shares lost their value in 1929
Great Depression = years with few jobs all over the world
dole = a small payment if you had no job
Jarrow March = 200 men walked to London to ask for work
BBC = began radio shows in 1922
abdicate = give up the throne`,`
How far did the Jarrow marchers walk?|About 300 miles|30 miles|3 miles|It took them 26 days.
Why did Edward VIII give up the throne?|To marry Wallis Simpson|He was too old|He lost a war|She had been married before.
Which father of a queen became King in 1936?|George VI|Edward VII|George III|His daughter was Elizabeth II.
How did people hear the news at home?|On the radio|On TV|On a phone|Families sat round to listen.
What did hard times help some leaders in Europe to do?|Gain power with angry promises|Go on holiday|Give up|Germany and Italy are examples.`),
h('Hitler and the road to war','How a democracy was lost.','warning',`
helped Hitler gain power|no jobs, anger at Versailles, clever speeches, fear of rivals|People wanted someone to fix things.
was something the Nazis took away|free newspapers, other parties, the rights of Jewish people|They ruled by fear.`,`
Nazi = a member of Hitler’s party
dictator = a ruler with all the power
antisemitism = hatred of Jewish people
appeasement = giving in to avoid a war
Neville Chamberlain = said “peace for our time”
Kristallnacht = the night of broken glass in 1938`,`
When did Hitler become leader of Germany?|1933|1914|1945|He soon ended free votes.
Which country did Hitler invade on 1 September 1939?|Poland|France|Spain|Britain went to war two days later.
Why did Chamberlain try appeasement?|People feared another war like the last|He liked Hitler|He was paid|Others said it only made Hitler bolder.
Who were blamed for things that were not their fault?|Jewish people|Farmers|Painters|This is called scapegoating.
What helped 10,000 children to reach Britain?|The Kindertransport|The Titanic|The League of Nations|Most of them never saw their parents again.`),
h('Evacuation','Gas mask, label, small suitcase.','luggage',`
was packed by an evacuee|a gas mask, a toothbrush, a change of clothes, a sandwich|They could carry only a little.
was new for many city children|cows, fields, dark nights, an outside toilet|Some loved it and some were very homesick.`,`
evacuee = someone moved to a safe place
billet = the home where you were sent to stay
Operation Pied Piper = the plan to move children
blackout = no lights to be seen at night
host = the person who takes you in
rural = in the countryside`,`
How many people were moved in the first few days?|About 1.5 million|About 1,500|15 million|It began on 1 September 1939.
Why did many come home by Christmas 1939?|No bombs had fallen yet|The war was over|They ran out of trains|This was called the Phoney War.
Why did each child have a label?|So they would not get lost|To show a price|To look smart|It had a name and school on it.
A diary says “I hated it”. A poster says “Children are happy”. What do you do?|Ask who made each one and why|Believe the poster|Ignore both|Each tells a part of the story.
How were children often picked?|Hosts chose them in a village hall|By age|By a test|It was awful to be picked last.`),
h('The Battle of Britain and the Blitz','Never was so much owed by so many to so few.','airplane',`
helped to defend Britain|radar, Spitfires, searchlights, anti-aircraft guns|They stopped the Luftwaffe.
kept people safe in the Blitz|an Anderson shelter, a Tube station, the blackout, an air raid siren|Bombs fell for 57 nights in a row on London.`,`
Winston Churchill = Prime Minister from 1940
Luftwaffe = the German air force
RAF = the Royal Air Force
Blitz = bombing from September 1940 to May 1941
ARP warden = checked the blackout and helped in raids
Dunkirk = where little ships helped to save an army`,`
How many soldiers were saved from Dunkirk?|Over 330,000|3,000|30,000|Fishing boats and pleasure boats helped.
Why did Hitler need to beat the RAF?|So he could invade by sea|He wanted the planes|To win a bet|He never managed it.
Pilots came from Poland, India, the Caribbean and more. What does this show?|Many nations helped Britain|Britain had no pilots|It was a race|The Polish 303 Squadron was one of the best.
Which city was hit so badly in November 1940 that its cathedral was ruined?|Coventry|Oxford|Bath|The ruins still stand by the new one.
Where were Anderson shelters put?|In the garden|On the roof|In the street|They were half under the ground.`),
h('Rations and make do','Dig for victory!','leafy-green',`
was rationed|sugar, butter, bacon, sweets|You needed coupons to buy it.
was not rationed|carrots, potatoes, home-grown beans|You could grow them.`,`
ration book = held your coupons
Dig for Victory = grow your own food
make do and mend = fix it, do not buy it
black market = selling things against the law
Land Girls = women who worked on farms
spam = tinned meat from America`,`
How much butter did one adult get each week, about?|50 g|1 kg|500 g|That is a few thin slices.
When did rationing end in Britain?|1954|1945|1940|It went on for nine years after the war.
Why did they say carrots help you see in the dark?|To get people to eat them and hide the use of radar|It was a joke|Rabbits said so|It was clever propaganda.
Were people healthier on rations?|Many were|No, none were|They all got fat|There was less sugar and more veg.
How many sweets could a child have each week?|About 85 g|1 kg|None|It changed as the war went on.`),
hb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: war, then peace ---- */
h('A world at war','From Pearl Harbor to Stalingrad.','globe-with-meridians',`
was one of the Allies|Britain, the USSR, the USA, India|They fought together from 1941.
was one of the Axis powers|Germany, Italy, Japan|They wanted to take over other lands.`,`
Pearl Harbor = a US base bombed by Japan in 1941
Stalingrad = a huge battle that Germany lost
convoy = a group of ships that sail together
El Alamein = a battle in the desert of Egypt
Bletchley Park = where codes were broken
Alan Turing = helped to crack the Enigma code`,`
When did the USA join the war?|December 1941|September 1939|May 1945|It was after Pearl Harbor.
What did the code breakers do for the war?|Made it shorter and saved lives|Started it|Nothing|It stayed a secret until the 1970s.
How many soldiers from India fought for the Allies?|About 2.5 million|2,500|25,000|It was the biggest army of volunteers in history.
Which country lost the most people?|The USSR|Britain|The USA|About 27 million died.
Why were convoys safer?|Warships could guard them|They were faster|They were smaller|Food and oil still came through.`),
h('The Holocaust: why we remember','Six million Jewish people were murdered.','candle',`
was a way people resisted|hide a family, forge papers, keep a diary, help children escape|It took great courage.
is a way to remember today|light a candle, listen to a survivor, visit a museum, speak up against hate|Holocaust Memorial Day is on 27 January.`,`
Holocaust = the murder of six million Jews by the Nazis
genocide = trying to kill a whole people
ghetto = a part of town where Jews were forced to live
Anne Frank = a girl who wrote a diary in hiding
Nicholas Winton = saved 669 children by train
survivor = someone who lived through it`,`
How long did Anne Frank hide?|About two years|Two weeks|Ten years|Her father had her diary printed.
Who else did the Nazis murder?|Roma people, disabled people and others|Only soldiers|Only kings|They hated many who were not like them.
Did Nicholas Winton boast about what he did?|No, it came out 50 years later|Yes, every day|He wrote a song|His wife found a scrapbook.
Why do we learn about it?|So that it never happens again|To be sad|Because it is old|Hate starts with words.
What can one person do when they see unfair treatment?|Speak up and get help|Nothing at all|Join in|Small acts matter.`),
h('D-Day to VJ Day','The end of the war in 1944 and 1945.','sailboat',`
happened in 1944 or 1945|D-Day, VE Day, VJ Day, the bombing of Hiroshima|These came at the end.
happened in 1939 or 1940|Poland is invaded, Dunkirk, the Battle of Britain|These came near the start.`,`
D-Day = 6 June 1944, when Allies landed in France
VE Day = 8 May 1945, Victory in Europe
VJ Day = 15 August 1945, Victory over Japan
atomic bomb = one bomb that can destroy a city
liberate = set free
United Nations = set up in 1945 to keep the peace`,`
Where did troops land on D-Day?|Normandy in France|Dover|Japan|There were five beaches.
How did people mark VE Day?|Street parties and dancing|A silent day|More bombs|The King waved from the palace.
Which two cities were hit by atomic bombs?|Hiroshima and Nagasaki|Tokyo and Osaka|Berlin and Bonn|People still argue if it was right.
What was the trick before D-Day?|Fake tanks and false messages|A day off|A fake king|Hitler thought they would land at Calais.
How long did the war last?|Six years|Four years|Ten years|From 1939 to 1945.`),
h('Britain after the war','A new start: homes, health and schools.','hospital',`
began between 1944 and 1950|the NHS, free secondary school, new council homes, prefabs|It was called the welfare state.
was still a problem after the war|bomb sites, rationing, debt, a coal shortage|The winter of 1947 was awful.`,`
NHS = free health care, begun in 1948
Aneurin Bevan = the minister who set up the NHS
Clement Attlee = Prime Minister after the war
Beveridge Report = a plan to fight want and sickness
prefab = a house made in parts in a factory
Festival of Britain = a big show in 1951`,`
Who won the 1945 election?|Clement Attlee|Winston Churchill|Neville Chamberlain|It was a shock: people wanted change.
What happened if you were poor and ill before the NHS?|You might not see a doctor|You went to Spain|It was all free|You had to pay.
Which five giants did Beveridge want to beat?|Want, disease, ignorance, squalor and idleness|Five kings|Five armies|He meant big problems.
How old did pupils have to be to leave school from 1947?|15|12|18|It rose to 16 in 1972.
Who was crowned in 1953?|Elizabeth II|Victoria|George VI|Many bought a TV to watch it.`),
h('Windrush','They came to help rebuild Britain.','passenger-ship',`
was a job Windrush people did|nursing, driving buses, building roads, working on the railway|Britain needed workers.
was unfair to them|signs that said no rooms, lower pay, name-calling|It was called the colour bar.`,`
Empire Windrush = the ship that came to Tilbury in June 1948
Caribbean = Jamaica, Trinidad, Barbados and more
migration = moving to live in a new place
Bristol Bus Boycott = won jobs for Black and Asian people in 1963
Claudia Jones = helped to start carnival
Race Relations Act = a law against unfair treatment`,`
How many people came on the Windrush, more or less?|About 1,000|About 10|About 100,000|Many had served in the RAF.
Why did they come?|They were asked to, and were British citizens|They were lost|To fight|The islands were part of the Empire.
What did many expect, and what did they find?|A warm welcome, but often cold faces|Snow, but found sun|A war|Yet they built a life and changed Britain.
What went wrong for some in the 2010s?|They were wrongly told they had no right to be here|They won a prize|They got lost|It was called the Windrush scandal.
What did they bring with them?|Music, food, skills and ideas|Nothing|Only hats|Notting Hill Carnival is one gift.`),
h('End of empire','India, Ghana, Kenya and more become free.','world-map',`
became free of Britain after 1945|India, Ghana, Jamaica, Kenya|People had fought for it, often for years.
was never ruled by Britain|Japan, Brazil, Thailand|They have their own stories.`,`
independence = when a country rules itself
Partition = the split of India and Pakistan in 1947
Mahatma Gandhi = led peaceful protest in India
Kwame Nkrumah = led Ghana to freedom
Commonwealth = a club of 56 countries
colony = a land ruled by another`,`
When did India become independent?|1947|1847|1997|At midnight on 15 August.
What happened to many families in Partition?|They had to flee, and many were killed|They had a party|Nothing|About 15 million people moved.
What was the Salt March?|Gandhi walked to the sea to make salt and defy a tax|A race|A dance|It was in 1930.
Which was the first Black African colony of Britain to be free?|Ghana, in 1957|Egypt|South Africa|Others soon followed.
Why did Britain let go of its empire?|People demanded freedom and Britain was poor after the war|It forgot|It won a prize|There were many causes.`),
h('The 1950s at home','A television in the corner and jelly on the table.','television',`
was new in many homes in the 1950s|a television, a fridge, a washing machine, a vacuum cleaner|Life at home got easier.
was a treat for a 1950s child|a Saturday cinema trip, a comic, a bag of sweets with no ration book|Sweets came off ration in 1953.`,`
coronation = when a king or queen is crowned
eleven-plus = a test that chose your next school
launderette = a shop full of washing machines
smog = thick, dirty fog
polio = a disease that a new vaccine beat
never had it so good = words of Harold Macmillan in 1957`,`
How many TV channels were there in 1954?|One|Ten|Fifty|ITV came in 1955.
What did about 20 million people in Britain watch on 2 June 1953?|The coronation|The World Cup|The Moon landing|Neighbours crowded round one set.
What did the Great Smog of 1952 lead to?|The Clean Air Act|More coal fires|A new king|Thousands of people had died.
Who climbed Everest first, in 1953?|Edmund Hillary and Tenzing Norgay|Scott and Shackleton|Two robots|Tenzing was a Sherpa from Nepal.
Your gran says the 1950s were great. Grandad says they were hard. Who is right?|Both can be|Gran only|Nobody|People live through the same years in their own way.`),
h('The Cold War and the space race','Two sides, no direct fight.','rocket',`
was done first by the USSR|the first satellite, the first dog in orbit, the first man in space|They led at the start.
was done first by the USA|the first men on the Moon, the first space shuttle|They caught up.`,`
Cold War = tension between the USA and the USSR
Berlin Wall = split a city from 1961 to 1989
Sputnik = the first satellite, in 1957
nuclear weapon = a bomb of huge power
communism = the state owns most things
spy = finds out secrets`,`
Why was it called cold?|The two never fought each other face to face|It was in winter|It was in Russia|But they took sides in other wars.
Which world problem came close to war in October 1962?|The Cuban Missile Crisis|The Blitz|The Moon landing|It lasted 13 days.
Who was the first person in space?|Yuri Gagarin|Neil Armstrong|Laika|It was in 1961.
What happened on 9 November 1989?|The Berlin Wall was opened|A war began|A man walked on the Moon|People hugged and danced on it.
What happened to the USSR in 1991?|It split into 15 countries|It grew|It moved|Russia is the biggest of them.`),
h('Civil rights around the world','From Selma to Soweto.','raised-hand',`
fought apartheid in South Africa|Nelson Mandela, Desmond Tutu, Steve Biko|Apartheid kept people apart by race.
fought for civil rights in the USA|Martin Luther King, Rosa Parks, Ruby Bridges|They faced hatred with courage.`,`
apartheid = laws that split people by race
segregation = keeping people apart
Nelson Mandela = was in prison for 27 years
Ruby Bridges = a girl of six who went to an all-white school
sanctions = refusing to trade
protest = show that you disagree`,`
What job did Mandela get in 1994?|President of South Africa|King|Judge|All adults could vote for the first time.
What did he ask people to do about the past?|Tell the truth and forgive|Take revenge|Forget it|He won the Nobel Peace Prize.
How did Ruby Bridges get to school in 1960?|With guards to keep her safe|By boat|She stayed at home|Only one teacher would teach her.
How did people in Britain help?|They would not buy South African fruit|They sent guns|They did nothing|It is called a boycott.
Who spoke up for girls’ right to go to school in Pakistan?|Malala Yousafzai|Anne Frank|Mary Seacole|She won the Nobel Peace Prize at 17.`),
h('The swinging sixties to the eighties','Music, fashion, strikes and computers.','guitar',`
was part of the 1960s|the Beatles, miniskirts, the 1966 World Cup, Doctor Who begins|Young people had money to spend.
was part of the 1980s|home computers, the miners’ strike, the Walkman, the Falklands War|A lot changed fast.`,`
decade = ten years
Margaret Thatcher = the first woman to be UK Prime Minister
strike = stop work to ask for better pay or rules
decimal day = when 100 pence made a pound, in 1971
teenager = a new word for ages 13 to 19
Channel Tunnel = joined Britain and France in 1994`,`
How many pence were in a pound before 1971?|240|100|12|12 pence made a shilling and 20 shillings made a pound.
When did Margaret Thatcher become Prime Minister?|1979|1945|1997|She led for 11 years.
Why did miners strike in 1984?|Pits were going to be closed|They wanted longer hours|It was hot|It lasted a year.
Which team won the World Cup in 1966?|England|Germany|Brazil|They beat West Germany 4–2.
How can you find out about the 1980s?|Ask people who were there|Dig for bones|You cannot|This is called oral history.`),
h('Changing Britain: 1990 to today','You are living in history.','mobile-phone',`
happened after 1990|the World Wide Web, London 2012, Covid-19, smartphones|Your family will remember these.
happened before 1990|the first Moon landing, the start of the NHS, the Blitz|They are older than most parents.`,`
devolution = giving more power to Scotland, Wales and Northern Ireland
Good Friday Agreement = the peace deal for Northern Ireland in 1998
Brexit = when the UK left the EU
pandemic = a disease all over the world
lockdown = when people had to stay at home
Charles III = became King in 2022`,`
What did the Troubles mean?|Thirty years of violence in Northern Ireland|A bad exam|A storm|The 1998 deal brought peace.
When did the UK leave the EU?|2020|1973|2000|The vote was in 2016.
What did people do on Thursday evenings in spring 2020?|Clap for carers|Go to a fair|Vote|It was to thank the NHS.
How long did Elizabeth II reign?|70 years|50 years|25 years|From 1952 to 2022.
What would you put in a time capsule for today?|Things that show how we live|A Roman coin|Nothing|Think of what people in 2100 may ask.`),
hb('Spring look back',15,25,'tulip'),
/* ---- summer term: stories through time ---- */
h('Crime and punishment 1: long ago','From wergild to the ducking stool.','balance-scale',`
is an old punishment|the stocks, a fine called wergild, being banished, the pillory|Shame was part of it.
is a punishment today|community service, prison, a fine, a tag on the ankle|Courts must follow the law.`,`
trial by ordeal = God was thought to show who was guilty
hue and cry = all must chase a thief
stocks = held your feet while people threw things
jury = 12 people who decide
highwayman = a robber on horseback
treason = a crime against the king or queen`,`
What did the Romans do to a legion that ran away?|Killed one man in ten|Gave them cake|Sent them home|This is where decimate comes from.
What did a Saxon pay if he hurt someone?|Wergild|Rent|Tax to Rome|The price was on a list.
Why did people fear witches in the 1600s?|They wanted someone to blame for bad luck|Witches were real|A film came out|Hundreds of innocent people were killed.
Who was Dick Turpin?|A highwayman|A judge|A king|He was hanged in York in 1739.
Which king let juries take the place of ordeals in the 1200s?|Henry III|Henry VIII|Charles I|The Church had stopped helping with ordeals.`),
h('Crime and punishment 2: police and prisons','Bobbies on the beat.','police-car',`
was true around 1800|over 200 crimes could mean death, no police force, dirty prisons|It was called the Bloody Code.
is true today|no death penalty, a trained police force, DNA evidence|The law has changed a lot.`,`
Robert Peel = set up the London police in 1829
transportation = sent away to Australia
Elizabeth Fry = made prisons kinder
Bloody Code = many crimes were punished by death
forensic science = uses clues such as DNA
capital punishment = being killed for a crime`,`
Why are police called bobbies?|After Robert Peel|After a dog|They bob up and down|Some said peelers too.
What could you be sent to Australia for?|Stealing a loaf|Being late|Singing|About 160,000 people were sent.
When was the death penalty for murder ended in Britain?|1965|1865|2015|It ended for good in 1969.
What did Elizabeth Fry see at Newgate prison?|Women and children crammed in filth|A nice hotel|No one|She taught them to read and sew.
Which new clue began to catch criminals in 1986?|DNA|Footprints|Photos|It also proved one man was innocent.`),
h('Crime and punishment 3: compare the ages','What changed? What stayed the same?','magnifying-glass-tilted-left',`
has changed over time|who catches thieves, how cruel punishments are, how proof is found|New ideas and tools made the difference.
has stayed the same|people steal, people want fairness, there are courts|This is called continuity.`,`
continuity = what stays the same
change = what becomes different
turning point = after this, things were not the same
cause = why it happened
consequence = what happened because of it
reform = make a system better`,`
What was a turning point in crime?|The first police force in 1829|A sunny day in 1830|A play|It became harder to get away with it.
Which is the right order?|Wergild, stocks, transportation, DNA|DNA, stocks, wergild|Transportation, wergild, DNA|From Saxon times to now.
Why did crime rise in towns after 1750?|More people, more poverty and more to steal|Fewer people|More police|Towns grew very fast.
Which new crime could not exist in 1900?|Hacking|Theft|Fraud|New tools bring new crimes.
What makes a good history answer?|A point, some proof and a reason|A long list|A guess|Use the word because.`),
h('Medicine through time 1','Magic, humours and herbs.','herb',`
was an old cure|leeches, a charm, honey on a wound, a herbal drink|Some of them worked!
was an old idea about what makes you ill|bad air, an angry god, too much blood, the stars|They did not know about germs.`,`
trepanning = making a hole in the skull
Hippocrates = a Greek who told doctors to watch and write notes
four humours = blood, phlegm, yellow bile and black bile
apothecary = made and sold medicines
barber surgeon = cut hair and cut off legs
Avicenna = a Persian whose medical book was used for 600 years`,`
What shows that some Stone Age people lived after trepanning?|The bone had healed|They wrote a letter|A photo|New bone had grown round the hole.
Why did honey help a wound?|It kills germs|It is sweet|It sticks|Hospitals use a special kind today.
What does the Hippocratic oath say?|Do no harm|Charge a lot|Use magic|New doctors still think about it.
What does a red and white barber’s pole stand for?|Blood and bandages|Sweets|A flag|Barbers did surgery as well.
Who looked after the sick in the Middle Ages, most often?|Women at home, monks and nuns|Robots|The police|Doctors cost a lot.`),
h('Medicine through time 2','Germs, vaccines and the NHS.','stethoscope',`
made surgery safer|anaesthetic, clean hands, a mask, blood groups|Before 1846, you were awake!
fights disease|a vaccine, clean water, antibiotics|They save millions.`,`
Louis Pasteur = proved that germs cause disease
Joseph Lister = used acid to kill germs in surgery
James Simpson = tried chloroform on himself
Alexander Fleming = found penicillin by chance
Elizabeth Garrett Anderson = the first woman doctor to train in Britain
Mary Seacole = nursed soldiers in the Crimea`,`
Why did so many die after operations before 1865?|Germs got in|They were bored|The beds were hard|Surgeons did not wash their hands.
What did Fleming see in his dirty dish?|Mould had killed the bacteria|A mouse|Gold|He had been on holiday.
Who turned penicillin into a medicine?|Howard Florey and Ernst Chain|Louis Pasteur|Galen|It was ready for D-Day.
How long did people live in Britain in 1850, on average?|About 40 years|About 80 years|About 100 years|Many babies died, which pulls the mean down.
What was the biggest help of all, some say?|Clean water and drains|Leeches|Perfume|It stopped cholera.`),
h('Fun and games through time','What did people do with no screens?','bowling',`
was fun in Roman or medieval times|chariot races, jousting, a wild ball game between villages|Some of it was very rough.
was fun in Victorian times or later|a seaside train trip, the cinema, a music hall, professional football|Workers had more time off.`,`
leisure = time that is your own
Bank Holiday = a day off by law since 1871
Butlin’s = a cheap holiday camp from 1936
Football League = began in 1888
Wembley = held the first FA Cup final there in 1923
package holiday = flights and hotel in one price`,`
Why did Edward III ban football in 1363?|Men should practise archery|It was boring|He lost|He needed bowmen for war.
What let workers go to the seaside?|Trains and days off|Cars for all|Planes|Blackpool grew very fast.
Who closed the theatres in the 1640s?|The Puritans|The Romans|The Victorians|They opened again under Charles II.
Why was women’s football banned from big grounds in 1921?|Some men said it did not suit them|They kept losing|There was no ball|53,000 had come to watch one match. The ban lasted 50 years.
What changed holidays in the 1960s?|Cheap flights|Steam trains|Rationing|Many went to Spain.`),
h('Coming to Britain through time','This island has always had newcomers.','sailboat',`
came to Britain before 1100|Romans, Saxons, Vikings, Normans|They came to rule, to raid or to farm.
came to Britain after 1650|Huguenots, Irish families in the famine, Windrush families, Ugandan Asians|They came for safety or for work.`,`
migrant = moves to live in a new place
Huguenots = Protestants who fled France and wove silk
potato famine = hunger in Ireland from 1845
Ayahs = nannies brought from India
Ugandan Asians = forced out by Idi Amin in 1972
heritage = what is passed down to you`,`
What has one old building in Brick Lane been, in turn?|A church, a synagogue and a mosque|A bank, a zoo and a jail|A castle and a farm|It shows who has lived there.
What did the Huguenots bring to London?|Skill in weaving silk|Coffee beans|Steel|They added the word refugee to English too.
How long did Ugandan Asians have to leave their homes?|90 days|One year|One hour|About 28,000 came to the UK.
Which English words came from India?|Bungalow and shampoo|Pizza and pasta|Ski and fjord|Words travel with people.
What has often happened to newcomers?|Fear at first, then they become part of us|A crown|Nothing|You can see it again and again.`),
h('My local study: a street through time','Your road has a story.','houses',`
is a good source for a street|an old map, a census, a photo, a street name|Put them side by side.
is a clue on a building|a date stone, a bricked-up window, a faded sign, chimney pots|Look up as you walk.`,`
census = a count of all the people, every ten years
trade directory = an old list of shops and jobs
date stone = shows when it was built
blue plaque = tells you who lived there
archive = where old papers are kept
oral history = stories told by people who were there`,`
Why were some windows bricked up?|There was a tax on windows|It was too bright|Birds came in|It ran from 1696 to 1851.
Which census can the public read right now for England?|1921|2021|1961|They stay closed for 100 years.
What might Mill Lane tell you?|There was once a mill|It is short|A Mr Mill lived there for sure|Check it on an old map.
You find two maps, from 1850 and 1950. What do you look for?|What is new, gone or the same|The colour of the paper|The price|Look for railways, fields and factories.
Where is a good place to start?|The local library or archive|The Moon|A sweet shop|Ask for old maps.`),
h('Did they really say that?','Myths in history.','thinking-face',`
is a myth|Vikings wore horned helmets, Romans always spoke like in films, Napoleon was tiny|People repeat it, but the proof says no.
is true|some Romans cleaned clothes with urine, a war lasted under an hour, Vikings combed their hair|Strange, but there is proof.`,`
myth = a false story many believe
bias = leaning to one side
primary source = made at the time
secondary source = made later
interpretation = one person’s view of the past
reliable = can be trusted`,`
Where did the horned helmet idea come from?|Costumes for an opera in the 1870s|A real helmet|A Viking book|Only one whole Viking helmet was found for years, with no horns.
How long was the shortest war, between Britain and Zanzibar?|About 40 minutes|A week|A year|It was in 1896.
Is a primary source always true?|No, people can lie or be wrong|Yes|Only if it is old|Ask who, when and why.
Why do two books tell the same battle in different ways?|Each writer picks facts and has a view|One is upside down|One is fake|It is called interpretation.
How do you test a story from the web?|Look for proof in two or more good places|Count the likes|Check the font|Museums and universities are a good start.`),
h('Leaders: good, bad or both?','Judge them with proof.','crown',`
is a fair reason to praise a leader|kept peace, helped the poor, told the truth, changed bad laws|Look at what they did.
is a weak reason to praise a leader|had a nice hat, looked good on a horse, was rich|It tells you little.`,`
legacy = what you leave behind
statue = a figure made to honour someone
criteria = what you judge by
hero = admired for what they did
controversial = people strongly disagree
context = what was going on at the time`,`
Churchill led Britain in the war, but held views we reject now. What should we do?|Look at all of it|Hide the good|Hide the bad|People are not simple.
Why was Edward Colston’s statue pulled down in Bristol in 2020?|He made money from the slave trade|It was ugly|It was in the way|It is in a museum now.
What is fair when you judge someone from the past?|Know the ideas of the time, and listen to those who were harmed|Like them|Ignore it|Many spoke up against wrongs even then.
Who would you pick for a new bank note?|Someone who helped many, with proof|The tallest person|A cartoon|Give two reasons.
What is a legacy of Aneurin Bevan?|The NHS|The Tube|Big Ben|We still use it each day.`),
h('Big timeline: from Stone Age to now','Put it all in order.','scroll',`
was before the year 1000|the Romans, the Anglo-Saxons, Ancient Egypt, the first Vikings in Britain|Look at the left end of your timeline.
was after the year 1500|the Tudors, the Victorians, the First World War, the Industrial Revolution|Look at the right end.`,`
era = a long part of history
century = 100 years
chronology = the order in which things happen
overlap = happening at the same time
prehistory = before writing
Common Era = the same as AD`,`
Which came first?|The Great Pyramid|Stonehenge’s last stage|The Colosseum|It was built about 2560 BC.
Which century was 1666 in?|The 17th|The 16th|The 18th|1601 to 1700.
Who ruled at the same time as the Maya built great cities?|Anglo-Saxon kings|The Victorians|The Tudors|Around AD 700.
Was Cleopatra closer in time to the pyramids or the Moon landing?|The Moon landing|The pyramids|She was in the middle|About 2,000 years, not 2,500.
How long did the Romans rule in Britain?|Nearly 400 years|40 years|4,000 years|From AD 43 to about 410.`),
h('Think like a historian: a final case','Ask, dig, weigh, tell.','detective',`
is a good history question|why did it happen, who was left out, how do we know, what changed|It has more than one step.
is a small quiz question|what date was it, what was his name|One fact and you are done.`,`
enquiry = a search for an answer
significant = important because it changed things
hypothesis = a first idea to test
corroborate = when two sources agree
perspective = how it looked to one person
argument = a view with reasons`,`
You have a letter, a photo and a coin. Which one can tell feelings best?|The letter|The coin|The photo of a wall|Ask who it was for.
Whose stories are often missing from old books?|Poor people, women and enslaved people|Kings|Popes|Historians now look for them.
Two sources disagree. What is the best next step?|Find a third|Pick the longer one|Give up|See which one it backs.
What makes an event significant?|It changed many lives for a long time|It was on a Monday|It was loud|The printing press is one.
What have you learned this year?|The past shaped the world I live in|Dates only|Nothing changes|And I can help to shape what comes next.`),
hb('The whole year look back',1,38,'trophy','This is everything you learned in Year 6. Well done for getting here!')
];
COURSE[6].history.days=1;

COURSE[6].geography=[
/* ---- autumn term: trade and people ---- */
g('Six-figure grid references','Along the corridor, then up the stairs.','world-map',`
is on an Ordnance Survey map|a church with a tower, a youth hostel, a campsite, a contour line|It has its own symbol.
is not on an Ordnance Survey map|a parked car, a cloud, today’s traffic|Maps show things that stay put.`,`
easting = the number along the bottom
northing = the number up the side
grid square = 1 km by 1 km on this map
six-figure reference = finds a spot to 100 metres
spot height = shows the height at one point
legend = the list of symbols`,`
What does the third number in 345 678 tell you?|How many tenths across the square|How high|How far north|34 and 5 tenths across.
How close does a six-figure reference get you?|100 metres|1 km|10 km|A four-figure one finds a 1 km square.
Which comes first?|The easting|The northing|It does not matter|Along, then up.
On a 1:25,000 map, how far is 4 cm?|1 km|4 km|100 m|4 × 25,000 cm = 100,000 cm = 1 km
On a 1:50,000 map, how far is 6 cm?|3 km|6 km|300 m|2 cm is 1 km.`),
g('Read the land from contours','Close lines, steep hill.','sunrise-over-mountains',`
is a shape of the land you can see in contours|a ridge, a valley, a cliff, a flat plain|Learn the patterns.
is not shown by contours|a language, the price of a house, the weather|They show height only.`,`
contour = joins points of the same height
interval = the gap in height between lines
summit = the top
gradient = how steep it is
cross-section = the hill as if cut in half
relief = the shape of the land`,`
Lines at 100, 110, 120 and 130 m are very close. What is it like?|A steep slope|A flat field|A lake|You climb a lot in a short way.
V shapes in contour lines often show what?|A valley with a stream|A road|A wall|The V points uphill.
You go from 150 m to 420 m. How much do you climb?|270 m|570 m|150 m|420 − 150 = 270
Which walk is easiest?|One that crosses few contours|One that crosses many|One straight up|You stay at the same height.
Rings that get smaller and smaller show what?|A hill|A river|A town|The smallest ring is near the top.`),
g('Trade: buy and sell with the world','Ships full of boxes.','passenger-ship',`
is sold overseas by the UK|cars, medicines, jet engines, films|These are exports.
is bought in by the UK|bananas, phones, cotton shirts, coffee|These are imports.`,`
import = buy from another country
export = sell to another country
goods = things you can touch
services = things people do for you, such as banking
container = a big steel box that fits ships, trains and lorries
tariff = a tax on imports`,`
How do most goods travel between countries?|By sea|By air|By post|About 80 to 90% go by ship.
Which canal lets ships skip going round Africa?|The Suez Canal|The Panama Canal|The Grand Canal|One stuck ship blocked it for six days in 2021.
Which is the biggest container port in the UK?|Felixstowe|Oxford|Bath|It is in Suffolk.
A country imports £80 billion and exports £60 billion. What is the gap?|£20 billion|£140 billion|£60 billion|It buys more than it sells.
Which one is a service?|Insurance|A tractor|Cheese|The UK sells a lot of services.`),
g('The story of a T-shirt','From a field to your wardrobe.','t-shirt',`
is a step in making a T-shirt|pick the cotton, spin the thread, dye the cloth, sew the parts|Each may be in a different country.
is a problem in the chain|low wages, chemicals in rivers, unsafe factories, lots of water|Cheap clothes can cost others a lot.`,`
supply chain = all the steps from start to shop
raw material = what you start with
manufacture = make in a factory
globalisation = the world is linked by trade and ideas
wage = pay for work
retailer = sells to the public`,`
A shirt sells for £10. The person who sewed it may get about...|20p|£5|£9|Most goes to the shop, the brand and shipping.
Which country makes a lot of our clothes?|Bangladesh|Iceland|Norway|About 4 million people work in its clothes factories.
What happened at Rana Plaza in 2013?|A factory fell and over 1,100 people died|A new shop opened|A strike began|It made many ask who makes their clothes.
Why do firms make things far away?|It costs less|It is closer|It is colder|Wages and rents are lower.
What can a shopper do?|Buy less, choose well, make it last|Buy ten a week|Bin them|Ask brands who made it.`),
g('Fair trade or free trade?','Who gets what?','balance-scale',`
is a promise of Fairtrade|a minimum price, extra money for schools, safer work, no child labour|Look for the mark.
is a risk for a small farmer|a bad harvest, a drop in price, a drought, a pest|One bad year can ruin a family.`,`
Fairtrade premium = extra money for the community
co-operative = farmers who sell together
middleman = buys from one and sells to another
cash crop = grown to sell, not to eat
poverty line = the least you need to live
consumer = someone who buys`,`
Which one is a cash crop?|Cocoa|Rain|Wood smoke|Few cocoa farmers can afford chocolate.
Where is most cocoa grown?|West Africa|Wales|Russia|Ivory Coast and Ghana lead.
Why join a co-operative?|To get a better price together|To have more meetings|To move house|Ten small farms can share one lorry.
Fairtrade bananas cost 5p more. Why might some not buy them?|Money is tight, or they do not know why|They taste of mud|They are blue|Both views matter.
What do critics say?|Not all farmers can join|It is too sweet|It is only for cats|Good geographers hear all sides.`),
g('Rich and poor','What does a good life need?','globe-with-meridians',`
is a way to measure how well a country does|how long people live, how many can read, clean water, money for each person|One number is never enough.
does not measure it|the shape of the flag, the length of its name|It tells you nothing about lives.`,`
development = making life better for people
GDP = the value of all that a country makes
life expectancy = how long people live, on average
literacy = being able to read and write
inequality = a big gap between rich and poor
aid = help from other countries`,`
Life expectancy in Japan is about 84. In Nigeria it is about...|55|84|100|Health care and clean water make a big difference.
Can a rich country have poor people?|Yes|No|Only in films|Wealth is not shared out evenly.
Which kind of aid lasts longest?|Training teachers and nurses|One box of food|A toy|But food saves lives in a disaster.
How does a girl’s schooling help a whole village?|She earns more and her children are healthier|It does not|She moves away|Every extra year counts.
What did Hans Rosling show with moving bubbles?|Most of the world is getting healthier|All is lost|Nothing changes|Look at the data, not just the news.`),
g('Megacities','Over ten million people in one place.','cityscape',`
is a megacity|Tokyo, Delhi, Lagos, São Paulo|It has over 10 million people.
is a city that is not a megacity|Cardiff, Dublin, Oslo, Leeds|It has far fewer people.`,`
megacity = a city of over 10 million
urbanisation = more people live in towns
slum = crowded homes with few services
commute = travel to work
congestion = too much traffic
infrastructure = roads, pipes, wires and trains`,`
How much of the world lives in towns and cities now?|Over half|One tenth|All|It passed half in about 2007.
What pulls people to a city?|Jobs, schools and hospitals|Clean air|Quiet|These are called pull factors.
What pushes people away from the countryside?|Too little land and work|Too many buses|Loud music|These are push factors.
What helps a slum the most?|Clean water, toilets and the right to stay|A big wall|New signs|People there often know what they need.
How does a cable car help in La Paz, Bolivia?|It links steep poor areas to jobs|It is just for tourists|It carries water|It flies over the traffic.`),
g('Eastern Europe','From the Baltic to the Black Sea.','castle',`
is in Eastern Europe|Poland, Romania, Ukraine, Bulgaria|Find them on a map.
is in Western Europe|France, Spain, Ireland, Portugal|They are near the Atlantic.`,`
Warsaw = the capital of Poland
Kyiv = the capital of Ukraine
Danube = flows through ten countries
Carpathians = mountains in a big curve
Iron Curtain = the line that split Europe after 1945
Baltic states = Estonia, Latvia and Lithuania`,`
Into which sea does the Danube flow?|The Black Sea|The North Sea|The Irish Sea|It starts in Germany.
Why is Ukraine called a bread basket?|It grows a lot of wheat|It has many shops|It is round|It has rich black soil.
What is the capital of Romania?|Bucharest|Budapest|Belgrade|Budapest is in Hungary.
Which ancient forest on the border of Poland has wild bison?|Białowieża|Sherwood|The New Forest|It is one of the last in lowland Europe.
Why have many people left Ukraine since 2022?|Russia invaded|It was too hot|They won a trip|Millions became refugees.`),
g('Russia: the biggest country','Eleven time zones wide.','snowflake',`
is found in Russia|Lake Baikal, the Ural Mountains, Siberia, the River Volga|It covers about one ninth of the world’s land.
is not in Russia|the Alps, the River Rhine, Lake Victoria|Check the map.`,`
Siberia = a huge cold part of Asia
Urals = the mountains between Europe and Asia
taiga = the great belt of pine forest
tundra = flat frozen land with no trees
permafrost = ground that stays frozen
Trans-Siberian Railway = the longest line in the world`,`
How long does the Trans-Siberian train take from Moscow to Vladivostok?|About a week|About a day|Two hours|It is over 9,000 km.
What is special about Lake Baikal?|It is the deepest lake in the world|It is salty|It is square|It holds a fifth of the world’s fresh lake water.
Is Russia in Europe or Asia?|Both|Europe only|Asia only|Most people live in the European part.
Why are some homes in Siberia built on stilts?|So their heat does not melt the ground|To see far|For boats|Melting permafrost makes them sink.
What does Russia sell a lot of?|Oil and gas|Bananas|Cocoa|Pipes run across the land.`),
g('Refugees and borders','No one leaves home without a reason.','luggage',`
makes someone a refugee|war, being hunted for their faith, danger from the state|They must flee to be safe.
is a reason to choose to move|a new job, a warm place, to be near family|These people are migrants by choice.`,`
refugee = forced to flee their country
asylum seeker = asks to stay and be safe
border = the line between two countries
UNHCR = the UN team that helps refugees
camp = a place of tents or huts for people who fled
host country = the one that takes them in`,`
How many people in the world have had to flee, more or less?|Over 100 million|1 million|10,000|Most stay in their own country or next door.
Where do most refugees go?|To the country next door|To the UK|To the USA|Few travel very far.
What may a child in a camp miss most?|School and friends|Homework|Queues|Many wait for years.
How can you make a new pupil feel welcome?|Learn their name and sit with them|Stare|Ignore them|A smile needs no language.
Which part is hardest about a long journey by small boat?|It is very dangerous|It is slow|It is dull|People take it when they see no safe way.`),
g('Tourism: good and bad','You come, you spend, you go.','sun',`
is good about tourism|new jobs, money for shops, old places are looked after|It brings money in.
is bad about tourism|litter, high rents, too many crowds, water shortages|Locals may suffer.`,`
tourism = travel for fun
ecotourism = travel that cares for nature and people
seasonal = only busy for part of the year
resort = a place built for holidays
honeypot site = a place that draws big crowds
sustainable = can go on without harm`,`
Why do some people in Venice want fewer visitors?|It is too crowded and homes cost too much|It is too dry|It is dull|Day visitors now pay a fee on busy days.
What is a good way to visit a coral reef?|Look but do not touch|Take a piece home|Stand on it|Use sun cream that is safe for reefs.
Which job is seasonal?|A ski teacher|A nurse|A baker|There is little snow in July.
A path on a mountain is worn away. What can help?|Stone steps and signs|More boots|A car park at the top|Money from visitors can pay for it.
How can your holiday help local people?|Eat in family cafés and hire local guides|Stay on the bus|Bring all your food|The money stays there.`),
g('Fieldwork: is our high street changing?','Count, ask, map, compare.','convenience-store',`
is data you count or measure|the number of empty shops, people in ten minutes, noise in decibels|It is quantitative data.
is data about views or feelings|why do you shop here, how safe do you feel, a photo with notes|It is qualitative data.`,`
quantitative = in numbers
qualitative = in words and pictures
sample = a small part that stands for the whole
land use map = shows what each building is for
hypothesis = what you think you will find
vacancy = an empty shop`,`
12 out of 60 shops are empty. What per cent is that?|20%|12%|60%|12 ÷ 60 = 1/5
Why count people at three times in the day?|It changes from hour to hour|To be busy|To get wet|One count may mislead you.
Which chart is best for types of shop?|A bar chart|A line graph|A scatter graph|They are groups.
What has hurt many high streets?|Shopping online|More buses|Trees|Some shops become cafés or homes.
How do you make your survey fair?|Ask all kinds of people the same thing|Ask just your friends|Ask only one person|This is a good sample.`),
g('Where does it all go?','Waste in a throw-away world.','recycling-symbol',`
can be recycled in most places|a glass jar, a drinks can, a cardboard box, newspaper|Rinse it first.
is hard to recycle|a crisp packet, a nappy, a takeaway cup with a lining, polystyrene|Try to use less of it.`,`
landfill = a hole filled with rubbish
incinerate = burn at high heat
microplastics = tiny bits of plastic
circular economy = use things again and again
e-waste = old phones and other gadgets
compost = food waste turned to soil`,`
How long may a plastic bottle last in the sea?|About 450 years|A week|One year|It breaks into bits but does not vanish.
What is the best of the three Rs?|Reduce|Recycle|They are the same|The best waste is no waste.
Where does some of the UK’s waste go?|To other countries|To the Moon|Nowhere|Not all of it is dealt with well.
Which gas comes from rotting food in landfill?|Methane|Oxygen|Helium|It traps far more heat than carbon dioxide.
Since shops began to charge for bags in England, how much has use dropped?|By over 95%|By 5%|Not at all|A small charge made a big change.`),
gb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: a changing planet ---- */
g('Climate change: the evidence','Ice, tree rings and thermometers.','thermometer',`
is evidence of a warming world|glaciers shrink, seas rise, spring comes early, records are broken|Many kinds of proof agree.
adds greenhouse gases|burning coal, cars and planes, cattle, cutting down forests|They trap heat.`,`
climate = the usual weather over 30 years
weather = what it is like today
greenhouse gas = traps heat in the air
ice core = a tube of old ice with bubbles of old air
fossil fuel = coal, oil or gas
Paris Agreement = a promise to limit warming`,`
A snowy day in May. Does it prove the world is not warming?|No, that is weather, not climate|Yes|Only in the UK|Look at many years.
What do bubbles in old ice tell us?|How much carbon dioxide there was long ago|The time|The colour of the sky|Some ice is 800,000 years old.
What limit did countries aim for in Paris?|1.5 °C if they can|10 °C|0 °C|Each part of a degree counts.
Who is hurt most, though they did least to cause it?|People in poor hot countries|Rich cities|Penguins only|This is why some speak of climate justice.
How much carbon dioxide was in the air before factories, and now?|About 280, now over 420 parts per million|The same|It has gone down|It has risen by half.`),
g('Climate change: what can we do?','Cut it, and get ready for it.','seedling',`
cuts greenhouse gases|wind power, trains in place of planes, warm walls and roofs, less meat|This is called mitigation.
gets us ready for change|sea walls, trees for shade, crops that need less water, flood warnings|This is called adaptation.`,`
mitigation = make the problem smaller
adaptation = learn to live with it
net zero = add no more than you take away
carbon sink = takes in carbon, such as a forest or a bog
insulate = keep the heat in
Greta Thunberg = began a school strike for climate at 15`,`
What date has the UK set for net zero?|2050|2025|2500|It means big changes in heat, cars and power.
Which soaks up a lot of carbon in the UK?|Peat bogs|Car parks|Beaches|They store more than all our forests.
Which one is a big cut for one family?|Fewer flights|Turning off one LED|Using a straw|Look for the big wins.
Why are people in the Maldives worried?|The islands are only about 1.5 m above the sea|It has no sun|It is too high|It is building higher islands.
Does what one person does matter?|Yes, and so do leaders and firms|No|Only on Mondays|Many small steps push big ones.`),
g('Coping with earthquakes','Same shake, different damage.','warning',`
helps people survive|strong buildings, drills, trained rescue teams, early warning|Rich places can often do more.
makes damage worse|weak homes, crowded cities, soft ground, a quake at night|Buildings hurt people more than the shaking does.`,`
epicentre = the point above the start of the quake
magnitude = how strong it is
tsunami = a huge wave made by a quake
plate = a giant slab of the Earth’s crust
aftershock = a smaller quake that comes later
Ring of Fire = quakes and volcanoes round the Pacific`,`
Haiti in 2010 was magnitude 7.0 and Japan in 2011 was 9.0. Why did more die in Haiti?|Homes were weak and help was slow|It was stronger|It was colder|Wealth and planning matter.
What do you do in a quake?|Drop, cover, hold on|Run to the lift|Jump|Get under a strong table.
Magnitude 7 releases how much more energy than magnitude 6?|About 32 times|2 times|The same|Each step is a big jump.
Which two plates made the Himalayas?|Indian and Eurasian|African and Pacific|Two ice plates|Nepal had a bad quake in 2015.
Can we say exactly when a quake will come?|No|Yes, to the hour|Only at sea|But we know where they are likely.`),
g('Hurricanes and floods','Watch the sky, listen to the warning.','cyclone',`
is a step to stay safe|board up windows, leave when told, store water, go to a shelter|Plan before the storm.
is what a hurricane needs|warm sea, moist air, winds from one way|It dies over land.`,`
hurricane = a huge spinning storm
eye = the calm middle
storm surge = the sea is pushed on to the land
evacuate = leave for a safe place
typhoon = a hurricane in the west Pacific
flood plain = flat land by a river`,`
How warm must the sea be?|Over 26 °C|Over 5 °C|Over 50 °C|A warmer sea can make stronger storms.
What does most harm in many hurricanes?|Water|Noise|Lightning|The storm surge can be metres high.
How did Bangladesh cut deaths from cyclones?|Warnings, shelters and volunteers|A big wall|By luck|From hundreds of thousands to far fewer.
What helps a town flood less?|Trees and ponds upstream|More concrete|Narrow drains|They slow the water.
Why do people live on flood plains?|The soil is good and the land is flat|They like to get wet|It is high|Many great cities are by rivers.`),
g('Energy for the future','Keep the lights on and the air clean.','wind-face',`
is a problem with wind power|no wind on some days, some dislike the look, it costs a lot to build|Every choice has a downside.
is a problem with coal|smoke, greenhouse gas, it will run out|The UK shut its last coal power station in 2024.`,`
energy mix = all the ways a country makes power
hydroelectric = made by falling water
nuclear = made by splitting atoms
geothermal = from the heat of the Earth
biomass = from plants and waste
grid = wires that carry power to all`,`
Where are the world’s biggest offshore wind farms?|In the North Sea|In the Sahara|In the Alps|Dogger Bank is one.
Which country gets most of its heat from hot rocks?|Iceland|India|Egypt|It sits on a plate edge.
Why do we need big batteries?|To store power for calm, dark days|To look good|To heat tea|Water pumped uphill can store it too.
Where in Africa is there a huge solar plant that heats salt?|Morocco|Kenya|Ghana|It is called Noor, which means light.
Which question should you ask first?|What will it cost people and nature?|What colour is it?|Who is loudest?|Then compare the choices.`),
g('Water: enough for all?','Two litres to drink, thousands to eat.','droplet',`
uses a lot of hidden water|a burger, a pair of jeans, a cotton shirt, chocolate|It is called virtual water.
saves water|a short shower, a rain butt, fixing a drip, a full washing machine|Each day it adds up.`,`
water stress = not enough water for all who need it
virtual water = used to make the things we buy
desalination = take salt out of sea water
aquifer = water stored in rock
irrigation = bring water to crops
dam = a wall that holds back a river`,`
How much of the Earth’s water can we drink easily?|Under 1%|About half|All of it|Most is salty or frozen.
Which river do Egypt, Sudan and Ethiopia share?|The Nile|The Congo|The Rhine|A big new dam has led to arguments.
What uses the most fresh water in the world?|Farming|Homes|Swimming pools|It takes about 70%.
How much water does one person use at home each day in the UK?|About 140 litres|About 14 litres|About 1,400 litres|A bath is about 80.
What shrank the Aral Sea?|Rivers were used to water cotton|It leaked|Whales drank it|It lost over 90% of its water.`),
g('Oceans and plastic','One big ocean, five names.','water-wave',`
harms the ocean|plastic bags, over-fishing, oil spills, warmer water|Life in the sea suffers.
helps the ocean|marine parks, beach cleans, fishing limits, less plastic|Nature can come back.`,`
gyre = a giant swirl of currents that traps plastic
coral bleaching = coral turns white when the sea is too warm
Gulf Stream = a warm current that keeps the UK mild
over-fishing = taking fish faster than they breed
Mariana Trench = the deepest place on Earth
marine reserve = a part of the sea kept safe`,`
How much of the oxygen we breathe comes from the sea?|About half|None|All|Tiny plankton make it.
Why is the UK warmer than parts of Canada just as far north?|Warm water flows across the Atlantic|It has more people|It is flat|It is called the North Atlantic Drift.
How deep is the Mariana Trench?|About 11 km|1 km|100 km|Everest would fit inside.
Where does most sea plastic start?|On land|On ships|On the Moon|It goes down drains and rivers.
How much of the ocean floor have we seen?|A tiny part|All of it|Half|We have better maps of Mars.`),
g('Polar places','North: a frozen sea. South: a frozen land.','penguin',`
is in the Arctic|polar bears, the Inuit, Greenland, walruses|It is round the North Pole.
is in the Antarctic|penguins, the South Pole, research bases with no towns, Mount Erebus|It is round the South Pole.`,`
Antarctic Treaty = says the land is for peace and science
ice sheet = ice over a whole land
iceberg = a big lump of floating ice
Inuit = people of the Arctic
krill = tiny sea animals that whales eat
midnight sun = when it does not get dark`,`
Who owns Antarctica?|No one country|The UK|Australia|Over 50 countries have signed the treaty.
If floating sea ice melts, does the sea rise much?|No, but ice on land does raise it|Yes, a lot|It falls|Try it with an ice cube in a full glass.
Why could a ship route open north of Russia?|The sea ice is melting|A canal was dug|It is colder|It would be shorter from China to Europe.
How do Inuit know the ice is safe?|Skill passed down, and now satellites too|They guess|They ask a bear|Ice comes later each year.
Which is colder?|Antarctica|The Arctic|They are the same|It is high, and it is land.`),
g('Feeding the world','Eight billion plates.','sheaf-of-rice',`
can grow more food with less harm|drip watering, crop rotation, bees and hedges, growing upwards in towns|It cares for the soil.
wastes food|ugly veg thrown out, too much on the plate, no fridge on the way to market|About a third is lost or wasted.`,`
food security = having enough good food
famine = when many people starve
intensive farming = a lot of food from a little land
organic = with no man-made sprays
yield = how much a crop gives
pollinator = helps plants to make fruit`,`
Which three crops give over half of the energy we eat from plants?|Rice, wheat and maize|Apples, figs and kale|Tea, coffee and sugar|If one fails, many go hungry.
Is there enough food in the world for all?|Yes, but it is not shared out well|No|Only for half|Hunger is about money, war and weather.
Which food takes the most land?|Beef|Beans|Potatoes|Cattle eat a lot of plants.
Why do farmers rotate crops?|To rest the soil and stop pests|To get dizzy|To fill time|Beans put goodness back in.
What helps a small farm in a dry land?|Digging pits that catch rain|A bigger tractor|More salt|It is called zaï in West Africa.`),
g('Metals, mines and your phone','Dig it, melt it, use it, bin it?','mobile-phone',`
is found in a phone|lithium, copper, gold, cobalt|It holds over 30 elements.
is a problem with some mines|children at work, poisoned water, land stripped bare, unsafe tunnels|People and nature pay the price.`,`
ore = rock with metal in it
lithium = a light metal for batteries
cobalt = most of it comes from Congo
open-pit mine = a giant hole in the ground
finite = it will run out
urban mining = getting metals from old gadgets`,`
Which country mines the most cobalt?|The Democratic Republic of the Congo|Iceland|France|Some of it is dug by hand.
Where is there a lot of lithium under salt flats?|Chile and Bolivia|Ireland|Egypt|They pump up salty water and let it dry.
Is a metal renewable?|No, but it can be recycled|Yes|Only gold|It does not grow back.
Old phones hold more gold in a tonne than what?|Gold ore|Gold bars|Coins|That is why we should recycle them.
What is the best thing to do for the planet?|Keep your phone for longer|Buy one each year|Leave it in a drawer|Most of its harm is in the making.`),
g('GIS and satellite maps','Layers of facts on one map.','satellite',`
is a layer you could add to a digital map|crime, flood risk, bus stops, house prices|You can switch each one on or off.
uses a satellite|a sat nav, a weather forecast, a map of forest fires|Signals come from space.`,`
GIS = computer maps with layers of data
GPS = finds where you are
remote sensing = looking at Earth from far away
choropleth map = darker colour means more
data = facts and numbers
zoom = look closer`,`
Which satellites does a phone need to find you?|At least four|One|A hundred|It works out how far each one is.
A map has pale and dark areas for rain. What does dark mean?|More rain|Less rain|Night|Always check the key.
How do satellites help save forests?|They spot cutting within days|They plant trees|They shout|Rangers can go straight there.
Where would you put a new hospital? Which layers help?|People, roads and flood risk|Film stars|Flags|Look where the need is greatest.
What is a risk of location data?|Others may see where you are|Maps get heavy|Roads move|Check your settings.`),
gb('Spring look back',15,25,'tulip'),
/* ---- summer term: our region and the world ---- */
g('The United Kingdom: regions and jobs','What does each place do well?','tractor',`
is a region of England|the South West, the North East, the East Midlands|There are nine.
is a country in the UK|Scotland, Wales, Northern Ireland, England|There are four.`,`
region = a part of a country
primary sector = farming, fishing and mining
secondary sector = making things
tertiary sector = services such as shops and schools
deindustrialisation = when factories close
Silicon Fen = tech firms round Cambridge`,`
Which sector has most UK workers?|Tertiary|Primary|Secondary|About 8 in 10.
What was Sheffield famous for?|Steel|Fish|Silk|You may see its name on a knife.
What was the North East known for?|Coal and ships|Tea|Gold|Now it makes cars and wind turbine parts.
Why did docks in London turn into offices?|Ships got too big and moved down the river|They sank|A film was made|Canary Wharf was once a dock.
Which county grows a lot of wheat?|Norfolk|The Highlands|Snowdonia|It is flat and dry.`),
g('Rivers: a full story','Source, middle, mouth.','bridge-at-night',`
is found near the source|a V-shaped valley, a waterfall, rapids|The river is small and steep.
is found near the mouth|mudflats, a delta, a wide estuary|The river is slow and full of silt.`,`
erosion = wearing away
transportation = carrying along
deposition = dropping
meander = a big bend
oxbow lake = a bend that has been cut off
tributary = a small river that joins a bigger one`,`
On the outside of a bend, what happens?|The water is fast and wears the bank away|It drops sand|It stops|On the inside it drops sand.
How is an oxbow lake made?|A flood cuts through the neck of a bend|A cow digs it|It rains in one place|The old bend is left behind.
A waterfall moves back upstream. Why?|Soft rock under it is worn away|It is pushed|It is lazy|It leaves a steep gorge.
Which is the longest river in the UK?|The Severn|The Thames|The Trent|It is 354 km. The Thames is 346 km.
How do you measure how fast a stream is?|Time an orange over 10 m|Taste it|Look at it|Speed = distance ÷ time`),
g('Compare: my region, one in Europe, one in the Americas','Same, different, why?','triangular-flag',`
is about physical geography|hills, rivers, climate, soil|Nature made it.
is about human geography|jobs, homes, roads, language|People made it.`,`
physical geography = the natural world
human geography = people and what they build
similarity = how two places are alike
difference = how two places are not alike
population density = people for each square km
GDP per person = money made for each person`,`
Place A: 4,000 people on 10 km². What is the density?|400 per km²|40 per km²|40,000 per km²|4,000 ÷ 10 = 400
Which is a fair way to compare rain in two places?|The same months and units|One in inches, one in cm|One day each|Use a climate graph for each.
What is a good sentence to compare?|Both have mountains, but Peru’s are higher.|Peru is nice.|I like Wales.|Use both, but, while, whereas.
Why does a place far from the sea have hotter summers and colder winters?|The sea keeps the coast mild|It is lower|It has more shops|Water warms and cools slowly.
What should you add to a comparison?|Why they are different|A joke|A price|That is what makes it geography.`),
g('Time zones and the International Date Line','What day is it?','three-oclock',`
is ahead of London|Tokyo, Delhi, Sydney, Moscow|The Sun rises there first.
is behind London|New York, Los Angeles, Rio de Janeiro, Mexico City|The Sun rises there later.`,`
Greenwich = where 0° longitude runs
GMT = Greenwich Mean Time
meridian = a line from pole to pole
Date Line = near 180°, where the day changes
jet lag = when your body clock is wrong
British Summer Time = one hour ahead of GMT`,`
How many degrees does the Earth turn in one hour?|15°|24°|60°|360 ÷ 24 = 15
It is noon in London. New York is 5 hours behind. What time is it there?|7 am|5 pm|5 am|12 − 5 = 7
Kathmandu is 5 hours 45 minutes ahead of GMT. It is 6:00 GMT. What time is it there?|11:45|00:15|11:15|6:00 + 5:45 = 11:45
You fly east over the Date Line from Japan to Hawaii. What happens to the date?|You go back a day|You jump on a day|Nothing|You could have two birthdays!
Which country has one time zone though it is very wide?|China|Russia|The USA|In the far west the Sun rises very late.`),
g('Coasts: a case study','Will the village fall in the sea?','beach-with-umbrella',`
is a hard way to defend a coast|a sea wall, rock armour, groynes|It is built and costs a lot.
is a soft way to defend a coast|adding sand, planting dunes, letting a marsh flood|It works with nature.`,`
Holderness = the fastest eroding coast in Europe
managed retreat = let the sea take some land
groyne = a wooden wall that traps sand
longshore drift = sand moves along a beach
spit = a long arm of sand
stakeholder = someone with an interest in the choice`,`
Holderness loses about 2 m a year. How much in 50 years?|100 m|25 m|52 m|2 × 50 = 100
Groynes save one beach. What may happen further along?|It loses its sand|It grows|Nothing|The sand no longer reaches it.
Who might want a sea wall most?|Someone with a home on the cliff|A person far inland who pays the tax|A seal|Each has a point of view.
Why does soft clay wear away faster than chalk?|Its particles are loose and soak up water|It is brown|It is older|Rock type matters.
What is the hardest part of the choice?|There is not enough money to save it all|There is no sea|No one cares|Councils must choose.`),
g('Biomes: a deeper look','Why is it like that there?','deciduous-tree',`
is true of a tropical rainforest|rain nearly every day, four layers, thin soil, huge variety|It is near the Equator.
is true of a savanna|a wet and a dry season, long grass, big herds|It is between forest and desert.`,`
ecosystem = living things and their place, all linked
canopy = the leafy roof of a forest
food web = many food chains joined
nutrient cycle = goodness goes from plant to soil to plant
keystone species = many others depend on it
desertification = when dry land turns to desert`,`
Why is rainforest soil poor?|The goodness is in the plants, not the ground|It is cold|No leaves fall|Cut the trees and rain washes the soil away.
Wolves came back to Yellowstone. What changed?|Deer moved on, trees grew and even rivers changed|Nothing|It got hotter|Wolves are a keystone species.
What is the Great Green Wall?|Trees and grass planted across Africa|A wall in China|A hedge in Kent|It aims to hold back the desert.
What does palm oil have to do with orang-utans?|Forest is cleared for palms|They eat it|They sell it|Look for sustainable palm oil.
Which biome has the coldest winters: taiga or savanna?|Taiga|Savanna|They are the same|It is the snowy pine forest.`),
g('Plan a new town','Your map, your choices.','houses',`
should be near homes|a school, a park, a bus stop, a doctor|People need them often.
should be away from homes|a noisy factory, a rubbish tip, an airport|It could harm health or sleep.`,`
planner = decides what goes where
zone = an area for one use
green belt = land round a city kept free of homes
brownfield = land that was built on before
greenfield = land never built on
affordable = people can pay for it`,`
Why build on brownfield land first?|It saves the countryside|It is brown|It is always free|It may need cleaning up.
Which spot is worst for a care home?|On a flood plain|Near a shop|By a park|People there may not move fast.
A road is planned through a wood. Who should be asked?|Local people, drivers and wildlife groups|Nobody|Only builders|Then weigh it all up.
What makes a street safe for children?|Slow cars, wide paths and lights|Fast cars|No paths|Many towns now have 20 mph zones.
How can a town stay cool in a heatwave?|Trees, white roofs and water|Black tar|Taller cars|Shade can cut the heat by several degrees.`),
g('Fieldwork: a microclimate study','Where is the warmest spot at school?','sun-behind-cloud',`
is kit for this study|a thermometer, a wind meter, a compass, a map of the site|Take readings with care.
could make one spot warmer|a south-facing wall, dark tarmac, shelter from wind|Small places have their own climate.`,`
microclimate = the climate of a tiny place
anemometer = measures wind speed
aspect = the way a slope or wall faces
data table = where you write results
anomaly = a result that does not fit
evaluate = say what worked and what did not`,`
Why take all the readings at the same time of day?|It warms up through the day|To finish for lunch|It is a rule of maps|Then only the place changes.
Site A: 18, 19 and 20 °C. What is the mean?|19 °C|57 °C|20 °C|57 ÷ 3 = 19
Which side of a building gets most sun in the UK?|South|North|The roof only|The Sun is in the south at midday.
Where would you put a bench for winter?|South side, out of the wind|North side|In a wind tunnel|Your data can prove it.
How could you make the study better?|Take readings on more days|Use less paper|Ask one friend|More data makes it more reliable.`),
g('Great journeys and trade routes','Silk, spice and salt.','compass',`
was carried on the Silk Road|silk, spices, paper, ideas|It linked China and Europe.
is carried on trade routes now|containers, oil, data under the sea, cars|The map has changed but trade goes on.`,`
Silk Road = old routes across Asia
strait = a narrow piece of sea
Panama Canal = joins the Atlantic and the Pacific
Marco Polo = travelled from Venice to China
Belt and Road = China’s plan for new routes
pipeline = carries oil or gas a long way`,`
Which strait lies between Spain and Morocco?|Gibraltar|Dover|Bering|It is only 14 km wide.
How does a ship climb in the Panama Canal?|Locks fill with water|It is pulled by whales|It flies|It rises 26 metres to a lake.
Besides goods, what spread along the Silk Road?|Religions, inventions and disease|Mobile phones|Snow|Paper came west and plague did too.
Which city was rich from trade in salt and gold?|Timbuktu|Cardiff|Sydney|It is in Mali.
How is the internet like a trade route?|Cables cross the seas to link lands|It needs camels|It is slow|Over 95% of data goes by cable.`),
g('Our changing local area','What was, what is, what could be?','houses',`
is a sign that a place is growing|new homes, a bigger school, more buses|People move in.
is a sign that a place is in decline|boarded-up shops, fewer trains, young people leave|Work may have gone.`,`
regeneration = giving an area new life
decline = getting worse
gentrification = when rents rise and locals must leave
community = people who share a place
proposal = a plan you put forward
council = runs local services`,`
What can you compare to see change?|Old and new maps and photos|Two clouds|Two shoes|Look at the same spot.
Who can you ask to change your area?|Your council or MP|The Pope|A shop in France|Write a polite letter with proof.
What helped bring new life to east London in 2012?|The Olympic Park|A volcano|A canal to Rome|Some gained and some had to move.
Which one is a good idea for an empty shop?|A youth club or repair café|A landfill|Nothing at all|Ask what people need.
What makes a proposal strong?|A map, data and the views of local people|Big letters|A joke|Say who it helps, too.`),
g('Geography in the news','Where, what, why, so what?','newspaper',`
is a question a geographer asks|where is it, why there, who is affected, how is it changing|It joins the physical and the human.
is a question for someone else|who won the match, what is the lead singer’s name|It is not about place.`,`
issue = something people disagree on
scale = local, national or global
source = where the facts come from
bias = leaning to one side
interdependence = we all rely on each other
prediction = what may happen next`,`
A headline says “Island vanishes!” What do you check first?|Where it is and who says so|The font|The price of the paper|Then look at a satellite picture.
Which news story is about physical geography?|A volcano erupts|A new law|A film prize|People may be affected too.
Bread costs more after a drought far away. What does this show?|Interdependence|Bias|Erosion|We are all linked.
Two papers give different numbers. Why?|They used different sources or dates|One is upside down|Maths is broken|Look for the first source.
How can you share an issue well?|A map, a fact, a face and a question|A shout|A long list|People care about people.`),
g('World quiz: put it all together','From your street to the whole Earth.','globe-with-meridians',`
is a capital city|Canberra, Ottawa, Brasília, Cairo|It is where the government sits.
is a big city but not a capital|Sydney, Toronto, São Paulo, Mumbai|Do not be fooled!`,`
Vatican City = the smallest country
Russia = the largest country by area
India = the country with the most people
Pacific = the largest ocean
Sahara = the largest hot desert
Greenland = the largest island`,`
What is the capital of Turkey?|Ankara|Istanbul|Izmir|Istanbul is bigger.
How many countries are in the UN?|193|93|50|South Sudan joined in 2011.
Which continent has the most countries?|Africa|Asia|Europe|It has 54.
Which line passes through Brazil, Kenya and Indonesia?|The Equator|The Arctic Circle|The Tropic of Cancer|It is at 0° latitude.
Which mountain is the tallest from base to tip, under the sea and all?|Mauna Kea|Everest|Ben Nevis|It is in Hawaii and over 10 km tall.`),
gb('The whole year look back',1,38,'trophy','This is everything you learned in Year 6. Well done for getting here!')
];
COURSE[6].geography.days=1;
}
