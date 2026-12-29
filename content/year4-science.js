/* YEAR 4 SCIENCE (ages 8 to 9), A WHOLE SCHOOL YEAR. 39 weeks, five lessons in every week.
   Units: digestion and teeth, food chains, groups of living things, states of matter, sound, electricity.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk,back}=KIT.weeks('science',4);
COURSE[4].science=[
/* ---- autumn term: food and living things ---- */
wk('Asking and testing','Change one thing, measure one thing, keep the rest the same.','test-tube',`
is a question you can test|does warm water melt ice faster, which paper soaks up most, does a longer string sound lower|You can measure the answer.
is a question you cannot test|which song is the best, is blue nicer than red, are dragons kind|It is about what people like or imagine.`,`
prediction = what you think will happen
fair test = only one thing is changed
conclusion = what the results tell you
data = facts and numbers you collect
variable = a thing you can change or measure`,`
You test which cup keeps tea hot. What do you change?|The cup|The amount of tea|The room|Keep all the other things the same.
You test which cup keeps tea hot. What do you measure?|Temperature|Colour|Sound|Use a thermometer.
Why do we repeat a test?|To check the result|To make a mess|To change the answer|If it happens again, we can trust it more.
What tool measures time?|A stopwatch|A ruler|A magnet|Press start, then stop.
Your result is not what you predicted. What do you do?|Record it honestly|Change it|Throw it away|A surprise can teach you something.`),
wk('Your teeth','Each kind of tooth has its own job.','tooth',`
is good for your teeth|milk, water, cheese, crunchy carrots|It does not feed the germs that make acid.
is bad for your teeth|fizzy drinks, toffee, boiled sweets, sugary cereal|Germs turn the sugar into acid.`,`
incisors = flat sharp teeth at the front that cut
canines = pointed teeth that rip and tear
molars = big wide teeth at the back that grind
premolars = teeth that crush, just in front of the molars
enamel = the hard white outside of a tooth
plaque = a sticky layer of germs on teeth`,`
How many teeth are in a full set of milk teeth?|20|32|10|You lose them from about age 6.
How many teeth do most adults have?|32|20|50|This counts 4 wisdom teeth.
Which teeth do you use to bite an apple?|Incisors|Molars|Premolars|They are at the front.
Which teeth do you use to chew bread?|Molars|Incisors|Canines|They are wide and bumpy.
How long should you brush for?|2 minutes|10 seconds|20 minutes|Brush twice a day.`),
wk('Animal teeth','Look at the teeth to guess the food.','lion',`
is a carnivore|a lion, a shark, a crocodile, an eagle|It eats other animals.
is a herbivore|a cow, a rabbit, a horse, a giraffe|It eats plants.
is an omnivore|a human, a pig, a badger, a brown bear|It eats plants and animals.`,`
carnivore = eats other animals
herbivore = eats only plants
omnivore = eats plants and animals
skull = the bones of the head`,`
A skull has long pointed canines. What did the animal eat?|Meat|Grass|Seeds|They grip and tear meat.
A skull has wide flat molars and no canines. What did it eat?|Plants|Meat|Fish|They grind tough grass.
Why do a rabbit’s front teeth keep growing?|Gnawing wears them down|To look nice|To swim|They are used all day long.
What does a snake do with its food?|Swallows it whole|Chews it|Cuts it with a knife|Its teeth hold on, but do not chew.`),
wk('The mouth and stomach','Digestion breaks food into tiny bits your body can use.','hamburger',`
happens in the mouth|teeth chew food, saliva makes food wet, the tongue makes a ball of food|It is the first step.
happens in the stomach|acid mixes with food, muscles churn the food, food turns into a thick soup|It takes a few hours.`,`
digestion = breaking food down so the body can use it
saliva = the spit in your mouth
oesophagus = the tube from the mouth to the stomach
stomach = a stretchy bag with acid in it
acid = a strong liquid that breaks food down`,`
What does saliva do?|Makes food soft and starts to break it down|Makes it cold|Cleans your nose|It has helpful chemicals called enzymes.
How does food move down the oesophagus?|Muscles squeeze it along|It just falls|You blow it|That is why you can swallow upside down.
Your tummy rumbles. What is happening?|Muscles are moving air and food along|It is asleep|It is full of bees|It is louder when it is empty.
What comes straight after the mouth?|The oesophagus|The large intestine|The heart|It is also called the food pipe.`),
wk('The intestines','The small one takes in goodness. The large one takes back water.','potable-water',`
happens in the small intestine|nutrients pass into the blood, food is broken into the tiniest bits, juices from the pancreas mix in|It is the longest part.
happens in the large intestine|water is taken back, waste gets drier, helpful bacteria live here|It comes after the small intestine.`,`
small intestine = the long thin tube where nutrients go into the blood
large intestine = the wide tube where water is taken back
nutrients = the useful parts of food
rectum = where waste waits before it leaves
blood = carries nutrients round the body`,`
How long is an adult’s small intestine?|About 6 metres|About 6 centimetres|About 60 metres|It is all folded up.
Why is it called small if it is so long?|It is thin|It is for children|It is a joke|The large one is wider but shorter.
Where do nutrients go after the small intestine?|Into the blood|Into the lungs|Out of the ears|Blood takes them all round you.
What is left at the end?|Waste|Blood|Air only|It leaves the body when you go to the toilet.
What helps food move along well?|Fibre and water|Sweets|Salt|Fibre is in fruit, beans and brown bread.`),
wk('The food journey','Mouth, oesophagus, stomach, small intestine, large intestine, rectum.','world-map',null,`
mouth = the start, where food is chewed
oesophagus = the food pipe
stomach = where acid mixes with the food
small intestine = where goodness goes into the blood
large intestine = where water is taken back
rectum = the last stop`,`
What is the right order?|Mouth, stomach, small intestine|Stomach, mouth, rectum|Large intestine, mouth, stomach|Follow the food from top to bottom.
What comes after the stomach?|The small intestine|The mouth|The rectum|Then comes the large intestine.
What comes just before the rectum?|The large intestine|The stomach|The mouth|Water is taken back there.
How long does the whole journey take?|About 1 to 3 days|1 minute|1 year|It depends on what you eat.
In a model, tights are squeezed to push food along. What are they?|The intestine|The teeth|The tongue|The tights are a long, soft tube.
In a model, orange juice is added to crackers in a bag. What is the juice?|Stomach acid|Blood|Saliva only|The bag is the stomach.`),
wk('Food chains','The arrow points to the animal that does the eating.','hatching-chick',`
is a producer|grass, seaweed, an oak tree, a dandelion|It makes its own food with sunlight.
is a consumer|a fox, a snail, a heron, a mouse|It must eat other living things.`,`
producer = a plant that makes its own food
consumer = a living thing that eats others
predator = an animal that hunts
prey = an animal that is hunted
food chain = shows who eats what`,`
Grass, rabbit, fox. Which is the producer?|Grass|Rabbit|Fox|A plant is at the start.
Grass, rabbit, fox. Which is the predator?|Fox|Grass|Rabbit|It hunts the rabbit.
Leaf, caterpillar, blue tit, sparrowhawk. What does the blue tit eat?|The caterpillar|The leaf|The sparrowhawk|Look at what comes just before it.
What does the arrow in a food chain mean?|Is eaten by|Is bigger than|Lives with|It shows where the energy goes.
Where does the energy in a food chain start?|The Sun|The Moon|The soil|Plants use its light.`),
wk('When a food chain changes','If one part changes, the rest change too.','fox',null,`
top predator = nothing hunts it
extinct = none are left alive
population = how many of one kind live in a place
food web = many food chains joined up
decomposer = breaks down dead things, like fungi and bacteria`,`
Grass, rabbit, fox. All the rabbits get ill. What happens to the foxes?|They have less food|They eat grass|Nothing|They may go hungry or move away.
Grass, rabbit, fox. The foxes leave. What happens to the rabbits?|There are more of them|They all die|They turn into foxes|Nobody is hunting them.
There are far more rabbits. What happens to the grass?|There is less of it|There is more of it|It turns blue|More rabbits eat more.
Why are bees so important?|They pollinate plants|They eat foxes|They make rain|Many plants need them to make seeds.
What do fungi and bacteria do to a dead leaf?|Break it down|Make it green|Eat the tree|The goodness goes back into the soil.
Which is a top predator in the UK?|Golden eagle|Rabbit|Snail|Nothing hunts an adult eagle.`),
wk('Sorting living things','Look at what is the same and what is different.','ladder',`
is a vertebrate|a frog, a robin, a trout, a snake|It has a backbone.
is an invertebrate|a worm, a spider, a snail, a jellyfish|It has no backbone.`,`
vertebrate = an animal with a backbone
invertebrate = an animal with no backbone
classify = sort into groups
feature = something you can see, like wings or fur
organism = any living thing`,`
How many animals on Earth are invertebrates?|Most of them|None|About half|More than 9 out of every 10.
Which is a good way to sort animals?|By how many legs they have|By which is best|By their names|You can see and count legs.
Which group does a human belong to?|Vertebrates|Invertebrates|Plants|Feel the bones down your back.
What do all living things do?|Grow and feed|Fly|Talk|They also move, breathe, sense, make waste and have young.`),
wk('Five groups of vertebrates','Fish, amphibians, reptiles, birds and mammals.','frog',`
is a mammal|a bat, a whale, a hedgehog, a human|It feeds its babies with milk.
is a bird|a penguin, an owl, a robin|It has feathers.
is a reptile|a snake, a tortoise, a lizard, a crocodile|It has dry scales.
is an amphibian|a frog, a toad, a newt|It has damp skin and starts life in water.
is a fish|a salmon, a shark, a seahorse|It has gills and fins.`,`
mammal = has hair and makes milk
reptile = has dry scales
amphibian = lives in water, then on land
warm-blooded = keeps its body at the same heat
cold-blooded = its body gets hot or cold with the air`,`
Is a dolphin a fish?|No, it is a mammal|Yes|It is a bird|It breathes air and feeds its young with milk.
Which vertebrates have feathers?|Only birds|Birds and bats|All of them|Bats have fur and skin wings.
Which one lays eggs but is a mammal?|A platypus|A cat|A whale|It lives in Australia.`),
wk('Invertebrates','Count the legs and look at the body.','spider',`
is an insect|an ant, a bee, a ladybird, a butterfly|It has 6 legs and 3 body parts.
is an arachnid|a spider, a scorpion, a tick|It has 8 legs.
is a mollusc|a snail, a slug, an octopus, a mussel|It has a soft body, and some have a shell.`,`
insect = has 6 legs and 3 body parts
arachnid = has 8 legs
mollusc = has a soft body
crustacean = has a hard shell and lives mostly in water, like a crab
antennae = feelers on the head`,`
How many legs has a spider?|8|6|10|So it is not an insect.
How many legs has a butterfly?|6|4|8|It is an insect.
What are the three parts of an insect’s body?|Head, thorax, abdomen|Head, tail, wing|Leg, arm, neck|The legs join on to the thorax.
What kind of animal is a crab?|A crustacean|An insect|A fish|It has 10 legs and a hard shell.`),
wk('Keys: yes or no?','A key asks yes or no questions until you find the name.','magnifying-glass-tilted-left',`
is a good question for a key|does it have wings, does it have more than 6 legs, does it have a shell|The answer is yes or no.
is a poor question for a key|is it nice, is it big, do you like it|People may give different answers.`,`
classification key = a set of questions that helps you name a living thing
identify = find out what something is
branch = where a key splits in two`,`
Legs? No. Shell? Yes. What is it?|A snail|A worm|A spider|A worm has no shell.
Legs? Yes. Wings? Yes. Stripes? Yes. What is it?|A wasp|A ladybird|An ant|A ladybird has spots.
Feathers? Yes. Can it fly? No. What is it?|A penguin|A robin|A bat|It swims instead.
Needles for leaves? Yes. What is it?|A pine tree|An oak|A daisy|It keeps its needles in winter.
Why is Is it big? a poor question?|Big can mean different things|It is too long|It is rude|Say bigger than 10 cm instead.`),
wk('Habitats change','People and nature can both change a habitat.','polar-bear',`
helps a habitat|plant trees, dig a pond, make a bug hotel, leave wild flowers|It gives animals food or shelter.
harms a habitat|drop litter, cut down a forest, spill oil, drain a pond|Animals lose food or shelter.`,`
habitat = the place where a living thing lives
deforestation = cutting down forests
pollution = harmful stuff in air, water or soil
conservation = looking after nature
endangered = very few are left`,`
Sea ice melts. Which animal is in trouble?|Polar bear|Camel|Pigeon|It hunts from the ice.
How does winter change a wood?|Many trees lose their leaves|It gets hotter|The trees move|There is less food for animals.
What is a nature reserve?|A safe place for wildlife|A shop|A zoo with cages|Building is not allowed there.
What can happen when litter gets into the sea?|Animals eat it or get stuck|Fish use it as money|It turns to sand at once|A turtle may think a bag is a jellyfish.
Which natural event can change a habitat?|A flood|A bus|A song|Fire, storms and drought do too.`),
back('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: states of matter, then sound ---- */
wk('Solids, liquids and gases','Solids keep their shape. Liquids pour. Gases spread out.','ice',`
is a solid|wood, ice, a brick, sand|It keeps its shape, and each grain of sand does too.
is a liquid|milk, oil, honey, juice|You can pour it and its top is flat.
is a gas|air, steam, oxygen, the bubbles in fizzy pop|It spreads out to fill the space.`,`
solid = keeps its shape
liquid = flows and takes the shape of its cup
gas = spreads out to fill all the space
state = solid, liquid or gas
matter = the stuff that all things are made of`,`
Why can you pour sand if it is a solid?|It is many tiny solid bits|It is wet|It is a gas|Look at one grain: it keeps its shape.
You pour water into a tall glass from a wide bowl. What changes?|Its shape|How much there is|Its state|The amount stays the same.
Does air weigh anything?|Yes|No|Only at night|A pumped-up ball weighs a bit more than a flat one.`),
wk('Particles','All matter is made of tiny particles.','bubbles',`
is true for a solid|particles are packed close in rows, particles only shake on the spot, it is hard to squash|It holds its shape.
is true for a gas|particles are far apart, particles zoom about, it is easy to squash|It fills the space.
is true for a liquid|particles touch but can slide past each other, it flows, it fills the bottom of a cup|It pours.`,`
particle = a tiny piece that matter is made of
vibrate = shake quickly on the spot
squash = push into a smaller space
flow = move along like a river`,`
Can you see one particle with your eyes?|No, it is far too small|Yes|Only if it is red|A drop of water has more than you could ever count.
You play a solid in PE. How do you stand?|Close together in rows|Run all over|Slide past each other|Just shake on the spot.
Particles are heated. What do they do?|Move faster|Stop|Get smaller|Heat gives them energy.
A smell of toast fills the house. Why?|Gas particles spread out|Toast can walk|It is magic|They move through the air.`),
wk('Melting and freezing','Heat melts a solid. Cooling freezes a liquid.','snowflake',`
melts on a hot day|ice cream, chocolate, butter, an ice cube|A little heat turns it into a liquid.
does not melt on a hot day|a brick, a spoon, a glass, a rock|It needs far more heat.`,`
melting = a solid turning into a liquid
freezing = a liquid turning into a solid
melting point = how hot it must be to melt
thermometer = measures temperature
degrees Celsius = the units for temperature`,`
At what temperature does water freeze?|0 °C|100 °C|50 °C|Below this it turns to ice.
Which melts at the lowest temperature?|Ice|Gold|Iron|Gold needs more than 1,000 °C.
How can you make ice melt more slowly?|Wrap it in a blanket|Put it in the sun|Stamp on it|The blanket keeps the heat out.
Melted chocolate gets cold. What happens?|It turns solid again|It turns into gas|It stays runny|This change can go both ways.
Why do we put salt on icy roads?|It makes ice melt|It looks nice|It is warm|Salty water freezes at a lower temperature.`),
wk('Boiling and evaporating','Evaporation happens at any temperature. Boiling needs 100 °C.','teapot',`
is evaporation|a puddle dries up, wet hair dries, washing dries on a line|Water turns into gas and goes into the air.
is not evaporation|ice turns to water, butter goes runny, water turns to ice|It is melting or freezing.`,`
evaporation = a liquid turning into a gas
boiling = a liquid turning into a gas fast, with bubbles
water vapour = water when it is a gas
boiling point = 100 °C for water`,`
At what temperature does water boil?|100 °C|0 °C|30 °C|You see big bubbles.
Which day dries washing fastest?|Warm and windy|Cold and still|Wet and foggy|Heat and wind speed it up.
Which puddle dries first?|A wide thin one|A small deep one|They are the same|More of the water touches the air.
Can you see water vapour?|No|Yes, it is blue|Yes, it is grey|The white mist from a kettle is tiny drops of liquid.
Where has the water from a dry puddle gone?|Into the air|Into space|It is gone for ever|It is a gas now.`),
wk('Condensing','A gas cools down and turns back into a liquid.','droplet',`
is condensation|mist on a mirror after a bath, drops on a cold can, a foggy bus window|Water gas in the air got cold and turned to drops.
is not condensation|a puddle drying up, ice melting, juice in a jug|No gas is turning into liquid.`,`
condensation = a gas turning into a liquid
cool = make less hot
reversible = can be changed back
droplet = a tiny drop`,`
Where do drops on a cold can come from?|The air around it|Inside the can|The table|The can does not leak.
You breathe on a cold window. What do you see?|Mist|Fire|Dust|Warm wet breath cools on the glass.
What is the opposite of condensing?|Evaporating|Freezing|Mixing|One makes gas, the other makes liquid.
How do you stop a mirror misting up?|Warm the mirror|Cool the mirror|Wet the mirror|The gas only turns to drops on something cold.
A lid on a hot pan is wet underneath. Why?|Steam cooled and turned to water|The lid leaks|It rained|The lid is cooler than the steam.`),
wk('The water cycle','The Sun warms the water, clouds form, rain falls, rivers flow.','cloud-with-rain',null,`
evaporation = the Sun turns sea water into gas
condensation = gas cools and forms clouds
precipitation = rain, snow, sleet or hail
collection = water runs into rivers and the sea
cycle = goes round and round
run-off = water that flows over the land`,`
What powers the water cycle?|The Sun|The Moon|Fish|Its heat makes water evaporate.
What are clouds made of?|Tiny drops of water|Cotton wool|Smoke|They are so light that they float.
Why does rain fall?|The drops get too heavy|The clouds get hungry|The wind stops|Small drops join up into big ones.
What comes after evaporation?|Condensation|Collection|Melting|The gas goes up, gets cold and forms clouds.
Is there new water on Earth each day?|No, it goes round again|Yes|Only when it snows|You may drink water that a dinosaur drank.
Is rain salty like the sea?|No, salt stays behind|Yes|Only at the beach|Salt does not evaporate.`),
wk('Making sounds','Sound is made when something vibrates.','drum',`
is vibrating|a plucked guitar string, a drum that was just hit, your throat as you hum|It shakes very fast and makes a sound.
is not vibrating|a guitar in its case, a bell that hangs still, a silent drum|It makes no sound.`,`
vibration = a very fast shake
source = where a sound comes from
sound wave = how sound travels
pluck = pull a string and let go
vocal cords = the parts in your throat that vibrate`,`
Rice is on a drum. You hit the drum. What does the rice do?|Jumps|Melts|Stays still|The skin is vibrating.
You touch a ringing bell. What happens?|It goes quiet|It gets louder|It gets hot|Your hand stops the shake.
Which part of a flute vibrates?|The air inside|The holes|The case|You blow across it.
You hum and feel your throat. What do you feel?|A buzz|Cold|Nothing|Your vocal cords are vibrating.`),
wk('How sound travels','Sound needs something to travel through.','ear',`
can sound travel through|water, a wooden door, air, a brick wall|It is made of particles that can pass it on.
can sound not travel through|empty space, a jar with no air, a vacuum|There are no particles to pass it on.`,`
medium = the stuff a sound goes through
vacuum = a place with nothing in it, not even air
eardrum = a thin skin in your ear that vibrates
echo = a sound that bounces back`,`
Can astronauts hear a bang in space?|No|Yes|Only big bangs|There is no air out there.
What does sound travel through fastest?|Steel|Air|Water|The particles are packed close together.
Put your ear on a table and tap it. How does it sound?|Louder|Quieter|Silent|Solids carry sound well.
You see lightning, then hear thunder. Why?|Light is much faster than sound|Thunder is shy|Sound is faster|Count 3 seconds for each kilometre.
How does a string phone work?|The tight string passes on the vibrations|It has a battery|By magic|A loose string does not work.`),
wk('High and low sounds','Fast vibrations make a high pitch.','musical-notes',`
makes a sound higher|a shorter string, a tighter string, a smaller drum|It vibrates faster.
makes a sound lower|a longer string, a looser string, a bigger drum|It vibrates more slowly.`,`
pitch = how high or low a sound is
high = made by fast vibrations
low = made by slow vibrations
tight = pulled hard`,`
Which has the higher pitch?|A whistle|A big drum|A lorry|It vibrates very fast.
Which has the lower pitch?|A double bass|A violin|A flute|It has long thick strings.
You press a guitar string to make it shorter. What happens?|The note gets higher|The note gets lower|It is silent|Short strings vibrate faster.
You tap bottles. Which has the lowest note?|The fullest|The emptiest|All the same|More water vibrates more slowly.
You blow over bottles. Which has the lowest note?|The one with most air in|The one with least air in|All the same|This time the air vibrates.`),
wk('Loud and quiet sounds','Big vibrations are loud. Sound fades as you move away.','loudspeaker',`
makes a sound louder|hit the drum harder, move closer, use a speaker|Your ear gets bigger vibrations.
makes a sound quieter|move away, tap gently, shut the door|Your ear gets smaller vibrations.`,`
volume = how loud a sound is
decibel = the unit for how loud a sound is
fade = get quieter and quieter
amplify = make louder`,`
Which is loudest?|A jet taking off|A car|A chat|It is about 140 decibels.
Which tool tells you how loud a sound is?|A sound meter|A ruler|A thermometer|It counts in decibels.
You walk away from a band. What do you hear?|It gets quieter|It gets louder|It gets higher|The sound spreads out.
You hit a drum harder. What changes?|The volume|The pitch|The colour|The vibrations are bigger, not faster.
Why does a tent not keep noise out?|It is thin|It is green|It is new|Thick, soft things block more sound.`),
wk('Stop that noise!','Soft, thick things soak up sound.','headphone',`
is good at blocking sound|foam, a thick curtain, wool, bubble wrap|It soaks up vibrations.
is poor at blocking sound|foil, thin card, a sheet of paper|It lets most vibrations through.`,`
insulator = stops sound getting through well
ear defenders = keep ears safe from loud noise
absorb = soak up
muffle = make a sound less clear`,`
Who needs ear defenders?|A person with a road drill|A librarian|A painter|Loud noise can harm your ears for ever.
You test which stuff blocks sound best. What must stay the same?|How loud the bell is|The stuff|Nothing|Then it is a fair test.
Why does an empty room echo?|Sound bounces off hard walls|It is cold|It is dark|Carpets and curtains soak it up.
You put a buzzer in a box of wool. What do you hear?|A quieter buzz|A louder buzz|A song|The wool soaks up the sound.`),
back('Spring look back',15,25,'tulip'),
/* ---- summer term: electricity, then a big review ---- */
wk('What uses electricity?','Some things plug in. Some use batteries.','electric-plug',`
uses mains electricity|a fridge, a washing machine, a cooker, a big TV|You plug it into the wall.
uses a battery|a torch, a TV remote, a wrist watch, a toy car|You can carry it about.
uses no electricity|a bicycle, a pencil, a book, a wooden spoon|You make it work.`,`
mains = electricity from a socket in the wall
battery = stores energy and pushes electricity round
appliance = a machine that uses electricity
socket = where you put a plug`,`
Where is most of our electricity made?|In power stations and wind farms|In the plug|In the fridge|It comes to us along wires.
Which can you use on a camping trip?|A torch|A plug-in lamp|A cooker with a plug|It has a battery inside.
Which one gives us light and heat?|A toaster|A fan|A bell|You can see it glow.`),
wk('Stay safe with electricity','Mains electricity can kill.','warning',`
is safe|dry your hands first, ask an adult to change a plug, keep drinks away|It keeps electricity away from you.
is dangerous|put a fork in a toaster, fly a kite near power lines, touch a broken wire|Electricity could go through you.`,`
electric shock = when electricity goes through your body
pylon = a tall tower that holds power lines
overload = too many plugs in one socket
hazard = something that could hurt you`,`
Why must hands be dry?|Water lets electricity through|To save water|To be neat|Tap water is a good path for it.
Your ball goes into a substation. What do you do?|Leave it and tell an adult|Climb in|Use a stick|It is very dangerous inside.
A wire is split. What do you do?|Tell an adult and do not use it|Tape it yourself|Pull it|You could touch the metal inside.
What does a yellow triangle with a zigzag mean?|Danger of electric shock|A storm is coming|Run fast|Stay away.`),
wk('Make a circuit','Electricity needs a complete loop.','battery',null,`
circuit = a loop that electricity can go round
cell = one battery
wire = carries electricity
bulb = lights up when electricity goes through it
buzzer = makes a sound in a circuit
motor = spins when electricity goes through it`,`
What do you need to light a bulb?|A cell, wires and a bulb|A cell only|A bulb and glue|They must make a loop.
Where do the wires join on a cell?|One at each end|Both at the same end|In the middle|One end is plus and one is minus.
There is a gap in the loop. What does the bulb do?|Stays off|Glows|Gets louder|Electricity cannot jump the gap.
How do you make a fan spin in a circuit?|Use a motor|Use a bulb|Use a bell|It turns electricity into movement.
What pushes electricity round the loop?|The cell|The bulb|The wire|It is where the energy comes from.`),
wk('Will it light?','Trace the loop with your finger.','light-bulb',`
will make the bulb light|a full loop with a new cell, wires on both ends of the cell, all joins held tight|There is a complete path.
will not make the bulb light|a loose wire, a dead cell, only one wire, a broken bulb|The path is broken or there is no push.`,`
complete = with no gaps
break = a gap in a circuit
flat battery = has no energy left
connect = join up`,`
The bulb is off. What do you check first?|Are all the wires joined?|Is it noon?|Is the wire red?|A loose wire is the most common problem.
All wires are joined but it is still off. What next?|Try a new cell or bulb|Give up|Paint it|One of them may be used up.
One of two bulbs in the same loop breaks. What does the other do?|Goes off|Gets brighter|Changes colour|The broken bulb leaves a gap.
Two wires go to the same end of the cell. What happens?|Nothing lights|It lights|It is brighter|There is no path through the cell.`),
wk('Switches','A switch opens or closes the loop.','joystick',`
closes the circuit|turn the light on, press a doorbell, push a torch button on|Electricity can go round.
opens the circuit|turn the light off, let go of the doorbell, slide the torch off|There is a gap.`,`
switch = opens and closes a circuit
open = has a gap, so it is off
closed = has no gap, so it is on
paper clip switch = a clip that joins two pins`,`
The switch is open. Is the bulb on or off?|Off|On|Flashing|Open means there is a gap.
What is a good thing to make a switch from?|A paper clip|A lolly stick|A rubber|It must be metal.
A burglar steps on a mat and a buzzer goes. What did the foot do?|Closed the circuit|Broke the cell|Opened the circuit|The mat is a switch.
Why do we use switches?|To save energy and stay safe|To look nice|To make it slow|You do not have to pull out wires.`),
wk('Conductors and insulators','Metals let electricity through.','key',`
is a conductor|a steel spoon, a coin, foil, a gold ring|It is metal, so electricity can go through.
is an insulator|a plastic ruler, a wooden stick, rubber gloves, glass|Electricity cannot go through.`,`
conductor = lets electricity through
insulator = does not let electricity through
metal = nearly always a good conductor
copper = the metal inside most wires`,`
Why are wires covered in plastic?|To keep us safe|To make them pretty|To make them heavy|Plastic is an insulator.
Why are the pins of a plug metal?|Electricity must go through them|To be shiny|To be cheap|The rest is plastic so that you can hold it.
Which is not a metal but still conducts?|Pencil lead|Wood|Rubber|It is made of graphite.
You put a coin in a gap in a circuit. What does the bulb do?|Lights up|Stays off|Pops|The coin fills the gap.
You put a lolly stick in a gap in a circuit. What does the bulb do?|Stays off|Lights up|Buzzes|Wood is an insulator.`),
wk('More cells, more bulbs','More cells give a bigger push. More bulbs share it.','battery',`
makes a bulb brighter|add a cell, take away a bulb, use a new cell|Each bulb gets more push.
makes a bulb dimmer|add a bulb, take away a cell, use an old cell|Each bulb gets less push.`,`
brighter = gives more light
dimmer = gives less light
voltage = how big the push from a cell is
series = one after another in one loop`,`
You add a second cell. What does the buzzer do?|Gets louder|Stops|Gets quieter|There is a bigger push.
You use too many cells for a small bulb. What may happen?|The bulb blows|It gets cold|It shrinks|It gets too hot inside.
Two bulbs share one cell. How bright are they?|Dimmer than one bulb|Brighter than one bulb|Both off|They share the push.
You add a cell the wrong way round. What may happen?|The bulb goes off|It gets brighter|It changes colour|The two cells push against each other.`),
wk('Inventors and energy','Many people helped to give us electric light.','light-bulb',`
is a clean way to make electricity|wind turbines, solar panels, river dams|It makes no smoke and does not run out.
is a way that makes smoke|burning coal, burning gas, burning oil|It adds to climate change.`,`
Thomas Edison = sold light bulbs that lasted for hours
Joseph Swan = lit a room in England with electric bulbs
Lewis Latimer = made a better thread for inside a bulb
Michael Faraday = found out how to make electricity with a magnet
renewable = will not run out`,`
How can you save electricity?|Turn off lights|Leave the fridge open|Use more plugs|Every little helps.
What do LED bulbs do better than old bulbs?|Use less energy|Smell nice|Weigh more|They also last longer.
What turns a wind turbine?|Moving air|Rain|The Sun’s light|The blades spin a generator.
When do solar panels work best?|On a bright day|At night|In a cupboard|They use light from the Sun.`),
wk('Sound and light in one circuit','Put your skills together.','bell',`
turns electricity into sound|a buzzer, a bell, a speaker|You can hear it.
turns electricity into light|a bulb, an LED, a TV screen|You can see it.
turns electricity into movement|a fan, a drill, a toy car motor|You can see it spin.`,`
energy = makes things happen
speaker = turns electricity into sound
LED = a small bulb that uses little energy
generator = makes electricity from movement`,`
You want a quiz buzzer. What do you need?|A cell, a buzzer, wires and a switch|A bulb only|A magnet and a spoon|The switch is the button.
Your buzzer works only one way round. Why?|Electricity must go in the right end|It is shy|It is broken|Swap the wires.
What makes a speaker give out sound?|A part that vibrates|A hot wire|A light|All sounds come from vibrations.
Why did the bulb go dim when you added a buzzer?|They share the push of the cell|It is jealous|It got wet|Add another cell.`),
wk('Living things and their needs','Look back at plants, animals and places.','globe-showing-europe-africa',`
would you find in a pond|a newt, a dragonfly, a water lily, a duck|It lives in or near fresh water.
would you find in a desert|a camel, a cactus, a scorpion|It can live with little water.
would you find in the Arctic|a polar bear, a walrus, a snowy owl|It can live in the cold.`,`
adapted = has a body that suits its home
migrate = travel far to find food or warmth
hibernate = sleep through the winter
nocturnal = awake at night`,`
Why do some birds fly south in autumn?|To find food and warmth|To see the sea|To get lost|Swallows go as far as Africa.
Which animal hibernates in the UK?|A hedgehog|A cow|A robin|There are few insects to eat in winter.
How does thick fur help a fox in the snow?|It keeps heat in|It helps it swim|It is heavy|Fur traps air, which is a good insulator.`),
wk('Scientist of the week','Real people asked these questions first.','test-tube',null,`
Jane Goodall = lived close to wild chimps and wrote down what she saw
Anders Celsius = made the temperature scale we use
Alexander Graham Bell = sent the first voice by telephone
Carl Linnaeus = gave plants and animals their two-part names
William Beaumont = learned how the stomach works
Rachel Carson = warned that sprays were killing birds`,`
What is a two-part name for a human?|Homo sapiens|Felis catus|Panthera leo|It is Latin for wise man.
What did Jane Goodall see a chimp do with a stick?|Fish for termites|Write its name|Row a boat|People had thought only humans used tools.
What was in the first phone call by Bell?|A call to his helper to come|A song|A joke|He said: Mr Watson, come here.
Why do scientists all use the same animal names?|So all know which animal it is|To be posh|To keep it secret|One animal has many names in other languages.
What did William Beaumont look at?|Food in a man’s stomach|Stars|Rocks|The man had a hole in his side from a wound.`),
wk('Be a scientist: plan a test','Ask, predict, test, record, explain.','clipboard',`
is a good way to show results|a table, a bar chart, a line graph|People can read it at once.
is a tool for measuring|a thermometer, a measuring jug, a stopwatch, a ruler|It gives you a number.`,`
accurate = very close to the true answer
record = write down what happens
pattern = results that go together
compare = say what is the same and what is different`,`
You test how fast ice melts in 3 places. What is the best chart for the times?|A bar chart|A map|A poem|One bar for each place.
You measure water as it cools each minute. What is the best chart?|A line graph|A tally|A key|It shows change over time.
Two results say 20 and one says 95. What do you do?|Do that one again|Keep it quiet|Pick 95|It may be a mistake.
What does the bigger the drum, the lower the sound tell you?|There is a pattern|It is a joke|It is a guess|Results that go together make a pattern.
Your ruler starts at 1, not 0. What is the problem?|Every length will be wrong|Nothing|It is too long|Start at 0.`),
back('The whole year look back',1,38,'trophy','This is everything you learned in Year 4. Well done for getting here!')
];
}
