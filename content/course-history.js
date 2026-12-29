/* HISTORY, A WHOLE SCHOOL YEAR. 39 weeks for Year 2 and 39 for Year 3, one lesson a week, as most schools do.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:w2,back:b2}=KIT.weeks('history',2), {wk:w3,back:b3}=KIT.weeks('history',3);

COURSE[2].history=[
/* ---- autumn term ---- */
w2('Words about time','Past means already gone. Present means now. Future means still to come.','hourglass-not-done',`
is in the past|last week, yesterday, when Grandma was a child|It has already happened.
is in the future|tomorrow, next year, when you are grown up|It has not happened yet.`,`
past = time that has gone
present = now
future = time still to come
century = 100 years
decade = 10 years`,`
What is history?|The story of the past|A kind of sum|A place on a map|History is about people and events before now.
Which is the longest time?|A century|A year|A decade|A century is 100 years. A decade is 10.
Which came first, breakfast or bedtime today?|Breakfast|Bedtime|They were together|Morning comes before night.
What does ancient mean?|Very, very old|New|Broken|Ancient things are often thousands of years old.`,'Long ago and now'),
w2('My own timeline','A timeline puts events in order, with the oldest first.','calendar',`
happens before you are one|being born, your first smile, drinking only milk|Babies do this first.
happens after you start school|learning to read, joining Year 2, doing homework|It comes later on your timeline.`,`
timeline = a line that shows events in order
event = something that happens
memory = something you remember
order = which came first, next and last`,`
Mia was born in 2018 and Leo in 2020. Who is older?|Mia|Leo|They are the same|The smaller year came first.
On a timeline, where does the oldest event go?|At the start|At the end|In the middle|Time moves along the line from old to new.
Sam was born in 2019. In which year was Sam 5?|2024|2019|2014|2019 + 5 = 2024
What helps you remember being a baby?|Photos and family stories|A map|A clock|People who were there can tell you.`),
w2('Toys then and now','Old toys were often made of wood, tin or cloth.','teddy-bear',`
is an old kind of toy|a wooden spinning top, a rag doll, a tin soldier, a hoop and stick|It needs no battery or screen.
is a modern toy|a games console, a remote control drone, a talking robot|It needs electricity and was made in our time.`,`
modern = from our own time
wind-up = turned with a key to make it go
rag doll = a doll made from cloth
antique = very old and special`,`
What were most old toys made from?|Wood, tin or cloth|Plastic|Ice|Plastic toys became common in the 1900s.
How did a tin car move long ago?|You wound it up with a key|With a phone|With petrol|A spring inside made it go.
What is the teddy bear named after?|An American president|A town|A baker|Theodore Roosevelt’s nickname was Teddy.
How can you tell a toy is old?|It is worn and has faded paint|It has a USB plug|It is shiny and new|Look closely for clues.`,'Long ago and now'),
w2('Homes long ago','Before electricity, homes had candles, coal fires and no fridge.','house-with-garden',`
was used in a home 150 years ago|a coal fire, a candle, a tin bath, a washboard|It works without electricity.
is used in a home today|a microwave, a television, a washing machine, a light switch|It needs electricity.`,`
washboard = a bumpy board for scrubbing clothes
larder = a cool room for keeping food
chimney = the way out for smoke
servant = a person paid to work in someone’s home`,`
Where was the toilet in many old homes?|Outside in the yard|In the bedroom|There was one in each room|It was often a small shed with a wooden seat.
How did people warm a bed long ago?|With a hot pan or bottle|With an electric blanket|With a radiator|Hot coals or water warmed the sheets.
How was food kept cool with no fridge?|In a cool larder|In the oven|On the fire|Thick walls and stone shelves kept it cool.
Why was wash day hard work?|It was all done by hand|The machine was slow|Clothes were made of paper|People scrubbed, rinsed and squeezed every piece.`),
w2('Schools long ago','In Victorian schools, children sat in rows and wrote on slates.','school',`
was in a Victorian classroom|a slate, a cane, an ink pot, an abacus|Children used it more than 100 years ago.
is in a classroom today|a laptop, a whiteboard, a felt-tip pen, a tablet|It was invented much later.`,`
slate = a small flat stone for writing on
abacus = beads on wires used for counting
strict = with many firm rules
Victorian = from the time of Queen Victoria`,`
Why did children use slates?|They could be wiped and used again|They were soft|They made music|Paper cost a lot of money.
What could happen to naughty children then?|They were hit with a cane|They got a sticker|They went on a trip|This is not allowed in schools today.
Did all children go to school in 1830?|No, many had to work|Yes, every day|Only on Sundays by law|Laws later said that all children must go to school.
What did a dunce’s hat look like?|Tall and pointed|Round and furry|Flat and square|It was meant to shame a child. We know that is unkind.`),
w2('Shops and food long ago','People bought food from small shops and markets, a little at a time.','bread',`
sold one kind of thing long ago|a baker, a butcher, a fishmonger, a greengrocer|Each shop had its own job.
is a newer way to shop|a supermarket, an online shop, a self-service till|It came much later.`,`
grocer = a person who sells food such as tea and sugar
market = stalls where people buy and sell
ration = a fixed share of food in a time of war
shilling = an old British coin`,`
Why did people shop nearly every day?|They had no fridge|Shops were free|They liked queues|Fresh food would go bad.
What did rationing mean in the Second World War?|Each person got only a fair share|Food was free|Shops were closed|Ships could not bring enough food.
How did shopkeepers reach things on high shelves?|With a ladder or a long pole|With a drone|By jumping|Goods were kept behind the counter.
How were sweets often sold long ago?|By weight from big jars|From a machine|By the metre|The shopkeeper weighed them on scales.`),
w2('The Great Fire: how it began','It started in a bakery in Pudding Lane on 2 September 1666.','fire',`
helped the fire to spread|wooden houses, a strong wind, a long dry summer, narrow streets|It made it easy for flames to jump along.
would have slowed the fire|heavy rain, stone walls, wide streets|Flames could not cross as easily.`,`
bakery = a place where bread is made
thatch = a roof made of straw
ember = a small hot piece from a fire
spread = move to more places`,`
In which year was the Great Fire of London?|1666|1066|1966|Remember 1, then 6-6-6.
Whose bakery was it?|Thomas Farriner’s|Samuel Pepys’s|Guy Fawkes’s|He baked for the king’s navy.
In which street did the fire start?|Pudding Lane|Baker Street|Downing Street|It was near London Bridge.
What were most houses made from?|Wood|Steel|Glass|Dry wood burns very fast.`,'The Great Fire of London'),
w2('The Great Fire: fighting it','People used leather buckets, fire hooks and squirts.','droplet',`
was used to fight the fire in 1666|a leather bucket, a fire hook, a water squirt|These were the only tools they had.
is used to fight fires today|a fire engine, a long hose, a smoke mask, a fire helicopter|It was not invented in 1666.`,`
fire hook = a long pole for pulling down houses
gunpowder = powder that explodes
firebreak = a gap that stops a fire
escape = get away from danger`,`
Why did people pull houses down?|To make a gap the fire could not cross|To sell the wood|To see better|Fire needs something to burn.
How did many people escape?|By boat on the River Thames|By train|By plane|Boats were full of people and their things.
Who was king at the time?|Charles II|Henry VIII|George VI|He helped to pass buckets of water.
How long did the fire burn?|About 4 days|1 hour|1 year|It burned from Sunday to Wednesday or Thursday.`,'The Great Fire of London'),
w2('The Great Fire: afterwards','New houses had to be made from brick and stone.','brick',`
was new after the fire|brick houses, wider streets, the new St Paul’s Cathedral|People wanted a safer city.
was common before the fire|wooden houses, very narrow lanes, houses that nearly touched|These helped the fire to spread.`,`
rebuild = build again
architect = a person who designs buildings
cathedral = a very large church
monument = something built to help us remember`,`
Who designed the new St Paul’s Cathedral?|Christopher Wren|Thomas Farriner|Samuel Pepys|He also designed many new churches.
What does the Monument in London remember?|The Great Fire|The Moon landing|A football match|It is a tall column near Pudding Lane.
About how many houses burned down?|13,000|13|1 million|Most homes inside the old city walls were lost.
Where did many people sleep after the fire?|In tents in the fields|In hotels|On trains|They had lost their homes.`,'The Great Fire of London'),
w2('How do we know?','We learn about the past from diaries, pictures, objects and buildings.','open-book',`
is from the time of the fire|Samuel Pepys’s diary, a letter from 1666, a burnt tile from Pudding Lane|It was made or used then.
was made long after the fire|a new film about the fire, your school worksheet, a website|People made it later to tell the story.`,`
diary = a book where you write about each day
source = something that tells us about the past
museum = a place that keeps old things safe
eyewitness = a person who saw it happen`,`
What did Samuel Pepys bury to keep safe?|His cheese|His dog|His hat|He buried his wine and his Parmesan cheese in a garden.
Why is Pepys’s diary useful?|He was there and wrote what he saw|He made it all up|He drew cartoons|He is an eyewitness.
Two people tell the same story in different ways. Why?|They saw or felt different things|One must be a robot|Stories are always wrong|It is best to look at more than one source.
Who else wrote a diary about the fire?|John Evelyn|Neil Armstrong|Rosa Parks|He saw it too, so we can compare the two.`),
w2('The Gunpowder Plot','On 5 November 1605, a plan to blow up Parliament was stopped.','fireworks',`
was part of the plot|Guy Fawkes, Robert Catesby, barrels of gunpowder|It was there in 1605.
is part of Bonfire Night today|sparklers, toffee apples, a firework show|This is how people remember it now.`,`
plot = a secret plan
Parliament = where laws are made
cellar = a room under a building
gunpowder = powder that explodes`,`
Which king did they want to kill?|James I|Charles II|Alfred|He was also King James VI of Scotland.
Where was Guy Fawkes found?|In a cellar under Parliament|On a boat|In a bakery|He was guarding 36 barrels of gunpowder.
How was the plot found out?|A secret letter gave a warning|A dog barked|A clock stopped|The letter told a lord to stay away.
When is Bonfire Night?|5 November|25 December|1 April|Remember, remember the fifth of November.
Why were the plotters angry?|Catholics were treated unfairly|They were hungry|They hated fireworks|They wanted a king who would treat them better.`),
w2('Remembrance Day','On 11 November we remember people who died in wars.','cherry-blossom',`
is a way to remember|wearing a poppy, a two-minute silence, laying a wreath|People do this in November.
is a way to celebrate a birthday|blowing out candles, opening presents, playing party games|This is not for Remembrance Day.`,`
remembrance = thinking about people who have died
wreath = a ring of flowers or leaves
war = fighting between countries
peace = when there is no war`,`
Why do people wear poppies?|Poppies grew on the battlefields|They smell nice|They are the king’s flower|Red poppies grew where soldiers had fought.
When did the First World War end?|11 November 1918|5 November 1605|2 September 1666|It ended at 11 o’clock in the morning.
How long is the silence?|2 minutes|2 hours|2 seconds|People stop and think quietly.
What is a war memorial?|A place with the names of people who died|A shop|A kind of ship|Many towns and villages have one.`),
w2('Getting around long ago','First people walked or rode horses. Trains, cars and planes came later.','horse',`
was used for travel 300 years ago|a horse, a stagecoach, a sailing ship, a cart|It has no engine.
was invented in the last 150 years|a car, a plane, a helicopter, an electric scooter|It needs an engine or a motor.`,`
stagecoach = a coach pulled by horses
penny farthing = an old bicycle with one huge wheel
canal = a river made by people for boats
passenger = a person who is carried from place to place`,`
Which came first?|The horse and cart|The train|The car|People used carts for thousands of years.
Which came last?|The plane|The train|The sailing ship|The first powered plane flew in 1903.
Why did stagecoaches stop at inns?|To change tired horses|To charge a battery|To buy petrol|Fresh horses could go faster.
What pulled boats along the first canals?|Horses|Whales|Engines|They walked on a path beside the water.`),
b2('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
w2('The Wright brothers','Orville and Wilbur Wright flew the first powered plane in 1903.','airplane',`
came before the first plane|a hot air balloon, a glider, a kite|People flew these before 1903.
came after the first plane|a jumbo jet, a space rocket, a drone|These were made much later.`,`
glider = a plane with no engine
engine = a machine that gives power
pilot = a person who flies a plane
inventor = a person who makes something new`,`
How long did the first flight last?|12 seconds|12 hours|12 days|It was short, but it changed the world.
In which country did they first fly?|America|France|Egypt|It was at Kitty Hawk in North Carolina.
What did the brothers make before planes?|Bicycles|Bread|Clocks|They had a bicycle shop.
What was the plane called?|The Flyer|The Eagle|The Rocket|It was made of wood and cloth.
Which animals flew in a hot air balloon in 1783?|A sheep, a duck and a cockerel|A lion and a bear|A cat and a mouse|They flew before people did.`,'First flights and the Moon'),
w2('Brave pilots','Amy Johnson flew alone from Britain to Australia in 1930.','small-airplane',null,`
solo = alone
navigate = find the way
record = the best that anyone has done
cockpit = where the pilot sits`,`
Where did Amy Johnson fly to in 1930?|Australia|France|The Moon|She was the first woman to do it alone.
How long did Amy’s flight take?|About 19 days|1 hour|2 years|She stopped many times on the way.
What was Amy’s plane called?|Jason|Eagle|Rocket|It was a small green plane.
Where was Amy Johnson born?|Hull in England|Paris|New York|There is a statue of her there.
Who was the first woman to fly alone across the Atlantic?|Amelia Earhart|Florence Nightingale|Rosa Parks|She did it in 1932.
Who was the first Black woman to get a pilot’s licence?|Bessie Coleman|Mary Seacole|Emily Davison|She learned in France because American schools said no.
Who first flew a plane across the English Channel?|Louis Blériot|Guy Fawkes|Tim Peake|He flew from France in 1909.`,'First flights and the Moon'),
w2('Into space','Yuri Gagarin was the first person in space, in 1961.','rocket',`
was an animal that went into space|Laika the dog, Ham the chimpanzee, Félicette the cat|Animals went before people to see if it was safe.
is a person who went into space|Yuri Gagarin, Valentina Tereshkova, Tim Peake, Helen Sharman|They trained as astronauts or cosmonauts.`,`
orbit = go round a planet
satellite = something that goes round a planet
cosmonaut = the Russian word for an astronaut
launch = send into the air`,`
Who was the first person in space?|Yuri Gagarin|Neil Armstrong|Tim Peake|He went round the Earth once in 1961.
Who was the first woman in space?|Valentina Tereshkova|Amy Johnson|Helen Sharman|She flew in 1963.
Who was the first British person in space?|Helen Sharman|Tim Peake|Amy Johnson|She flew in 1991.
What was Sputnik?|The first satellite|The first dog|The first rocket on Mars|It was sent up in 1957.`),
w2('The Moon landing','Neil Armstrong was the first person to walk on the Moon, in 1969.','full-moon',`
was one of the crew of Apollo 11|Neil Armstrong, Buzz Aldrin, Michael Collins|They flew to the Moon in July 1969.
was not on Apollo 11|Yuri Gagarin, Amy Johnson, Tim Peake|This person flew on another journey.`,`
crew = people who work together on a ship or plane
lander = the part that goes down to the surface
gravity = the pull that keeps us on the ground
mission = a special job`,`
What was the name of the Moon lander?|Eagle|Flyer|Jason|Armstrong said: The Eagle has landed.
Who stayed in the spaceship going round the Moon?|Michael Collins|Buzz Aldrin|Neil Armstrong|He waited for the other two.
What did the astronauts bring back?|Moon rocks|Cheese|Plants|Scientists still study them.
Finish the words: one small step for man, one giant...|leap for mankind|jump for joy|walk for women|Armstrong said it as he stepped onto the Moon.
How long did it take to get to the Moon?|About 3 days|3 hours|3 years|They left on 16 July and landed on 20 July.`,'First flights and the Moon'),
w2('Life in space today','Astronauts live on the International Space Station.','astronaut',`
is true about life in space|food floats, astronauts exercise each day, beds are fixed to the wall|Things float there, so they must be held down.
is false about life in space|you can swim in a pool, rain falls outside, you can go to a shop|That can only happen on Earth.`,`
space station = a home in space for astronauts
float = hang in the air
spacewalk = going outside a spaceship
experiment = a test to find something out`,`
Which British astronaut ran a marathon in space?|Tim Peake|Neil Armstrong|Yuri Gagarin|He ran on a treadmill in 2016.
How do astronauts stay in bed?|They strap themselves in|They use glue|They hold on|They would float away.
What is different from 1969?|People can live in space for months|People need no air|Rockets need no fuel|Apollo 11 lasted only 8 days.
Who works on the space station?|People from many countries|Only children|Only robots|Countries share the work.`),
w2('Christopher Columbus','In 1492, Columbus sailed from Spain across the Atlantic Ocean.','sailboat',`
was one of the ships|the Santa Maria, the Pinta, the Niña|Columbus had three ships.
was not one of the ships|the Titanic, the Eagle, the Mary Rose|This belongs to another story.`,`
explorer = a person who travels to find new places
voyage = a long journey by sea
compass = a tool that shows north
native = born in a place`,`
Where did Columbus think he was going?|Asia|Africa|The Moon|He wanted a new way to buy spices and silk.
Where did he land?|Islands in the Caribbean|England|Australia|He called the people Indians by mistake.
Were there people there already?|Yes, for thousands of years|No, it was empty|Only animals|The Taíno people lived there.
Were the Taíno people treated well?|No, they were treated cruelly|Yes, very well|They were never seen|Many were made slaves or died from new diseases.
Who paid for the voyage?|The king and queen of Spain|The king of England|Samuel Pepys|They were Ferdinand and Isabella.`),
w2('Comparing two explorers','Columbus and Armstrong both went into the unknown, nearly 500 years apart.','world-map',`
is only true for Columbus|he sailed in a wooden ship, he used the wind to move, he lived in the 1400s|There were no engines then.
is only true for Armstrong|he flew in a rocket, he wore a spacesuit, people watched him on TV|These are from modern times.`,`
compare = say what is the same and different
similar = nearly the same
unknown = not known yet
brave = ready to do something scary`,`
What is the same about both men?|They went on long, dangerous journeys|They were born in Spain|They walked on the Moon|Look for one thing that fits both.
How did Columbus send news home?|He had to sail back with it|By radio|By phone|People waited for months.
How did people hear Armstrong?|By radio and television|By letter|By drum|His voice came from the Moon to the Earth.
Which journey came first?|Columbus in 1492|Armstrong in 1969|Both together|1492 is the smaller number.`),
w2('Explorers of ice and sea','Matthew Henson, Roald Amundsen and Ernest Shackleton explored the poles.','snowflake',null,`
Arctic = the icy place around the North Pole
Antarctica = the icy land around the South Pole
sledge = a cart that slides on snow
expedition = a journey with a special aim`,`
Who led the first team to reach the South Pole?|Roald Amundsen|Christopher Columbus|Guy Fawkes|He was from Norway and got there in 1911.
What was Shackleton’s ship called?|Endurance|Pinta|Eagle|It was crushed by ice in 1915.
What happened to Shackleton’s men?|They were all saved|They flew home|They found gold|He sailed a small boat to get help.
Who explored the Arctic with Robert Peary?|Matthew Henson|Tim Peake|Samuel Pepys|He was a Black American explorer who learned from the Inuit people.
What pulled Amundsen’s sledges?|Dogs|Cats|Cars|Husky dogs are strong and like the cold.
Who was Ibn Battuta?|A great traveller from Morocco|A baker in London|A king of Spain|He travelled for about 30 years in the 1300s.`),
w2('Florence Nightingale','She made hospitals cleaner and trained nurses.','hospital',`
was a problem in the old army hospital|dirty rooms, rats, not enough beds, bad food|It made soldiers more ill.
was changed by Florence Nightingale|clean sheets, fresh air, good meals, washed floors|It helped soldiers get better.`,`
nurse = a person who cares for the ill
wounded = hurt in a fight
ward = a room for patients in a hospital
patient = a person being cared for`,`
What was she called?|The Lady with the Lamp|The Iron Lady|The Queen of Hearts|She walked round at night with a lamp to check on soldiers.
In which war did she help?|The Crimean War|The First World War|The Second World War|It was from 1853 to 1856.
Which city is she named after?|Florence in Italy|London|Paris|She was born there in 1820.
What did her family think at first?|They did not want her to be a nurse|They paid her to go|They were all nurses|Nursing was not thought to be a job for rich ladies.
What did she open in London?|A school for nurses|A bakery|A zoo|It opened in 1860.`,'Famous nurses'),
w2('Mary Seacole','She came from Jamaica and cared for soldiers in the Crimean War.','adhesive-bandage',`
is true about Mary Seacole|she was born in Jamaica, she used herbs as medicine, she paid for her own journey|It is part of her story.
is false about Mary Seacole|she was a queen, she flew a plane, she was born in London|It belongs to another person.`,`
herbs = plants used for food or medicine
remedy = something that makes you feel better
battlefield = where a battle is fought
prejudice = treating people unfairly because of who they are`,`
What did she open near the battlefield?|The British Hotel|A school|A theatre|Soldiers could get food, care and rest there.
Who taught her about medicine?|Her mother|The king|Florence Nightingale|Her mother cared for ill people in Jamaica.
What happened when she asked to join the army nurses?|She was turned away|She was made a queen|She was given a medal at once|She went anyway, with her own money.
What did soldiers call her?|Mother Seacole|Lady Lamp|Queen Mary|She was kind to them.
How do we know her story?|She wrote a book about her life|She made a film|Nobody knows it|It came out in 1857.
Where is there a statue of her?|Outside a London hospital|On the Moon|In Egypt|It is at St Thomas’ Hospital.`,'Famous nurses'),
w2('Edith Cavell and hospitals now','Edith Cavell was a nurse who helped soldiers from both sides.','health-worker',`
is in a hospital today|an X-ray machine, a heart monitor, plastic gloves, a computer|It was not there in Florence Nightingale’s time.
was in a hospital 170 years ago|oil lamps, rows of iron beds, bandages washed by hand|There was no electric light.`,`
courage = being brave
X-ray = a picture of your bones
operation = when a doctor mends the body from inside
NHS = the health service in the UK`,`
In which war did Edith Cavell work?|The First World War|The Crimean War|The Second World War|She was a nurse in Belgium.
What did she do for about 200 soldiers?|She helped them to escape|She sold them bread|She taught them to fly|It was very dangerous and she lost her life.
When did the NHS begin?|1948|1666|1903|It gives free care to people in the UK.
What did all three nurses have in common?|They cared for people in a war|They were sisters|They came from Jamaica|Nightingale, Seacole and Cavell all helped soldiers.`,'Famous nurses'),
b2('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
w2('Queen Elizabeth I','She ruled England from 1558 to 1603. She was a Tudor.','crown',`
belongs to the time of Elizabeth I|Shakespeare’s plays, big ruffs round the neck, wooden sailing ships|It was more than 400 years ago.
belongs to a much later time|steam trains, photographs, television|It was invented long after 1603.`,`
Tudor = the family of Henry VIII and Elizabeth I
ruff = a frilly collar
reign = the time a king or queen rules
Armada = a large group of warships`,`
Who was her father?|Henry VIII|James I|Alfred|He had six wives. Her mother was Anne Boleyn.
Which country sent the Armada in 1588?|Spain|America|Egypt|England’s ships and bad storms beat it.
Did Elizabeth I ever marry?|No|Yes, twice|Yes, six times|She was called the Virgin Queen.
Who wrote plays in her time?|William Shakespeare|Roald Dahl|Samuel Pepys|He wrote Romeo and Juliet.`,'Queens and inventors'),
w2('Queen Victoria','She became queen at 18 and ruled for more than 63 years.','woman',`
came in Queen Victoria’s time|the first postage stamp, photographs, underground trains, telephones|She ruled from 1837 to 1901.
came after Queen Victoria’s time|television, computers, space rockets|These are from the 1900s.`,`
empire = many lands ruled by one country
factory = a big building where things are made
Albert = Queen Victoria’s husband
widow = a woman whose husband has died`,`
How old was Victoria when she became queen?|18|8|80|A few hours before, she was still a princess.
How many children did she have?|9|2|0|They married into royal families all over Europe.
Why did she wear black for many years?|Her husband Albert had died|It was her uniform|She liked cats|She missed him very much.
What was on the first postage stamp?|Victoria’s head|A train|A lion|It was called the Penny Black, from 1840.`,'Queens and inventors'),
w2('Comparing two queens','Elizabeth I and Queen Victoria lived about 300 years apart.','scroll',`
fits Elizabeth I|a Tudor queen, never married, sailing ships fought the Armada|She ruled from 1558 to 1603.
fits Queen Victoria|had nine children, travelled by train, was in photographs|She ruled from 1837 to 1901.`,`
monarch = a king or queen
throne = the chair of a king or queen
coronation = when a king or queen is crowned
portrait = a picture of a person`,`
What is the same about both queens?|They ruled for a long time|They were sisters|They had nine children|Elizabeth ruled for 44 years and Victoria for 63.
How do we know what Elizabeth I looked like?|From paintings|From photographs|From videos|There were no cameras then.
Which queen could send a telegram?|Victoria|Elizabeth I|Both|The telegraph is from the 1800s.
Which queen ruled for the longest time of all?|Elizabeth II|Elizabeth I|Victoria|She ruled for 70 years, until 2022.`),
w2('William Caxton and printing','He brought the first printing press to England in 1476.','books',null,`
print = put words on paper with ink
copy = make another one the same
monk = a man who lives and prays in a monastery
printing press = a machine that prints pages`,`
How were books made before printing?|Written out by hand|On computers|With stamps from the post|One book could take months.
What did printing change?|Books became quicker and cheaper to make|Books became heavier|People stopped reading|More people could own a book.
Where did Caxton set up his press?|Westminster in London|Paris|New York|It was close to the king’s palace.
Who often copied books by hand?|Monks|Pilots|Bakers|They worked with quill pens and ink.
Where did people print with blocks long before Europe?|China|Antarctica|The Moon|People printed there more than 1,000 years ago.
How did a printing press work?|Inky letters were pressed on paper|A robot wrote it|Paper grew words|Small metal letters could be used again and again.`,'Queens and inventors'),
w2('Tim Berners-Lee and the web','He invented the World Wide Web in 1989.','globe-with-meridians',`
sends a message very fast|an email, a text, a video call|It arrives in seconds.
sends a message slowly|a letter, a pigeon with a note, a rider on a horse|It could take hours or days.`,`
website = pages you can look at on the web
link = something you click to go to another page
message = words you send to someone
online = connected to the internet`,`
What do the letters www mean?|World Wide Web|We Want Water|Wild Wet Whales|You see them in some website names.
Where was Tim Berners-Lee born?|London|Rome|Tokyo|He was born in 1955.
Did he charge people to use the web?|No, he gave it away free|Yes, £1 a page|Only on Mondays|That is why it spread so fast.
What did Caxton and Berners-Lee both do?|Helped people share ideas|Flew planes|Ruled England|One used paper and one used computers.
What did people use to find facts before the web?|Books in a library|Apps|Robots|They read or asked someone.`,'Queens and inventors'),
w2('The first railways','George Stephenson and his son built early steam trains.','locomotive',`
was needed by a steam train|coal, water, a chimney, a fire|Burning coal boils water to make steam.
is needed by an electric train|overhead wires, electricity, a motor|It does not burn coal.`,`
steam = hot gas from boiling water
locomotive = the engine that pulls a train
railway = tracks for trains
goods = things that are carried and sold`,`
What was Stephenson’s famous engine called?|Rocket|Eagle|Flyer|It won a contest in 1829.
What did trains carry first?|Coal|Letters by email|Cars|Mines needed to move heavy coal.
How did railways change holidays?|People could go to the seaside for a day|Nobody went out|People flew|Trains were fast and cheap.
Who built the first steam train to run on rails?|Richard Trevithick|Guy Fawkes|Neil Armstrong|It ran in Wales in 1804.
Why were some people scared of trains?|They were loud and fast|They were invisible|They could fly|Nothing had moved so fast on land before.`),
w2('Rosa Parks','In 1955 she said no to an unfair rule on a bus.','bus',`
is fair|everyone can sit anywhere, all children can go to the same school, each person has one vote|The rule is the same for all.
is unfair|only some people may sit down, some children may not use the library, some people may not vote|The rule treats people differently.`,`
equal = treated the same
boycott = stop using something to make a point
protest = show that you do not agree
law = a rule for everyone in a country`,`
What did Rosa Parks refuse to do?|Give up her seat|Pay for a ticket|Drive the bus|Black people were told to stand up for white people.
What happened to her that day?|She was arrested|She won a prize|She missed the bus|She had broken an unfair rule.
How long did the bus boycott last?|More than a year|One day|One hour|People walked to work until the rule was changed.
Who helped lead the boycott?|Martin Luther King|Samuel Pepys|Christopher Columbus|He gave the speech: I have a dream.`,'People who made things fairer'),
w2('Votes for women','Suffragettes fought for women to vote.','ballot-box-with-ballot',`
was a way suffragettes got noticed|marching, holding banners, chaining themselves to railings|They wanted everyone to listen.
is part of voting|a ballot paper, a cross in a box, a polling station|This is how people choose who runs the country.`,`
vote = choose by counting what each person wants
suffragette = a woman who fought for the vote
banner = a big sign made of cloth
Parliament = where laws are made`,`
Who led the suffragettes?|Emmeline Pankhurst|Florence Nightingale|Amy Johnson|Her daughters helped her.
What happened to Emily Davison in 1913?|She ran onto a race course and was hit by the king’s horse|She flew to Australia|She became queen|She died a few days later.
When did some women in Britain first get the vote?|1918|1666|2018|They had to be over 30. All women over 21 could vote from 1928.
What colours did suffragettes wear?|Purple, white and green|Red and blue|Black and gold|They wore them on sashes and badges.`,'People who made things fairer'),
w2('Castles','Castles were built to keep people safe and to show power.','castle',`
helped to keep enemies out|a moat, a drawbridge, thick stone walls, arrow slits|It was hard to get past.
was used to attack a castle|a battering ram, a siege tower, a catapult|It helped enemies get in.
was a room in a castle|the great hall, the dungeon, the kitchen|People used it inside the walls.`,`
moat = a deep ditch, often full of water
keep = the strongest tower of a castle
drawbridge = a bridge that can be pulled up
knight = a soldier who rode a horse`,`
Who built many castles after 1066?|William the Conqueror|Queen Victoria|Tim Peake|He wanted to control England.
Why were castle stairs often twisty?|To make it hard for attackers|To save paint|For fun|The defender above had the best place.
What were the first Norman castles made from?|Wood|Glass|Plastic|Stone took longer but was stronger.`),
w2('Two painters: Bruegel and Lowry','Paintings can show us how people lived.','artist-palette',`
was painted by Lowry|factories with tall chimneys, crowds of thin matchstick people, a football crowd in Bolton|He painted the north of England in the 1900s.
was painted by Bruegel|hunters in the snow, children playing old games, a village wedding|He painted villages in the 1500s.`,`
artist = a person who makes art
scene = what you can see in a picture
crowd = a lot of people together
industrial = with many factories`,`
What are Lowry’s people often called?|Matchstick men|Snowmen|Giants|They are thin and simple.
What job did Lowry do in the day?|He collected rent|He was a pilot|He was king|He painted in the evening.
Who lived first?|Bruegel|Lowry|They were friends|Bruegel lived about 400 years before Lowry.
What can a painting tell us?|What clothes, homes and games were like|What people will do tomorrow|How loud it was|Look at all the small details.`),
w2('History near me','Every town and village has its own story.','cityscape',`
is a clue about the past of a place|an old church, a street name, a war memorial, a blue plaque|It tells you what was there before.
tells you only about now|today’s bus times, a weather report, a shop’s new menu|It is about today, not the past.`,`
local = near where you live
plaque = a sign that tells about a person or event
statue = a figure made of stone or metal
interview = asking a person questions`,`
What does a blue plaque show?|Where a famous person lived or worked|Where to park|Where to buy paint|You can see them on walls in many towns.
Who could you ask about your street 50 years ago?|An older neighbour|A baby|A puppy|They may have been there.
What might Mill Lane have had in it?|A mill|A zoo|A castle|Street names often tell what was there.
How can you see what your town looked like?|Look at old photos and maps|Look at the sky|Guess|Libraries and museums keep them.
Why should we look after old buildings?|They tell the story of a place|They are always warmer|They can move|When they are gone, we cannot get them back.`),
w2('Be a history detective','Look at an object. What is it made of? Who used it? What for?','light-bulb',`
is a good history question|who used this, how old is it, what was it for|The answer tells you about the past.
is not a history question|what is 3 add 4, is it raining, can I have a snack|It does not ask about the past.`,`
clue = something that helps you find an answer
evidence = facts that show something is true
artefact = an old object made by a person
fact = something that is true`,`
You find a coin with a queen on it. What helps you find its age?|The date on it|Its smell|Its weight in your pocket|Many coins have the year on them.
You find an old boot with a hole. What might it tell you?|It was worn a lot|It is new|It was never used|Worn things were used often.
Which one is a fact?|The Great Fire was in 1666|The Great Fire was the worst day ever|Red is the best colour|A fact can be checked.
Which one is an opinion?|Old toys are better|Toys were made of tin|Tin is a metal|An opinion is what someone thinks.`),
b2('The whole year look back',1,38,'trophy','This is everything you learned in Year 2. Well done for getting here!')
];
COURSE[2].history.days=1;

COURSE[3].history=[
/* ---- autumn term ---- */
w3('BC and AD','BC years count down to 1. AD years count up.','hourglass-not-done',`
is a BC date|3000 BC, 55 BC, 753 BC, 30 BC|BC means before Christ.
is an AD date|AD 43, AD 122, AD 410, AD 79|AD years come after BC.`,`
century = 100 years
millennium = 1,000 years
prehistory = the time before people wrote things down
chronological = in the order it happened`,`
Which came first?|3000 BC|1000 BC|AD 100|In BC years, the bigger number is longer ago.
Which came last?|AD 122|AD 43|55 BC|In AD years, the bigger number is later.
How many years from 55 BC to 54 BC?|1|109|2|BC years count down.
What do BCE and CE mean?|The same as BC and AD|Two cities|Two kings|BCE is before the common era.`,'Putting history in order'),
w3('Archaeologists at work','Archaeologists dig up clues about the past.','bone',`
is used on a dig|a trowel, a soft brush, a sieve, a tape measure|It helps to find and record things with care.
might be found on a Stone Age dig|a flint tool, an animal bone, a piece of pot|It can last for thousands of years.`,`
archaeologist = a person who digs up the past
artefact = an old object made by a person
excavate = dig carefully
evidence = facts that show something is true`,`
Why do we need digs to learn about the Stone Age?|People then did not write|The books are lost|It was last week|There was no writing in Britain then.
Which things are the oldest in a dig?|The ones in the deepest layers|The ones on top|The biggest ones|New layers build up on top of old ones.
Why do we find few Stone Age clothes?|Skin and cloth rot away|They had none|They were stolen|Stone and bone last much longer.
Why is each find drawn and measured?|To remember just where it was|To sell it|To clean it|Its place is a clue too.`),
w3('The Old Stone Age','People moved around, hunted animals and gathered plants.','rock',`
was used by Old Stone Age people|a flint hand axe, a cave, animal skins, a wooden spear|They used what nature gave them.
was not known in the Old Stone Age|a plough, a clay pot, a bronze sword, a wheat field|This came thousands of years later.`,`
Palaeolithic = the Old Stone Age
hunter-gatherer = a person who hunts animals and finds wild plants
flint = a hard stone that makes sharp edges
nomad = a person who moves from place to place`,`
Why did people keep moving?|To follow animals and find food|To see the sea|To go to school|When food ran out, they moved on.
Which huge animal did people hunt in the ice age?|The woolly mammoth|The camel|The horse and cart|It had thick hair to keep it warm.
Why was fire so useful?|For heat, light, cooking and safety|For driving|For writing|It also kept wild animals away.
Where in England is there Ice Age cave art?|Creswell Crags|Stonehenge|Hadrian’s Wall|There are pictures of deer, bison and birds.`,'The Stone Age'),
w3('The Middle Stone Age','The ice melted, forests grew and Britain became an island.','deer',null,`
Mesolithic = the Middle Stone Age
microlith = a tiny sharp stone tool
harpoon = a spear for catching fish
Doggerland = land under the North Sea that joined Britain to Europe`,`
What made Britain an island?|The ice melted and the sea rose|People dug a canal|A volcano|It happened about 8,000 years ago.
What did people hunt in the new forests?|Deer and wild boar|Mammoths|Camels|Mammoths had gone from Britain.
What is Star Carr in Yorkshire famous for?|Headdresses made from deer skulls|A pyramid|A Roman bath|They may have been worn in dances or to hunt.
What did people make to travel on rivers?|Boats cut from logs|Metal ships|Rafts of plastic|They hollowed out a tree trunk.
What animal began to live and hunt with people?|The dog|The cow|The hen|Dogs came from wolves.
What small sharp tools did they put on arrows?|Microliths|Nails|Needles made of iron|They were tiny pieces of flint.`,'The Stone Age'),
w3('The first farmers','In the New Stone Age, people began to farm and stay in one place.','sheaf-of-rice',`
is part of a farmer’s life|planting wheat, keeping sheep, storing grain, living in one place|Farmers grow and look after their food.
is part of a hunter-gatherer’s life|following herds, picking wild berries, moving camp often|They found their food in the wild.`,`
Neolithic = the New Stone Age
crop = plants grown for food
settlement = a place where people live
quern = stones for grinding grain into flour`,`
When did farming come to Britain?|About 4000 BC|AD 1066|Last century|The idea came from Europe.
Why did farmers need pots?|To store and cook food|To wear|To hunt with|They made them from clay.
Why did people start to build stronger houses?|They stayed in one place|They had bricks from shops|It never rained|A farmer cannot carry a field away.
What did farmers cut down to make fields?|Forests|Hills|Rivers|They used polished stone axes.`,'The Stone Age'),
w3('Skara Brae','A Stone Age village in Orkney, Scotland, was found after a storm in 1850.','hut',`
was found in a house at Skara Brae|a stone bed, a stone shelf, a fire in the middle, a stone box|There were few trees, so people used stone.
was not at Skara Brae|glass windows, iron pans, a chair with wheels, a wooden staircase|These were not known or not used there.`,`
village = a small group of homes
Orkney = islands in the north of Scotland
dresser = a set of shelves
passage = a narrow way from one place to another`,`
How was Skara Brae found?|A storm blew the sand away|A farmer’s map|A plane saw it|It had been covered for thousands of years.
Why was the furniture made of stone?|There were few trees|Wood was banned|Stone was soft|That is lucky, because stone lasts.
Why were the houses joined by passages?|To stay out of the wind and cold|To hide from mammoths|To play|People could visit without going outside.
Which is older, Skara Brae or the Great Pyramid?|Skara Brae|The Great Pyramid|They are the same|People lived there from about 3200 BC.`,'The Stone Age'),
w3('Stonehenge','A huge circle of stones in Wiltshire, built from about 3000 BC.','rock',`
is something we know about Stonehenge|it was built in stages, some stones came from Wales, it lines up with the Sun|Archaeologists have found proof.
is only a story about Stonehenge|giants built it, a wizard moved the stones, it was made in one night|There is no proof for it.`,`
henge = a round space with a ditch and bank
solstice = the longest or shortest day of the year
bluestone = a smaller stone brought from Wales
sarsen = the biggest kind of stone at Stonehenge`,`
How were the stones probably moved?|On sledges with ropes and many people|By lorry|By helicopter|They had no wheels that could carry so much.
How far did the Welsh stones travel?|About 150 miles or more|1 mile|10,000 miles|They came from hills in west Wales.
Where may the Altar Stone have come from?|Scotland|Egypt|America|Scientists found this out in 2024.
What was Stonehenge for?|We are not sure, perhaps for ceremonies|A shop|A football ground|Historians still ask this question.
On which day does the sunrise line up with the stones?|The summer solstice|Every Monday|1 April|Crowds go there to see it in June.`,'The Stone Age'),
w3('The Bronze Age begins','People learned to mix copper and tin to make bronze.','axe',`
was made from bronze|a sword, an axe head, a brooch, a cauldron|It was metal poured into a mould.
was made from flint|a hand axe, an arrowhead, a scraper|It was chipped from stone.`,`
bronze = a metal made from copper and tin
smelt = heat rock to get metal out
mould = a shape that hot metal is poured into
trade = swap or sell goods`,`
When did the Bronze Age start in Britain?|About 2300 BC|About AD 43|About 1900|It lasted until about 800 BC.
Why was bronze better than stone?|It could be made in any shape and sharpened again|It was free|It was soft like wool|A broken tool could be melted and used again.
Where did much tin come from?|Cornwall|London|Egypt|It was traded across Europe.
Where was there a great copper mine?|Great Orme in Wales|Skara Brae|Pudding Lane|People dug tunnels with bones and stones.
What are the Beaker people named after?|Their clay drinking cups|A king|A river|They were often buried with them.`,'Bronze Age and Iron Age'),
w3('Life in the Bronze Age','Families lived in round houses with thatched roofs.','hut',`
was part of a round house|a thatched roof, walls of sticks and mud, a fire in the middle|It was made from things found close by.
was not part of a round house|an upstairs, a glass window, a brick chimney|This came much later.`,`
wattle and daub = walls made of sticks covered with mud
loom = a frame for weaving cloth
barrow = a mound of earth over a grave
thatch = a roof made of straw or reeds`,`
What is Must Farm sometimes called?|Britain’s Pompeii|Britain’s pyramid|Britain’s Rome|Its houses burned and fell in a river, which kept them safe.
How did people make cloth?|They spun and wove wool|They bought it|They printed it|They kept sheep.
What were rich people buried with?|Gold and bronze objects|Nothing at all|Books|People may have thought they would need them.
Who was the Amesbury Archer?|A man buried near Stonehenge with arrowheads|A Roman soldier|A pharaoh|His teeth show that he grew up near the Alps.
Why did the houses have no chimney?|Smoke went out through the thatch|They had no fires|They had radiators|The smoke also helped to keep insects away.`,'Bronze Age and Iron Age'),
w3('The Iron Age','From about 800 BC, people made strong tools from iron.','hammer-and-pick',`
became easier with iron tools|ploughing hard soil, cutting down trees, making strong swords|Iron is hard and there was plenty of it.
was made from iron|a plough tip, a nail, a horse’s bit|A blacksmith beat it into shape.`,`
blacksmith = a person who makes things from iron
plough = a tool that turns over the soil
forge = a place where metal is heated and shaped
ore = rock with metal in it`,`
What came before the Iron Age?|The Bronze Age|The Roman age|The Space Age|Stone, then bronze, then iron.
Why did iron take over from bronze?|Iron ore was easy to find|Iron is prettier|Bronze ran away|Copper and tin were found in only a few places.
What ended the Iron Age in Britain?|The Romans came in AD 43|The Great Fire|The ice melted|Then much of Britain became part of an empire.
What began to be used late in the Iron Age?|Coins|Phones|Stamps|Some had a horse or a king’s name on them.
How was iron shaped?|Heated and beaten with a hammer|Cut with scissors|Frozen|A blacksmith worked it while it was red hot.`,'Bronze Age and Iron Age'),
w3('Hill forts','Iron Age tribes built forts on hills, with banks and ditches.','mountain',`
helped to defend a hill fort|steep banks, deep ditches, a wooden fence, a gate with a twisty path|It slowed attackers down.
was inside a hill fort|round houses, grain stores, animals|People could live there.`,`
tribe = a large group of families with one leader
rampart = a high bank of earth
defend = keep safe from attack
sling = a strap for throwing stones`,`
Which is one of the biggest hill forts in Britain?|Maiden Castle in Dorset|Skara Brae|Hadrian’s Wall|You can still walk on its banks.
Why build on a hill?|You can see enemies coming|It is warmer|It is closer to the shops|It is also hard work to run uphill.
What did archaeologists find piles of at Maiden Castle?|Stones for slings|Mobile phones|Gold crowns|People threw them at attackers.
Why did tribes fight?|Over land, animals and power|Over homework|Over trains|More people meant less land.`,'Bronze Age and Iron Age'),
w3('The Celts','Iron Age people in Britain are often called Celts.','shield',null,`
druid = a Celtic priest
torc = a twisted metal ring worn round the neck
woad = a plant that gives blue dye
warrior = a person who fights`,`
Who were the druids?|Priests and teachers|Roman soldiers|Farmers’ dogs|They led ceremonies and settled arguments.
How may some warriors have looked in battle?|Painted blue|Dressed as Romans|In spacesuits|The Romans wrote that they used blue dye.
What is Lindow Man?|A body kept safe in a bog|A statue|A Roman emperor|The wet peat kept his skin and hair.
Why must we be careful with what Romans wrote about Celts?|They were enemies and may not be fair|They wrote in English|They were always right|Celts in Britain did not write their own story.
What did a chief wear to show power?|A gold torc|A woolly hat|A badge|Many were found at Snettisham in Norfolk.
What pulled a war chariot?|Horses|Dogs|Oxen only|It had a driver and a fighter.`,'Bronze Age and Iron Age'),
w3('Comparing three ages','Stone Age, Bronze Age, Iron Age: what changed and what stayed the same?','scroll',`
is from the Stone Age|Skara Brae, cave painting, hunting mammoths|People had no metal.
is from the Bronze Age|the Beaker people, mixing copper and tin, the Amesbury Archer|It was from about 2300 to 800 BC.
is from the Iron Age|hill forts, druids, the first coins in Britain|It was from about 800 BC to AD 43.`,`
change = when something becomes different
continuity = when something stays the same
period = a length of time in history
technology = tools and ways of making things`,`
Which age was the longest?|The Stone Age|The Bronze Age|The Iron Age|It lasted for hundreds of thousands of years.
What stayed the same from the Bronze Age to the Iron Age?|People lived in round houses|People used only stone|People had cars|Homes did not change very much.
What was the biggest change in the New Stone Age?|Farming|Coins|Roads|People could stay in one place.`,'Putting history in order'),
b3('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
w3('The first civilisations','The first cities grew beside great rivers.','world-map',`
grew beside the River Nile|Ancient Egypt|The Nile is in Africa.
grew beside the River Indus|the Indus Valley cities|They are in what is now Pakistan and India.
grew between the Tigris and Euphrates|Ancient Sumer|It is in what is now Iraq.
grew beside the Yellow River|the Shang Dynasty|It is in what is now China.`,`
civilisation = people living together with cities, laws and writing
city = a very large town
ruler = a person in charge of a land
flood = when water covers the land`,`
Why did cities grow near rivers?|For water, good soil and boats|For swimming races|For ice|Farmers could grow extra food.
Who made one of the first kinds of writing?|The Sumerians|The Celts|The Vikings|It is called cuneiform and was pressed into clay.
What were Indus Valley cities famous for?|Straight streets and drains|Pyramids|Hill forts|Mohenjo-daro had bathrooms and brick drains.
What did Shang people write on to ask questions?|Bones and shells|Phones|Glass|They are called oracle bones.
What did people in Britain do at that time?|Farmed and used stone tools|Built pyramids|Drove cars|The Stone Age was ending here.`),
w3('The gift of the Nile','The Nile flooded each year and left rich black soil.','droplet',`
came from the River Nile|water for crops, fish to eat, mud for bricks, reeds for paper|The river gave Egypt nearly all it needed.
came from the desert|gold, stone for building, protection from enemies|The dry land on each side was useful too.`,`
papyrus = a reed used to make paper
irrigation = bringing water to fields
silt = rich mud left by a river
desert = very dry land`,`
In which continent is Egypt?|Africa|Europe|Asia only|It is in the north-east corner.
What did Egyptians call their black soil land?|Kemet|Rome|Sahara|It means black land.
What would happen if the Nile did not flood?|Crops would fail|There would be more fish|It would snow|People could go hungry.
What did farmers use to lift water?|A shaduf|A tap|A pump with an engine|It was a pole with a bucket and a weight.
Which dangerous animals lived in the Nile?|Crocodiles and hippos|Sharks|Polar bears|People had to be careful at the water’s edge.`,'Ancient Egypt'),
w3('Pharaohs','A pharaoh was the king or queen of Egypt.','crown',`
is the name of a pharaoh|Tutankhamun, Ramesses, Hatshepsut, Khufu|They ruled Ancient Egypt.
is the name of a Roman|Julius Caesar, Claudius, Hadrian|He was a ruler in Rome.`,`
pharaoh = the ruler of Ancient Egypt
vizier = the pharaoh’s chief helper
dynasty = a family of rulers
scribe = a person whose job is to write`,`
What did Egyptians believe about the pharaoh?|He was a god on Earth|He was a robot|He was a Roman|That is why people obeyed him.
What did Hatshepsut wear to look like a king?|A false beard|A ruff|A spacesuit|She was a woman who ruled as pharaoh.
Which pharaoh built many temples and ruled for 66 years?|Ramesses II|Tutankhamun|Cleopatra|He is called Ramesses the Great.
Who was at the bottom of Egyptian society?|Farm workers and slaves|Scribes|Priests|Most people worked on the land.
What did the double crown mean?|He ruled Upper and Lower Egypt|He had two heads|He had two wives|Egypt was once two lands.`,'Ancient Egypt'),
w3('The pyramids','Pyramids were tombs for pharaohs.','camel',`
is true about the Great Pyramid|it is at Giza, it was built for Khufu, it has over 2 million blocks|It was built around 2560 BC.
is false about the Great Pyramid|it is in Rome, it was built of wood, it was made for Caesar|It does not fit the evidence.`,`
tomb = a place where a dead person is laid
sphinx = a statue with a lion’s body and a human head
ramp = a slope for moving heavy things
block = a big piece of stone`,`
Who built the pyramids?|Thousands of paid workers|Aliens|Children|Archaeologists found their homes, bread ovens and tools.
How were the blocks moved?|On sledges and up ramps|By crane|By lorry|Workers wet the sand to help the sledges slide.
Why were there secret passages?|To stop robbers|To play hide and seek|For the cat|Tombs were full of treasure.
Where were later pharaohs buried?|The Valley of the Kings|Under the sea|In London|Hidden tombs were safer than pyramids.
What shape are the sides of a pyramid?|Triangles|Circles|Squares|They meet at a point on the top.`,'Ancient Egypt'),
w3('Mummies','Egyptians kept bodies safe for the next life.','skull',`
was used to make a mummy|natron salt, linen bandages, a coffin, lucky charms|It kept the body dry and safe.
was taken out of the body|the lungs, the stomach, the liver|It was dried and put in a jar.`,`
mummy = a dead body that has been kept from rotting
afterlife = life after death
sarcophagus = a stone coffin
amulet = a lucky charm
canopic jar = a pot for parts of the body`,`
Why did they make mummies?|They believed the body was needed after death|To scare people|To sell them|They wanted the person to live again.
Which part was left in the body?|The heart|The brain|The stomach|They believed you think with your heart.
How was the brain taken out?|Through the nose|Through the ear with a spoon|It was not|They used a long hook.
How long did it take?|About 70 days|1 day|10 years|About 40 of the days were for drying.
Which animals were also made into mummies?|Cats|Polar bears|Dinosaurs|Cats were special to Egyptians.`,'Ancient Egypt'),
w3('Egyptian gods','Egyptians had many gods. Some had animal heads.','cat-face',`
is an Egyptian god or goddess|Ra, Anubis, Osiris, Isis, Bastet|People in Egypt prayed to them.
is a Roman god or goddess|Jupiter, Mars, Neptune, Venus|People in Rome prayed to them.`,`
Ra = the Sun god
Anubis = the god with a jackal’s head who looked after the dead
Bastet = the goddess with a cat’s head
Osiris = the god of the afterlife
temple = a building for a god`,`
What was a dead person’s heart weighed against?|A feather|A stone|A cat|A good heart was as light as the feather of truth.
Which beetle was a lucky sign?|The scarab|The ladybird|The stag beetle|It was linked with the Sun and new life.
Who could go into the middle of a temple?|Priests and the pharaoh|Everyone|Only children|It was a holy place.`,'Ancient Egypt'),
w3('Hieroglyphs','Egyptian writing used pictures for sounds and words.','scroll',null,`
hieroglyphs = Egyptian picture writing
scribe = a person whose job is to write
papyrus = paper made from reeds
cartouche = an oval shape round a royal name
Rosetta Stone = a stone with the same words in three scripts`,`
About how many hieroglyphs were there?|More than 700|26|10|Our alphabet has only 26 letters.
What helped people read hieroglyphs again?|The Rosetta Stone|A phone app|A talking cat|It has the same words in Greek too.
Who worked out how to read them in 1822?|Jean-François Champollion|Howard Carter|Julius Caesar|He was a French scholar who knew many languages.
Which way can hieroglyphs be read?|Left, right or down|Only up|Only in circles|The animals face the start of the line.
Why did scribes have good lives?|Few people could write|They were giants|They were kings|They did not have to work in the fields.
Where can you see the Rosetta Stone?|The British Museum|Skara Brae|The Moon|Many people in Egypt would like it to go back.`,'Ancient Egypt'),
w3('Tutankhamun','Howard Carter found his tomb in 1922.','coin',`
was found in Tutankhamun’s tomb|a gold mask, a chariot, a folding bed, a board game|It was put there for his next life.
was not in the tomb|a printed book, a clock with hands, a glass light bulb|It had not been invented.`,`
discovery = finding something for the first time
treasure = gold and precious things
tomb = a place where a dead person is laid
curse = words meant to bring bad luck`,`
How old was Tutankhamun when he became pharaoh?|About 9|About 50|About 30|He is called the boy king.
How old was he when he died?|About 19|About 90|About 9|Nobody is quite sure why he died.
What did Carter say when asked if he could see anything?|Yes, wonderful things|No, nothing|Only a cat|He was looking through a small hole by candle light.
Why was this tomb special?|Nearly all its treasure was still there|It was on a hill|It was empty|Robbers had taken most things from other tombs.
Who first found the steps, in one story?|A young water carrier|A Roman|A scribe|A boy may have hit the stone with his jar.`,'Ancient Egypt'),
w3('Daily life in Egypt','Most people were farmers. They lived in mud brick houses.','bread',`
was a job in Ancient Egypt|a farmer, a scribe, a potter, a baker|People did it to live.
was food in Ancient Egypt|bread, onions, fish, dates|People ate it on many days.
was something to wear in Ancient Egypt|a linen dress, leather sandals, a wig, eye paint|It suited hot weather.`,`
linen = cloth made from flax plants
kohl = black eye make-up
mud brick = a block of mud dried in the sun
senet = an Egyptian board game`,`
Why did people sleep on the roof?|It was cooler|To see enemies|They had no beds|The nights inside were very hot.
Why did men and women wear eye make-up?|To look good and cut the Sun’s glare|To scare cats|To hide|It may also have kept flies away.
Which children went to school?|Mostly boys from richer families|All children|None at all|They learned to be scribes.
What was a side lock?|A piece of hair worn by children|A door key|A boat|The rest of the head was often shaved.`),
w3('Egyptian ideas we still use','Egyptians made useful things that lasted.','calendar',`
was used or made in Ancient Egypt|a calendar of 365 days, papyrus paper, a sundial, toothpaste|There is evidence for it in Egypt.
was not made in Ancient Egypt|a steam engine, a printing press, plastic|It was made thousands of years later.`,`
calendar = a way to count days and months
invention = something new that someone makes
surgeon = a doctor who does operations
engineer = a person who designs and builds things`,`
Why did farmers need a calendar?|To know when the Nile would flood|To plan parties|To count cats|Then they knew when to plant.
How many days were in the Egyptian year?|365|100|500|It is the same as most of our years.
How did they lock doors?|With wooden bolts and keys|With a code|With magnets|It worked a bit like our locks.
What did doctors put on cuts?|Honey|Ice cream|Paint|Honey helps to stop germs.
Who was Imhotep?|The man who designed the first pyramid|A Roman general|A cat god|It was a step pyramid for King Djoser.`),
w3('Cleopatra','She was the last pharaoh. Egypt became Roman in 30 BC.','ship',`
is linked with Cleopatra|the city of Alexandria, Mark Antony, the last pharaoh of Egypt|She ruled from 51 to 30 BC.
is linked with Tutankhamun|the boy king, a gold mask, Howard Carter|He ruled about 1,300 years before her.`,`
ally = a friend in a war
empire = many lands ruled by one country
defeat = losing a battle
lighthouse = a tower with a light for ships`,`
What was special about how Cleopatra spoke?|She knew many languages|She only sang|She never spoke|She learned Egyptian, though her family spoke Greek.
Which Roman leader helped her become queen?|Julius Caesar|Hadrian|Claudius|They had a son.
Which battle did she lose?|Actium|Hastings|Trafalgar|Octavian’s ships beat hers in 31 BC.
Is Cleopatra nearer in time to us or to the Great Pyramid?|To us|To the Great Pyramid|The same|The pyramid was already about 2,500 years old.
Which famous building stood in Alexandria?|A giant lighthouse|Stonehenge|The Colosseum|It was one of the Seven Wonders.`,'Ancient Egypt'),
b3('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
w3('How Rome began','A story says that Romulus built Rome in 753 BC.','classical-building',`
is part of the story of Romulus|a wolf, twin brothers, a basket on a river|It is a legend about how Rome began.
is a real thing from Rome|the Colosseum, the Forum, Latin|We have evidence for it.`,`
legend = an old story that may not be true
republic = a country with no king or queen
senate = a group who helped to rule Rome
emperor = the ruler of an empire
Latin = the language of the Romans`,`
Who looked after the twins in the story?|A wolf|A bear|A cat|Then a shepherd found them.
Who was the twin brother of Romulus?|Remus|Caesar|Hadrian|They argued about where to build the city.
In which country is Rome today?|Italy|Greece|Egypt|It is the capital city.
Who was the first Roman emperor?|Augustus|Romulus|Boudica|Before that he was called Octavian.
How far did the Roman Empire go?|From Britain to Egypt and beyond|Only Italy|To Australia|It went all round the Mediterranean Sea.`),
w3('The Roman army','Soldiers were well trained, with good kit and strict rules.','shield',`
was part of a legionary’s kit|a short sword, a helmet, a curved shield, sandals with nails|Every soldier had the same kit.
was used by the Celts|blue body paint, a war chariot, a long sword|It was not Roman kit.`,`
legion = about 5,000 Roman soldiers
centurion = an officer in charge of about 80 men
legionary = a Roman foot soldier
testudo = soldiers in a shell of shields`,`
What does testudo mean?|Tortoise|Lion|Eagle|The shields covered them like a shell.
How far might soldiers march in a day?|About 20 miles|1 mile|200 miles|They carried heavy packs too.
How many men did a centurion lead?|About 80|1,000|5|You might guess 100, but it was usually 80.
What did soldiers do when they were not fighting?|Built roads and forts|Slept all year|Went to school|They were builders too.
What could a soldier from another land get after 25 years?|Roman citizenship|A pyramid|A horse race|Citizens had more rights.`,'The Romans in Britain'),
w3('Caesar comes to Britain','Julius Caesar landed in 55 BC and again in 54 BC, but he did not stay.','sailboat',null,`
invade = go into a land to take it
general = a leader of an army
tribute = money paid to a stronger ruler
Gaul = the Roman name for France`,`
Why did Caesar want to invade?|For riches and fame|For a holiday|To see Stonehenge|Britain had metal, grain and slaves.
What damaged his ships in 55 BC?|Storms|Sharks|Fire from dragons|He had to mend them before he left.
What did he do differently in 54 BC?|He brought many more ships and men|He came alone|He flew|He had about 800 ships.
Did Caesar conquer Britain?|No, he went back to Gaul|Yes, all of it|Yes, in one day|The Romans did not return for nearly 100 years.
Who jumped into the sea first in 55 BC?|The man who carried the eagle|Caesar’s dog|A druid|The eagle was the special sign of the legion.
How do we know about it?|Caesar wrote about it|The Celts made a film|There were photos|He may have made himself sound better.`,'The Romans in Britain'),
w3('Claudius conquers','Emperor Claudius sent about 40,000 men in AD 43.','elephant',`
happened in AD 43|Claudius sent four legions, the Romans landed in the south, Colchester was taken|This was the start of Roman Britain.
happened before AD 43|Caesar came to Britain, hill forts were built, Cleopatra ruled Egypt|It was in the BC years.`,`
conquer = take over by fighting
surrender = give up
province = a part of the Roman Empire
client king = a local ruler who worked with Rome`,`
Which animals did Claudius bring to show his power?|Elephants|Lions|Pandas|He rode into Colchester with them.
How long did Claudius stay in Britain?|About 16 days|16 years|1 hour|His generals did the rest.
Which leader fought back and hid in Wales?|Caratacus|Hadrian|Remus|He was taken to Rome, but his speech saved his life.
What did the Romans call Britain?|Britannia|Gaul|Kemet|You can see her on some British coins.
Which town was the first Roman capital here?|Colchester|York|Leeds|Its Roman name was Camulodunum.`,'The Romans in Britain'),
w3('Boudica','Boudica was queen of the Iceni. She fought the Romans in AD 60 or 61.','fire',`
was burned by Boudica’s army|Colchester, London, St Albans|These were three Roman towns.
was not attacked by Boudica|York, Bath, Edinburgh|It was too far away or not there yet.`,`
rebellion = a fight against the people in charge
Iceni = a tribe in what is now Norfolk
revenge = hurting someone who hurt you
chariot = a fast cart pulled by horses`,`
Why was Boudica angry?|The Romans took her land and hurt her family|They ate her lunch|They built a bath|Her husband, King Prasutagus, had died.
Who was the Roman leader who beat her?|Suetonius Paulinus|Julius Caesar|Claudius|His small army was well trained.
Why did the Romans win?|They had a narrow place and good training|They had more men|It rained|Boudica’s big army could not move well.
What do archaeologists find under London from this time?|A layer of burnt red earth|Gold bars|A pyramid|It shows that the town burned.
What happened to Boudica in the end?|We are not sure, but she died soon after|She became emperor|She moved to Rome|Two Roman writers tell it in different ways.`,'The Romans in Britain'),
w3('Hadrian’s Wall','Emperor Hadrian had a wall built across north Britain from AD 122.','brick',`
was found along Hadrian’s Wall|forts, small castles, turrets, soldiers’ letters|It was part of a guarded border.
was not found along Hadrian’s Wall|pyramids, mammoths, trains|It is from another place or time.`,`
border = the line between two lands
turret = a small tower
fort = a strong building for soldiers
Picts = people who lived in the north of Scotland`,`
How long is the wall?|73 miles|7 miles|700 miles|It goes from coast to coast.
How long did it take to build?|About 6 years or more|1 week|100 years|Soldiers from three legions built it.
Why was it built?|To guard the edge of the empire|To stop floods|To look nice|It helped them check who went in and out.
What was found at Vindolanda?|Letters on thin pieces of wood|A phone|A mummy|One is an invitation to a birthday party.
Which soldiers guarded the wall?|Men from many parts of the empire|Only men from Rome|Celtic druids|Some came from Syria and North Africa.
What did a soldier’s family send him, in one letter?|Socks and pants|A cake|A camel|It was cold in the north.`,'The Romans in Britain'),
w3('Roman roads and towns','Roman roads were as straight as possible. Towns were built in a grid.','motorway',`
was in a Roman town|a forum, a basilica, a temple, public baths|It was planned by Roman builders.
was in a Celtic village|round houses, a grain pit, a wattle fence|It was there before the Romans.`,`
forum = the market square of a Roman town
aqueduct = a bridge or channel that carries water
grid = lines that cross like a noughts and crosses board
paved = covered with flat stones`,`
Why did the Romans build roads?|To move soldiers and goods quickly|For cars|For races only|They could reach trouble fast.
Why was the middle of the road higher?|So that rain ran off|To make it pretty|To see better|There were ditches at the sides.
Which town name comes from a Roman camp?|Manchester|Birmingham|Brighton|Chester, caster and cester come from castra, a camp.
What was London’s Roman name?|Londinium|Eboracum|Aquae Sulis|Eboracum was York and Aquae Sulis was Bath.
Which Roman road went from London to York?|Ermine Street|Oxford Street|Pudding Lane|Parts of the A1 still follow it.`,'The Romans in Britain'),
w3('Roman homes and baths','Rich Romans had villas with heated floors and mosaics.','bathtub',`
was in a rich Roman villa|a mosaic floor, painted walls, underfloor heating, a courtyard|Rich families could pay for it.
was part of a trip to the baths|a hot room, a cold pool, a massage with oil, meeting friends|Baths were for washing and for fun.`,`
mosaic = a picture made from tiny tiles
villa = a large Roman house in the country
hypocaust = Roman underfloor heating
toga = a long cloth worn by Roman men
strigil = a tool for scraping off oil and dirt`,`
What did Romans use in place of soap?|Oil and a scraper|Shampoo|Sand and glue|The oil took the dirt with it.
Which British city has famous Roman baths?|Bath|Leeds|Hull|Hot water still comes up from the ground there.
What did they use in a toilet in place of paper?|A sponge on a stick|A towel|A leaf blower|It was often shared by many people!
How did a hypocaust work?|Hot air moved under the floor|Pipes of petrol|Sunlight came in|A slave kept the fire burning.`),
w3('Roman gods and beliefs','Romans had many gods. Later, many became Christians.','trident-emblem',`
is a Roman god or goddess|Jupiter, Mars, Neptune, Minerva, Venus|Many planets have their names.
is an Egyptian god or goddess|Ra, Anubis, Isis, Osiris|This god is from Egypt.`,`
Jupiter = king of the Roman gods
Mars = the Roman god of war
Neptune = the Roman god of the sea
Venus = the Roman goddess of love
Christian = a person who follows Jesus`,`
Which goddess was linked with the hot spring at Bath?|Sulis Minerva|Bastet|Boudica|The Romans joined a Celtic goddess with their own.
What did people throw into the spring at Bath?|Curses written on metal|Phones|Bricks|Many asked the goddess to punish a thief.
Which emperor let Christians pray freely?|Constantine|Claudius|Hadrian|He was made emperor in York in AD 306.
What did Christians use as a secret sign?|A fish|A wolf|A cat|At first they had to hide.`),
w3('Pompeii','In AD 79, the volcano Vesuvius buried the town of Pompeii.','volcano',null,`
Vesuvius = the volcano near Pompeii
ash = grey powder from a fire or volcano
erupt = burst out
preserved = kept safe from rotting`,`
What covered Pompeii?|Ash and stones|Snow|The sea|It was many metres deep.
Why is Pompeii so useful to us?|It shows Roman life on one day|It is a new town|It has pyramids|Even loaves of bread were found.
Who wrote about what he saw that day?|Pliny the Younger|Samuel Pepys|Boudica|His uncle died trying to help people.
How do we know the shape of the people?|Plaster was poured into gaps in the ash|From photos|From a film|The bodies had left empty spaces.
What was written on walls in Pompeii?|Adverts and jokes|Text messages|Hieroglyphs|There were even votes for local leaders.
Which other town was buried?|Herculaneum|Rome|London|It was closer to the volcano.`),
w3('What the Romans left us','When the army left around AD 410, many Roman ideas stayed.','coin',`
comes from the Romans|straight roads, Roman numerals, the names of months, central heating|We still use it or copy it.
does not come from the Romans|railways, the World Wide Web, potatoes from America|It came to Britain much later.`,`
numeral = a sign for a number
legacy = something left for people who come later
Latin = the language of the Romans
abandon = leave for good`,`
Why did the Roman army leave?|To protect Rome from attack|They were cold|They finished the wall|The empire was in trouble.
Which month is named after Julius Caesar?|July|August|March|August is named after Augustus.
What is X in Roman numerals?|10|5|100|V is 5, X is 10 and L is 50.
What is VII in Roman numerals?|7|12|3|5 + 1 + 1 = 7
Which food did the Romans bring to Britain?|Cherries|Potatoes|Tomatoes|They also brought carrots, cabbages and grapes.
Who settled in Britain next?|The Anglo-Saxons|The Egyptians|The Celts|They came from across the North Sea.`,'The Romans in Britain'),
w3('My whole timeline','Put it all in order: Stone Age, Egypt, Bronze Age, Iron Age, Romans.','scroll',`
is from the Stone Age|Skara Brae, a flint hand axe, the first farmers in Britain|People did not have metal.
is from Ancient Egypt|the Great Pyramid, Tutankhamun, hieroglyphs|It was by the River Nile.
is from Roman Britain|Hadrian’s Wall, Boudica’s rebellion, the baths at Bath|It was after AD 43.`,`
cause = why something happened
effect = what happened because of it
turning point = a time when many things changed
historian = a person who studies the past`,`
Which came first?|Skara Brae|Tutankhamun|Hadrian’s Wall|3200 BC, then about 1330 BC, then AD 122.
Which came last?|Hadrian’s Wall|The Great Pyramid|Caesar in Britain|AD 122 is later than any BC year.
Which was a cause of Boudica’s rebellion?|The Romans treated her family badly|London burned|She lost the last battle|A cause comes before the event.
Which was an effect of farming?|People stayed in villages|Mammoths came back|The ice melted|An effect comes after the change.`,'Putting history in order'),
b3('The whole year look back',1,38,'trophy','This is everything you learned in Year 3. Well done for getting here!')
];
COURSE[3].history.days=1;
}
