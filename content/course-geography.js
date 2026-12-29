/* GEOGRAPHY, A WHOLE SCHOOL YEAR. 39 weeks for Year 2 and 39 for Year 3, one lesson a week.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:w2,back:b2}=KIT.weeks('geography',2), {wk:w3,back:b3}=KIT.weeks('geography',3);

COURSE[2].geography=[
/* ---- autumn term ---- */
w2('What is geography?','Geography is about places, people and the world around us.','globe-showing-europe-africa',`
shows you where places are|a map, a globe, an atlas|You can find places on it.
does not show you where places are|a clock, a dictionary, a recipe, a comic|It has another job.`,`
globe = a round model of the Earth
atlas = a book of maps
map = a drawing of a place from above
place = somewhere you can be`,`
What shape is the Earth?|Like a ball|Like a plate|Like a box|You can see its round shape from space.
What covers most of the Earth?|Water|Grass|Roads|About seven tenths of the Earth is sea.
Which question is about geography?|What is it like to live there?|What is 2 add 2?|Who won the race?|Geography asks about places.`),
w2('Where I live','Your address tells people just where to find you.','house-with-garden',`
is the biggest|the world|It holds all the others.
is smaller than a town|a street, a house, a room, a park|It fits inside a town.
is bigger than a town|a country, a continent|A town fits inside it.`,`
address = where a home is
village = a small group of homes in the countryside
town = a place with many homes and shops
city = a very large and busy town
postcode = letters and numbers that help to find a street`,`
Which order goes from small to big?|Street, town, country|Country, street, town|Town, country, street|Each one fits inside the next.
What is on an envelope?|An address|A map of the world|A photo of the house|The person who brings the post needs it.
What makes a village different from a city?|It is smaller and quieter|It has more people|It has an airport|Villages have few homes and shops.`),
w2('Looking from above','A map or plan shows a place as a bird sees it.','world-map',`
is what you see from above|the top of a table, a roof, the top of a tree|A bird would see this.
is what you see from the side|table legs, a front door, a tree trunk|You see this when you stand on the ground.`,`
plan = a drawing of a small place from above
aerial photo = a picture taken from the sky
bird’s-eye view = what you see from high up`,`
What does a round table look like on a plan?|A circle|A square with legs|A line|You see only the top.
What could take an aerial photo?|A drone|A submarine|A bicycle|It must be up in the sky.
What does a house look like on a map?|A small shape|A big door|A chimney with smoke|A map is a view from above, and it is much smaller.
A plan of a classroom would show...|where the tables are|what children say|what is for lunch|Plans show where things are.`,'Maps, hills and towns'),
w2('Map symbols and keys','A symbol stands for a real thing. The key tells you what it means.','key',null,`
symbol = a small picture on a map
key = a list that tells you what the symbols mean
title = the name of the map
label = a word written on a map`,`
What is blue on most maps?|Water|Roads|Trees|Rivers, lakes and the sea are blue.
What is green on many maps?|Woods and parks|The sea|Houses|Green is for trees and grass.
Where do you look if you do not know a symbol?|The key|The back|The title|The key explains each symbol.
A tent on a map might mean...|a campsite|a circus lion|a hospital|Symbols look like the place they show.
A cross on top of a square or circle on a map means...|a church|a bridge|a farm|The shape under it tells you if it has a tower or a spire.
Why do maps use symbols?|To save space|To hide things|To make them heavier|Words would not all fit.
What symbol might show a car park?|The letter P|The letter Z|A fish|P is for parking.`,'Maps, hills and towns'),
w2('North, south, east, west','Go round like a clock: Never Eat Soggy Waffles.','compass',`
is a compass direction|north, south, east, west|These are the four main points.
is not a compass direction|up, down, near, far|It does not tell you where on the compass.`,`
compass = a tool that shows north
north = the way to the top of most maps
south = the way to the bottom of most maps
east = the way to the right of most maps
west = the way to the left of most maps`,`
What is the opposite of north?|South|East|West|Turn half way round.
What is the opposite of east?|West|North|South|East is right, west is left.
You face north and make a quarter turn to the right. Which way do you face?|East|West|South|North, east, south, west goes clockwise.
Where does the Sun rise?|In the east|In the west|In the north|It sets in the west.`,'Maps, hills and towns'),
w2('Finding a route','A route is the way from one place to another.','footprints',`
is a direction word|turn left, go straight on, turn right, go back|It tells you which way to move.
is something you may pass on a route|a post box, a bridge, a school, a pond|It helps you know where you are.`,`
route = the way from one place to another
landmark = something easy to see that helps you find the way
junction = where roads meet
crossing = a safe place to cross the road`,`
The park is north of the school. To get back to school, which way do you go?|South|North|East|Going back is the opposite way.
Which one is a good landmark?|A tall church|A passing car|A cloud|It must stay in the same place.
What should you do before you cross a road?|Stop, look and listen|Run|Close your eyes|Use a crossing if there is one.`,'Maps, hills and towns'),
w2('The four countries of the UK','England, Scotland, Wales and Northern Ireland make the United Kingdom.','castle',`
is a country in the UK|England, Scotland, Wales, Northern Ireland|There are four of them.
is a country outside the UK|France, Spain, India, Kenya, Australia|It is not one of the four.`,`
United Kingdom = four countries joined together
England = the biggest country in the UK
capital = the main city of a country
flag = the cloth sign of a country`,`
How many countries are in the UK?|4|7|2|England, Scotland, Wales and Northern Ireland.
Which UK country is on another island?|Northern Ireland|Wales|Scotland|It shares an island with the Republic of Ireland.
Which country is north of England?|Scotland|Wales|France|Look at the top of the map.
Which country is west of England?|Wales|Scotland|Norway|Look to the left of the map.
What is the UK flag called?|The Union Flag|The Star Flag|The Red Flag|Many people call it the Union Jack.`,'Our United Kingdom'),
w2('Four capital cities','London, Edinburgh, Cardiff and Belfast.','cityscape',`
is a capital city in the UK|London, Edinburgh, Cardiff, Belfast|There is one for each country.
is a UK city but not a capital|Manchester, Glasgow, Swansea, Leeds|It is large, but it is not the capital.`,null,`
What is the capital of England?|London|Leeds|York|The King’s palace is there.
What is the capital of Scotland?|Edinburgh|Glasgow|Aberdeen|It has a castle on a rock.
What is the capital of Wales?|Cardiff|Swansea|Bangor|It is by the sea in the south.
What is the capital of Northern Ireland?|Belfast|Dublin|Derry|The Titanic was built there.
Which river runs through London?|The Thames|The Severn|The Nile|Tower Bridge goes over it.
What is Big Ben?|A bell in a clock tower|A giant|A ship|It rings each hour next to Parliament.`,'Our United Kingdom'),
w2('Seas around us','The UK has sea nearly all round it.','water-wave',`
is a sea next to the UK|the North Sea, the Irish Sea, the English Channel|You can find it on a map of the UK.
is a sea or ocean far from the UK|the Pacific Ocean, the Red Sea, the Indian Ocean|It is a long way away.`,`
island = land with water all round it
coast = where the land meets the sea
sea = a large area of salt water
channel = a narrow strip of sea between two lands`,`
What is between England and France?|The English Channel|The North Sea|The Irish Sea|A tunnel for trains goes under it.
What is between Britain and Ireland?|The Irish Sea|The North Sea|The Channel|Ferries go across it.
Which sea is on the east side of the UK?|The North Sea|The Irish Sea|The Red Sea|It is between the UK and Denmark.`,'Our United Kingdom'),
w2('Coast and seaside','At the coast you may find beaches, cliffs and harbours.','beach-with-umbrella',`
was made by nature|a beach, a cliff, a cave, a wave|People did not build it.
was built by people|a pier, a lighthouse, a harbour wall, a beach hut|People made it by the sea.`,`
beach = sand or stones beside the sea
cliff = steep high rock next to the sea
harbour = a safe place for boats
pier = a long platform over the sea
port = a town where big ships load and unload`,`
What does a lighthouse do?|Warns ships of rocks|Heats the sea|Sells fish|Its light can be seen from far away.
How are pebbles made round?|The sea rubs them together|People cut them|Crabs bite them|Waves roll them again and again.
What should you do if you see a red flag on a beach?|Stay out of the water|Swim|Dig a hole|Red means danger.`,'Maps, hills and towns'),
w2('Town or countryside?','Towns have many buildings. The countryside has fields and woods.','tractor',`
is mostly in a town|a shopping centre, traffic lights, a block of flats, an office|Many people live and work close together.
is mostly in the countryside|a barn, a field of cows, a tractor, a hay bale|There is more open land.`,`
rural = in the countryside
urban = in a town or city
farm = land used to grow food or keep animals
factory = a place where things are made`,`
Why do farms need a lot of land?|To grow crops and feed animals|To park cars|To build shops|Plants and animals need room.
Which place is noisier?|A city street|A quiet field|A wood at night|Many cars and people make noise.
Where would you go to a cinema?|In a town|In a field|On a cliff|Towns have more things for people to do.`,'Maps, hills and towns'),
w2('Made by nature or by people?','Physical features are natural. Human features are made by people.','bridge-at-night',`
is a physical feature|a hill, a river, a forest, a valley, a mountain|Nature made it.
is a human feature|a bridge, a shop, a road, a house, a port|People made it.`,`
physical = made by nature
human = made by people
valley = low land between hills
river = water that flows to the sea
hill = high ground that is lower than a mountain`,`
What is a canal?|A river made by people|A natural river|A road|People dug canals for boats.
Which one is natural?|A lake|A swimming pool|A bath|Rain and rivers fill it.
Which one is higher?|A mountain|A hill|A valley|Mountains are the highest land.`,'Maps, hills and towns'),
w2('Fieldwork near school','Go out, look, draw, count and ask.','clipboard',`
helps you do fieldwork|a clipboard, a camera, a pencil, a map|You use it to record what you see.
is not much help on fieldwork|a pillow, a frying pan, a television|It does not help you find out about a place.`,`
fieldwork = finding out about a place by going there
survey = asking or counting to find things out
sketch = a quick drawing
tally = lines used to count`,`
You count 12 cars and 3 bikes. Which was there more of?|Cars|Bikes|The same|12 is more than 3.
How could you find out if a street is busy?|Count the cars for 10 minutes|Guess|Look in an atlas|Counting gives you facts.
What do you do with litter near school?|Put it in a bin|Leave it|Kick it|A clean place is better for all.
Who must be with you on a trip?|An adult|Nobody|A puppy|Stay together and stay safe.`),
b2('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
w2('Seven continents','Africa, Antarctica, Asia, Europe, North America, Oceania and South America.','globe-showing-asia-australia',`
is a continent|Africa, Asia, Europe, South America, Antarctica|There are seven of these huge pieces of land.
is a country|France, Japan, Egypt, Peru, India|A continent has many countries in it.`,`
continent = a very large area of land
country = a land with its own government
Europe = the continent the UK is in
Antarctica = the coldest continent`,`
How many continents are there?|7|5|4|Count them on a world map.
Which continent is the biggest?|Asia|Europe|Oceania|China and India are both in it.
Which continent is the UK in?|Europe|Africa|Asia|So are France, Spain and Italy.
Which continent has no countries?|Antarctica|Africa|Europe|Only scientists and visitors stay there.
Australia is in which continent?|Oceania|Europe|Asia|Some people call the continent Australia.`,'Seven continents'),
w2('Five oceans','Pacific, Atlantic, Indian, Southern and Arctic.','whale',`
is an ocean|the Pacific, the Atlantic, the Arctic, the Southern|There are five oceans.
is a river|the Thames, the Nile, the Amazon, the Severn|It is long and flows across land.`,`
ocean = a huge area of salt water
Pacific = the biggest ocean
Atlantic = the ocean between Europe and America
Arctic Ocean = the smallest and coldest ocean`,`
How many oceans are there?|5|7|3|Pacific, Atlantic, Indian, Southern and Arctic.
Which ocean is round Antarctica?|The Southern Ocean|The Arctic Ocean|The Atlantic|It is at the bottom of the map.
Which ocean is west of the UK?|The Atlantic|The Indian|The Pacific|You cross it to reach America.
Is sea water good to drink?|No, it is salty|Yes|Only when it is cold|Salt water makes you more thirsty.`,'Five oceans'),
w2('Using a world map','Find the land, the sea, the Equator and the poles.','world-map',`
is in Europe|Spain, Italy, Germany, France|It is near the UK.
is in Africa|Kenya, Egypt, Ghana, South Africa|It is south of Europe.
is in Asia|China, India, Japan, Nepal|It is east of Europe.`,`
Equator = a line round the middle of the Earth
North Pole = the point at the very top of the Earth
South Pole = the point at the very bottom of the Earth`,`
Is the Equator a real line on the ground?|No, it is drawn on maps|Yes, it is painted|Yes, it is a wall|Map makers add it to help us.
Which pole is in Antarctica?|The South Pole|The North Pole|Both|The North Pole is on floating ice.
Which continent is south of Europe?|Africa|Asia|North America|Go down the map from Spain.
Which one is on the left of most world maps?|America|Australia|Japan|West is on the left.`,'Seven continents'),
w2('Hot and cold places','It is hot near the Equator and cold near the poles.','desert',`
is a hot place|the Sahara Desert, Kenya, the Amazon rainforest|It is near the Equator or gets strong sun.
is a cold place|Antarctica, the Arctic, the North Pole|It is a long way from the Equator.
is something to pack for a cold place|thick gloves, a woolly hat, snow boots|It keeps in your heat.`,`
climate = the weather a place has over many years
polar = near the North or South Pole
desert = a place with very little rain
tropical = hot and near the Equator`,`
Why is it hot at the Equator?|The Sun shines straight down|It is closer to the shops|There is no wind|Straight sunlight is stronger.
Can a desert be cold?|Yes, Antarctica is one|No, never|Only on Mondays|A desert is dry. It does not have to be hot.
What do people in hot places wear to stay cool?|Loose light clothes|Thick coats|Wetsuits|Air can move round the body.`,'Hot places and cold places'),
w2('The Arctic and Antarctica','The Arctic is in the north. Antarctica is in the south.','penguin',`
lives in the Arctic|a polar bear, a reindeer, an Arctic fox|It lives in the far north.
lives in Antarctica|an emperor penguin, a leopard seal, a south polar skua|It lives in the far south.`,`
iceberg = a huge piece of ice floating in the sea
glacier = a slow river of ice
Inuit = a people of the Arctic
tundra = cold land with no trees`,`
Do polar bears eat penguins?|No, they live at opposite ends|Yes|Only in winter|Bears are north and penguins are south.
Which one is land under the ice?|Antarctica|The North Pole|Neither|The North Pole is frozen sea.
What is happening to much polar ice?|It is melting|It is turning green|It is getting hotter than fire|The Earth is getting warmer.
How much of an iceberg is under the water?|Most of it|None|Half a metre|About nine tenths is hidden.`,'Hot places and cold places'),
w2('Rainforest','It is hot and wet all year, with tall trees.','palm-tree',`
lives in a rainforest|a toucan, a sloth, a tree frog, a jaguar|It lives among the tall trees.
does not live in a rainforest|a camel, a polar bear, a penguin|It would be too hot and wet for it.`,`
rainforest = a thick forest with a lot of rain
canopy = the roof of leaves high in a forest
humid = when the air is hot and damp
Amazon = the biggest rainforest`,`
In which continent is the Amazon?|South America|Europe|Antarctica|Much of it is in Brazil.
Why is it dark on the forest floor?|Leaves block the light|It is always night|It is under the ground|The canopy is like a green roof.
What food first came from the rainforest?|Cocoa for chocolate|Potatoes from fields|Wheat|Cocoa beans grow in pods on trees.
Why must we look after rainforests?|Many plants and animals live there|They are noisy|They are empty|More than half of all kinds of land animal live there.`),
w2('Seasons in the UK','Spring, summer, autumn, winter.','umbrella',`
is a sign of spring|lambs, daffodils, new leaves|Things begin to grow again.
is a sign of autumn|conkers, falling leaves, ripe blackberries|It gets colder and darker.
is a sign of winter|frost, bare trees, very short days|It is the coldest time.`,`
season = one of four parts of the year
frost = ice crystals on the ground
heatwave = many very hot days together
fog = cloud close to the ground`,`
Which season comes after summer?|Autumn|Spring|Winter|Spring, summer, autumn, winter.
Which season has the longest days?|Summer|Winter|Autumn|The Sun is up late in June.
In which season is December in the UK?|Winter|Summer|Spring|In Australia it is summer then.`,'Seasons and weather'),
w2('Measuring the weather','Write down the weather each day and look for a pattern.','thermometer',`
measures the weather|a thermometer, a rain gauge, a weather vane|It gives you facts about the weather.
protects you from the weather|an umbrella, a sun hat, a raincoat|You wear it or hold it.`,`
thermometer = a tool that shows how hot or cold it is
rain gauge = a tool that collects rain to measure it
weather vane = a tool that shows where the wind comes from
forecast = what the weather may be like soon`,`
Water freezes at what temperature?|0°C|100°C|20°C|Then puddles turn to ice.
Monday 12°C, Tuesday 15°C, Wednesday 9°C. Which day was coldest?|Wednesday|Monday|Tuesday|9 is the smallest number.
It rained on 4 days out of 7. How many days were dry?|3|4|11|7 − 4 = 3
Why do sailors need a weather forecast?|Storms are dangerous at sea|To choose lunch|To see fish|They can stay in the harbour if a storm is coming.`,'Seasons and weather'),
w2('A place far away: Kenya','Kenya is a country in Africa. The Equator goes through it.','giraffe',`
can be seen on a safari in Kenya|a lion, a giraffe, an elephant, a zebra|These wild animals live in Kenya.
can be seen on a UK farm|a pig, a hen, a sheep|Farmers keep these animals.`,`
Nairobi = the capital city of Kenya
safari = a trip to see wild animals
savanna = hot grassy land with few trees
Swahili = a language spoken in Kenya`,`
In which continent is Kenya?|Africa|Asia|Europe|It is on the east side.
What does jambo mean in Swahili?|Hello|Goodbye|Lion|People often say it to visitors.
Which crops from Kenya are sold in UK shops?|Tea and flowers|Snowballs|Seaweed only|Tea grows on cool green hills there.
What is the weather like in much of Kenya?|Warm all year|Snowy|Always foggy|It is on the Equator.
Do all people in Kenya live in villages?|No, many live in big cities|Yes|Nobody does|Nairobi has more than 4 million people.`),
w2('Here and there','Compare your place with a place in Kenya.','luggage',`
can be the same in both places|children go to school, people play football, families eat together|People everywhere do these things.
is different in Kenya|the Equator goes through it, wild lions live there, the rainy seasons come twice a year|This does not happen in the UK.`,`
similar = nearly the same
different = not the same
compare = say what is the same and different
culture = the way of life of a group of people`,`
Why is it warmer in Kenya than in the UK?|It is on the Equator|It has more people|It is bigger|The Sun is stronger there.
How would you get to Kenya from the UK?|By plane|By bus in an hour|On foot|It takes about 8 or 9 hours.
What is a fair thing to say about a place?|Some parts are rich and some are poor|All the people are the same|Nobody goes there|Every country has many kinds of places.
What is the best way to learn about a place far away?|Read, look at photos and talk to people|Guess|Look at one picture|Use more than one source.`),
w2('Jobs and places','The land and the sea can give people work.','ship',`
is a job by the sea|a fisherman, a lifeguard, a harbour master|This person works on the coast.
is a job on a farm|a shepherd, a fruit picker, a milker of cows|This person works on the land.
is a job in most city offices|a designer, an accountant, a manager|This person works at a desk.`,`
trade = buying and selling
goods = things that are made to be sold
import = bring goods into a country
export = send goods to another country`,`
Why do bananas not grow well in UK fields?|It is too cold|It is too flat|There are too many birds|They need a hot, wet place.
How do most bananas get to the UK?|By ship|By bike|By letter|They are picked green and get ripe later.
What do we call people who show visitors round?|Tour guides|Lifeguards|Bakers|Tourism gives many people jobs.`),
b2('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
w2('Rivers','A river starts on high ground and flows down to the sea.','canoe',`
is near the start of a river|a small stream, a spring in the hills, a steep waterfall|The water has just begun its journey.
is near the end of a river|the mouth, wide muddy banks, a large port|The river is about to meet the sea.`,`
source = where a river begins
mouth = where a river meets the sea
bank = the side of a river
stream = a small river
waterfall = water that drops over a cliff`,`
Why do rivers flow down?|Water runs downhill|Fish push it|The Moon pulls it|High ground to low ground.
What is the longest river in the UK?|The Severn|The Thames|The Nile|It is about 220 miles long.
What do people use rivers for?|Boats, water and fun|Parking cars|Storing paper|Many towns grew beside a river.`),
w2('Hills and mountains','A mountain is much higher than a hill.','mountain',`
is a mountain in the UK|Ben Nevis, Snowdon, Scafell Pike|It is one of the highest in its country.
is a mountain far from the UK|Everest, Kilimanjaro, Mont Blanc|It is in another country.`,`
summit = the top of a mountain
slope = ground that goes up or down
peak = the pointed top of a mountain
range = a group of mountains`,`
What is the highest mountain in the UK?|Ben Nevis|Snowdon|Everest|It is in Scotland, 1,345 m high.
What is the highest mountain in the world?|Everest|Ben Nevis|Kilimanjaro|It is between Nepal and China.
What happens as you climb higher?|It gets colder|It gets hotter|It gets darker|There can be snow on top in summer.
What is Snowdon called in Welsh?|Yr Wyddfa|Caerdydd|Cymru|Cymru is the Welsh name for Wales.`),
w2('Woods and fields','Land is used for farms, forests, homes and play.','deciduous-tree',`
is grown on UK farms|wheat, potatoes, carrots, apples|The weather here suits it.
is grown in hotter countries|bananas, cocoa, pineapples, coffee|It needs a lot of heat.`,`
crop = plants grown on a farm
harvest = gathering crops when they are ripe
hedge = a line of bushes round a field
orchard = a field of fruit trees`,`
When do UK farmers harvest most wheat?|In summer|In winter|At night only|It turns gold in July and August.
What is wheat used for?|Flour and bread|Wool|Paint|Flour is made from the grains.
Why are hedges good?|Birds and small animals live in them|They are made of plastic|They stop rain|They also keep animals in the field.
What do dairy farmers sell?|Milk|Wheat|Wood|Dairy cows give milk.`),
w2('Homes around the world','People build homes to suit the weather and the land.','hut',`
suits a wet place that floods|a house on stilts, a houseboat|It stays above the water.
suits a very cold place|a house with thick walls, a house with triple windows|It keeps heat in.
suits people who move often|a tent, a yurt, a caravan|It can be packed or pulled.`,`
stilts = long legs that hold a house up
yurt = a round tent used in Mongolia
igloo = a shelter made from snow
flat = a home on one floor of a big building`,`
Why do houses in snowy places have steep roofs?|Snow slides off|To look tall|For birds|Heavy snow could break a flat roof.
Why do many homes in hot places have white walls?|White keeps them cool|White is cheap|To hide in snow|White paint bounces the sunlight away.
Do Inuit families live in igloos all year?|No, most live in modern houses|Yes, all of them|Only cats do|Igloos were mostly for hunting trips.`),
w2('Getting from place to place','Choose the best way to travel for each journey.','bus',`
travels on land|a bus, a train, a bicycle, a tram|It uses roads or rails.
travels on water|a ferry, a canoe, a ship|It floats.
travels in the air|a plane, a helicopter, a hot air balloon|It flies.`,`
transport = ways of moving people and things
journey = a trip from one place to another
airport = where planes land and take off
station = where trains stop`,`
What is the greenest way to go to a school close by?|Walk|Take a car|Take a taxi|Walking makes no dirty smoke.
How can a car cross to France?|By ferry or train through the tunnel|By road bridge|By bus stop|There is no road bridge over the Channel.
What helps ships and planes find the way?|Maps and satellites|Bells only|Footprints|Signals from space show where they are.`),
w2('Islands','An island has water all round it.','desert-island',`
is an island|Great Britain, Jamaica, Iceland, Madagascar|It has sea on all sides.
is not an island|Spain, Egypt, Poland, Nepal|It is joined to other countries by land.`,`
island = land with water all round it
ferry = a boat that carries people and cars
bay = where the coast curves in
remote = far away from other places`,`
Which island is south of England?|The Isle of Wight|Skye|Orkney|Ferries go there from Southampton and Portsmouth.
How do children on tiny islands get to a bigger school?|By boat or plane|By tram|By tunnel in every case|Some stay near school in the week.
What comes to an island shop by boat?|Most of its food and post|The sea|The weather|In a storm the boat may not come.
What is the largest island in the world that is not a continent?|Greenland|The Isle of Wight|Jamaica|It is mostly covered in ice.`),
w2('Water on Earth','Water goes up into the sky and falls as rain.','cloud-with-rain',`
has fresh water|a river, a mountain stream, a raindrop|It is not salty.
has salt water|the Atlantic Ocean, the North Sea, the Irish Sea|You can taste the salt.`,`
rain = water that falls from clouds
drought = a long time with no rain
flood = when water covers dry land
puddle = a small pool of rain`,`
Where does the water in a puddle go on a sunny day?|Into the air|Into the Moon|It turns to stone|The Sun warms it and it becomes a gas.
How can we save water?|Turn off the tap when we brush our teeth|Leave taps on|Have three baths|Small things add up.
Where does tap water come from?|Rivers, lakes and under the ground|The sea with salt in|A cloud in the kitchen|It is cleaned before it gets to you.`),
w2('Looking after our world','Use less, reuse and recycle.','recycling-symbol',`
helps our world|planting trees, turning off lights, picking up litter, walking to school|It keeps places clean and healthy.
harms our world|dropping plastic, cutting down forests, wasting water|It makes life harder for people and animals.`,`
pollution = dirt that harms air, water or land
recycle = make old things into new things
environment = the world around us
wind turbine = a tall machine that makes electricity from wind`,`
What makes clean electricity?|Wind and sunshine|Burning coal|Old tyres|They do not make smoke.
Why is plastic in the sea bad?|Animals can eat it or get stuck|It turns to salt|Fish like it|It lasts for a very long time.
What can you take to the shop?|Your own bag|A new plastic bag each time|A bin|Using a bag again saves plastic.`),
w2('My school grounds','Make a map with a key and a compass.','school',`
is a human feature of a school|a playground, a fence, a car park, a bike shed|People built it.
is a natural thing at a school|a tree, a bird, a patch of moss, a puddle|Nature made it.`,`
map key = a list that tells you what the symbols mean
entrance = the way in
boundary = the edge of a place
improve = make better`,`
You draw a map. Which comes first?|The shape of the outside edge|The tiny flowers|The colouring|Start big, then add the details.
What must a good map have?|A title and a key|A price|A smell|Then other people can read it.
How could you make a playground better for nature?|Plant flowers and trees|Cover it in stone|Turn on more lights|Bees and birds will come.
The pond is east of the hall. On the map, the pond is on which side of the hall?|Right|Left|Top|East is to the right when north is at the top.`,'Maps, hills and towns'),
w2('Great landmarks','Some places are known all over the world.','statue-of-liberty',`
was built by people|the Eiffel Tower, the Great Wall of China, the Taj Mahal, Big Ben|Workers made it.
is a wonder of nature|the Grand Canyon, Niagara Falls, Mount Everest, the Great Barrier Reef|Nature made it.`,null,`
In which city is the Eiffel Tower?|Paris|Rome|London|Paris is the capital of France.
In which country is the Taj Mahal?|India|Spain|Kenya|It is made of white marble.
In which country are the pyramids of Giza?|Egypt|Japan|Wales|They are near Cairo.
Where is the Statue of Liberty?|New York|Cardiff|Sydney|It was a present from France.
Where is the Sydney Opera House?|Australia|Canada|Italy|Its roof looks like sails or shells.
What is the Great Barrier Reef made of?|Coral|Ice|Sand castles|Coral is made by tiny sea animals.`),
w2('Capital cities of the world','Each country has a capital city.','classical-building',null,null,`
What is the capital of France?|Paris|Rome|Madrid|The Eiffel Tower is there.
What is the capital of Spain?|Madrid|Paris|Lisbon|It is in the middle of the country.
What is the capital of Italy?|Rome|Venice|Athens|The Colosseum is there.
What is the capital of Germany?|Berlin|Vienna|Paris|It is in the north-east of the country.
What is the capital of Ireland?|Dublin|Belfast|Cardiff|Belfast is in Northern Ireland.
What is the capital of Kenya?|Nairobi|Cairo|Lagos|It has a wildlife park at its edge.
What is the capital of Egypt?|Cairo|Nairobi|Rome|It is on the River Nile.
What is the capital of Japan?|Tokyo|Beijing|Delhi|It is one of the biggest cities in the world.
What is the capital of China?|Beijing|Tokyo|Shanghai|Shanghai is bigger, but it is not the capital.
What is the capital of India?|New Delhi|Mumbai|Beijing|Mumbai is bigger, but it is not the capital.
What is the capital of the United States?|Washington DC|New York|Los Angeles|The president lives there in the White House.
What is the capital of Australia?|Canberra|Sydney|Perth|Many people think it is Sydney.
What is the capital of Nepal?|Kathmandu|Delhi|Tokyo|Nepal is in the Himalaya mountains.
What is the capital of Jamaica?|Kingston|Havana|Lima|Jamaica is an island in the Caribbean Sea.`),
w2('Plan a trip','Think: where, when, how, and what to pack.','backpack',`
is good to pack for a hot beach|sun cream, a swimsuit, sandals, a sun hat|It suits sunny weather.
is good to pack for a snowy mountain|thick gloves, warm boots, a padded coat|It keeps you warm.`,`
passport = a small book you need to visit another country
ticket = you need this to get on a train or plane
tourist = a person who visits a place for fun
suitcase = a bag for clothes on a trip`,`
You want to see penguins in the wild. Where do you go?|Antarctica|The Arctic|Paris|Penguins live in the south.
You want to go to Scotland from London. Which way do you go?|North|South|East|Scotland is at the top of the UK.
What do you check before you pack?|The weather forecast|The price of eggs|Your shoe colour|Then you take the right clothes.`),
b2('The whole year look back',1,38,'trophy','This is everything you learned in Year 2. Well done for getting here!')
];
COURSE[2].geography.days=1;

COURSE[3].geography=[
/* ---- autumn term ---- */
w3('Eight compass points','Between north and east is north-east, and so on.','compass',null,`
north-east = half way between north and east
south-east = half way between south and east
south-west = half way between south and west
north-west = half way between north and west`,`
What is the opposite of north-east?|South-west|South-east|North-west|Swap both words.
What is the opposite of north-west?|South-east|North-east|South-west|Swap both words.
You face north and turn clockwise to the next of the eight points. Where do you face?|North-east|North-west|East|Each turn is half of a quarter turn.
Which point is between south and west?|South-west|North-west|South-east|North or south is always said first.
How many points are on this compass?|8|4|12|Four main ones and four in between.
Cornwall is in which corner of England?|South-west|North-east|South-east|It is at the bottom left of the map.
Newcastle is in which part of England?|North-east|South-west|South-east|It is near the top on the right.`),
w3('Grid references','Go along first, then up. Along the corridor and up the stairs.','bar-chart',null,`
grid = lines that cross to make squares
easting = the number you read along the bottom
northing = the number you read up the side
four-figure grid reference = four numbers that name a square`,`
In the grid reference 23 45, which is the easting?|23|45|2345|Along comes first.
In the grid reference 31 62, which is the northing?|62|31|93|Up comes second.
A square starts at 14 along and 27 up. What is its reference?|14 27|27 14|41 72|Along first, then up.
Which corner of the square gives the reference?|Bottom left|Top right|The middle|Read the lines that meet there.
A church is in 52 18. The next square east is...|53 18|52 19|51 18|Going east makes the first number bigger.
A pond is in 40 10. The next square north is...|40 11|41 10|40 09|Going north makes the second number bigger.
How wide is a square on most Ordnance Survey maps?|1 km|1 m|100 km|You can use it to guess distance.`),
w3('Ordnance Survey symbols','Ordnance Survey makes the maps of Great Britain.','key',`
is blue on an Ordnance Survey map|a river, a lake, a motorway|Water and motorways are blue.
is brown or orange on an Ordnance Survey map|a contour line, the number for the height of a hill|It tells you about the shape of the land.`,`
Ordnance Survey = the makers of maps of Great Britain
contour line = a line that joins places of the same height
scale = how the map size matches the real size
key = a list of what symbols mean`,`
Contour lines that are close together mean...|a steep slope|flat land|a lake|The height changes fast.
Contour lines that are far apart mean...|a gentle slope|a cliff|a road|The height changes slowly.
On a map 1 cm is 1 km. Two villages are 4 cm apart. How far is it?|4 km|40 km|1 km|4 × 1 km = 4 km
What do the letters PH mean on an Ordnance Survey map?|Public house (a pub)|Post hut|Phone only|Short letters save space.
What does a small green or red dashed line show on a walking map?|A footpath|A wall of ice|A river|People may walk along it.`),
w3('Regions and counties','England is divided into regions, and regions have counties.','castle',`
is a county in England|Kent, Norfolk, Cornwall, Devon, Cumbria|It has its own area with towns and villages.
is a city in England|Leeds, Birmingham, Bristol, Sheffield|It is a large settlement, not a county.`,`
county = a part of a country such as Kent or Devon
region = a large area of a country
border = the line between two places
council = the people who run local services`,`
Which county is in the south-west corner of England?|Cornwall|Kent|Norfolk|It has a long coast.
Which county is called the Garden of England?|Kent|Cumbria|Durham|It grows a lot of fruit and hops.
In which county is the Lake District?|Cumbria|Essex|Dorset|It is in the north-west of England.
In which country is the area of Gwynedd?|Wales|Scotland|England|It is in the north-west of Wales.
In which UK country is County Antrim?|Northern Ireland|Wales|Scotland|The Giant’s Causeway is there.`),
w3('Cities of the UK','Find them on a map and say why they grew.','cityscape',`
is a city in England|Liverpool, Newcastle, York, Bristol|You can find it on a map of England.
is a city in Scotland|Glasgow, Aberdeen, Dundee, Inverness|You can find it on a map of Scotland.
is a city in Wales|Swansea, Newport, St Davids|You can find it on a map of Wales.`,null,`
Which city is on the River Mersey?|Liverpool|York|Cardiff|It was a great port, and the Beatles came from there.
Which city is on the River Clyde?|Glasgow|Bristol|Belfast|Many ships were built there.
Which is the largest city in the UK?|London|Leeds|Belfast|About 9 million people live there.
Which is the second largest city in England?|Birmingham|York|Truro|It is in the West Midlands.
Why did many cities grow by rivers?|For water, trade and transport|For fish and chips|For skiing|Boats carried goods before there were trains.`),
w3('Hills and mountains of the UK','The highest land is in Scotland, Wales and northern England.','mountain',`
is a mountain|Ben Nevis, Scafell Pike, Snowdon, Slieve Donard|It is the highest in its UK country.
is a range of hills or mountains|the Pennines, the Cairngorms, the Chilterns, the Cotswolds|It is a long group, not just one.`,`
upland = high land
lowland = low, flat land
summit = the very top
national park = a protected area of beautiful land`,`
What is the highest mountain in England?|Scafell Pike|Ben Nevis|Snowdon|It is 978 m high, in the Lake District.
What is the highest mountain in Wales?|Snowdon (Yr Wyddfa)|Slieve Donard|Scafell Pike|It is 1,085 m high.
Which hills are called the backbone of England?|The Pennines|The Chilterns|The Alps|They run down the middle of the north.
Ben Nevis is 1,345 m and Snowdon is 1,085 m. How much higher is Ben Nevis?|260 m|160 m|2,430 m|1,345 − 1,085 = 260`),
w3('Rivers of the UK','The Severn, Thames, Trent and Tay are some of the longest.','canoe',`
is a river in the UK|the Severn, the Trent, the Tay, the Mersey|You can find it on a map of the UK.
is a river in another country|the Nile, the Danube, the Amazon, the Ganges|It is far from here.`,`
source = where a river begins
mouth = where a river meets the sea
tributary = a small river that joins a bigger one
estuary = the wide part of a river near the sea
meander = a bend in a river`,`
Which is the longest river in the UK?|The Severn|The Thames|The Tay|It starts in Wales and is about 354 km long.
Which river flows through London?|The Thames|The Trent|The Tyne|It starts in the Cotswolds.
Which river flows through Newcastle?|The Tyne|The Severn|The Thames|It has seven bridges in the city.
Which is the longest river in Scotland?|The Tay|The Clyde|The Mersey|It is about 193 km long.`),
w3('Coasts','Waves wear the coast away in some places and build it up in others.','beach-with-umbrella',`
is made when the sea wears rock away|a cave, an arch, a stack, a cliff|Waves crash on rock again and again.
is made when the sea drops sand or stones|a beach, a spit, a sand bar|Waves carry bits and leave them.`,`
erosion = when rock and soil are worn away
deposition = when sand and stones are dropped
stack = a tall rock left standing in the sea
sea defence = something that protects the coast`,`
Which comes first?|Cave|Arch|Stack|Cave, then arch, then the roof falls and leaves a stack.
What is Durdle Door in Dorset?|A natural arch|A castle gate|A pier|The sea made a hole through the rock.
Why do some homes near cliffs have to be left?|The cliff is wearing away|There are too many gulls|It is too sunny|Some cliffs lose more than a metre a year.
What can people build to protect a beach?|A sea wall or wooden fences called groynes|A road|A tall house|They slow the waves or hold the sand.`),
w3('Settlements','People choose where to live for a reason.','hut',`
is a good reason to settle somewhere|fresh water, flat land to farm, wood to build with, a hill that is easy to defend|It helps people live there.
is a poor reason to settle somewhere|land that floods each year, no water, very steep rock|It makes life hard.`,`
settlement = a place where people live
hamlet = a tiny settlement with a few homes
village = a small settlement with a few shops or none
city = a very large settlement`,`
Which order goes from small to big?|Hamlet, village, town, city|City, town, village, hamlet|Village, hamlet, city, town|A hamlet has only a few homes.
A place name that ends in -ford was near...|a river crossing|a castle|a church|Oxford was where oxen crossed the river.
A place name that ends in -mouth is near...|the end of a river|a cave|a hill|Plymouth is where the River Plym meets the sea.
A place name that ends in -port is near...|a harbour|a farm|a wood|Boats can stop there.`),
w3('How land is used','Land is used for homes, farms, shops, work and play.','tractor',`
is land used for play|a park, a football pitch, a golf course|People relax there.
is land used for work|a factory, an office block, a warehouse|People make, sell or store things there.
is land used for farming|a wheat field, an orchard, a cow pasture|Food is grown there.`,`
land use = what the land is for
residential = land used for homes
industrial = land used for factories
agriculture = another word for farming`,`
Where are the tallest buildings in most cities?|In the centre|On the farms|At the edge|Land in the centre costs a lot, so people build up.
Which colour would you pick for parks on a land use map?|Green|Grey|Blue|Choose colours that make sense, and add a key.
An old map shows fields. A new map shows houses. What happened?|The town grew|The map is wrong|The houses moved|Compare maps to see change.`),
w3('Trade and Fairtrade','Goods move round the world by ship, plane, train and lorry.','ship',`
is grown in the UK|wheat, potatoes, strawberries, carrots|Our weather suits it.
is brought to the UK from hot countries|bananas, cocoa beans, coffee, mangoes|It needs a hot climate.`,`
import = goods brought into a country
export = goods sent to another country
Fairtrade = a mark that shows farmers got a fair price
raw material = something used to make other things`,`
Where does most cocoa come from?|West Africa|Scotland|Antarctica|Ivory Coast and Ghana grow the most.
Why are goods put in containers?|They are easy to stack and move|They look nice|They float better alone|A crane lifts them from ship to lorry.
Which is the right order for chocolate?|Farm, ship, factory, shop|Shop, farm, ship, factory|Factory, farm, shop, ship|The beans grow first.
Which one is the raw material for a wool jumper?|Fleece from a sheep|Cotton|Plastic bottles|It is spun into yarn.`),
w3('Energy and where it comes from','Some energy will run out. Some comes back again and again.','light-bulb',`
is a renewable kind of energy|wind, sunshine, waves, moving water|It will not run out.
is a fossil fuel|coal, oil, natural gas|It took millions of years to form and will run out.`,`
renewable = will not run out
fossil fuel = coal, oil or gas from under the ground
solar panel = a flat sheet that makes electricity from sunlight
wind farm = a group of turbines that make electricity`,`
Why are many UK wind farms out at sea?|It is windier there|Fish need power|It is warmer|The North Sea has strong winds.
What do fossil fuels give off when they burn?|Gases that warm the Earth|Clean water|Snow|Carbon dioxide traps heat.
How can you save energy at home?|Turn off lights you do not need|Leave the fridge open|Heat the garden|Small changes help.`),
w3('Local fieldwork','Ask a question, collect facts, show them and say what you found.','clipboard',`
is a good fieldwork question|which shop gets the most visitors, how busy is our road, where is there litter|You can go out and find the answer.
cannot be answered by fieldwork here|what is the capital of Peru, how deep is the Pacific, how old is the Moon|You need a book or website for this.`,`
data = facts and numbers you collect
survey = asking people or counting things
sketch map = a quick map drawn by hand
risk = something that could go wrong`,`
8 people like the park, 15 do not. How many were asked?|23|7|15|8 + 15 = 23
How can you show the number of cars each hour?|A bar chart|A poem|A song|Bars are easy to compare.
Why count at the same time each day?|To make it fair|It is more fun|Cars stop|Then the only change is the day.
What do you do last?|Say what you found out|Ask the question|Collect facts|The conclusion comes at the end.`),
b3('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
w3('Lines round the Earth','Latitude lines go round. Longitude lines go from pole to pole.','globe-showing-americas',`
is a line of latitude|the Equator, the Tropic of Cancer, the Arctic Circle, the Tropic of Capricorn|It goes round the Earth from side to side.
is a line of longitude|the Prime Meridian, the Greenwich Meridian|It goes from pole to pole.`,`
latitude = how far north or south a place is
longitude = how far east or west a place is
Equator = the line at 0° latitude
Prime Meridian = the line at 0° longitude`,`
Through which part of London does the Prime Meridian go?|Greenwich|Wembley|Heathrow|You can stand on the line there.
What does the Equator split the Earth into?|Northern and southern halves|Hot and cold|Land and sea|Each half is called a hemisphere.
What is the latitude of the North Pole?|90° north|0°|45° south|It is as far north as you can go.
Which number line runs from side to side on a map?|Latitude|Longitude|Neither|Lat is flat.`),
w3('Hemispheres and tropics','The Equator makes two halves: north and south.','globe-showing-asia-australia',`
is all in the Northern Hemisphere|the UK, Canada, Japan, France|It is north of the Equator.
is all in the Southern Hemisphere|Australia, New Zealand, South Africa, Argentina|It is south of the Equator.
is crossed by the Equator|Kenya, Brazil, Ecuador|It is partly in each half.`,`
hemisphere = half of the Earth
tropics = the hot area each side of the Equator
Tropic of Cancer = the tropic north of the Equator
Tropic of Capricorn = the tropic south of the Equator`,`
It is July. Which season is it in Australia?|Winter|Summer|Spring|Seasons are opposite in the two halves.
Why do we have seasons?|The Earth is tilted|The Sun goes out|The Moon is cold|Each half leans to the Sun for part of the year.
What does Ecuador mean in Spanish?|Equator|Mountain|River|The line runs through the country.`),
w3('Day, night and time zones','The Earth turns once in 24 hours.','alarm-clock',null,`
time zone = an area where all the clocks show the same time
axis = the line the Earth turns round
rotate = turn round
GMT = the time at Greenwich in London`,`
How long does the Earth take to turn once?|24 hours|1 hour|1 year|That is one day.
Why is it night in one place and day in another?|Only half the Earth faces the Sun|The Sun goes out|Clouds hide it|The other half is dark.
How long does the Earth take to go round the Sun?|About 365 days|24 hours|A month|That is one year.
It is noon in London. In New York it is...|earlier, about 7 am|later, about 5 pm|the same|The Sun reaches New York 5 hours later.
Which way does the Earth turn?|Towards the east|Towards the north|It does not turn|So the Sun seems to rise in the east.
It is 9 am in London and India is 5 and a half hours ahead. What time is it in India?|2.30 pm|3.30 am|9 am|9 am + 5 hours = 2 pm, then add 30 minutes.
What do people feel when they fly across many time zones?|Jet lag|Hiccups|Frostbite|The body clock is still on the old time.`),
w3('Climate zones','Polar, temperate, dry, tropical.','thermometer',`
has a polar climate|Antarctica, the far north of Greenland|It is freezing nearly all year.
has a temperate climate|the UK, France, New Zealand|It is not too hot and not too cold.
has a dry desert climate|the Sahara, the Atacama, the Gobi|There is very little rain.
has a hot wet climate|the Amazon, the Congo, Borneo|It is hot and it rains on most days.`,`
climate = the usual weather over many years
weather = what it is like outside today
temperate = mild, with four seasons
tropical = hot and close to the Equator`,`
What is the difference between weather and climate?|Weather is now, climate is over many years|They are the same|Climate is only rain|Climate is what you expect. Weather is what you get.
What happens to temperature as you go away from the Equator?|It gets colder|It gets hotter|It stays the same|The Sun’s rays spread out more near the poles.
Which place is the driest?|The Atacama Desert|London|The Amazon|Some parts get almost no rain for years.`),
w3('Biomes','A biome is a large area with its own climate, plants and animals.','palm-tree',`
lives in a rainforest|an orang-utan, a toucan, a sloth|It lives among tall trees where it is hot and wet.
lives in the savanna|a giraffe, a zebra, a wildebeest|It eats plants on hot grassy land.
lives in the tundra|a reindeer, a musk ox, an Arctic hare|It has thick fur for the cold.`,`
biome = a large area with its own plants and animals
savanna = hot grassland with a few trees
tundra = very cold land where trees cannot grow
deciduous forest = trees that lose their leaves in winter`,`
Which biome covered most of the UK long ago?|Deciduous forest|Desert|Tundra with penguins|Oak, ash and lime trees grew here.
Why do cacti have thick stems?|To store water|To keep warm|To scare birds|Rain is rare in the desert.
Why do few trees grow in the tundra?|The ground is frozen|Too many people|It is too bright|Roots cannot go down.
Which biome has the most kinds of living things?|Rainforest|Tundra|Desert|It is warm and wet all year.`),
w3('Countries of Europe','There are more than 40 countries in Europe.','globe-showing-europe-africa',`
is a country in Europe|Poland, Greece, Sweden, Portugal, Austria|It is on the same continent as the UK.
is a country outside Europe|Mexico, Japan, Kenya, Brazil, India|It is on another continent.`,null,`
Which country is shaped like a boot?|Italy|Spain|Norway|It seems to kick the island of Sicily.
Which country is north of Germany?|Denmark|Italy|Spain|Its capital is Copenhagen.
Which two countries are next to each other?|Spain and Portugal|Greece and Norway|Italy and Sweden|They are in the south-west of Europe.
Which country is famous for windmills and canals?|The Netherlands|Greece|Iceland|Much of its land is lower than the sea.
Which is the smallest country in the world?|Vatican City|Malta|Wales|It is inside the city of Rome.
Which big country is partly in Europe and partly in Asia?|Russia|France|Ireland|The Ural Mountains divide it.`),
w3('Capitals of Europe','Match each country to its capital.','classical-building',null,null,`
What is the capital of France?|Paris|Lyon|Rome|It is on the River Seine.
What is the capital of Spain?|Madrid|Barcelona|Lisbon|It is right in the middle of Spain.
What is the capital of Portugal?|Lisbon|Madrid|Porto|It is on the Atlantic coast.
What is the capital of Italy?|Rome|Milan|Athens|The Romans ruled from there.
What is the capital of Germany?|Berlin|Munich|Vienna|A wall once divided the city.
What is the capital of Greece?|Athens|Rome|Sofia|The Parthenon stands on a hill there.
What is the capital of Poland?|Warsaw|Prague|Berlin|It is on the River Vistula.
What is the capital of Austria?|Vienna|Berlin|Bern|Mozart lived and worked there.
What is the capital of Norway?|Oslo|Stockholm|Helsinki|It is at the end of a long fjord.
What is the capital of Sweden?|Stockholm|Oslo|Copenhagen|It is built on 14 islands.
What is the capital of Denmark?|Copenhagen|Oslo|Brussels|It has a statue of the Little Mermaid.
What is the capital of Belgium?|Brussels|Paris|Amsterdam|It is famous for chocolate and waffles.
What is the capital of the Netherlands?|Amsterdam|Brussels|Copenhagen|It has many canals and bicycles.
What is the capital of the Republic of Ireland?|Dublin|Belfast|Cork|It is on the River Liffey.
What is the capital of Switzerland?|Bern|Zurich|Vienna|Zurich is bigger, but it is not the capital.`),
w3('Mountains and rivers of Europe','The Alps are the highest mountains in western Europe.','snowflake',`
is a mountain range in Europe|the Alps, the Pyrenees, the Carpathians|It is a long line of mountains.
is a river in Europe|the Danube, the Rhine, the Seine, the Volga|Water flows along it to the sea.`,null,`
Which mountains are between France and Spain?|The Pyrenees|The Alps|The Pennines|The tiny country of Andorra is there.
Which is the longest river in Europe?|The Volga|The Thames|The Seine|It is in Russia.
Which river flows through Paris?|The Seine|The Rhine|The Danube|The Eiffel Tower is next to it.
Which river flows through ten countries?|The Danube|The Thames|The Volga|It goes from Germany to the Black Sea.
Which mountain in the Alps is over 4,800 m?|Mont Blanc|Ben Nevis|Etna|Its name means white mountain.
Which sea is south of Europe?|The Mediterranean|The North Sea|The Baltic|Spain, Italy and Greece are on its coast.
What do people do for fun in the Alps in winter?|Ski|Surf|Sunbathe on sand|There is deep snow.`),
w3('A region of Europe: the Mediterranean','It has hot dry summers and mild wet winters.','lemon',`
grows well by the Mediterranean|olives, lemons, grapes, oranges|It likes hot dry summers.
is a common food crop in cool wet Scotland|oats, raspberries, potatoes|It likes a cooler climate.`,`
tourism = people visiting places for fun
olive = a small fruit that is pressed for oil
peninsula = land with sea on three sides
irrigation = bringing water to crops`,`
Why do many tourists go there in summer?|It is hot and sunny|It snows|It is always dark|There are long beaches and warm seas.
Why do shops in some hot towns close after lunch?|It is the hottest part of the day|There is no food|The sea comes in|People rest and open again later.
How do tourists help a place?|They spend money and give people work|They bring rain|They grow olives|Hotels and cafés need workers.
How can too many tourists harm a place?|More litter, traffic and use of water|More trees|Colder seas|Visitors must take care.`),
w3('Comparing two places','Compare a place in the UK with a place in Europe.','luggage',`
is a physical thing to compare|mountains, rivers, rainfall, the coast|Nature made it.
is a human thing to compare|jobs, homes, transport, food in the shops|People made it or do it.`,`
similarity = something that is the same
difference = something that is not the same
population = how many people live in a place
tradition = something people have done for a long time`,`
Town A gets 60 cm of rain a year. Town B gets 180 cm. How much more does B get?|120 cm|240 cm|60 cm|180 − 60 = 120
Naples is warmer than Leeds in July. Why?|It is further south|It is bigger|It is by a volcano|It is closer to the Equator.
What is the fairest way to compare rain?|Use the same months for both|Use one day in one place|Ask a friend|Then you compare like with like.
Which chart shows rain and temperature for a place?|A climate graph|A tally of cars|A family tree|Bars show rain and a line shows temperature.`),
w3('Maps on a screen','Digital maps can zoom, turn and find a route.','laptop',`
is something only a digital map can do|zoom in, show live traffic, speak the directions|It uses a computer and signals.
is true of a paper map|it needs no battery, you can fold it up, it works with no signal|It is always ready.`,`
GPS = finding where you are with signals from satellites
satellite = a machine that goes round the Earth
zoom in = make a small area look bigger
layer = one kind of information on a digital map`,`
What can a satellite photo show?|How a place looks from space|What people think|What will happen tomorrow for sure|You can compare photos from different years.
You zoom out. What do you see?|A bigger area with less detail|A smaller area|Nothing|Zoom in for detail and out for the whole.
Why take a paper map on a mountain?|A phone may run out of power|It is warmer|It is louder|Being safe means having a spare plan.`),
b3('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
w3('The water cycle','Water goes round and round: up, along, down and back.','cloud-with-rain',null,`
evaporation = when liquid water turns into a gas
condensation = when gas cools and turns into drops
precipitation = rain, snow, sleet or hail
collection = when water gathers in rivers, lakes and seas`,`
What makes water evaporate?|Heat from the Sun|The Moon|Fish|Warm water turns into a gas and rises.
Which comes just after evaporation?|Condensation|Collection|Precipitation|The gas cools and makes clouds.
What are clouds made of?|Tiny drops of water|Cotton|Smoke|They join up and get heavy.
Is there new water on Earth each day?|No, the same water goes round|Yes, lots|Only on Mondays|You may drink water that a dinosaur drank.
Where does most rain in the UK fall?|On the western hills|In London|On the east coast|Wet winds come from the Atlantic and rise over hills.
Why does the sea stay salty?|Salt is left behind when water evaporates|Fish make it|People add it|Only the water rises.
Which one is condensation at home?|Drops on a cold window|An empty bath|A boiling pan with the lid off|Warm damp air meets cold glass.`),
w3('Journey of a river','Upper, middle and lower course.','water-wave',`
is in the upper course of a river|a steep valley, a waterfall, fast shallow water|It is in the hills near the source.
is in the lower course of a river|an estuary, a wide flat valley, a delta|It is near the sea.`,`
upper course = the part near the source
lower course = the part near the mouth
flood plain = flat land by a river that can flood
delta = land made from mud at a river mouth
meander = a bend in a river`,`
What does a fast river do to rock?|Wears it away|Makes it grow|Paints it|This is called erosion.
Why is the inside of a bend shallow?|Slow water drops sand there|Boats park there|Fish dig it|Fast water cuts the outside.
Why do farmers use flood plains?|The soil is rich|It is steep|It is dry all year|Floods leave good mud behind.
What can stop a town from flooding?|Banks and barriers|More roads|Longer bridges|The Thames Barrier protects London.`),
w3('Great rivers of the world','The Nile and the Amazon are the longest.','globe-showing-americas',null,null,`
In which continent is the Nile?|Africa|Asia|Europe|It flows north to the Mediterranean Sea.
In which continent is the Amazon?|South America|Africa|Asia|It carries more water than any other river.
In which country is most of the Mississippi?|The United States|India|China|It flows south to the Gulf of Mexico.
In which country is the Yangtze?|China|Egypt|Brazil|It is the longest river in Asia.
Which river is holy to many Hindus?|The Ganges|The Thames|The Nile|It flows through northern India.
Which river goes through the Grand Canyon?|The Colorado|The Amazon|The Rhine|It cut the canyon over millions of years.
Which great waterfall is on the Zambezi River?|Victoria Falls|Niagara Falls|High Force|Its local name means the smoke that thunders.
Into which sea does the Nile flow?|The Mediterranean|The Red Sea|The North Sea|It ends in a delta in Egypt.
Which big city is on the Nile?|Cairo|London|Paris|It is the capital of Egypt.
Which fish with sharp teeth lives in the Amazon?|The piranha|The cod|The herring|Most of them are not a danger to people.
Which river flows through Germany and the Netherlands?|The Rhine|The Nile|The Congo|Barges carry goods along it.
Which river is the deepest in the world?|The Congo|The Thames|The Severn|Parts of it are more than 200 m deep.
What do dams do?|Hold back water and can make electricity|Make rain|Stop fish smelling|A lake called a reservoir forms behind the dam.
Which is a problem for many big rivers?|Pollution|Too much gold|Too many whales|Waste harms fish and people.`),
w3('Mountains of the world','Many great mountain ranges are where plates push together.','mountain',`
is a mountain range|the Himalayas, the Andes, the Rockies, the Alps|It is a long chain of mountains.
is a single mountain|Everest, Kilimanjaro, K2, Mont Blanc|It is one peak.`,`
altitude = how high a place is above the sea
fold mountain = a mountain made when rocks are pushed up
avalanche = snow sliding fast down a mountain
summit = the very top of a mountain`,`
How high is Everest?|8,849 m|1,345 m|100,000 m|That is more than 6 times as high as Ben Nevis.
Which is the longest range on land?|The Andes|The Alps|The Pennines|It runs down the west of South America.
In which continent are the Himalayas?|Asia|Europe|Africa|Nepal, India, Bhutan, China and Pakistan share them.
Why do climbers use bottled oxygen on Everest?|The air is thin|It is dark|They are thirsty|There is less oxygen high up.
Who first reached the top of Everest in 1953?|Edmund Hillary and Tenzing Norgay|Neil Armstrong|Amy Johnson|One was from New Zealand and one was a Sherpa from Nepal.`),
w3('Volcanoes','Hot melted rock comes up through a gap in the Earth’s crust.','volcano',`
is a volcano|Vesuvius, Etna, Mount Fuji, Kilauea|It can erupt or has erupted.
is a mountain that is not a volcano|Everest, the Matterhorn, Mont Blanc|It will not erupt.`,`
magma = melted rock under the ground
lava = melted rock that has come out
crater = the bowl at the top of a volcano
vent = the hole that magma comes through
dormant = sleeping, but may erupt again
extinct = will not erupt again`,`
Which volcano buried Pompeii?|Vesuvius|Fuji|Etna|It happened in AD 79.
Why do people live near volcanoes?|The soil is good for farming|It is quiet|It is cold|Ash makes rich soil over time.
Which city is built on an extinct volcano?|Edinburgh|London|Cardiff|Its castle stands on the old rock.
What is the Ring of Fire?|A line of volcanoes round the Pacific|A circus trick|A hot road|Three quarters of the world’s volcanoes are there.`),
w3('Earthquakes','The Earth’s crust is in huge pieces called plates.','house',`
is good to do in an earthquake|drop to the floor, hide under a strong table, hold on|It protects you from things that fall.
is not safe in an earthquake|stand by a window, use a lift, run down the stairs|You could be hurt.`,`
plate = a huge piece of the Earth’s crust
crust = the hard outside layer of the Earth
epicentre = the place right above where an earthquake starts
tsunami = a giant wave made by an earthquake under the sea`,`
What causes most earthquakes?|Plates that move and slip|Loud music|Heavy rain|They stick, then jerk.
What measures earthquakes?|A seismometer|A thermometer|A ruler|It draws a line that shakes.
Which country has many strong earthquakes?|Japan|The UK|Poland|Four plates meet near there.
How can buildings be made safer?|With frames that can bend|With thinner walls|With more glass|A building that sways is less likely to fall.
Does the UK have earthquakes?|Yes, but most are too small to feel|No, never|Every day a huge one|The UK is far from the edge of a plate.`),
w3('Layers of the Earth','Crust, mantle, outer core, inner core.','globe-showing-europe-africa',null,`
crust = the thin outside layer we live on
mantle = the thick hot layer under the crust
outer core = the layer of liquid metal
inner core = the solid ball in the middle`,`
Which layer is the thinnest?|The crust|The mantle|The outer core|If the Earth were an apple, the crust would be its skin.
Which layer is the hottest?|The inner core|The crust|The mantle|It is about as hot as the surface of the Sun.
Which layer is the thickest?|The mantle|The crust|The inner core|It is nearly 2,900 km thick.
What is the core made of?|Mostly iron|Water|Wood|It makes the Earth act like a magnet.
Has anyone gone to the centre of the Earth?|No, it is too hot and deep|Yes, in 1969|Yes, by train|The deepest hole is about 12 km.
Which is the right order from the outside?|Crust, mantle, core|Core, crust, mantle|Mantle, core, crust|Think of a peach: skin, flesh, stone.
Is the crust one solid piece?|No, it is in plates|Yes|Only under the sea|The plates fit like a jigsaw.`),
w3('Rainforest study: the Amazon','It is the biggest rainforest in the world.','sloth',`
is a layer of the rainforest|the forest floor, the understorey, the canopy, the emergent layer|From the ground up to the tallest trees.
is an animal of the Amazon|a jaguar, a sloth, a macaw, a poison dart frog|It lives in the forest.`,`
canopy = the thick roof of leaves
emergent = the tallest trees above the rest
deforestation = cutting down forests
indigenous = the first people of a place`,`
In which country is most of the Amazon?|Brazil|Peru|Spain|It is in nine countries or lands in all.
Why is the Amazon being cut down?|For cattle, crops and wood|To find penguins|To make it rain|People earn money, but homes for animals are lost.
Why does the forest matter to the whole world?|It stores carbon and holds many species|It is always cold|It has the longest road|Plants take in carbon dioxide.
What can we do to help?|Choose paper and wood with a forest-safe label|Buy more plastic|Use more paper|Look for the tree mark of the FSC.`),
w3('Life in a hot desert','Days are hot, nights are cold and rain is rare.','camel',`
helps people live in a desert|loose clothes that cover the skin, an oasis, deep wells, thick mud walls|It gives water or keeps out the heat.
helps an animal live in a desert|big ears that lose heat, a hump of fat, coming out at night|It suits its body or habits to the heat.`,`
oasis = a place in a desert with water
dune = a hill of sand made by wind
nomad = a person who moves from place to place
arid = very dry`,`
Which is the largest hot desert?|The Sahara|The Gobi|The Atacama|It is nearly as big as the United States.
Why are nights cold in the desert?|There are no clouds to keep the heat in|The Moon is icy|Sand is wet|Heat escapes into the clear sky.
What is most of the Sahara covered in?|Rock and stones|Sand dunes|Grass|Only about a quarter is sand.
What is happening at the edge of some deserts?|Farmland is turning into desert|Forests are growing by magic|It is snowing|Less rain and too much farming dry out the soil.`),
w3('People and nature','People change places, for better and for worse.','recycling-symbol',`
helps nature|planting hedges, cleaning rivers, making a nature reserve, using less plastic|Plants and animals get a better home.
harms nature|oil spills, fly-tipping, too much fishing, cutting down old woods|Living things lose their homes or food.`,`
conservation = looking after nature
climate change = the Earth’s weather patterns changing
carbon footprint = how much carbon dioxide a person causes
sustainable = can go on without using everything up`,`
What is making the Earth warmer?|Burning coal, oil and gas|Too many trees|The Moon|The gases trap heat like a blanket.
What happens when ice on land melts?|The sea gets higher|The sea gets lower|Nothing|More water runs into the sea.
What is one good thing about bringing back beavers?|Their dams slow floods|They catch cars|They eat litter|Water is held back in ponds upstream.`),
w3('Cities of the world','More than half of all people now live in towns and cities.','cityscape',`
is a city in Asia|Tokyo, Delhi, Mumbai, Shanghai|It is one of the largest cities in the world.
is a city in Africa|Cairo, Lagos, Nairobi, Kinshasa|It has many millions of people.
is a city in the Americas|New York, Mexico City, Lima, Toronto|It is in North or South America.`,`
population = how many people live in a place
megacity = a city with more than 10 million people
suburb = an area of homes at the edge of a city
migrate = move to live in another place`,`
Why do many people move to cities?|For work, schools and hospitals|For quiet|For more farmland|There are more jobs there.
What is a common problem in huge cities?|Traffic and dirty air|Too many sheep|Not enough people|Many cars in one place make smoke.
What helps people get round a big city?|Underground trains|Tractors|Canoes in every street|They do not get stuck in traffic.`),
w3('My geography project','Choose a place. Find out where it is, what it is like and how it is changing.','books',`
is a good source for a project|an atlas, a photo from this year, a talk with someone who lives there, a weather record|You can trust it and check it.
is a poor source for a project|a guess, a cartoon about aliens, a rumour|You cannot check it.`,`
source = where you got your facts
caption = words under a picture
conclusion = what you found out
presentation = showing your work to others`,`
What should a good project start with?|A question|The last page|A joke|The question tells you what to look for.
Which one gives a place just by numbers?|Latitude and longitude|A photo|A caption|For example 51° north, 0° is London.
Which pair shows change best?|Two maps from 1950 and today|Two copies of one map|One photo|Look for what is new and what has gone.
How should you use facts from a book?|Write them in your own words|Copy every word|Change the numbers|Say where you found them too.`),
b3('The whole year look back',1,38,'trophy','This is everything you learned in Year 3. Well done for getting here!')
];
COURSE[3].geography.days=1;
}
