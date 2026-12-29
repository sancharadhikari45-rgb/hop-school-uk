/* YEAR 10 HISTORY AND GEOGRAPHY (ages 14 to 15). 39 weeks each, one lesson a week.
   History: medicine through time, Germany 1918 to 1939, the American West, Elizabethan England and the Cold War.
   Geography: hazards, climate, coasts, fieldwork, cities, development, resources, the UK, China and the oceans.
   The line formats are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:h,back:hb}=KIT.weeks('history',10), {wk:g,back:gb}=KIT.weeks('geography',10);
COURSE[10]=COURSE[10]||{};
COURSE[10].history=[
/* ---- autumn term: medicine through time ---- */
h('Medicine in the Middle Ages','Blood, phlegm, black bile, yellow bile.','alembic',`
was a natural idea about illness|the four humours, bad air|It did not need God to explain it.
was a belief about God or the stars|a punishment for sin, the planets in a bad line|People prayed or looked at star charts.`,`
four humours = blood, phlegm, black bile and yellow bile
miasma = bad air that was thought to cause disease
physician = a trained doctor whom only the rich could pay
apothecary = a person who mixed and sold medicines
barber surgeon = a man who cut hair, pulled teeth and did small operations
bloodletting = taking blood to balance the humours
urine chart = a wheel of colours used to work out an illness`,`
Which two Greeks and Romans shaped medieval medicine?|Hippocrates and Galen|Plato and Caesar|Homer and Nero|Their books were used for over 1,000 years.
What was Galen’s theory of opposites?|Treat a cold illness with something hot|Do the opposite of the doctor|Sleep by day|Too much phlegm? Eat pepper.
Why did the Church like Galen?|He said that the body had a maker|He was a monk|He was a bishop|So his ideas were hard to question.
What were most medieval hospitals for?|Care, rest and prayer|Operations|Training doctors|Many would not let in people with a disease that could spread.
Who treated most sick people?|Women at home|Physicians|Surgeons|They knew herbs, and it was free.`),
h('The Renaissance of the body','Look for yourself!','brain',`
was an idea of Vesalius|the jaw is one bone, look inside real bodies, Galen made mistakes|He published in 1543.
was an idea of Harvey|the heart is a pump, blood goes round and round, veins have valves|He published in 1628.`,`
anatomy = how the body is put together
dissection = cutting up a dead body to learn from it
Renaissance = a rebirth of learning
ligature = a thread tied round a blood vessel
Royal Society = a group of scientists that began in 1660
printing press = the machine that spread new ideas fast
cautery = burning a wound shut`,`
Who wrote The Fabric of the Human Body?|Vesalius|Harvey|Paré|He found over 200 mistakes in Galen.
What did Ambroise Paré use when his hot oil ran out?|Egg yolk, rose oil and turpentine|Sea water|Beer|The men healed better. It was luck, and good watching.
What did William Harvey prove?|The heart pumps blood round the body|Blood is made in the liver|The heart is hot|Galen had thought that the body burned blood up.
Why did Harvey’s work change little at first?|It did not help to cure anyone yet|It was secret|It was wrong|Doctors went on bleeding their patients.
Which king set up the Royal Society by charter?|Charles II|Henry VIII|John|Its motto is: take nobody’s word for it.`),
h('Two plagues','1348 and 1665. What had they learned?','bug',`
was tried in the plague of 1348|whipping yourself in the street, a walk to a holy place|They thought that God was angry.
was tried in the plague of 1665|a red cross on the door, watchmen, plague doctors in beak masks|The town rulers did much more this time.`,`
bubo = a black lump in the armpit or groin
quarantine = keeping people apart in case they are ill
flagellant = a person who whipped himself to say sorry to God
searcher = a woman who checked what people had died of
plague doctor = a man in a mask with a beak full of herbs
bill of mortality = a list of the dead each week
epidemic = a disease that spreads through a whole area`,`
What really carried the plague?|Fleas on rats|Cats and dogs|Bad smells|No one knew this until the 1890s.
How long was a house shut up in 1665?|40 days|4 days|A year|Quarantine comes from the Italian for forty.
What was the mistake of killing cats and dogs in 1665?|They kept the rats down|They were sacred|They were cheap|About 200,000 cats may have been killed.
How many people died of plague in London in 1665?|About 100,000|About 1,000|About 5 million|That was about a fifth of the city.
What did people blame both times?|God, bad air and the planets|Germs|Water|Ideas had changed far less than you may think.`),
h('Jenner and smallpox','A milkmaid, a boy and a brave idea.','cow-face',`
helped Jenner to succeed|money from Parliament, careful tests, his chat with milkmaids|He got £30,000 for his work.
held Jenner back|angry inoculators, a Church that said it was wrong, not knowing why it worked|Germs had not been found yet.`,`
inoculation = giving someone a mild dose of a disease on purpose
vaccination = giving something harmless so that you do not catch a disease
smallpox = a killer disease that left deep scars
cowpox = a mild disease that milkmaids caught
compulsory = you must do it
eradicate = get rid of for good
vacca = the Latin word for cow`,`
Who was the boy that Jenner tested in 1796?|James Phipps|Oliver Twist|John Snow|He was 8. This test would not be allowed today.
What did Jenner see about milkmaids?|They got cowpox, but not smallpox|They were tall|They never slept|He then tested the idea again and again.
Who brought inoculation to Britain from Turkey?|Lady Mary Wortley Montagu|Florence Nightingale|Queen Anne|She had her own children done in the 1710s and 1720s.
When did Britain make the vaccine compulsory for babies?|1853|1796|1948|The state had begun to act on health.
When was the world free of smallpox?|1980|1880|1918|It is the only human disease that has been wiped out.`),
h('Florence Nightingale and Mary Seacole','A lamp, a hut and a lot of soap.','hospital',`
was done by Florence Nightingale|a school for nurses in London, a book called Notes on Nursing, charts of why soldiers died|She changed how hospitals were built and run.
was done by Mary Seacole|a hotel near the front in Crimea, a book about her own adventures|She paid her own way there.`,`
Crimean War = Britain, France and Turkey against Russia, 1853 to 1856
sanitation = keeping things clean and getting rid of waste
ward = a big room of beds in a hospital
pavilion plan = hospital blocks with plenty of air and light
statistics = facts in numbers
prejudice = judging people before you know them
matron = the nurse in charge`,`
Where was Nightingale’s hospital in the war?|Scutari|Paris|Kingston|It is in what is now Istanbul.
How far did the death rate fall there?|From about 40% to 2%|From 5% to 4%|It went up|Clean drains made the biggest change.
Where was Mary Seacole born?|Jamaica|Turkey|London|Her mother was a healer who ran a boarding house.
What did Nightingale think caused disease?|Bad air|Germs|Sin|She was wrong about why, but clean wards still worked.
What did she open in 1860?|A training school for nurses|A theatre|A shop|It was at St Thomas’ Hospital.`),
h('Pain, blood and germs in surgery','Before 1846, you were awake.','syringe',`
stopped pain|chloroform, ether, laughing gas|These are anaesthetics.
fought germs in surgery|carbolic acid, steam-cleaned tools, rubber gloves|They keep a wound from going bad.`,`
anaesthetic = something that puts you to sleep or stops pain
antiseptic = something that kills germs on a wound
aseptic = with no germs there at all
amputate = cut off a limb
carbolic acid = the spray that Lister used
black period = a time when more people died after surgery than before
transfusion = giving someone blood`,`
Who tried chloroform out at a dinner party?|James Simpson|Joseph Lister|Louis Pasteur|His friends all fell asleep under the table in 1847.
Which famous person used chloroform for a birth in 1853?|Queen Victoria|Mary Seacole|Jane Austen|After that, it became popular.
Why did more people die of surgery at first with chloroform?|Longer, deeper operations let in more germs|They drank it|It was poison|This was the black period of surgery.
Who used carbolic acid from 1865?|Joseph Lister|John Snow|Edward Jenner|The death rate in his wards fell from 46% to 15%.
Who found blood groups in 1901?|Karl Landsteiner|Robert Koch|Paul Ehrlich|Now blood could be shared more safely.`),
h('Germ theory','Pasteur saw it. Koch named the killers.','microbe',`
was done by Louis Pasteur|germ theory in 1861, a vaccine for rabies|He was French, and he began with beer and milk.
was done by Robert Koch|finding the germ that causes TB, dyes that show up germs|He was a German doctor.`,`
spontaneous generation = the old idea that rot makes germs
germ theory = the idea that germs cause disease
bacteria = tiny living things, some of which make us ill
rival = someone you try to beat
TB = tuberculosis, a disease of the lungs
magic bullet = a drug that kills one germ and leaves you unharmed
microbiologist = a scientist who studies tiny life`,`
What did Pasteur’s swan-neck flask prove?|Germs come from the air|Germs come from rot|Swans are clean|Broth went bad only when air could get in.
Why did Pasteur and Koch race each other?|France and Germany were rivals after a war|They were brothers|For a football cup|Both governments paid for teams.
What was the first magic bullet?|Salvarsan 606|Aspirin|Penicillin|It treated syphilis, and it came out in 1909.
Which British doctor did not believe in germs at first?|Henry Bastian|Lister|Snow|New ideas take time to win.
What did Koch use to grow germs?|Agar jelly|Bread|Ice|His helper, Petri, made the dish.`),
h('Cholera and public health','Take the handle off the pump!','potable-water',`
made the government act|the Great Stink of 1858, Snow’s map, votes for working men|Leaders now had a reason to care.
stopped the government acting|the belief in laissez-faire, rich people who did not want to pay|Laissez-faire means leave it alone.`,`
cholera = a disease of dirty water that can kill in a day
laissez-faire = the idea that the government should leave things alone
public health = keeping a whole town well
sewer = a pipe that takes waste away
cesspit = a hole for toilet waste
epidemiology = the study of how disease spreads
slum = a street of poor, crowded houses`,`
Who linked cholera to a water pump in Broad Street?|John Snow|Edwin Chadwick|Joseph Bazalgette|He drew a map of the deaths in 1854.
Who built London’s sewers after the Great Stink?|Joseph Bazalgette|Isambard Brunel|John Snow|He made the pipes big. We still use them.
What was weak about the 1848 Public Health Act?|Towns did not have to obey it|It was in Latin|It banned water|It was only a choice.
What did the 1875 Public Health Act do?|Made towns give clean water and drains|Gave free doctors|Shut all pubs|This time they had to.
What did Chadwick’s report of 1842 say?|Poor living conditions made people ill|Beer cures all|The poor were rich|It would be cheaper to clean up, he argued.`),
h('Medicine on the Western Front','Gas, mud and new ideas.','ambulance',`
was part of the chain of care|a stretcher bearer, a dressing station, a casualty clearing station, a base hospital|A hurt man moved back from one to the next.
was a new help for the wounded|the Thomas splint, mobile X-ray vans, a blood bank|These were made or improved in the war.`,`
trench foot = a foot that rots from standing in cold water
shell shock = damage to the mind from war
gas gangrene = an infection from germs in the soil
shrapnel = bits of metal from a shell
RAMC = the army’s doctors and stretcher bearers
FANY = women who drove ambulances
plastic surgery = rebuilding skin and faces`,`
What did the Thomas splint do?|Kept a broken leg still|Stopped gas|Cleaned water|Deaths from broken thighs fell from 80% to 20%.
What did sodium citrate do for blood?|Stopped it clotting, so it could be stored|Made it red|Warmed it|The first blood depot was at Cambrai in 1917.
Who rebuilt soldiers’ faces?|Harold Gillies|Alexander Fleming|John Snow|He is called the father of plastic surgery.
What was built under the town of Arras?|A hospital in tunnels|A school|A palace|It had 700 beds and electric light.
How did soldiers fight trench foot?|Dry socks and whale oil|More tea|Tight boots|Men checked each other’s feet.`),
h('Penicillin','Mould, luck and very hard work.','test-tube',`
was the work of Fleming|a dirty dish seen in 1928, a paper that few people read|He found it, but he could not make much of it.
was the work of Florey and Chain|tests on eight mice, bedpans full of mould, a trip to ask the USA for help|They turned it into a real drug.`,`
penicillin = the first antibiotic
antibiotic = a drug that kills bacteria
mould = a fluffy fungus
mass production = making something in huge amounts
trial = a careful test of a drug
resistance = when germs are no longer killed by a drug
Nobel Prize = a world prize for great work`,`
Where did Fleming work?|St Mary’s Hospital, London|Oxford|Paris|He came back from a holiday to find mould on a dish.
Who was the first patient, in 1941?|A policeman, Albert Alexander|A queen|A child actor|He got better, and then the drug ran out, and he died.
Why did the USA help to make penicillin in 1942?|It had joined the war|It was cheap|It was bored|There was enough for D-Day in 1944.
Who worked out the shape of penicillin?|Dorothy Hodgkin|Marie Curie|Rosalind Franklin|She used X-rays in 1945.
Who got the Nobel Prize for it?|Fleming, Florey and Chain|Only Fleming|No one|It was in 1945.`),
h('Modern medicine','From the NHS to the genome.','dna',`
is a way to find illness|an MRI scan, an ultrasound, a blood test|It helps a doctor to see the problem.
is a way to treat illness|a transplant, keyhole surgery, chemotherapy|It helps to make you better.`,`
NHS = free health care for all since 1948
Beveridge Report = the 1942 plan to fight five giants
transplant = putting an organ from one person into another
keyhole surgery = operating through a tiny cut
Human Genome Project = the work to read all human DNA
life expectancy = how long people live on average
prevention = stopping a problem before it starts`,`
Who set up the NHS?|Aneurin Bevan|William Beveridge|Winston Churchill|It began on 5 July 1948.
Who found the shape of DNA in 1953?|Crick and Watson, with help from Franklin and Wilkins|Fleming|Pasteur|Now some illnesses could be traced to genes.
Who did the first heart transplant, in 1967?|Christiaan Barnard|Joseph Lister|Harold Gillies|It was in Cape Town.
What did Doll and Hill prove in the 1950s?|Smoking is linked to lung cancer|Tea is bad|Milk is good|They studied thousands of doctors.
How has the government fought smoking?|Bans, taxes and plain packs|Free cigarettes|It has not|Smoking in indoor public places was banned in England in 2007.`),
h('What makes medicine change?','War, luck, money, genius or the state?','gear',`
was helped by war|plastic surgery, mass-made penicillin, blood banks|Need and money came together.
was helped by luck|Fleming’s mould, Paré’s empty pot of oil|They also had to notice it.`,`
factor = a thing that helps to cause change
turning point = a moment when things really change
continuity = when things stay the same
technology = tools and machines
role of the individual = what one person did
significance = how much something matters
chronology = the order of events`,`
What did the microscope make possible?|Seeing germs|Seeing stars|Longer sleep|No microscope, no germ theory.
Which factor helped Harvey most: war or technology?|Technology, as he had seen water pumps|War|Neither|The pump gave him the idea.
Which of these shows continuity?|Bleeding patients from 1250 to the 1800s|The first vaccine|The NHS|The same cure was used for 600 years.
What did the printing press do for Vesalius?|Spread his drawings across Europe|Paid his rent|Cut up bodies|Ideas that spread are hard to stop.
How do you write a strong judgement?|Say which factor matters most, and why|List all facts|Tell a story|Show how the factors link too.`),
h('Public health then and now','Who should keep us well?','shower',`
happened in a medieval town|rakers clearing the streets, monks with clean piped water|It was the 1200s to the 1400s.
happened in modern times|a ban on smoking in pubs, sugar tax, vaccine text messages|It was after 2000.`,`
gong farmer = a man who emptied cesspits at night
welfare state = the government caring for all, from birth to death
Liberal reforms = help for children, the old and the ill from 1906
National Insurance = money from your pay for when you are ill
pandemic = a disease that spreads across the world
lockdown = a time when people must stay at home
campaign = a push to change what people do`,`
How many men failed the army’s health test in 1899, in some poor towns?|A third or more|None|Just one|The state was shocked. School meals soon followed.
What did the 1906 law let councils give?|Free school meals|Free cars|Free houses|A hungry child cannot learn.
What killed over 50 million people in 1918 and 1919?|Flu|Cholera|Smallpox|It killed more people than the war.
When was the first Covid-19 vaccine given outside a trial?|December 2020|March 1990|July 2015|Margaret Keenan in Coventry was the first, aged 90.
How was that vaccine made so fast?|Money, teamwork and years of earlier work|Luck alone|No tests|Many steps ran side by side.`),
hb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: Germany 1918 to 1939 ---- */
h('Germany, 1919: a new start','A new republic with old enemies.','scroll',`
was a strength of the Weimar constitution|votes for women, a fair share of seats for each party, free speech|It was one of the fairest in the world.
was a weakness of the Weimar constitution|Article 48, lots of small parties, weak groups of parties in power|It was hard to get things done.`,`
Weimar Republic = Germany’s government from 1919 to 1933
constitution = the rules for how a country is run
Reichstag = the German parliament
chancellor = the head of the German government
Article 48 = the rule that let the president rule alone in a crisis
coalition = parties that join up to govern
abdicate = give up the throne`,`
Who was the first president of the Weimar Republic?|Friedrich Ebert|Adolf Hitler|Paul von Hindenburg|He was a social democrat.
Who were called the November Criminals?|The politicians who signed the armistice|Bank robbers|Soldiers|It was a cruel lie. The army had already lost.
What was the stab in the back myth?|The army was betrayed at home|Caesar was killed|A spy was caught|It made people hate the new Republic.
How much was Germany told to pay in 1921?|£6.6 billion|£6 million|Nothing|These payments were called reparations.
Which clause blamed Germany for the war?|Article 231|Article 48|Article 1|It was called the war guilt clause.`),
h('1923: the year it fell apart','A loaf for 200 billion marks.','money-with-wings',`
lost out in the inflation of 1923|people with savings, pensioners, workers on a fixed wage|Their money became worth nothing.
gained from the inflation of 1923|people with debts, farmers, people with foreign money|Debts were easy to pay off. Food kept its value.`,`
hyperinflation = prices going up out of control
Spartacists = communists who rose up in 1919
Freikorps = armed bands of ex-soldiers
Kapp Putsch = a right-wing try for power in 1920
Ruhr = Germany’s main area for coal and steel
passive resistance = saying no without a fight
putsch = a try to grab power by force`,`
Why did France march into the Ruhr in January 1923?|Germany had missed a payment|For a holiday|To help|It took coal and steel in place of money.
What did German workers do?|They went on strike|They cheered|They joined France|The government printed money to pay them.
Who led the Spartacists?|Rosa Luxemburg and Karl Liebknecht|Hitler and Röhm|Ebert and Kapp|Both were murdered by the Freikorps.
How was the Kapp Putsch stopped?|Workers went on strike|The army shot at it|It rained|Berlin had no gas, water or trains.
What did people burn in 1923 to keep warm?|Banknotes|Cars|Bread|It was cheaper than wood.`),
h('The golden years','Stresemann makes friends and borrows money.','saxophone',`
was a success abroad for Stresemann|the Locarno Pact, joining the League of Nations, the Kellogg-Briand Pact|Germany was trusted once more.
was a success at home for Stresemann|the Rentenmark, new homes, new factories|Life got better for many people.`,`
Rentenmark = the new money of November 1923
Dawes Plan = US loans and smaller payments in 1924
Young Plan = a deal in 1929 to cut what Germany owed
Locarno Pact = a promise to respect borders, in 1925
Bauhaus = a school of clean, modern design
expressionism = art that shows strong feelings
cabaret = late-night shows of song and jokes`,`
Who was Gustav Stresemann?|Chancellor, and then foreign minister|A painter|A general|He died in October 1929, just before the crash.
Where did most of the loans come from?|The USA|Russia|France|That was good news until 1929.
When did Germany join the League of Nations?|1926|1919|1933|It was seen as a great power again.
Which film from 1927 shows a city of the future?|Metropolis|Star Wars|Jaws|It was made by Fritz Lang.
Why were the golden years a bit fragile?|They stood on borrowed money|They were cold|No one voted|Take the loans away, and it all falls.`),
h('The first Nazis','A beer hall, a march and a prison cell.','warning',`
was in the 25-point plan of 1920|tear up the Treaty of Versailles, take rights from Jews, a strong central government|It mixed nationalism and socialism.
came after the Munich Putsch|a short time in prison, a book called Mein Kampf, a plan to win votes|Hitler changed his methods.`,`
NSDAP = the full short name of the Nazi Party
SA = the brown-shirted storm troopers
SS = Hitler’s black-uniformed guard
Führer = leader
swastika = an old Asian sign that the Nazis misused
antisemitism = hatred of Jews
Mein Kampf = Hitler’s book, which means My Struggle`,`
When was the Munich Putsch?|November 1923|January 1933|June 1919|Hitler thought that the time was right in the crisis.
Who marched beside Hitler?|General Ludendorff|Stresemann|Ebert|He was a hero from World War I.
How long did Hitler really spend in prison?|About nine months|Five years|A week|The judges were kind to him.
How many seats did the Nazis win in 1928?|12|230|491|In good times, few people wanted them.
Who ran the SA at first?|Ernst Röhm|Joseph Goebbels|Hermann Göring|Hitler had him killed in 1934.`),
h('How did Hitler become chancellor?','Six million out of work.','chart-decreasing',`
helped Hitler to win votes|the Depression, radio and posters, fear of communists, his speeches|He promised work and bread.
was a deal behind closed doors|von Papen’s plan to control Hitler, Hindenburg saying yes at last|They thought that they could tame him.`,`
unemployment = having no job
Great Depression = the world slump after 1929
President Hindenburg = the old general who was head of state
von Papen = the man who talked Hindenburg into choosing Hitler
von Schleicher = the chancellor just before Hitler
rally = a huge meeting with flags and speeches
extreme = far from the middle in politics`,`
How many Germans had no job by January 1933?|About 6 million|About 600|About 60 million|That was one worker in three.
How did the Nazis do in July 1932?|They were the biggest party, with 230 seats|They won every seat|They lost all|But it was not more than half.
When did Hitler become chancellor?|30 January 1933|9 November 1923|1 September 1939|He was chosen by Hindenburg. He was not elected to the job.
Who came second in the vote for president in 1932?|Hitler|Papen|Stresemann|Hindenburg won.
Why did rich factory owners back Hitler?|They feared the communists|They liked his art|He was rich|A communist state would take their factories.`),
h('From chancellor to dictator','It took him 18 months.','fire',`
helped Hitler to crush other parties|the Reichstag fire, the Enabling Act, the ban on new parties|By July 1933 there was just one legal party.
helped Hitler to win over the army|the Night of the Long Knives, an oath of loyalty|The generals disliked the SA.`,`
dictator = a ruler with total power
Enabling Act = the law that let Hitler make laws on his own
Night of the Long Knives = when Hitler had the SA leaders killed
Gleichschaltung = bringing everything in line with the Nazis
oath = a very serious promise
decree = an order that has the power of law
totalitarian = controlling every part of life`,`
Who was blamed for the Reichstag fire?|Marinus van der Lubbe, a communist|Göring|A cleaner|Thousands of communists were locked up.
What did the Enabling Act of March 1933 allow?|Hitler could make laws without the Reichstag|All could vote|Free speech|In effect, democracy was over.
What happened to trade unions in May 1933?|They were banned|They grew|They won|A Nazi labour front took their place.
When was the Night of the Long Knives?|June 1934|June 1940|June 1919|Up to 400 may have been killed.
What did Hitler do when Hindenburg died in August 1934?|Made himself president as well: the Führer|Held an election|Left Berlin|The army swore to obey him in person.`),
h('The police state','Who is listening?','ear',`
was part of the Nazi police state|the Gestapo, the SS, the first camps, Nazi judges|People lived in fear.
was a safe thing to do in Nazi Germany|hanging a swastika flag, giving money to the Winter Relief|Not doing it could get you noticed.`,`
Gestapo = the secret police
SD = the Nazi spy service inside the party
concentration camp = a prison camp with no trial and no rights
informer = a person who tells on others
People’s Court = a Nazi court for political crimes
Himmler = the head of the SS
Concordat = a deal between Hitler and the Pope in 1933`,`
Who ran the SS?|Heinrich Himmler|Joseph Goebbels|Albert Speer|From 1936 he ran all of the police.
Where was the first big camp, in 1933?|Dachau|Auschwitz|Warsaw|It was near Munich.
How did the Gestapo learn most things?|People told on each other|Secret cameras|Magic|There were far fewer officers than people thought.
What did the Concordat promise?|Hitler would leave Catholics alone|Free food|A new church|He soon broke it.
Which pastor was sent to a camp for speaking out?|Martin Niemöller|Ludwig Müller|Martin Luther|First they came for the socialists, and I did not speak out...`),
h('Propaganda','Say it loud. Say it again.','megaphone',`
was used for Nazi propaganda|cheap radios, the Nuremberg rallies, films, the 1936 Olympics|Goebbels wanted it to be everywhere.
was banned by the Nazis|jazz, books by Jewish writers, modern art|They called it degenerate.`,`
propaganda = messages made to change what you think
Goebbels = the minister of propaganda
censorship = banning words or pictures
People’s Receiver = a cheap radio that could not get foreign stations
Leni Riefenstahl = the woman who filmed the rallies
book burning = a bonfire of banned books
cult of the Führer = making Hitler look like a saviour`,`
What happened in Berlin on 10 May 1933?|Students burned about 20,000 books|A football cup|A flood|Where they burn books, they will in the end burn people, wrote Heine.
Who won four golds at the 1936 Olympics?|Jesse Owens|Max Schmeling|Carl Lewis|A Black American ruined the Nazi story.
What share of homes had a radio by 1939?|About 70%|About 7%|All|It was the highest in the world.
Why did posters show Hitler with children?|To make him look kind|He was a teacher|He had five|It hid what he really was.
How is a poster useful to a historian?|It shows what the Nazis wanted people to think|It shows the truth|It is not|Ask who made it, and why.`),
h('Children and women under the Nazis','Indoctrinate them young.','children-crossing',`
was taught more in Nazi schools|PE, race studies, history with a Nazi twist|They wanted soldiers and mothers.
was expected of women in Nazi Germany|having many children, giving up work, plain clothes and flat shoes|Children, kitchen, church was the slogan.`,`
Hitler Youth = the Nazi group for boys
League of German Maidens = the Nazi group for girls
indoctrinate = teach someone to believe without question
Mother’s Cross = a medal for having many children
Lebensborn = a scheme to have children for the SS
Napola = a school for future Nazi leaders
Aryan = the Nazi word for their made-up master race`,`
What did a woman with eight children get?|A gold medal|A car|A house|Four gave you a bronze one.
From which year did all have to join the Hitler Youth?|1936 on, and it was tightened in 1939|1923|1945|Other youth clubs had been shut down.
What did boys do in the Hitler Youth?|March, camp and train to fight|Paint|Cook|Many liked the fun at first.
What did a loan for newly married couples need?|The wife gave up her job|Two dogs|A big house|You paid back less for each child.
Why did women go back to work by 1937?|Factories needed them for weapons|They won a strike|Men had gone home|The Nazis went against their own ideas.`),
h('Persecution','It happened step by step.','candle',`
happened before 1936|the boycott of Jewish shops, the Nuremberg Laws, Jews banned from state jobs|These were the first steps, from 1933 to 1935.
happened in 1938 or later|Kristallnacht, a yellow star on clothes, Jewish children banned from German schools|It got worse and worse.`,`
persecution = treating a group cruelly for who they are
boycott = refuse to buy from
Nuremberg Laws = the laws that took citizenship from Jews
Kristallnacht = the night when shops and synagogues were smashed
synagogue = a Jewish place of worship
Kindertransport = the trains that brought about 10,000 children to Britain
Roma = a people whom the Nazis also murdered`,`
What did the Nuremberg Laws of 1935 ban?|Marriage between Jews and other Germans|All music|Cars|Jews were no longer citizens.
What happened on 9 and 10 November 1938?|Kristallnacht|The Olympics|The Putsch|About 30,000 Jewish men were sent to camps.
Who else was persecuted?|Roma, disabled people, gay men, Jehovah’s Witnesses|Bakers|Farmers|Anyone who did not fit.
How many Jews lived in Germany in 1933?|About 500,000|About 50 million|About 500|That is less than 1% of the people.
What does this story warn us about?|Hate grows if no one stops it|Trains|Weather|It began with words.`),
h('Work, and those who said no','Hidden jobless, edelweiss and jazz.','white-flower',`
opposed the Nazis|the Edelweiss Pirates, the Swing Youth, the White Rose|They were young, and very brave.
was a Nazi plan for jobs|building autobahns, the army call-up, the Labour Service|It cut the number who had no job.`,`
autobahn = a German motorway
Strength through Joy = cheap trips and shows for workers
RAD = the six months of labour that young men had to do
rearmament = building up weapons
invisible unemployment = jobless people who were not counted
Edelweiss Pirates = young rebels named after a flower
White Rose = students who gave out leaflets in Munich`,`
Who were left out of the jobless numbers?|Jews, and women who lost their jobs|Soldiers|Farmers|So the numbers looked better than they were.
What was the car that workers saved for but never got?|The Volkswagen|The Mini|The Ford T|The war came first.
Who led the White Rose?|Hans and Sophie Scholl|Ernst and Karl|Anne and Margot|They were killed in 1943. Sophie was 21.
Who tried to blow up Hitler in July 1944?|Colonel von Stauffenberg|Göring|Churchill|A table leg saved Hitler.
Why was there so little open opposition?|Fear, propaganda, and some liked the jobs|No one cared|It was legal|Speaking out could mean death.`),
hb('Spring look back',15,25,'tulip'),
/* ---- summer term: American West, Elizabethan England, Cold War ---- */
h('The Plains Nations','The bison was a whole supermarket.','bison',`
was made from the bison|a tipi, warm robes, bowstrings, glue|Nothing was wasted.
came from somewhere else|horses from Spain, guns from traders|Horses changed life on the Plains.`,`
Plains = the wide grass lands in the middle of North America
nomad = a person who moves from place to place
tipi = a tent of skins that is quick to move
Lakota = one of the Sioux nations
counting coup = touching an enemy to show how brave you are
band = a group of families who live together
sacred = holy`,`
Who first lived on the Plains?|Native American nations|Cowboys|The Spanish|Lakota, Cheyenne, Comanche, Crow and more.
Why did they move camp often?|To follow the bison|For fun|To find gold|A tipi could be packed in about ten minutes.
How did they see the land?|No one can own it|It is for sale|It is dead|The settlers did not agree. That led to war.
Why was a chief not like a king?|He led by respect, and could not force anyone|He was too old|He had no horse|The council talked until they agreed.
Which hills are sacred to the Lakota?|The Black Hills|The Blue Hills|The Seven Hills|Gold was found there in 1874.`),
h('Going west','Manifest destiny: we are meant to have it.','locomotive',`
pulled settlers west|free land, gold in California, good farm land in Oregon|These were reasons to go.
was a danger on the trail|cholera, rivers, mountains in the snow|About one in ten or twenty may have died.`,`
manifest destiny = the belief that white Americans were meant to have the whole land
migrant = a person who moves to live in a new place
Oregon Trail = the 2,000-mile path to the west coast
Homestead Act = the 1862 law that gave farmers land
prospector = a person who looks for gold
Mormons = a Christian group who went to Salt Lake City
sod house = a house made of bricks of earth and grass`,`
When was gold found in California?|1848|1776|1912|The next year’s rush gave us the 49ers.
How much land did the Homestead Act give?|160 acres|1 acre|16,000 acres|You had to farm it for five years.
Who led the Mormons west?|Brigham Young|Abraham Lincoln|Buffalo Bill|They dug ditches to water the dry land.
What happened to the Donner Party in 1846?|They got stuck in the snow, and some ate the dead|They found gold|They had cake|They had taken a short cut.
What was joined at Promontory in 1869?|The railway from coast to coast|Two rivers|Two states|Chinese and Irish workers built most of it.`),
h('Cowboys and settlers','Barbed wire changed everything.','cowboy-hat-face',`
helped farmers on the Plains|barbed wire, the wind pump, dry farming, tough wheat|They could now live with little water or wood.
hurt the cattle ranchers|the cruel winter of 1886, overgrazing, the end of the open range|The great days of the cowboy lasted about 20 years.`,`
ranch = a big cattle farm
cattle drive = walking cows to a railway town
open range = land with no fences
cow town = a railway town where cattle were sold
vigilante = a person who takes the law into their own hands
exoduster = a Black American who left the South for Kansas
range war = a fight between ranchers over land`,`
Which town did Joseph McCoy build for cattle?|Abilene|New York|Oregon City|A cow cost $5 in Texas and $40 in the north.
How many cowboys were Black or Mexican?|About a quarter to a third|None|Nearly all|Films have often left them out.
Who led the Exodusters in 1879?|Benjamin Singleton|Jesse James|Custer|About 40,000 went to find freedom and land.
What did Joseph Glidden patent in 1874?|Barbed wire|The tractor|Jeans|It was cheap, and it needed little wood.
What was the Johnson County War about?|Big ranchers against small farmers|Gold|Slavery|It was in Wyoming in 1892.`),
h('The end of the open Plains','Broken promises.','feather',`
was a win for the Plains nations|Little Bighorn, Red Cloud’s War|They beat the US Army both times.
was a disaster for the Plains nations|Sand Creek, Wounded Knee, the end of the bison|Many families were killed or left to starve.`,`
reservation = a small area where Native Americans had to live
treaty = a written promise between nations
massacre = the killing of many people who cannot fight back
Ghost Dance = a dance to bring back the old life
Dawes Act = the 1887 law that split up tribal land
assimilate = make people give up their own way of life
sheriff = the person who keeps the law in a county`,`
Who beat Custer at Little Bighorn in 1876?|Sitting Bull and Crazy Horse’s warriors|The French|Cowboys|About 260 US soldiers died.
What happened at Wounded Knee in 1890?|The army killed around 250 or more Lakota|A peace party|A race|Many were women and children.
How many bison were left by 1889?|About 1,000 or fewer|About 13 million|None at all|There had been millions in 1865.
What happened to children sent to boarding schools?|They had to give up their names and languages|They got rich|They taught Lakota|Kill the Indian, save the man, said the founder.
How do Native Americans live today?|There are over 570 recognised nations|There are none|All in tipis|They are still here, and still speaking up.`),
h('Elizabeth: a shaky start','No husband, no money, and enemies all round.','crown',`
was a problem for Elizabeth in 1558|debts of £300,000, war with France, doubts about her birth|She was 25, and she had to be clever.
helped Elizabeth in 1558|her fine education, wise William Cecil, people who were glad to see her|She spoke many languages and could charm a crowd.`,`
succession = who will rule next
legitimate = born to married parents
Privy Council = the group who advised the queen
patronage = giving jobs and gifts to win loyalty
Religious Settlement = Elizabeth’s middle way of 1559
Puritan = a strict Protestant
recusant = a Catholic who would not go to church`,`
What was Elizabeth’s nickname for never marrying?|The Virgin Queen|Bloody Mary|The Iron Lady|She said that she was married to England.
Who was her chief adviser?|William Cecil|Thomas Cromwell|Francis Drake|He served her for 40 years.
What was the Religious Settlement?|A Protestant Church that kept some Catholic looks|Every faith is banned|A Catholic Church|She did not want to make windows into men’s souls.
What was the fine for missing church?|A shilling|A pound of flesh|Nothing|It was 12 pence, about a day’s pay or more.
Why did Parliament beg her to marry?|To have an heir|To have a party|To save money|Without one there might be civil war.`),
h('Plots and Mary, Queen of Scots','Two queens. One island.','detective',`
was a plot against Elizabeth|the Ridolfi plot, the Throckmorton plot, the Babington plot|All of them wanted to put Mary on the throne.
was on Elizabeth’s side|Walsingham’s spies, the Bond of Association|They kept her safe.`,`
cipher = a secret code
Walsingham = Elizabeth’s spymaster
excommunicate = throw out of the Catholic Church
martyr = a person who dies for a belief
Northern Earls = the lords who rebelled in 1569
treason = a crime against your king or queen
Jesuit = a Catholic priest trained to spread the faith`,`
Why was Mary a threat?|She was Catholic, with a claim to the throne|She was tall|She had an army in London|Henry VII was her great-grandfather.
How long was she kept in England?|19 years|19 days|2 years|She had run from Scotland in 1568.
How were her letters hidden in the Babington plot?|In a beer barrel|In a shoe|In a cake|Walsingham read every one.
When was Mary beheaded?|1587|1603|1558|It took more than one blow.
Who did this make very angry?|Philip II of Spain|The Pope’s cat|James I|The Armada came a year later.`),
h('War with Spain','Pirates, preachers and fire ships.','sailboat',`
was a cause of war with Spain|Drake robbing Spanish ships, English troops in the Netherlands, two rival faiths|Trouble had built up for 20 years.
helped England to beat the Armada|fire ships at Calais, faster ships, guns that were quicker to load, bad weather|It was skill and luck together.`,`
privateer = a pirate with the queen’s permission
Armada = the huge fleet that Spain sent in 1588
New World = the Americas, as Europeans called them
Netherlands = the lands where Protestants rebelled against Spain
galleon = a big ship with three or more masts
Treaty of Nonsuch = the 1585 promise to help the Dutch
fire ship = a burning ship sent into the enemy fleet`,`
What was singeing the King of Spain’s beard?|Drake’s raid on Cadiz in 1587|A haircut|A play|He burned about 30 ships, and the Armada was a year late.
Who was meant to join the Armada with an army?|The Duke of Parma|The Pope|Mary, Queen of Scots|He was not ready in time.
Who led the Armada?|The Duke of Medina Sidonia|Francis Drake|Philip II in person|He was brave on land, but he had little time at sea.
Where was the last big sea fight?|Gravelines|Plymouth|Cadiz|It was off the coast near Calais.
How did many ships get home?|Round the top of Scotland and past Ireland|Up the Thames|They did not leave|Storms wrecked dozens of them.`),
h('Elizabethan life','Theatre, bear pits and beggars.','performing-arts',`
was fun for the rich|hunting, fencing, real tennis|You needed land or money.
was fun for the poor|football in the street, wrestling, a day at the ale house|Football had few rules, and people died!`,`
groundling = a person who stood in the theatre for a penny
vagabond = a homeless person who begged
enclosure = fencing off land for sheep
Poor Law = the 1601 rule that each parish must help its poor
deserving poor = people who could not work, such as the old
grammar school = a school where boys learned Latin
circumnavigate = sail right round the world`,`
When was the Globe theatre built?|1599|1666|1485|Shakespeare’s company built it.
Who went round the world from 1577 to 1580?|Francis Drake|Walter Raleigh|Columbus|His ship was the Golden Hind.
Why did the number of poor people grow?|More people, bad harvests, land fenced for sheep|Less rain|Too many jobs|The population went up from 3 to 4 million.
What was the first colony that Raleigh paid for?|Roanoke|New York|Sydney|The people there vanished. No one knows why.
Why did Puritans hate the theatre?|They thought it was sinful|It was dull|It was dear|They tried to get it banned.`),
h('How the Cold War began','An iron curtain comes down.','snowflake',`
was done by the USA|the Truman Doctrine, the Marshall Plan, setting up NATO|It wanted to stop communism spreading.
was done by the USSR|Comecon, Cominform, the Warsaw Pact, the Berlin blockade|It wanted a ring of friendly states.`,`
superpower = one of the two strongest countries
ideology = a set of ideas about how to live
capitalism = private business and free trade
communism = shared ownership run by the state
containment = stopping communism from spreading
satellite state = a country controlled by the USSR
Iron Curtain = the line that split Europe`,`
Who met at Yalta in February 1945?|Churchill, Roosevelt and Stalin|Hitler and Stalin|Attlee and Truman|They were called the Big Three.
Who said that an iron curtain had come down?|Churchill|Stalin|Truman|He said it in Fulton, USA, in 1946.
How much was the Marshall Plan?|About $13 billion|$13|About $1 million|Stalin called it dollar imperialism.
How did the West beat the Berlin blockade?|It flew in food and coal|It dug tunnels|It gave up|At its peak a plane landed every minute or so.
When was NATO set up?|1949|1989|1914|An attack on one is an attack on all.`),
h('Three Cold War crises','Berlin, Cuba, Prague.','radioactive',`
was part of the Cuban crisis|Kennedy, Castro, missiles seen from a spy plane, a naval blockade|It was in October 1962.
was part of the Prague Spring|Dubček, socialism with a human face, tanks in August|It was in 1968.`,`
Bay of Pigs = the failed US attack on Cuba in 1961
hotline = a direct link from Washington to Moscow
Brezhnev Doctrine = no state may leave the communist group
refugee crisis = when thousands ran from East to West Berlin
Checkpoint Charlie = a famous gate in the Berlin Wall
quarantine = the word Kennedy used for his blockade
deterrent = something so scary that no one attacks`,`
Why was the Berlin Wall built in 1961?|To stop people leaving the East|To stop floods|To keep out rain|About 3 million had already gone.
How did the Cuban crisis end?|Khrushchev took the missiles away|A war|Cuba joined the USA|In secret, the USA took its own out of Turkey.
What does MAD stand for?|Mutually assured destruction|Men and dogs|Make a deal|If one fires, both die.
Who said Ich bin ein Berliner?|Kennedy|Khrushchev|Thatcher|It was in 1963, by the wall.
What did the West do about Prague in 1968?|It complained, but did not act|It sent tanks|It cheered|It did not want a world war.`),
h('How the Cold War ended','Tear down this wall!','hammer',`
was a time of friendship|détente, SALT 1, a handshake in space in 1975|Both sides wanted to save money.
was a time of anger|the war in Afghanistan, the Star Wars plan, two Olympics missed by one side|The years around 1980 were tense.`,`
détente = a time of less tension
SALT = talks to limit nuclear arms
Helsinki = the place of a 1975 deal on borders and rights
glasnost = openness
perestroika = rebuilding the economy
Solidarity = the free trade union in Poland
Mujahideen = Afghan fighters against the Soviets`,`
What did the USSR do in December 1979?|It invaded Afghanistan|It won the World Cup|It left Berlin|Détente was over.
Who came to power in the USSR in 1985?|Mikhail Gorbachev|Joseph Stalin|Vladimir Putin|He wanted reform, not war.
When did the Berlin Wall fall?|9 November 1989|4 July 1976|1 May 1945|A press officer got his notes wrong, and crowds came.
When did the USSR end?|December 1991|June 1989|May 1945|15 new countries took its place.
What did the INF Treaty of 1987 do?|Got rid of a whole class of missiles|Built a wall|Gave out rockets|Reagan and Gorbachev signed it.`),
h('Exam skills for history','Point, proof, explain, link.','magnifying-glass-tilted-left',`
is about how useful a source is|who made it, when it was made, what it leaves out|Link it to what you know.
is about cause|because, this led to, as a result|Show how one thing brings about the next.`,`
source = something from the time
interpretation = a later view of the past
utility = how useful something is
provenance = who made a source, when and why
inference = something you work out that is not said
consequence = what happens because of something
criterion = the test you use to make a judgement`,`
Give two things you can infer. What do you need for each?|A detail from the source|A date|A joke|I can infer... because it says...
Why might two historians not agree?|They use different proof or ask different questions|One is lazy|One is old|It does not mean that one is lying.
A Nazi poster is biased. Is it still useful?|Yes, it shows what they wanted people to think|No|Only if it is pretty|Bias itself is evidence.
How do you explain how one event led to another?|This meant that... so...|And then... and then...|Once upon a time...|Links win marks.
What should a 16-mark answer end with?|A judgement on how far you agree|A new fact|A picture|Say what matters most, and by what test.`),
hb('The whole year look back',1,38,'trophy','This is everything you learned in Year 10. Well done for getting here!')
];
COURSE[10].history.days=1;
COURSE[10].geography=[
/* ---- autumn term: hazards, climate, coasts ---- */
g('Plates on the move','Apart, together, side by side.','volcano',`
is true where plates move apart|new rock is made, gentle volcanoes, Iceland sits here|This is a constructive margin.
is true where plates collide|a deep sea trench, explosive volcanoes, ocean plate sinks|This is a destructive margin.`,`
tectonic plate = a giant slab of the Earth’s crust
subduction = one plate sinking under another
conservative margin = where plates slide past each other
slab pull = the weight of a sinking plate dragging the rest along
ridge push = rock sliding down from a mid-ocean ridge
magma = melted rock under the ground
crust = the thin outer layer of the Earth`,`
Which crust is thinner but heavier?|Oceanic|Continental|Both the same|So it is the one that sinks.
What kind of margin is the San Andreas Fault?|Conservative|Constructive|Destructive|There are earthquakes, but no volcanoes.
How were the Himalayas made?|Two continents pushed together|A volcano|A river|India is still moving north by about 5 cm a year.
Where are most earthquakes?|Along the edges of plates|In deserts|At the poles|The Ring of Fire goes round the Pacific.
What is a hot spot?|A place where magma rises far from a plate edge|A busy beach|A desert|Hawaii sits on one.`),
g('Two earthquakes','Nepal 2015. Chile 2010.','house',`
is true of the Nepal earthquake of 2015|about 9,000 people died, there was an avalanche on Everest, it was magnitude 7.8|Nepal is a poorer country, with steep hills.
is true of the Chile earthquake of 2010|about 500 people died, a tsunami followed, it was magnitude 8.8|Chile is richer, with strict building rules.`,`
magnitude = how strong an earthquake is
epicentre = the point on the ground right above the start of a quake
primary effect = something that happens at once
secondary effect = something that happens later, such as fire
immediate response = help in the first hours and days
long-term response = rebuilding over months and years
retrofit = make an old building stronger`,`
Which quake was stronger?|Chile|Nepal|The same|Yet far fewer people died.
Why did more people die in Nepal?|Weak buildings and slow help|A longer quake|Colder weather|Roads were blocked by landslides.
Which is a secondary effect?|A landslide|A building falling|The ground shaking|It came from the shaking.
Which is a long-term response?|Rebuilding schools|Pulling people out|Giving out water|It can take years.
What does each step up in magnitude mean?|About 32 times more energy|Twice the energy|One more death|The waves on the chart are 10 times bigger.
What do people in Nepal do in school drills?|Drop, cover, hold on|Run to the roof|Sing|It saves lives.`),
g('Living with danger','Why stay?','bell',`
is a reason to live near a volcano|rich soil, hot water for power, tourist jobs|The good things may outweigh the risk.
is a way to cut the risk|drills, strong buildings, warning texts, maps of danger zones|Prepare, protect, predict, plan.`,`
hazard = a natural event that threatens people
risk = how likely it is that harm will happen
monitoring = watching for signs
prediction = saying when and where
evacuate = move people to safety
base isolator = a rubber pad that lets a building sway
geothermal = using heat from under the ground`,`
Which sign can warn of an eruption?|Small quakes and swelling ground|Birdsong|Rain|Gas from the vent changes too.
Can we predict the exact time of an earthquake?|No|Yes, to the hour|Yes, with cats|We only know where they are likely.
What do cross braces do?|Stop a building from twisting|Hold up trousers|Keep out rain|They make strong triangles of steel.
How does Iceland use its hot rocks?|To heat homes and make power|To cook the sea|To make ice|About nine in ten homes are heated this way.
Why do poor people often live in danger zones?|They have little choice|They like it|It is safe|Land there is cheap.`),
g('How the air moves','Three cells in each half of the world.','wind-face',`
is found where air sinks|deserts, high pressure, clear skies|Sinking air gets warm and dry.
is found where air rises|rainforests, low pressure, thick cloud|Rising air cools, and water drops out.`,`
Hadley cell = the big loop of air near the Equator
Ferrel cell = the loop of air over places like the UK
polar cell = the loop of cold air at the top and bottom of the world
jet stream = a fast river of wind high in the sky
trade winds = steady winds that blow to the Equator
Coriolis effect = winds bending because the Earth spins
Intertropical zone = the belt of rain near the Equator`,`
Why is it so wet at the Equator?|Hot air rises and cools|Rivers are big|It is near the sea|Down come the storms, often each afternoon.
Where are most hot deserts?|About 30° north and south|On the Equator|At 60°|Dry air comes down there.
Why is the UK so changeable?|Warm and cold air meet near 60°|It is small|It is flat|The jet stream steers the storms to us.
Which way do our main winds come from?|The south-west|The north-east|The east|They are mild and wet.
Why is the Equator hot?|The Sun is right overhead|It is nearer the Sun|It is lower|The rays fall on a smaller patch of ground.`),
g('Extreme UK','Floods one year, forty degrees the next.','umbrella-with-rain-drops',`
was caused by too much rain|the Somerset floods of 2014, Storm Desmond in Cumbria|Homes and farms went under water.
was caused by too much heat|melted roads in July 2022, wildfires near London, hosepipe bans|It passed 40 °C for the first time.`,`
heatwave = days of very hot weather
drought = a long time with too little rain
dredging = digging mud out of a river
flood plain = the flat land that a river can cover
infrastructure = roads, pipes, power and rails
insurance = paying a little so that you get help after a loss
sandbag = a sack used to hold back water`,`
What was the UK’s record in July 2022?|40.3 °C|30.3 °C|50.3 °C|It was at Coningsby in Lincolnshire.
What made the Somerset floods last so long?|Flat, low land and rivers full of mud|A burst pipe|Snow|Some villages were cut off for weeks.
What cut-off happened in Somerset?|Muchelney became an island|London lost power|Wales closed|People went shopping by boat.
Who warns us of extreme weather?|The Met Office|The BBC cook|The Navy|It gives yellow, amber and red warnings.
Is UK weather getting more extreme?|The records suggest that it is|No, never|No one looks|Warmer air can hold more water.`),
g('Climate change: the proof','Ice, tree rings and thermometers.','thermometer',`
is a natural cause of climate change|big volcanoes, changes in orbit, sunspots|These have always happened.
is a human cause of climate change|burning coal, cutting down forests, rice and cattle farms|These add greenhouse gases.`,`
ice core = a long tube of ice that holds old air
Quaternary = the last 2.6 million years
glacial = a cold time with a lot of ice
interglacial = a warm time between ice ages
Milankovitch cycles = slow changes in the Earth’s orbit
proxy = a clue that stands in for a thermometer
fossil fuels = coal, oil and gas`,`
How much has the world warmed since the 1800s?|More than 1 °C|About 10 °C|Not at all|It sounds small, but it is not.
How far back do ice cores go?|About 800,000 years|About 80 years|About 8 million years|They come from Antarctica and Greenland.
What do tree rings tell us?|Which years were warm or wet|Who cut them|How tall they were|A wide ring means a good year.
What can a big volcano do to the climate?|Cool it for a year or two|Heat it for ever|Nothing|Dust and gas block the sun. 1816 had no summer.
Which activity adds the most greenhouse gas?|Burning fuels for energy|Reading|Fishing|Heat, power, factories and transport.`),
g('Climate change: what to do','Cut it, or cope with it.','leaf-fluttering-in-wind',`
is mitigation|planting trees, wind farms, carbon capture, world deals|It attacks the cause.
is adaptation|sea walls, crops that need less water, houses on stilts|It lives with the effects.`,`
mitigation = cutting the cause of a problem
adaptation = changing to live with a problem
Paris Agreement = the 2015 world deal on climate
net zero = taking out as much carbon as you put in
carbon sink = something that takes in more carbon than it lets out
low-lying = only just above the sea
afforestation = planting new forests`,`
What does the Paris Agreement aim for?|Well below 2 °C, and try for 1.5 °C|10 °C more|No change ever|Nearly every country signed.
Which country could lose most of its land to the sea?|The Maldives|Switzerland|Nepal|Its highest point is about 2.4 m.
What year is the UK’s net zero target?|2050|2025|2100|It is written into law.
How have farmers in Nepal’s hills adapted?|They store water in ponds|They stopped farming|They built sea walls|Rain now comes less regularly, so ponds help in dry months.
Why is it hard to agree a deal?|Rich countries made most of the gas, and all must act|No one can count|It is a secret|Who should pay?`),
g('Waves at work','Swash up, backwash down.','water-wave',`
is a way that the sea wears away rock|hydraulic action, abrasion, attrition|These are kinds of erosion.
is a way that rock breaks up on the spot|frost, salt crystals, plant roots, acid rain|This is weathering.`,`
swash = water rushing up the beach
backwash = water running back down
fetch = how far the wind has blown over the sea
constructive wave = a low wave that builds a beach
destructive wave = a tall wave that takes a beach away
longshore drift = sand moving along the coast in zigzags
mass movement = rock or soil sliding down a slope`,`
What is hydraulic action?|Water squeezing air into cracks|Rocks rubbing|Rocks dissolving|The rock is blown apart.
What makes the biggest waves?|Strong wind, long time, long fetch|Fish|The Moon only|Cornwall’s fetch is thousands of kilometres.
Why does sand move along a beach?|Waves come in at an angle|People kick it|Crabs|They go straight back down each time.
What is slumping?|Wet soft rock sliding on a curve|A long nap|Rocks flying|It is common in clay cliffs.
When does the sea drop its sand?|When it loses energy|When it is angry|At noon|In a sheltered bay, for example.`),
g('Shapes of the coast','Crack, cave, arch, stack, stump.','desert-island',`
is made by erosion|a cave, a stack, a wave-cut platform, a headland|The sea has taken rock away.
is made by deposition|a beach, a spit, a bar, a sand dune|The sea or the wind has dropped sand.`,`
headland = hard rock that sticks out to sea
bay = a curve where soft rock has been worn away
stack = a pillar of rock left alone in the sea
stump = what is left when a stack falls
spit = a finger of sand that sticks out from the land
bar = a spit that has joined two headlands
lagoon = a pool of water trapped behind a bar`,`
What is the right order?|Crack, cave, arch, stack, stump|Stack, arch, cave, crack, stump|Stump, crack, arch, stack, cave|Each step takes thousands of years.
Which famous stack is in Dorset?|Old Harry|Big Ben|Snowdon|He used to have a wife. She fell in 1896!
What makes headlands and bays?|Bands of hard and soft rock|Wind only|Ships|Soft clay goes first.
What is at Spurn Head in Yorkshire?|A spit|A stack|A volcano|It is about 5 km long.
What holds a sand dune together?|Marram grass|Glue|Salt|Its long roots go deep.`),
g('Defending the coast','Hold the line, or let it go?','brick',`
is hard engineering|a sea wall, groynes, rock armour, gabions|People build something to stop the sea.
is soft engineering|adding sand to a beach, planting dunes, letting land flood|It works with nature.`,`
groyne = a fence down the beach that traps sand
gabion = a cage full of rocks
rock armour = huge boulders that break up waves
beach nourishment = adding sand to a beach
managed retreat = letting the sea take some land
cost-benefit analysis = is it worth the money?
shoreline plan = who decides what to protect`,`
What is bad about a sea wall?|It costs thousands of pounds a metre|It is too soft|It floats|It is strong, and people can walk on it.
What can groynes do to the next town?|Starve it of sand|Give it more sand|Nothing|Its cliffs then wear away faster.
What happened at Medmerry in West Sussex?|The sea was let in on purpose|A wall was built to the sky|An oil spill|It made salt marsh for birds, and it protects 300 homes.
Why was Mappleton in Yorkshire protected in 1991?|To save the main road and the village|For a film|To make a port|Farms to the south then lost land faster.
Which costs less in the long run, as a rule?|Soft engineering|Hard engineering|Both the same|But it needs doing again and again.`),
g('Britain’s fastest-moving coast','Holderness loses about two metres a year.','derelict-house',`
makes Holderness wear away fast|soft clay cliffs, big North Sea waves, narrow beaches|The clay was dropped by ice.
is worth protecting at Holderness|the gas terminal at Easington, the town of Withernsea, the B1242 road|They cost more to lose than to save.`,`
boulder clay = soft rock left by ice
retreat = move back
terminal = the place where a pipeline comes ashore
sediment = sand, mud and stones moved by water
compensation = money to make up for a loss
settlement = a place where people live
conflict = when groups want different things`,`
How many villages have gone since Roman times?|About 30|Two|None|You can find their names on old maps.
Who may lose out if a cliff is not defended?|Farmers and home owners|Ship captains|Teachers in London|Most get no money for the land.
What is at the north end of Holderness?|Flamborough Head, made of chalk|A desert|London|It is hard, so it sticks out.
Where does the worn clay go?|South, to Spurn Head and beyond|Up the cliff|To France by lorry|This is longshore drift.
How can you measure cliff retreat?|Compare old and new maps|Listen|Ask a gull|Satellite photos help as well.`),
g('Slopes, soils and rocks','What lies beneath?','hiking-boot',`
is an igneous rock|granite, basalt|It was once hot and liquid.
is a sedimentary rock|chalk, limestone, sandstone, clay|It was laid down in layers.
is a metamorphic rock|marble, slate, schist|Heat or pressure has changed it.`,`
upland = high land
lowland = low, flat land
geology = the study of rocks
permeable = letting water through
impermeable = keeping water out
scarp = the steep side of a chalk hill
relief = the shape and height of the land`,`
Where are most of the UK’s uplands?|The north and the west|The south-east|East Anglia|The rocks there are old and hard.
Draw a line from the Tees to the Exe. What does it split?|Hard rock from softer rock|England from France|Rain from sun|To the west and north the land is high.
What is slate used for?|Roofs|Bread|Clothes|It splits into thin, flat sheets.
What do you find in limestone country?|Caves and dry valleys|Coal fires|Glaciers|Rain slowly dissolves the rock.
Which city’s clay is good for tunnels?|London|Aberdeen|Swansea|The Tube runs through it.`),
g('Fieldwork: plan it','Ask a question that you can answer.','clipboard',`
is primary data|a traffic count you did, your own photos, a survey you asked|You collected it yourself.
is secondary data|the census, an old map, a weather site|Someone else collected it.`,`
hypothesis = an idea that you can test
primary data = facts you collect yourself
secondary data = facts someone else collected
sample = a small part that stands for the whole
random sampling = everyone has the same chance
systematic sampling = every tenth one, for example
stratified sampling = a fair share from each group`,`
Which is a good question to test?|Is the river faster downstream?|Are rivers nice?|What is water?|You can measure it.
You ask every fifth person. What sampling is this?|Systematic|Random|Stratified|There is a fixed pattern.
What should you do before you go?|Check the risks|Write the result|Buy a boat|Tides, traffic, weather, strangers.
Which tool measures the slope of a beach?|A clinometer|A thermometer|A flow meter|You need two poles and a friend.
How do you measure how fast a river flows?|Time a float over 10 m|Smell it|Weigh it|An orange works well!`),
gb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: data, cities, development, population ---- */
g('Fieldwork: show it and judge it','Pick the graph that tells the truth.','bar-chart',`
is good for showing parts of a whole|a pie chart, a divided bar|All of it adds up to 100%.
is good for showing change over time|a line graph|Time goes along the bottom.
is good for showing places|a choropleth map, a dot map, flow lines|You can see the pattern on the ground.`,`
choropleth = a map shaded from light to dark
scatter graph = a graph of dots that may show a link
correlation = a link between two sets of numbers
anomaly = a result that does not fit
interquartile range = the spread of the middle half
median = the middle number when they are in order
population pyramid = a graph of ages, with men and women on each side`,`
Numbers: 4, 7, 7, 9, 13. What is the median?|7|8|9|It is the middle one.
As you go further from the centre, rents fall. What is this?|Negative correlation|Positive correlation|No link|One up, one down.
From 40 to 50 is what rise?|25%|10%|20%|10 ÷ 40 = 0.25.
What should you say at the end of a study?|What was weak, and how to do it better|That it was perfect|Nothing|More sites, more times, more people.
What is wrong with counting cars at one time on one day?|It may not be typical|It is too long|Cars are loud|Try rush hour and noon.`),
g('Mumbai or Rio? A giant city','Hope at the edge of town.','cityscape-at-dusk',`
is in Rio de Janeiro|Rocinha, Copacabana, Sugar Loaf|Rio is in Brazil.
is in Mumbai|Dharavi, Bollywood, the Gateway of India|Mumbai is in India.`,`
megacity = a city of over 10 million people
natural increase = more births than deaths
squatter settlement = homes built on land that people do not own
favela = a squatter settlement in Brazil
informal economy = work with no contract and no tax
literacy rate = how many people can read and write
sewage = dirty water from homes`,`
Why do people move to Mumbai?|Jobs, schools and hospitals|Quiet|Snow|Life on a small farm is hard.
What is Dharavi famous for?|Its recycling and small workshops|Its castle|Its ski run|They may make a billion dollars a year.
Which is a big problem in Rio’s favelas?|Unsafe homes on steep hills|Too much snow|No people|Mudslides can bury them.
What helps people in Rocinha now?|Shops, schools and power in many homes|A palace|A zoo|Some call it a favela city.
Is a squatter settlement only a place of problems?|No, there is work, skill and community|Yes|No one knows|Listen to the people who live there.`),
g('Making a city better','Ask the people who live there.','aerial-tramway',`
is a top-down plan|a new metro line, clearing a whole area for flats|Leaders decide.
is a bottom-up plan|neighbours who build their own drains, a self-help loan|Local people decide.`,`
site and service = the city gives land and pipes, and you build the house
self-help scheme = people get materials and build it themselves
cable car = a hanging cabin that lifts people up steep hills
legal title = a paper that says the land is yours
sanitation = safe toilets and drains
quality of life = how good life feels
upgrade = make better`,`
What was the Favela-Bairro project?|Better roads, water and health in Rio’s favelas|A football team|A film|It began in the 1990s and helped many thousands.
Why do people improve a home once they own the land?|They know that no one will knock it down|It is the law|They are bored|Safety makes it worth the money.
How can a cable car help?|A one-hour walk takes minutes|It looks nice|It makes snow|Medellín in Colombia did it first.
What can go wrong if you move people to new flats?|They lose neighbours and work|They get wings|Nothing|Many run a small shop from home.
What does a city need most for health?|Clean water and toilets|A stadium|More cars|Fewer children fall ill.`),
g('Traffic and green cities','Move people, not cars.','tram',`
cuts traffic in a city|bus lanes, bike hire, trams, a congestion charge|Fewer cars go in.
makes a city greener|parks, green roofs, trees in the street|Plants clean and cool the air.`,`
congestion = too much traffic
park and ride = leave the car at the edge and take a bus
congestion charge = money you pay to drive in the centre
green space = parks and gardens
brownfield = land that was built on before
greenfield = land that has never been built on
urban sprawl = a city spreading out over the country`,`
Which German city is a model for green living?|Freiburg|Berlin|Hamburg|Its trams, solar roofs and bikes are world famous.
When did London’s congestion charge start?|2003|1953|2020|It is for cars in the very centre on most days.
What is a good point about brownfield land?|Roads and pipes are there already|It is always clean|It is by the sea|But it may need to be cleaned up first.
Which city is known for its bikes?|Copenhagen|Los Angeles|Dubai|More bikes than cars go into the centre.
What does ULEZ in London charge for?|Older, dirtier vehicles|Loud music|Bikes|It stands for ultra low emission zone.`),
g('Nigeria or India: a rising power','Growing fast, but for whom?','chart-increasing',`
is true of Nigeria|it has the most people in Africa, it is rich in oil, Nollywood is its film business|Its capital is Abuja.
is true of India|it has the most people in the world, Bengaluru is its tech city, Bollywood is its film business|Its capital is New Delhi.`,`
NEE = a newly emerging economy
GDP = the value of all that a country makes in a year
industrial structure = how many work in farms, factories and services
manufacturing = making goods
corruption = using power to cheat for money
emerging = getting stronger
inequality = a big gap between rich and poor`,`
What share of Africans live in Nigeria?|About one in six or seven|One in a hundred|Half|It has over 220 million people.
Where is Nigeria’s oil?|The Niger Delta|The Sahara|Lake Chad|Spills have hurt fish and farms there.
What are the BRICS?|A group of big, growing economies|Building blocks|A pop band|Brazil, Russia, India, China and South Africa were the first five.
What happens to jobs as a country gets richer?|Fewer in farms, more in factories and services|All go to farms|They vanish|The same thing happened in the UK.
When did India pass China as the country with the most people?|2023|1947|1999|Both have about 1.4 billion.`),
g('Trade, aid and debt','A hand up, not a hand-out.','handshake',`
is a kind of short-term aid|tents, food parcels, blankets, rescue teams|It comes after a disaster.
is a kind of long-term aid|training teachers, wells, vaccines each year|It helps for years to come.`,`
fair trade = a better price for farmers
tariff = a tax on goods from another country
debt relief = letting a country off what it owes
microfinance = small loans for poor people
bilateral aid = help from one country to another
multilateral aid = help through a group such as the UN
intermediate technology = simple tools that local people can mend`,`
What does a Fairtrade banana promise?|A minimum price for the farmer|A bigger banana|No skin|There is extra money for the village too.
What is tied aid?|You must buy from the giver|Aid with a ribbon|Free aid|It may help the giver most.
Who made small loans famous in Bangladesh?|Muhammad Yunus|Bill Gates|Gandhi|He won the Nobel Peace Prize in 2006.
Which is intermediate technology?|A hand pump|A nuclear plant|A space rocket|Anyone in the village can fix it.
Why can cocoa farmers stay poor?|The profit is made where the chocolate is made|Cocoa is free|No one buys it|They get only a few pence per bar.`),
g('Tourism that helps','Sun, sea, safari and jobs.','camera',`
is a good effect of tourism|jobs, money for parks, new roads|It can raise the quality of life.
is a bad effect of tourism|water used up by hotels, profit that leaves the country, trampled reefs|It needs good planning.`,`
ecotourism = travel that protects nature and helps local people
leakage = money from tourism that goes abroad
multiplier effect = one job makes more jobs
carrying capacity = how many visitors a place can take
butterfly model = a drawing of how a resort grows and falls
seasonal = only at some times of the year
souvenir = something you bring home`,`
Which country depends a lot on beach tourism?|Jamaica|Mongolia|Chad|Tourism brings in a large share of its money.
Why do tourists go to Kenya?|Safaris and beaches|Skiing|Castles|The Maasai Mara is world famous.
What does Bhutan charge visitors each day?|A fee that pays for schools and nature|Nothing|One yak|High value, low volume.
What does Nepal ask climbers of Everest to do?|Bring back 8 kg of rubbish|Sing|Stay a year|There are tonnes of old tents up there.
What hit tourism hardest in 2020?|Covid-19|A flood|New trains|It showed the risk of having just one main industry.`),
g('Counting people','Eight billion and slowing.','busts-in-silhouette',`
is found in a country with a young population|many schools, high birth rate, a wide base on the pyramid|Niger is an example.
is found in a country with an ageing population|many pensioners, low birth rate, a narrow base on the pyramid|Japan is an example.`,`
birth rate = births for each 1,000 people in a year
death rate = deaths for each 1,000 people in a year
demographic transition = how birth and death rates change as a country develops
dependent = someone too young or too old to work
fertility rate = how many children a woman has on average
one-child policy = China’s old rule to slow growth
census = a count of all the people`,`
When did the world pass 8 billion people?|2022|1950|2050|It was only 1 billion in about 1800.
What makes birth rates fall?|Girls in school, and healthier babies|More rain|Fewer cars|Parents choose to have fewer children.
What is a problem of an ageing country?|Fewer workers to pay for pensions|Too many schools|Too many babies|Japan uses robots to help.
When did China end its one-child policy?|2015 to 2016|1949|2000|Now it wants more babies!
What happens first in the demographic transition?|Death rates fall|Birth rates fall|All move to cities|Clean water and medicine come first, so numbers shoot up.`),
g('China: made in everywhere','From farms to a world factory in 40 years.','dragon',`
is a fact about China’s cities|Shenzhen was once a small town, Shanghai has over 24 million people|Hundreds of millions have moved to cities.
is a big project in China|the Three Gorges Dam, the Great Green Wall, the longest fast railway network|It builds on a huge scale.`,`
special economic zone = an area with low tax to pull in foreign firms
hukou = the Chinese permit that says where you may live
Belt and Road = China’s plan for roads and ports across the world
smog = dirty fog from cars and factories
hydroelectric = made by falling water
monsoon = a season of heavy rain
export = sell to another country`,`
When did China open up to trade?|From 1978|From 1949|From 2010|Deng Xiaoping changed the course.
Which is the longest river in China?|The Yangtze|The Ganges|The Mekong|It is the third longest in the world.
What did the Three Gorges Dam cost local people?|Over a million had to move|Nothing|One village|It also makes a huge amount of clean power.
Which green goods does China make the most of?|Solar panels and electric cars|Paper cups|Wool|It also burns the most coal.
Why do some countries worry about Belt and Road?|They may owe too much money|It is too short|It is a race|Others are glad of the new ports and rails.`),
g('The Middle East','Oil, faith, water and a crossroads.','camel',`
is a country in the Middle East|Saudi Arabia, Iran, Jordan, Qatar|It is where Asia, Africa and Europe meet.
is not in the Middle East|Nepal, Kenya, Peru|Look at a map of the world.`,`
Gulf = a big arm of the sea
OPEC = a group of countries that sell oil
desalination = taking salt out of sea water
strait = a narrow strip of sea
oasis = a green place in a desert
fertile crescent = the curve of good land where farming began
hajj = the journey to Mecca`,`
Which sea is so salty that you float?|The Dead Sea|The Red Sea|The Black Sea|It is also the lowest place on land.
How does Dubai get most of its tap water?|From the sea, with the salt taken out|From snow|From a river|It takes a lot of energy.
Which narrow strait do many oil ships use?|The Strait of Hormuz|The Channel|The Bering Strait|It is about 40 km wide at the narrowest.
Why are Gulf states building parks, museums and stadiums?|To earn money when oil runs out|For fun only|They must|It is called diversifying.
Which two rivers fed the first cities?|The Tigris and the Euphrates|The Thames and the Severn|The Nile and the Rhine|They run through Iraq.`),
g('Oceans and plastic','A lorry load every minute.','whale',`
harms the ocean|plastic bags, oil spills, taking too many fish, warming water|People cause all of these.
protects the ocean|marine parks, beach cleans, fishing limits|People can do these too.`,`
microplastic = a tiny bit of plastic under 5 mm
gyre = a giant slow whirl of sea water
overfishing = taking fish faster than they can breed
bycatch = sea life caught by mistake
coral bleaching = coral going white from the heat
marine reserve = a part of the sea where fishing is banned
high seas = the part of the ocean that no one owns`,`
How much of the Earth is covered by sea?|About 71%|About 50%|About 20%|We have seen only a tiny part of the deep floor.
What is the biggest patch of floating plastic?|The Great Pacific Garbage Patch|The Red Sea|The Channel|Most of it is small bits, not an island.
Why does coral bleach?|It loses its tiny algae when it is too warm|Someone paints it|It is cold|It can recover if the heat ends soon.
What did the charge on plastic bags do in England?|Cut their use by over 95% in big shops|Nothing|Made more bags|It began at 5p in 2015.
How much of the air’s oxygen comes from the sea?|About half|None|All|Tiny plankton make it.`),
gb('Spring look back',15,25,'tulip'),
/* ---- summer term: resources and the UK ---- */
g('The three things we need','Food, water, energy.','shopping-cart',`
uses a lot of resources per person|the USA, the UK, Qatar|Rich countries use far more.
uses few resources per person|Chad, Malawi, Niger|Many people there go without.`,`
resource = something that people use
food miles = how far food has come
agribusiness = farming as a big business
organic = grown without chemical sprays
carbon footprint = the greenhouse gas that you cause
water stress = when there is not enough clean water
undernutrition = not getting enough good food`,`
How much of the UK’s food comes from abroad?|About 40%|About 4%|About 90%|We like strawberries in winter!
Which part of the UK has the most rain?|The north and west|The south-east|London|But most people live in the south-east.
What is a water transfer?|Moving water from a wet place to a dry one|A swimming race|A tax|It can harm wildlife, and it is costly.
Is food with few miles always greener?|No, a heated greenhouse can be worse|Yes|Only bread|How it is grown matters too.
What is seasonal food?|What grows near you at that time of the year|Food with salt|Food for Christmas|Eat it to cut food miles.`),
g('Powering the UK','Goodbye coal, hello wind.','electric-plug',`
is a fossil fuel|coal, oil, natural gas|It took millions of years to form.
is a renewable source|wind, solar, tides, wood that is replanted|It will not run out.`,`
energy mix = the different sources that a country uses
fracking = cracking rock with water to get gas out
offshore = out at sea
nuclear power = heat from splitting atoms
energy security = having enough at a fair price
interconnector = a cable that shares power between countries
insulation = something that keeps the heat in`,`
What happened on 30 September 2024?|The UK’s last coal power station closed|The first wind farm opened|The lights went out|It was at Ratcliffe-on-Soar.
Where are the UK’s biggest wind farms?|In the North Sea|In London|In the Midlands|Hornsea is one of the largest in the world.
Where is a new nuclear plant being built in Somerset?|Hinkley Point|Dogger Bank|Aberdeen|It is late, and it costs far more than planned.
What is a problem with wind and solar?|They change with the weather|They smell|They run out|Batteries and cables can help.
What saves the most energy in an old house?|Insulating the roof and walls|A bigger TV|Open windows|A quarter of the heat can go out through the roof.`),
g('Energy for the world','A billion people changed their lives with a switch.','light-bulb',`
is a reason to use more energy|richer lives, more people, new machines|Demand is going up.
is a reason why energy supply can fail|war, old power lines, cost, a dry river behind a dam|Then the lights go out.`,`
energy surplus = more than you need
energy deficit = less than you need
micro-hydro = a tiny power station on a stream
smart meter = a box that shows how much power you use
biogas = gas from rotting waste
exploit = dig up and use
off-grid = not joined to the main power lines`,`
How has Nepal used its rivers for villages?|Micro-hydro plants|Boats only|Fishing|They give light to homes far from the main lines.
What does a village gain from electric light?|Children can study, and shops stay open|Colder nights|Less sleep|Fewer trees are cut for fires.
How does Norway make nearly all of its electricity?|From falling water|From coal|From the sun|It has high mountains and a lot of rain.
What is bad about drilling for oil in the Arctic?|A spill would be very hard to clean|It is too warm|It is too near London|The ice traps the oil.
Which appliance uses the most?|A tumble dryer|A phone charger|A clock|Heat costs a lot of energy.`),
g('More food from less land','Blue, green and gene revolutions.','farmer',`
is a high-tech way to grow food|plants in water with no soil, GM seeds, drones over fields|It needs money and skill.
is a low-cost way to grow food|compost, stone lines, trees among crops|Local people can do it.`,`
irrigation = bringing water to crops
hydroponics = growing plants in water, not soil
Green Revolution = new seeds and fertiliser from the 1960s
biotechnology = using living things to make better crops
food security = everyone has enough good food
permaculture = farming that copies nature
yield = how much a field gives`,`
What did the Green Revolution do for India?|More than doubled its wheat|Painted fields|Ended farming|But it used a lot of water and chemicals.
What do stone lines do in dry Africa?|Slow the rain so that it soaks in|Show the way|Keep out lions|They were made popular again in Burkina Faso.
Which place has so many plastic greenhouses that you can see them from space?|Almería, Spain|Wales|Nepal|It grows much of our winter salad.
How much of the world’s food is wasted?|About a third|About 3%|Nearly all|If it were a country, it would be one of the top polluters.
What is one risk of growing one crop only?|One pest can take it all|It is too pretty|It rains more|Mix it up to be safe.`),
g('Moving water','South to north, wet to dry.','droplet',`
gives a place more water|a dam, a transfer canal, taking salt from the sea, collecting rain|It adds to the supply.
uses less water|drip pipes for crops, fixing leaks, using grey water on gardens|It cuts the demand.`,`
aquifer = rock that holds water like a sponge
reservoir = a lake made to store water
grey water = used water from baths and sinks
over-abstraction = taking out too much water
groundwater = water in the rocks below us
waterborne disease = an illness you catch from dirty water
drip irrigation = giving each plant a few drops`,`
How much of the Earth’s water is fresh?|About 3%|About 50%|About 97%|And most of that is frozen.
Who uses the most fresh water in the world?|Farms|Homes|Factories|About 70% of it.
What is China’s great water project?|Moving water from the south to the north|A big pool|A canal to India|It is over 1,000 km long.
What is the Lesotho Highland Water Project?|Dams that sell water to South Africa|A ski resort|A water park|It gives Lesotho money and power.
What does a sand dam do in Kenya?|Stores water in the sand of a dry river|Keeps out sand|Makes glass|People dig a hole and find clean water.`),
g('How the UK is changing','From mines to microchips.','office-building',`
is a job of the old economy|coal miner, ship builder, mill worker|These jobs were once everywhere.
is a job of the new economy|game designer, data analyst, medical researcher|They need knowledge and a computer.`,`
de-industrialisation = the loss of factories and mines
post-industrial = when most jobs are in services
quaternary = jobs in research and ideas
science park = offices for new tech firms near a university
north-south divide = the gap in wealth in England
devolution = giving power to nations or regions
commuter = a person who travels to work each day`,`
Where is a well-known science park?|Cambridge|Snowdonia|Skegness|Over 100 firms are there.
How many UK jobs are in services?|About 8 in 10|About 1 in 10|All|Shops, health, banks, schools, fun.
Which port is one of the UK’s new freeports?|Teesside|Lake Windermere|Oxford|It has lower taxes, to bring in jobs.
What has HS2 become?|A fast line from London to Birmingham|A line to Paris|A bus|The northern part was cancelled in 2023.
Why are some villages in the Lakes empty in winter?|Too many second homes|Bears|Snow|Young local people cannot afford to buy.`),
g('Britain and the world','Songs, trade, friends and arguments.','globe-showing-europe-africa',`
links the UK to other countries|undersea cables, the Channel Tunnel, the Commonwealth, football on TV|Links bring trade and ideas.
is a UK nation|Scotland, Wales, Northern Ireland|With England, there are four.`,`
Commonwealth = 56 countries, most of which were once in the empire
soft power = being liked, not feared
European Union = a group of 27 countries that trade freely
Channel Tunnel = the rail link to France
import = buy from another country
diaspora = people from one land living in many others
hub = a busy centre that links to many places`,`
When did the UK leave the EU?|31 January 2020|23 June 2016|1 May 1997|The vote was in 2016.
What does the UK sell that you cannot drop on your foot?|Services: banking, music, films, teaching|Cars|Steel|They are over half of our exports.
How long is the Channel Tunnel?|About 50 km|About 5 km|About 500 km|Most of it is under the sea.
Which is the busiest airport in the UK?|Heathrow|Cardiff|Luton|It is one of the busiest in the world.
Where is the Nepali community well known in the UK?|Aldershot and Reading|Dover only|Orkney|Many families are linked to the Gurkha soldiers.`),
g('Living things under threat','Save the web, not just the panda.','tiger',`
is a small-scale ecosystem|a pond, a hedge, a rotting log|You could walk round it in a minute.
is a global ecosystem|tundra, tropical rainforest, hot desert, coral reef|These are called biomes.`,`
biome = a very big ecosystem
nutrient cycle = goodness going from soil to plant and back
producer = a plant that makes its own food
consumer = an animal that eats other living things
debt-for-nature swap = letting a country off debt if it saves its forest
selective logging = cutting only some trees
permafrost = ground that is always frozen`,`
What is happening to Nepal’s wild tigers?|Their number has nearly tripled since 2009|They are all gone|They moved to India|Parks, guards and local people worked together.
Where are most nutrients in a rainforest?|In the plants|In the soil|In the rivers|So the soil is poor once the trees go.
Why is permafrost that melts a problem?|It lets out methane, and roads sink|It is too shiny|It makes ice|It may speed up warming.
What is the biggest cause of rainforest loss in Brazil?|Cattle farms|Tourists|Rain|Much of the beef and soya is sold abroad.
What would happen if a pond lost its frogs?|More flies, fewer herons|Nothing|More frogs|It is a web, so every link counts.`),
g('Glaciers or rivers near you','Read the land like a book.','snow-capped-mountain',`
is made by ice|a U-shaped valley, a corrie, a drumlin|Glaciers were here about 20,000 years ago.
is made by a river|a V-shaped valley, a meander, an oxbow lake, a delta|Running water cut it or built it.`,`
interlocking spurs = hills that fit like a zip in a young valley
levee = a natural bank beside a river
estuary = where a river meets the tide
discharge = how much water passes each second
hydrograph = a graph of a flood
lag time = the gap between the most rain and the most water
moraine = rock and mud dropped by ice`,`
What makes a short lag time?|Steep, wet, built-up land|Trees and sand|Dry soil|The rain runs off fast.
What is on the inside of a meander?|A gentle slope of sand|A river cliff|A waterfall|The water is slow there, so it drops its load.
What is the Three Peaks challenge?|Ben Nevis, Scafell Pike and Snowdon|Three rivers|Three cities|In 24 hours, if you are quick.
How does a waterfall move upstream?|Soft rock is cut away and the hard rock falls|It is pulled|It melts|It leaves a gorge behind it.
What is a flood warning called when lives are at risk?|A severe flood warning|A flood alert|A flood party|Act at once.`),
g('Health and wealth','Where you are born can add 30 years.','stethoscope',`
is an illness that spreads|malaria, cholera, flu, TB|Germs, water or insects carry these.
is an illness linked to how we live|type 2 diabetes, lung cancer, heart disease|You cannot catch these from other people.`,`
HDI = a score from 0 to 1 for health, school and income
infant mortality = how many babies die before they are one
life expectancy = how long people live on average
epidemic = a disease that spreads fast in one area
malaria = a disease carried by mosquitoes
vaccine = a jab that teaches your body to fight a germ
access = being able to reach and use something`,`
Which continent has the most malaria?|Africa|Europe|Antarctica|Most of those who die are under five.
What is a cheap way to stop malaria?|A net over the bed|A warm coat|A bigger car|It is treated with a spray that kills mosquitoes.
What does HDI measure?|Health, school and income together|Only money|Only height|Its score goes from 0 to 1.
Which has the higher HDI?|Norway|Chad|They are equal|Norway is always near the top.
Why do more doctors not always fix the problem?|People may be too far away or too poor|Doctors sleep|People hate jabs|Access matters as much as number.`),
g('Your own decision','Should they build it?','thinking-face',`
is an economic point|it makes jobs, it costs £2 million, shops will earn more|It is about money.
is a social point|people get homes, it splits a village, the school will be full|It is about people.
is an environmental point|it cuts down a wood, it cleans the river, it makes noise near nests|It is about nature.`,`
stakeholder = someone who cares about what happens
short-term = for now
long-term = for years to come
justify = give good reasons for
sustainable = good for now and for later
trade-off = you gain one thing and lose another
resource booklet = the papers you study before the exam`,`
Which word starts a balanced point?|However|Always|Obviously|Show both sides.
What makes a decision strong?|Reasons, facts from the booklet and an answer to critics|Being short|Being loud|Say why the others are weaker too.
Who are the stakeholders in a new dam?|Farmers, fish, towns, power firms|Only the boss|No one|Who gains? Who loses?
What does sustainable mean?|It meets our needs and leaves enough for those to come|It is cheap|It is old|Think of your grandchildren.
How do you use a figure in an answer?|Quote it exactly, with its unit|Say a lot|Guess|Figure 3 shows a rise of 12%.`),
g('Ready for Year 11','Name a place. Use a number.','world-map',`
is an example of a hazard|Typhoon Haiyan, the Nepal earthquake, the 2022 UK heatwave|Learn a few facts about each.
is an example of a city you studied|Rio, Mumbai, Lagos, London|Learn a problem and a solution.`,`
case study = a real place that you know well
assess = weigh up how important something is
evaluate = judge how good something is
suggest = give a likely reason
describe = say what you see
explain = say why
grid reference = numbers that find a place on a map`,`
Describe the pattern on the map. What do you do?|Say where there is more and less, with names and numbers|Say why|Draw it|General, then examples, then the odd one out.
What does GCSE geography want in a 9-mark answer?|Facts about a place, reasons and a judgement|A poem|One word|Good spelling has marks as well.
A 6-figure grid reference finds a square of what size?|100 m|1 km|10 km|A 4-figure one gives 1 km.
Contour lines are close together. What is the land like?|Steep|Flat|Wet|Far apart means gentle.
On a 1:50,000 map, 2 cm is how far?|1 km|2 km|50 km|2 × 50,000 cm = 100,000 cm.`),
gb('The whole year look back',1,38,'trophy','This is everything you learned in Year 10. Well done for getting here!')
];
COURSE[10].geography.days=1;
}
