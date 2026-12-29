/* YEAR 1 HISTORY AND GEOGRAPHY (ages 5 to 6), A WHOLE SCHOOL YEAR. 39 weeks each, one lesson a week.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:h,back:hb}=KIT.weeks('history',1), {wk:g,back:gb}=KIT.weeks('geography',1);
COURSE[1].history=[
/* ---- autumn term ---- */
h('Now and long ago','The past is what has already happened.','hourglass-done',`
is from long ago|a castle with knights, a candle for light, a horse and cart|People used it before cars and lamps.
is from today|a mobile phone, a laptop, an electric car|People use it now.`,`
past = what has already happened
present = now
future = what has not happened yet
old = made long ago`,`
Which came first?|The horse and cart|The car|The plane|Cars came much later.
Yesterday is in the...|past|future|present|It has already happened.
Who can tell you about long ago?|A grandparent|A baby|A goldfish|They remember more years.`),
h('When I was a baby','You have your own history.','baby',`
a baby can do|cry, sleep a lot, drink milk|Babies do this.
a baby cannot do yet|run, read, tie a bow, count to 20|You have learned it.`,`
born = when your life starts
birthday = the day you were born
photo = a picture that shows the past`,`
What comes first?|Baby|Grown-up|Child|Then you grow.
What helps you remember being a baby?|Photos|A new toy|The weather|They show how you looked.
How old were you two years before you were 6?|4|8|2|6 − 2 = 4`),
h('My family long ago','Mum and Dad were children once.','framed-picture',null,`
parent = a mum or a dad
grandparent = the parent of your mum or dad
great-grandparent = the parent of your grandparent
memory = something you remember
family tree = a picture of your family`,`
Who is older?|Your grandparent|Your parent|You|They were born first.
What is a good question for Grandad?|What games did you play?|What will I eat?|What is 2 + 2?|He can tell you about the past.
Where can you look for old family things?|In a photo album|In the fridge|In a puddle|Old photos show the past.
Your mum’s mum is your...|grandmother|sister|aunt|She was a child long ago.
Who was a child first?|Grandma|Mum|You|She is the oldest.`),
h('Toys then and now','Old toys were often made of wood, tin or cloth.','teddy-bear',`
is an old toy|a spinning top, a rag doll, a tin soldier, a wooden hoop|It needs no battery.
is a new toy|a robot with a battery, a tablet game, a drone|It needs electricity.`,`
wood = many old toys were made of it
clockwork = moves when you wind it with a key
battery = gives power to new toys`,`
How can you tell a toy is old?|It is worn and faded|It has a price tag|It is loud|Look for scratches and lost paint.
Who was the teddy bear named after?|A president called Teddy|A baker|A bear in a zoo|He was Theodore Roosevelt.
What did children do with a hoop?|Roll it with a stick|Eat it|Wear it as a hat|They ran beside it.`),
h('Homes long ago','No plugs, no taps, no fridge.','house',`
was in a home 150 years ago|a coal fire, a tin bath, an oil lamp, a washboard|There was no electric power.
is in a home today|a fridge, a washing machine, a television, a microwave|It needs electricity.`,`
candle = gave light before lamps
coal = black rock that burns
washboard = used to scrub clothes
servant = a person paid to work in a big house`,`
How did people keep food cool?|In a cold pantry|In a fridge|In the oven|Fridges came later.
Where was the toilet in many old homes?|Outside|Upstairs|In the kitchen|It was in the yard.
How did they wash clothes?|By hand|In a machine|They did not|It took all day.`),
h('Guy Fawkes','Remember, remember, the fifth of November.','fireworks',`
happens on Bonfire Night|watch fireworks, stand by a bonfire, wave a sparkler|It is on 5 November.
happens at Easter|hunt for eggs, eat a hot cross bun|It is in spring.`,`
Guy Fawkes = the man found with the gunpowder
plot = a secret plan
king = James I was one in 1605
gunpowder = black powder that blows up`,`
Where was the gunpowder?|Under Parliament|In a shop|On a ship|It was in a cellar in London.
What did they want to do?|Blow up the king|Have a party|Build a house|They were caught in time.
What year was it?|1605|2005|1066|It was over 400 years ago.
How do you hold a sparkler?|With gloves on|In your bare fist|Near your face|Then put it in water.`),
h('Remembrance Day','We remember people who died in wars.','dove',null,`
remember = keep in your mind
soldier = a person who fights for a country
peace = no fighting
silence = no sound
poppy = the red flower we wear in November`,`
When is Remembrance Day?|11 November|25 December|1 May|The First World War ended on that day.
How long is the silence?|2 minutes|2 hours|1 day|We stand still and think.
Why do we wear a poppy?|They grew where soldiers fought|They smell nice|It is spring|They grew in the fields of France.
How do we feel on that day?|Thankful and quiet|Silly|Cross|We think of others.
What do people lay at a war memorial?|A wreath of poppies|A cake|A toy|It shows we remember.`),
h('Kings and queens','A king or queen wears a crown.','crown',`
belongs to a king|a crown, a throne, a palace, a royal coach|It shows who rules.
belongs to a farmer|a tractor, a barn, a plough|It is used to grow food.`,`
king = a man who rules a country
queen = a woman who rules, or the wife of a king
throne = the special chair of a king
castle = a strong home with thick walls`,`
Who is the king now?|Charles III|Henry VIII|George I|He was crowned in 2023.
Who was queen for 70 years?|Elizabeth II|Mary I|Anne|She was queen from 1952 to 2022.
Which king had six wives?|Henry VIII|Charles III|John|He lived about 500 years ago.`),
h('Castles','High walls, a gate and a moat.','castle',`
is part of a castle|a moat, a drawbridge, a tower, a battlement|It kept people safe.
is part of a school|a whiteboard, a playground, a book corner|You use it to learn.`,`
moat = water all round a castle
drawbridge = a bridge that can be lifted
knight = a soldier on a horse
armour = metal clothes for fighting`,`
Why were castles on hills?|To see enemies coming|To be warm|To be near shops|You can see far from the top.
What were most old castles made of?|Stone|Paper|Glass|Stone is very strong.
Why were windows thin?|To keep arrows out|To save glass only|To look nice|But you could still shoot out.`),
h('Schools long ago','Children wrote on slates and sat in rows.','school',`
was in a school long ago|a slate, an ink pot, a cane, an abacus|Children used it 130 years ago.
is in a school now|a laptop, a whiteboard, a glue stick|You may use it today.`,`
slate = a small board to write on
ink = dark liquid for a pen
Victorian = from the time of Queen Victoria`,`
How did children sit?|In rows|On beanbags|On the roof|They all faced the teacher.
What did they do if they were late?|Got punished|Got a cake|Went home|Teachers were very strict.
What lessons did they do most?|Reading, writing and sums|Computing|Judo|They called them the three Rs.`),
h('Shops and food long ago','You asked at the counter.','shopping-cart',`
was in a shop long ago|big jars of sweets, a man who cut the cheese for you, a bell on the door|There were no trolleys.
is in a shop now|a self-service till, a trolley, frozen pizza|It is new.`,`
grocer = a person who sells food
ration book = showed how much food you could buy in the war
market = many small stalls in a street`,`
How did milk come to a house?|A milkman with a cart|By email|In a tap|He left it at the door.
Did people have plastic bags 100 years ago?|No|Yes|Only red ones|They took a basket.
What was a treat in the war?|An orange|A phone|A film on a tablet|Fruit was hard to get.`),
h('Christmas long ago','Queen Victoria’s time gave us many customs.','christmas-tree',`
is an old Christmas thing|a real candle on the tree, a stocking with an orange, carols at the door|People had it 150 years ago.
is a new Christmas thing|flashing electric lights, a film on TV, an online shop|It came later.`,`
carol = a Christmas song
cracker = goes bang when two people pull it
card = first sent at Christmas in 1843`,`
Who made the Christmas tree popular here?|Queen Victoria and Prince Albert|Guy Fawkes|Tim Peake|Albert came from Germany.
Why were candles on trees unsafe?|They could start a fire|They were blue|They sang|Now we use electric lights.
What did many children find in a stocking?|An orange and nuts|A tablet|A bike|These were special treats.`),
h('How do we know?','We use clues from the past.','magnifying-glass-tilted-left',`
is a clue about the past|an old letter, a photo, a coin, a ruined wall|It is left from long ago.
is no clue about the past|a cloud today, your lunch, a new pen|It is from now.`,`
museum = a place that keeps old things
diary = a book where you write each day
clue = something that helps you find out`,`
Where do you go to see old things?|A museum|A pool|A car park|They keep them safe.
How do you hold a very old thing?|With great care|With wet hands|You throw it|It may break.
What does a historian do?|Finds out about the past|Fixes teeth|Bakes bread|They look for clues.`),
hb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
h('Florence Nightingale','She was called the Lady with the Lamp.','diya-lamp',`
made her hospital better|clean sheets, fresh air, good food|It helped soldiers get well.
made the old hospital bad|rats, dirty floors, bad smells|It made soldiers ill.`,`
nurse = a person who cares for ill people
hospital = a place for ill people
lamp = she carried one at night`,`
Why was she called the Lady with the Lamp?|She walked round at night with a lamp|She sold lamps|She was bright|She checked on the soldiers.
What did she clean?|The hospital|The sea|A castle|Clean rooms help people get well.
Was she alive when Victoria was queen?|Yes|No|She is alive now|She was born in 1820.`),
h('Mary Seacole','She came from Jamaica to help soldiers.','medical-symbol',null,`
Jamaica = the island where Mary was born
herb = a plant used to make medicine
British Hotel = the place where Mary gave food and care
brave = doing right when you are scared
Crimea = the place where the war was`,`
How did Mary get to the war?|She paid for the trip herself|The queen sent her|She flew|Nobody would send her.
What did soldiers call her?|Mother Seacole|Queen Mary|Doctor Red|She was kind to them.
Who taught her to use herbs?|Her mother|A teacher in London|A king|Her mother was a healer.
Where did she go to help soldiers?|Close to the fighting|To the beach|To the Moon|She rode out with medicine.
What did she and Florence both do?|Care for soldiers|Fly planes|Sail alone|They were nurses in the same war.`),
h('Going places: horses to cars','First feet, then horses, then engines.','automobile',`
was used before cars|a horse and cart, a stagecoach, walking|It is much older.
was made after cars|a jumbo jet, a space rocket, an electric scooter|It is newer.`,`
carriage = pulled by horses
engine = makes a car go
driver = the person who steers`,`
What pulled carts long ago?|Horses|Engines|Kites|They ate hay, not petrol.
Were the first cars fast?|No, very slow|Yes, very fast|They could fly|A man with a red flag had to walk in front.
What did Karl Benz make?|A car|A bike|A boat|It had three wheels.`),
h('The first trains','Steam made the wheels turn.','station',null,`
steam = made when water boils
railway = the tracks for trains
station = where a train stops
Rocket = the name of a famous old train
George Stephenson = the man who built early trains`,`
What made old trains move?|Steam|Wind|Magnets|Coal boiled the water.
What did they burn?|Coal|Milk|Sand|It made the water hot.
What do most trains use now?|Electricity or diesel|Steam only|Horses|They are cleaner and faster.
Why were trains good for people?|They could travel far and fast|They were quiet|They were free|A trip to the sea took hours, not days.
What did seaside towns get because of trains?|Many more visitors|Fewer visitors|Snow|People came for the day.`),
h('The first flight','The Wright brothers flew in 1903.','small-airplane',`
can fly|a jumbo jet, a hot air balloon, a helicopter|It goes up in the air.
cannot fly|a tractor, a train, a submarine|It stays on land or in water.`,`
Orville = the brother who flew first
Wilbur = the other Wright brother
glider = flies with no engine
pilot = a person who flies a plane`,`
How long was the first flight?|12 seconds|12 hours|12 days|It was very short!
What did the brothers mend in their shop?|Bikes|Shoes|Clocks|They used what they knew to build a plane.
Who went up in the first balloon in 1783?|A sheep, a duck and a cockerel|A king|A lion|They came down safely.`),
h('Amelia Earhart and Amy Johnson','Two brave women pilots.','airplane',null,`
Amelia Earhart = flew alone over the Atlantic
Amy Johnson = flew alone from England to Australia
Jason = the name of Amy’s plane
solo = all alone
cockpit = where the pilot sits`,`
Where was Amy from?|Hull in England|Paris|Jamaica|She learned to fly in London.
How long did Amy’s trip take?|About 19 days|1 hour|2 years|She stopped many times.
Where was Amelia from?|America|Wales|China|She was the first woman to fly the Atlantic alone.
What was hard for them?|Bad weather and no sleep|Too many films|Heavy traffic|They had only simple maps.
What did they show people?|Women can be great pilots|Planes are toys|Flying is easy|Many people had said no.`),
h('To the Moon','Neil Armstrong walked on the Moon in 1969.','rocket',`
was on the trip to the Moon|a rocket, a space suit, a helmet with air|It kept the men alive.
was not on the trip to the Moon|a horse, a bus, a garden|You do not need it in space.`,`
astronaut = a person who goes to space
rocket = goes up into space
crater = a big hole on the Moon
Buzz Aldrin = the second man on the Moon`,`
Who stepped on the Moon first?|Neil Armstrong|Guy Fawkes|Buzz Lightyear|He said: one small step for man.
What did they put on the Moon?|A flag|A house|A tree|It is still there.
Why did they wear suits?|There is no air|It was a party|To look good|The suit gave them air.`),
h('Christopher Columbus','He sailed over the sea in 1492.','sailboat',null,`
explorer = a person who finds new places
Santa Maria = his biggest ship
sail = catches the wind
compass = shows which way is north
Atlantic = the ocean he crossed`,`
Where did he want to go?|To Asia|To the Moon|To Wales|He got to America by mistake.
How many ships did he take?|3|1|10|Niña, Pinta and Santa Maria.
Who lived there before he came?|People had lived there for thousands of years|Nobody|Only birds|It was not new to them.
What made his ships go?|Wind|Engines|Horses|They had big sails.
Was he kind to the people there?|No, he was often cruel|Yes, always|He never met them|He took land and made people work.`),
h('Neil and Christopher: the same or not?','We can compare two explorers.','globe-showing-europe-africa',`
is true of Columbus|went by ship, sailed in 1492, had sails and a compass|He lived 500 years ago.
is true of Armstrong|went by rocket, travelled in 1969, had a computer and radio|He lived in modern times.`,`
compare = say what is the same and what is not
journey = a long trip
crew = the people who work on a ship`,`
What did both do?|Went on a brave trip|Went to space|Sailed a ship|Both were explorers.
Who lived first?|Columbus|Armstrong|They lived together|1492 is before 1969.
Who could we watch on TV?|Armstrong|Columbus|Both|TV was not made in 1492.`),
h('Rosa Parks','She said no when it was not fair.','oncoming-bus',null,`
Rosa Parks = the woman who stayed in her seat
fair = the same for all
law = a rule for a whole country
equal = worth the same
bus = where Rosa sat down`,`
Why did Rosa have to move?|She was Black, and the rule was unfair|She had no ticket|She was late|The rule was wrong.
What did people do to help?|They stopped using the buses|They bought cars|They slept|They walked for over a year.
What happened in the end?|The unfair rule was changed|Buses stopped for good|Nothing|Then all could sit where they liked.
What can we learn from Rosa?|Stand up for what is fair|Never sit|Walk fast|One person can make a change.
Where did Rosa live?|America|England|France|She lived in Alabama.`),
h('Heroes who help us','Some heroes wear a uniform.','fire-engine',`
was a fire fighter’s thing long ago|a leather bucket, a hand pump, a horse-drawn engine|It is very old.
is a fire fighter’s thing now|a big red truck with a siren, a long metal ladder, a radio|It is used today.`,`
Grace Darling = saved people from a ship in a storm
Edith Cavell = a nurse who helped soldiers get away
hero = a person who is very brave
lifeboat = goes out to save people at sea`,`
What did Grace Darling’s dad look after?|A lighthouse|A zoo|A bank|They rowed out together in 1838.
Which number do you call for help?|999|123|100|Fire, police or ambulance.
Who can be a hero?|Anyone|Only men|Only kings|You can be brave and kind too.`),
hb('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
h('Holidays by the sea','Trains took families to the beach.','beach-with-umbrella',`
was at the seaside long ago|a bathing machine, a donkey ride, a Punch and Judy show|People saw it 120 years ago.
is new at the seaside|a wetsuit, a jet ski, a selfie|It came later.`,`
pier = a long walk out over the sea
bathing machine = a hut on wheels to change in
promenade = a wide path by the sea`,`
What did ladies wear to swim?|A long dress|A bikini|A coat|They hid their legs.
How did most people get there?|By train|By plane|By car|Few people had cars.
What do people still do at the seaside?|Build sandcastles|Ride in bathing machines|Sit in a suit|Some things stay the same.`),
h('Clothes then and now','Look at the hats, shoes and cloth.','top-hat',`
is from Victorian times|a bonnet, a long skirt with hoops, a top hat, button boots|People wore it 150 years ago.
is from now|trainers, a hoodie, a baseball cap, leggings|You see it today.`,`
bonnet = a hat tied under the chin
zip = came after buttons
sew = make clothes with a needle`,`
How did poor children get clothes?|Handed down from others|Online|New each week|They were patched and mended.
Which is newer?|A zip|A button|A pin|Zips are about 100 years old.
What did many poor children have on their feet?|Nothing|Football boots|Skates|Shoes cost a lot.`),
h('Games children played','No screens, just friends.','yo-yo',`
is a very old game|marbles, hopscotch, tag, skipping|Children have played it for hundreds of years.
is a new game|a video game, a phone app, laser tag|It needs a machine.`,`
hopscotch = hop on numbers on the ground
marbles = small glass balls
conkers = a game with nuts on strings`,`
Where did children play?|In the street|In the car|In a mall|There were very few cars.
What did you need for hopscotch?|Chalk and a stone|A battery|A ticket|Draw the squares and hop.
Do children still play tag?|Yes|No|Only kings|Some games never get old.`),
h('Dinosaurs and Mary Anning','She found giant bones by the sea.','sauropod',`
is a dinosaur|a Triceratops, a Stegosaurus, a Diplodocus|It lived millions of years ago.
is an animal of today|a cow, a zebra, a penguin|You can see it now.`,`
fossil = a bone or shell turned to stone
extinct = none left alive
Mary Anning = found fossils at Lyme Regis`,`
Did people live with dinosaurs?|No|Yes|Only in caves|Dinosaurs died out long before.
How old was Mary when they found the first big one?|About 12|50|3|Her brother found the head.
What did Tyrannosaurus eat?|Meat|Grass|Bread|It had teeth as long as bananas.`),
h('The Great Fire of London','It began in a baker’s shop in 1666.','fire',`
helped the fire grow|strong wind, wooden houses, a dry summer|The flames spread fast.
helped stop the fire|pulling down houses, the wind dropping, buckets of water|The fire had nothing to burn.`,`
Pudding Lane = the street where it began
Samuel Pepys = wrote about it in his diary
Thomas Farriner = the baker
Thames = the river in London`,`
How long did it burn?|About 4 days|1 hour|A year|It began on a Sunday.
What did Pepys bury to keep safe?|His cheese|His cat|His hat|It was costly cheese!
What were new houses made of?|Brick and stone|Wood|Straw|They do not burn so fast.`),
h('Inventors','They made things to help us.','light-bulb',null,`
Thomas Edison = worked on the light bulb
Alexander Graham Bell = made the first telephone
John Logie Baird = showed the first TV
Tim Berners-Lee = made the World Wide Web
inventor = a person who makes a new thing`,`
What did people use before light bulbs?|Candles and lamps|Phones|TVs|They had to be careful with fire.
What did old phones not have?|A screen|A sound|A bell|You could only talk.
Were the first TVs in colour?|No, black and white|Yes|Only red|Colour came later.
What do you do if your idea fails?|Try again|Give up|Cry all day|Edison tried thousands of times.
Which is the newest?|The World Wide Web|The telephone|The light bulb|It was made in 1989.`),
h('My town long ago','Look up at old buildings.','houses',`
is an old building|a stone church, a windmill, a castle, a cottage with straw on top|It was built long ago.
is a new building|a glass tower, an airport, a big supermarket|It was built not long ago.`,`
thatch = a roof made of straw
windmill = ground wheat to make flour
blue plaque = a sign that says who lived there`,`
How can you tell a house is old?|A date on the wall|It has a car|It is blue|Some houses show the year they were built.
What was a village pump for?|Getting water|Petrol|Air|There were no taps at home.
What can an old map show?|What was here before|The future|The weather|Then compare it with a new map.`),
h('Elizabeth I and Victoria','Two queens who ruled for a long time.','crown',`
is from the time of Elizabeth I|sailing ships, a big stiff collar, plays by Shakespeare|It was over 400 years ago.
is from the time of Victoria|steam trains, the first phones, the first stamps|It was over 120 years ago.`,`
Tudor = the family of Elizabeth I
stamp = Victoria was on the first one
ruff = a big stiff collar`,`
Who was queen first?|Elizabeth I|Victoria|Elizabeth II|She was queen from 1558.
How old was Victoria when she became queen?|18|8|80|She ruled for over 63 years.
Which queen had red hair and white make-up?|Elizabeth I|Victoria|Anne|You see it in her paintings.`),
h('Transport on a line','Put them in order: oldest first.','bicycle',null,`
timeline = shows what came first, next and last
first = before all the others
next = the one after
last = after all the others
order = what comes before and after`,`
Which came first?|The boat|The train|The plane|People have used boats for thousands of years.
Which came last?|The space rocket|The bike|The cart|It is the newest.
Horse and cart, steam train, car. What comes next?|Plane|Canoe|Sled|The first plane flew in 1903.
What is on the left of a timeline?|The oldest thing|The newest thing|Your name|Time goes from left to right.
Which came first?|The bike|The car|The helicopter|Bikes are over 200 years old.`),
h('The Olympic Games','They began in Greece long ago.','sports-medal',`
was in the first Olympics|a running race, wrestling, a crown of leaves|It was in Greece over 2,700 years ago.
is only in the new Olympics|skateboarding, gold medals, women in races|It came much later.`,`
Olympia = the place where the games began
torch = carries the flame
medal = a prize on a ribbon`,`
When were they last in London?|2012|1812|2022|Many new places were built.
How often are the Summer Games?|Every 4 years|Each week|Every 100 years|There is a long wait.
How many rings are on the flag?|5|4|10|They stand for parts of the world.`),
h('My first year of history','What will people say about now?','package',`
could go in a time box for the future|a photo of your class, a coin from this year, a letter from you|It tells about today.
should stay out of a time box|a ripe banana, a live hamster, an ice cream|It would not last.`,`
time capsule = a box to open in the future
future = what has not happened yet
history = the story of the past`,`
Who will open it?|People in the future|A knight|Queen Victoria|They will learn about you.
What will be history one day?|Today|Nothing|Only kings|Each day turns into the past.
What would you write?|What you do and like|Only the time|Nothing|People will want to know.`),
h('People who help us remember','Stories, songs, statues and photos.','books',`
helps us remember the past|a statue, an old song, a diary, a family photo|It tells a story of long ago.
does not help us remember the past|a new pencil, a plain wall, a glass of water|It has no story yet.`,`
statue = a stone or metal figure of a person
story = tells what happened
memorial = built so we do not forget`,`
Whose statue stands on a very tall column in London?|Nelson|Goldilocks|Mary Seacole|He won a battle at sea.
Who could you make a statue of?|A person who helped others|A sandwich|A puddle|Think who is worth remembering.
Before writing, how did people pass on the past?|They told stories|They sent emails|They took photos|They told their children.`),
hb('The whole year look back',1,38,'trophy','This is everything you learned in Year 1. Well done for getting here!')
];
COURSE[1].history.days=1;

COURSE[1].geography=[
/* ---- autumn term ---- */
g('Where am I?','Room, school, street, town, country, world.','round-pushpin',`
is in a classroom|a whiteboard, a book corner, a coat peg|You see it inside.
is in a street|a lamp post, a bus stop, a letter box|You see it outside.`,`
place = where something is
map = a picture of a place from above
address = tells where you live
near = not far`,`
Which is the biggest?|The world|A town|A street|Towns and streets are in it.
What do you do if you are lost?|Stay still and ask a safe adult|Run off|Hide|A shop worker or police officer can help.
What does your address help with?|Finding your home|Cooking|Telling the time|Letters come to it.`),
g('My school','Draw it from above, like a bird.','school',`
is part of a school|a hall, a playground, a library, an office|Children learn and play there.
is part of a farm|a barn, a pigsty, a field of wheat|Food comes from there.`,`
plan = a map of a small place
above = higher than
inside = in a building
outside = in the open air`,`
A table seen from above looks like...|a rectangle|a triangle with legs|a ball|You see only the top.
Who can help you find the office?|A teacher|A cat|A cloud|Teachers know the school.
What could you count on a school walk?|Doors and windows|Stars|Whales|Then you can make a chart.`),
g('My street','Houses, shops, roads and signs.','houses',`
is a kind of home|a flat, a bungalow, a cottage, a caravan|People live in it.
is a place to buy things|a bakery, a market, a chemist, a supermarket|It is a shop.`,`
flat = a home in a tall block
bungalow = a house with no upstairs
pavement = where people walk beside a road
corner = where two streets meet`,`
Where do you cross a road?|At a zebra crossing|Between parked cars|On a bend|Cars must stop there.
What do you do first at the kerb?|Stop, look and listen|Run|Close your eyes|Then cross when it is clear.
A red traffic light means...|stop|go|turn|Green means go.`),
g('Left, right, near, far','Words that tell where.','compass',null,`
left = the side of one hand, where L makes an L with your fingers
near = close to you
far = a long way off
behind = at your back
next to = beside`,`
You face the front. The door behind you is at your...|back|left|front|Turn round to see it.
The opposite of near is...|far|left|up|A long way off.
You turn right, then right again. Now you face...|the other way|the same way|up|Two quarter turns make a half turn.
Which is far from your home?|The Moon|Your bed|Your door|It is very far away.
The school is next to the park. Where is the park?|Beside the school|Under the school|Far from the school|Next to means beside.`),
g('Simple maps','A key tells you what the signs mean.','world-map',`
is a map thing|a key, a sign for a church, a compass arrow, a title|It helps you read the map.
is a real thing you can walk in|a wood, a town, a beach, a field|A map shows it small.`,`
key = tells what the signs on a map mean
symbol = a small sign on a map
route = the way you go
north = the top of most maps`,`
On a map, blue is often...|water|grass|a road|Rivers, lakes and sea.
On a map, green is often...|grass and trees|the sea|houses|Parks and woods.
Why do maps use small signs?|There is no room for big ones|To hide things|For fun only|The key tells what they mean.`),
g('The four countries of the UK','England, Scotland, Wales and Northern Ireland.','castle',null,`
England = its capital is London
Scotland = its capital is Edinburgh
Wales = its capital is Cardiff
Northern Ireland = its capital is Belfast`,`
How many countries are in the UK?|4|2|10|England, Scotland, Wales and Northern Ireland.
Which country is at the top of the map?|Scotland|England|Wales|It is in the north.
Which is the biggest?|England|Wales|Northern Ireland|It has the most people too.
Which has a red dragon on its flag?|Wales|Scotland|England|It is white and green too.
What does UK stand for?|United Kingdom|Under Kingdom|Ugly King|United means joined.
Which country is over the Irish Sea?|Northern Ireland|Wales|England|It is on the island of Ireland.`),
g('London','The capital city of England and the UK.','oncoming-bus',`
is in London|Big Ben, Tower Bridge, Buckingham Palace, the London Eye|It is a famous place.
is not in London|the Eiffel Tower, the Pyramids, the Statue of Liberty|It is in another country.`,`
capital = the main city of a country
Thames = the river in London
Tube = London’s trains under the ground`,`
Who lives in Buckingham Palace?|The King, when he is in London|The mayor|Paddington|A flag shows when the King is in.
What colour are London buses?|Red|Green|Blue|Many have two floors.
What is Big Ben?|A big bell|A man|A bus|It is in the clock tower.`),
g('Weather each day','Look out of the window.','sun-behind-cloud',`
is good when it rains|wellies, a raincoat, a hood|It keeps you dry.
is good when it is hot|shorts, sandals, sunglasses|It keeps you cool.
is good when it snows|a woolly hat, gloves, a warm scarf|It keeps you warm.`,`
fog = a cloud on the ground
storm = strong wind and heavy rain
breeze = a soft wind
forecast = tells what the weather will be`,`
What does a weather map sign of a cloud with drops mean?|Rain|Sun|Snow|Drops are rain.
You hear thunder. What do you do?|Go inside|Stand by a tree|Fly a kite|Trees can be hit.`),
g('The four seasons','Spring, summer, autumn, winter.','deciduous-tree',`
is in winter|Christmas, snow, ice on ponds|It is cold.
is in summer|long school holidays, ice cream vans, hot sand|It is warm.
is in autumn|Bonfire Night, harvest, Halloween|Leaves fall.`,`
spring = new leaves grow
summer = the hottest time
autumn = leaves fall
winter = the coldest time`,`
In which season is January?|Winter|Summer|Autumn|It is often the coldest month.
In which season is July?|Summer|Winter|Spring|Schools close for the holidays.
When is it winter here, in Australia it is...|summer|winter|spring|They have Christmas on the beach!`),
g('Hot and cold places','Hot in the middle, cold at the ends.','polar-bear',`
lives in a cold place|a penguin, a polar bear, a seal, an arctic fox|It has thick fur or fat.
lives in a hot place|a camel, a lion, a meerkat, a scorpion|It can stand the heat.`,`
Equator = the line round the middle of the Earth
North Pole = the very top of the Earth
South Pole = the very bottom of the Earth
desert = a very dry place`,`
Where do penguins live?|Near the South Pole|At the North Pole|In the desert|Polar bears live in the north.
Is it hot or cold at the Equator?|Hot|Cold|Icy|The Sun is high overhead.
What helps a camel in the sand?|Wide feet|Wet skin|Wings|They do not sink.`),
g('Things people made, things nature made','Look around on a walk.','mountain',`
was made by people|a road, a bridge, a house, a canal|Builders made it.
was made by nature|a hill, a river, a wood, a beach|It was there first.`,`
hill = land that is higher than what is around it
river = water that flows to the sea
bridge = helps you get over a river
wood = a place with many trees`,`
Which is taller?|A mountain|A hill|A shed|A mountain is very high.
Where does a river end?|In the sea|On a hill|In a cave|It flows down.
Who made the road?|People|Fish|The wind|They used stone and tar.`),
g('A cold land at Christmas','Lapland is in the far north.','snowflake',null,`
Lapland = a cold land in the north of Finland
reindeer = pull sleds over the snow
Sami = the people who have lived there a long time
Northern Lights = green lights in the night sky
sled = slides over snow`,`
What is it like in Lapland in December?|Dark most of the day|Hot|Light all night|The Sun hardly comes up.
How do people keep warm?|Thick clothes and fires|Shorts|Ice cream|It can be −30 °C.
Which country is Lapland in, for the most part?|Finland|Spain|India|Parts are in Norway and Sweden too.
What do reindeer eat in winter?|Moss under the snow|Fish|Bread|They dig with their feet.
What can you ride there?|A sled pulled by dogs|A camel|A surfboard|Huskies love to run.`),
g('Look with a map: be a map maker','Start with a simple shape.','pencil',`
should be on a map of your room|the bed, the door, the window|It stays in one place.
should not be on a map of your room|a cat walking by, a sunbeam, a smell|It does not stay.`,`
draw = make a picture
title = the name at the top
bird’s-eye view = seen from above
plan = a map of a small place`,`
A round table from above is a...|circle|square|star|You see the top.
What do you draw first?|The walls|The toys|The dust|Then put things inside.
Why do you need a key?|So others know your signs|To open it|To make it pretty|They can read your map.`),
gb('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
g('Our world: land and sea','Blue is sea. Most of the Earth is sea.','globe-showing-europe-africa',`
is a continent|Africa, Asia, Europe, Antarctica|It is a huge piece of land.
is an ocean|the Pacific, the Atlantic, the Arctic|It is a huge sea.`,`
continent = a huge piece of land
ocean = a huge sea
globe = a round model of the Earth`,`
How many continents are there?|7|3|20|Africa, Asia, Europe and four more.
How many oceans do we name?|5|1|12|The Pacific is the biggest.
What shape is the Earth?|Like a ball|Flat|Like a box|A globe shows it.
Which continent do we live on in the UK?|Europe|Africa|Asia|The UK is an island off its edge.`),
g('Countries near and far','Each country has its own flag.','globe-with-meridians',null,`
France = the capital is Paris
Italy = the capital is Rome
Spain = the capital is Madrid
China = the capital is Beijing
country = a land with its own rules and flag`,`
Which is near to the UK?|France|China|Australia|It is just over the sea.
Which is far from the UK?|Australia|France|Ireland|A plane takes about a day.
Where can you see the Eiffel Tower?|Paris|Rome|London|It is made of iron.
Where does pizza come from?|Italy|China|Wales|It began in Naples.
Where is the Great Wall?|China|Spain|France|It is thousands of kilometres long.`),
g('Africa: a village in Kenya','Hot days, red soil and wild animals.','giraffe',`
lives in Kenya’s grassland|a lion, a zebra, a giraffe, an elephant|It lives on the savannah.
lives in a British wood|a badger, a hedgehog, a squirrel|It likes cool woods.`,`
savannah = hot dry grassland
Nairobi = the capital of Kenya
safari = a trip to see wild animals
Maasai = people of Kenya who keep cattle`,`
Which continent is Kenya in?|Africa|Europe|Asia|It is on the east side.
What do many families in a village keep?|Goats and cows|Penguins|Whales|They give milk.
Is every place in Kenya a village?|No, it has big cities too|Yes|There are no homes|Nairobi has tall towers.`),
g('My home and Kenya','What is the same? What is not?','sun',`
is true of both the UK and Kenya|children go to school, there are cities, people play football|It is the same.
is true only of the UK|the capital is London, it is made of four countries, King Charles lives there|It is not so in Kenya.`,`
same = just like
different = not the same
weather = sun, rain, wind and snow`,`
Which is hotter for most of the year?|Kenya|Scotland|England|It is on the Equator.
Which is closer to the sea?|Both have a coast|Only Kenya|Neither|The UK is all islands.
Children in Kenya learn...|English and Swahili|Only Welsh|No words|Many speak three languages.`),
g('Brrr! Antarctica','The coldest place on Earth.','penguin',`
is in Antarctica|icebergs, penguins, scientists in tents|It is very cold.
is not in Antarctica|trees, shops, tigers|It is too cold.`,`
iceberg = a mountain of ice in the sea
blizzard = a snowstorm with strong wind
South Pole = the very bottom of the Earth`,`
Who lives there all the time?|Nobody|Many families|Farmers|Scientists stay for some months.
Who got to the South Pole first?|Roald Amundsen|Captain Cook|Tim Peake|It was in 1911.
What do penguins do to keep warm?|Stand close together|Light a fire|Fly away|They take turns in the middle.`),
g('In the rainforest','Hot, wet and full of life.','parrot',`
lives in the rainforest|a parrot, a monkey, a jaguar, a tree frog|It is hot and wet there.
lives in the Arctic|a polar bear, a walrus, a snowy owl|It is cold and icy there.`,`
rainforest = a hot wet forest
canopy = the leafy roof of the forest
Amazon = the biggest rainforest`,`
Where is the Amazon?|South America|Europe|Antarctica|Most of it is in Brazil.
What do we get from the rainforest?|Cocoa and fruit|Ice|Wool|Chocolate is made from cocoa.
Why should we care for it?|Many animals live there|It is small|It is cold|It helps the air too.`),
g('Deserts','Very little rain falls.','cactus',`
is useful in a desert|water, a hat, a long loose shirt|It keeps you safe in the heat.
is no use in a desert|a canoe, an umbrella for rain, ice skates|There is no rain or ice.`,`
oasis = a green place with water in a desert
dune = a hill of sand
cactus = a plant that stores water
Sahara = a huge desert in Africa`,`
Are deserts cold at night?|Yes, they can be|No, never|They are always wet|There are no clouds to keep heat in.
What does a camel’s hump store?|Fat|Water|Sand|It is used as food.
How does a cactus stay safe?|Spines|Teeth|A shell|Animals do not want to eat it.`),
g('Farms and food','Where does your dinner come from?','tractor',`
comes from an animal|milk, eggs, honey, wool|We get it from cows, hens, bees and sheep.
comes from a plant|bread, chips, apple juice, rice|It grows in a field or on a tree.`,`
farmer = grows food and keeps animals
field = land where food grows
harvest = pick the food when it is ripe
wheat = made into flour`,`
What are chips made from?|Potatoes|Eggs|Bread|They grow under the ground.
What does a cow give us?|Milk|Eggs|Honey|Cheese and butter come from it.
Where do bananas come from?|Hot countries|The North Pole|Scotland|They come here by ship.`),
g('How we travel','Land, sea or air.','small-airplane',`
goes on land|a bus, a bike, a train, a lorry|It has wheels.
goes on water|a ferry, a canoe, a yacht|It floats.
goes in the air|a plane, a helicopter, a hot air balloon|It flies.`,`
ferry = a ship that takes people and cars
airport = where planes land
station = where trains stop
harbour = where boats stay safe`,`
How do you get to a small island?|By boat|By bus|On foot|There is sea all round it.
What is the best way to school if you live near?|Walk|Fly|Drive a lorry|It is good for you and the air.`),
g('Jobs people do here','Who works in your town?','construction-worker',`
works outside|a gardener, a farmer, a postal worker|They are in the open air.
works inside|a librarian, a dentist, a chef|They are in a building.`,`
job = the work a person does
shopkeeper = sells things in a shop
builder = makes houses
nurse = cares for ill people`,`
Who brings letters?|A postal worker|A chef|A pilot|They walk many kilometres.
Who puts out fires?|A fire fighter|A baker|A vet|Call 999.
Who keeps the streets clean?|A street cleaner|A dentist|A singer|We can help by using bins.`),
g('Look after our place','Reduce, reuse, recycle.','recycling-symbol',`
can go in recycling|a cardboard box, a glass jar, a tin can, a newspaper|It can be made into new things.
goes in the food bin|a banana skin, tea bags, apple cores|It rots and helps plants.`,`
recycle = make old things into new things
litter = rubbish on the ground
reuse = use again`,`
You see litter. What can you do?|Tell an adult and help clear it safely|Drop more|Kick it|Never touch sharp things.
How can you save water?|Turn off the tap|Leave it on|Have three baths|Do it while you brush your teeth.
What can an old jar become?|A pencil pot|A car|A cake|That is reuse.`),
gb('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
g('At the seaside','Where the land meets the sea.','beach-with-umbrella',`
is made by nature at the seaside|a cliff, a rock pool, sand, waves|It was there first.
is made by people at the seaside|a pier, a lighthouse, a beach hut, an arcade|Builders made it.`,`
beach = sand or stones by the sea
cliff = a steep wall of rock
harbour = where boats stay safe
tide = the sea coming in and going out`,`
What does a lighthouse do?|Warns ships of rocks|Sells ice cream|Lights the beach for games|Its light flashes.
When the tide is out, you see...|more sand|less sand|no sand|The sea has gone back.
Which flags show where to swim?|Red and yellow|Blue|Black|Lifeguards are watching there.`),
g('Seaside towns of the UK','We live on islands.','sailboat',null,`
Blackpool = has a famous tower
Brighton = has a famous pier in the south
Scarborough = a seaside town in Yorkshire
Tenby = a seaside town in Wales
island = land with water all round`,`
Which sea is on the east of England?|The North Sea|The Red Sea|The Black Sea|It is cold and grey.
What is between England and France?|The English Channel|The Thames|The Nile|Ferries cross it.
Is Great Britain an island?|Yes|No|Only in summer|There is water all round.
What do many people eat at the seaside?|Fish and chips|Snow|Wheat|The fish came from the sea.
What do people do on a pier?|Walk out over the sea|Drive trains to space|Grow corn|It is like a long bridge.`),
g('In the countryside','Fields, farms and woods.','tractor',`
is in the countryside|a farm gate, a stile, a stream, a hedge|There is a lot of open land.
is in a city|a tower block, a tram, a big shopping centre|There are many people.`,`
village = a small group of homes
hedge = a row of bushes
stream = a small river
valley = low land between hills`,`
What must you do with a farm gate?|Shut it after you|Leave it open|Climb on it|So the animals stay in.
Which is quieter most of the time?|A village|A city|An airport|There are fewer cars.`),
g('Village, town, city','Small, bigger, biggest.','cityscape',null,`
village = a small place with a few homes
town = bigger than a village
city = a very big place with many people
hamlet = just a few houses
crowded = full of people`,`
Which is the biggest?|A city|A town|A village|London is one.
Which has the fewest people?|A village|A town|A city|It may have just one shop.
Which one is a city?|Manchester|A farm|A field|It has many tall buildings.
Why do many people live in cities?|There are many jobs|It is quiet|There are cows|There are shops and schools too.
What do cities need so all can get about?|Buses and trains|Camels|Sleds|Too many cars make jams.`),
g('North, south, east, west','Never Eat Shredded Wheat.','compass',null,`
north = up on most maps
south = down on most maps
east = right on most maps
west = left on most maps
compass = its needle points north`,`
What is the opposite of north?|South|East|West|Up and down on a map.
What is the opposite of east?|West|North|South|Right and left on a map.
You face north and turn right. Where do you face?|East|West|South|N, E, S, W.
Where does the Sun come up?|In the east|In the west|In the north|It goes down in the west.
Which part of the UK is in the north?|Scotland|Cornwall|London|Look at the top of the map.`),
g('Treasure map','Follow the clues.','world-map',`
is a good clue on a map|go past the big tree, turn left at the well, walk 5 steps north|You know what to do.
is a poor clue on a map|go over there, it is nice, walk a bit|You do not know where to go.`,`
clue = helps you find something
steps = you can count them to measure
X = marks the spot
direction = the way to go`,`
You are at the tree. Go 3 steps, then 4 more. How many?|7|1|12|3 + 4 = 7
The map says the bridge is north. Which way on the paper?|Up|Down|Left|North is at the top.
You get to the wrong place. What do you do?|Go back to the last clue|Give up|Dig there|Then try again.`),
g('Photos from above','A drone or a plane looks down.','helicopter',`
looks like a thin line from high up|a road, a river, a railway|It is long and narrow.
looks like a big patch from high up|a lake, a wood, a playing field|It is wide.`,`
aerial = seen from the air
drone = a small flying machine with a camera
roof = what you see of a house from above`,`
From above, what do you see of a house?|The roof|The door|The floor|You look down on it.
From above, a car looks...|very small|huge|like a ball|You are far away.
What colour is a park from above?|Mostly green|Red|Purple|It has grass and trees.`),
g('Life in India','Hot, colourful and full of people.','elephant',null,`
India = a huge country in Asia
New Delhi = the capital of India
Taj Mahal = a famous white building in India
monsoon = months of heavy rain
rickshaw = a small taxi with three wheels`,`
Which continent is India in?|Asia|Africa|Europe|It is in the south of Asia.
What big cats live wild there?|Tigers|Polar bears|Pumas|They are very rare.
What is on many school lunch plates?|Rice, dal and bread|Snow|Only chips|Dal is made from lentils.
What do people throw at Holi?|Coloured powder|Stones|Shoes|It welcomes spring.
Is India bigger than the UK?|Yes, much bigger|No|They are the same|Over ten times bigger.`),
g('Life in Australia','A long way south. Christmas is in summer!','kangaroo',`
lives in the wild in Australia|a kangaroo, a koala, an emu, a platypus|You do not find it wild in the UK.
lives in the wild in the UK|a red fox, a badger, a robin|It likes our cool woods.`,`
Canberra = the capital of Australia
outback = the hot dry middle of Australia
Great Barrier Reef = a huge coral reef
Uluru = a huge red rock`,`
Who has lived there for over 50,000 years?|Aboriginal peoples|Vikings|Romans|They tell stories of the land.
When it is day in the UK, in Sydney it is often...|night|noon|the same time|The Earth turns.
What do children wear at school in the sun?|A hat|A thick scarf|Skates|No hat, no play!`),
g('Under the sea','Most of the Earth is ocean.','octopus',`
lives in the sea|a dolphin, a starfish, an octopus, a turtle|It needs salt water.
lives in a pond or river|a newt, an otter, a frog|It needs fresh water.`,`
coral reef = a home for bright fish
Pacific = the biggest ocean
seaweed = a plant-like thing in the sea
diver = a person who swims under water`,`
What harms sea animals?|Plastic bags|Salt|Fish|A turtle may think it is food.
Is sea water good to drink?|No, it is salty|Yes|Only if warm|It makes you ill.
Where is it darkest?|At the bottom of the ocean|At the beach|On top|Light cannot get down there.`),
g('Plan a trip','Where, how and what to pack?','backpack',`
is good to pack for the beach|a towel, a bucket, sun cream|You will be hot and wet.
is good to pack for snow|a warm coat, thick gloves, boots with grip|You will be cold.`,`
passport = a small book you need to go to other countries
ticket = lets you get on a train or plane
visitor = a person who comes to see a place
souvenir = a small thing to remember a trip`,`
You go to Spain. What will the weather be in July?|Hot|Icy|Snowy|It is further south.
What tells you if it will rain there?|The forecast|A coin|A map key|Look before you pack.`),
g('Japan: a day at school','An island country far to the east.','cherry-blossom',null,`
Japan = a country of islands in Asia
Tokyo = the capital of Japan
Mount Fuji = the highest mountain in Japan
chopsticks = two thin sticks to eat with
bullet train = a very fast train`,`
What do children do at the school door?|Change their shoes|Sing|Take off their hats and coats only|They wear soft indoor shoes.
Who helps to clean the school?|The children|Nobody|Robots only|They all do a bit each day.
What do people love in spring?|Pink cherry blossom|Snow|Conkers|They have picnics under the trees.
What do many people eat with rice?|Fish|Jam|Chips|Japan has sea all round it.
Is Japan near or far from the UK?|Far|Near|Next door|A plane takes about 14 hours.`),
gb('The whole year look back',1,38,'trophy','This is everything you learned in Year 1. Well done for getting here!')
];
COURSE[1].geography.days=1;
}
