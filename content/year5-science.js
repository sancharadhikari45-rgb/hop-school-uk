/* YEAR 5 SCIENCE (ages 9 to 10), A WHOLE SCHOOL YEAR. 39 weeks, five lessons in every week.
   Units: properties and changes of materials, Earth and space, forces, life cycles, growing older.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk,back}=KIT.weeks('science',5);
COURSE[5].science=[
/* ---- autumn term: materials ---- */
wk('Think like a scientist','Name your variables before you begin.','test-tube',`
is something you could change in a drop test|the size of the parachute, the height of the drop, the weight of the toy|You choose one of these and change only that.
is something you could measure|the time in seconds, the length in centimetres, the force in newtons|You need a tool with a scale for this.`,`
variable = anything that can change in a test
independent variable = the one thing you change
dependent variable = the thing you measure
control variables = the things you keep the same
accurate = close to the true value
repeat reading = the same test done again`,`
Your three results are 12, 13 and 31. Which one looks odd?|31|12|13|It is far from the others, so test again.
Why do you repeat a test?|To see if you can trust the results|To fill the time|To change the answer|Close results are more reliable.
You have results of 10, 12 and 14. What is the mean?|12|14|36|Add them up to get 36, then divide by 3.
Which graph shows how a drink cools over time?|A line graph|A pie chart|A pictogram|Time and temperature are both numbers that change smoothly.
What is a conclusion?|What your results tell you|Your guess before the test|A list of kit|It answers your question.
What do we call a drawing with labels and no shading?|A scientific diagram|A cartoon|A map|It shows only what matters.`),
wk('Properties of materials','Pick a material for what it can do.','brick',`
is hard|diamond, steel, granite, glass|It is not easy to scratch.
is flexible|rubber, string, cotton cloth, thin plastic|It bends and does not break.
is transparent|a window pane, cling film, clean water|You can see right through it.
is magnetic|an iron nail, a steel paper clip, a nickel bar|A magnet pulls it.`,`
property = what a material is like or can do
transparent = lets you see right through
translucent = lets some light through
opaque = lets no light through
brittle = breaks with a snap
absorbent = soaks up liquid`,`
Why are pans made of metal but handles of plastic?|Metal lets heat through and plastic does not|Plastic is prettier|Metal is soft|You want hot food and cool hands.
Which is the hardest natural material?|Diamond|Chalk|Wood|Only a diamond can scratch a diamond.
Which metal is not magnetic?|Copper|Iron|Steel|Only iron, nickel, cobalt and mixes with them are.
You make a coat for rain. What must it be?|Waterproof|Brittle|Absorbent|Water must stay out.
Chalk scratches off on slate. Which is softer?|The chalk|The slate|They are the same|The softer one wears away.`),
wk('Heat: conductors and insulators','Heat moves from hot to cold.','teapot',`
is a good thermal conductor|copper, aluminium, steel, silver|Heat moves through it fast.
is a good thermal insulator|wool, foam, cork, air, feathers|Heat moves through it slowly.`,`
thermal = to do with heat
thermal conductor = lets heat pass easily
thermal insulator = slows heat down
temperature = how hot something is
degrees Celsius = the unit for temperature
thermometer = measures temperature`,`
You wrap an ice lolly in wool. What happens?|It melts more slowly|It melts faster|It gets hotter|Wool slows down heat going in as well as out.
A metal spoon and a wooden spoon sit in hot soup. Which gets hot first?|The metal one|The wooden one|Neither|Metal is a good conductor.
Why does metal feel colder than wood in the same room?|It takes heat from your hand faster|It is colder|It is wet|They are really the same temperature.
Why do birds fluff up their feathers in winter?|To trap warm air|To look big only|To cool down|Air is a good insulator.
Why do some windows have two panes?|The gap slows heat leaving|To let in more air|To be heavier|It is called double glazing.
Soup at 60 °C is left in a room at 20 °C. Where will it stop?|20 °C|0 °C|60 °C|It cools until it matches the room.`),
wk('Electricity and materials','Metals and graphite let electricity flow.','electric-plug',`
conducts electricity|copper wire, a steel key, foil, pencil graphite|A bulb lights when you put it in the circuit.
does not conduct electricity|a rubber band, a plastic ruler, a glass rod, a wooden stick|The bulb stays off.`,`
conductor = lets electricity flow
insulator = stops electricity flowing
circuit = a complete loop for electricity
graphite = the grey part of a pencil
resistance = how hard it is for electricity to flow
component = one part of a circuit`,`
Why are wires covered in plastic?|To keep you safe from the electricity|To make them warm|To look neat only|Plastic is an insulator.
How can you test if something conducts?|Put it in a gap in a circuit|Put it in water|Drop it|If the bulb lights, it conducts.
Which non-metal conducts electricity?|Graphite|Rubber|Paper|It is in the middle of a pencil.
Pure water is a poor conductor. Why is tap water dangerous near plugs?|It has salts in it that conduct|It is cold|It is clear|Never touch a switch with wet hands.
Which metal is used most in house wires?|Copper|Gold|Lead|It conducts well and costs less than silver.`),
wk('Dissolving','The solid is still there. You just cannot see it.','cup-with-straw',`
dissolves in water|salt, sugar, instant coffee, washing powder|It spreads out until you cannot see it.
does not dissolve in water|sand, flour, chalk, pepper, oil|You can still see it.`,`
dissolve = mix so well into a liquid that you cannot see it
solution = a liquid with something dissolved in it
solute = the solid that dissolves
solvent = the liquid that does the dissolving
soluble = can dissolve
insoluble = cannot dissolve
saturated = holding all it can`,`
How can you make sugar dissolve faster?|Use hot water and stir|Use ice|Use bigger lumps|Small bits, heat and stirring all help.
You put 10 g of salt in 100 g of water. What does it weigh now?|110 g|100 g|90 g|The salt is still there.
What is the solvent in salty water?|The water|The salt|The cup|It does the dissolving.
Sugar sits at the bottom and will not dissolve. What is the solution?|Saturated|Empty|Frozen|It cannot hold any more.
Is melting the same as dissolving?|No, melting needs only heat|Yes|Only for sugar|To dissolve you need a liquid as well.
Why is the sea salty?|Rivers wash salts out of rocks|Fish make salt|People add it|It has built up over millions of years.`),
wk('Separate mixtures','Ask how the parts are different.','fork-and-knife',`
can be separated by a sieve|gravel and sand, peas and rice, stones and soil|One kind of bit is too big for the holes.
can be separated by a filter|sand and water, mud and water, tea leaves and tea|The solid is stuck in the paper.
can be separated by evaporating|salt and water, sugar and water|The solid is dissolved, so you must dry off the water.`,`
mixture = two or more things that are not joined
sieve = a net with holes
filter = a paper that lets only liquid through
evaporate = turn from liquid to gas
residue = what is left in the filter
magnet = pulls out iron and steel`,`
How do you get iron filings out of sand?|Use a magnet|Use a sieve|Freeze it|Iron is magnetic and sand is not.
How do you get salt back from salty water?|Let the water evaporate|Filter it|Use a magnet|Dissolved salt slips through a filter.
You have sand, salt and water. What do you do first?|Filter out the sand|Boil it dry|Use a magnet|Then evaporate the water to get the salt.
Why will a filter not take salt out of the sea?|The bits of salt are far too small|Salt is too heavy|Salt is magnetic|They pass through the paper.
How do people collect salt in hot countries?|Let the Sun dry shallow pools|Dig in ice|Catch it in nets|The water evaporates.`),
wk('Reversible changes','You can get back what you had.','ice',`
is reversible|melting chocolate, freezing water, dissolving salt, folding paper|You can undo it.
is irreversible|baking a cake, burning wood, frying an egg, rusting iron|You cannot undo it.`,`
reversible = can be changed back
irreversible = cannot be changed back
melting = solid to liquid
freezing = liquid to solid
condensing = gas to liquid
physical change = no new material is made`,`
You melt butter. How do you get it back?|Cool it down|Heat it more|You cannot|It goes hard again.
Is mixing sand and gravel reversible?|Yes, use a sieve|No|Only at night|Nothing new was made.
What stays the same when ice melts?|It is still water|Its shape|It is still hard|Only its state has changed.
Which is a clue that a change can be undone?|No new material was made|There was smoke|It changed smell|Bubbles, smells and new colours hint at something new.
A puddle dries up. Can the water come back?|Yes, as rain|No, it is gone|Only as salt|It is a gas in the air, and can condense.`),
wk('Irreversible changes','Something new is made.','fire',`
is a sign that something new is made|bubbles of gas, a new smell, a new colour, light and heat|These are clues to a chemical change.
is just a change of shape or state|ice melts, clay is squashed, paper is cut|It is still the same material.`,`
chemical change = a new material is made
rust = the red-brown flakes on old iron
combustion = the science word for burning
ash = what is left after a fire
carbon dioxide = the gas in fizzy drinks
acid = vinegar and lemon juice are weak ones`,`
You mix vinegar and bicarbonate of soda. What do you see?|Lots of bubbles|Ice|Nothing|A gas is made: carbon dioxide.
What three things does a fire need?|Fuel, heat and oxygen|Water, wood and wind|Smoke, ash and light|Take one away and the fire goes out.
What makes iron rust?|Water and oxygen|Oil|Heat only|Paint keeps them out.
You put a jar over a candle. Why does it go out?|It runs out of oxygen|It gets too cold|The jar is magic|Burning uses up oxygen.
Why can you not un-bake a cake?|Heat turned it into a new material|It is too big|It has gone cold|The egg and flour have changed for good.
What is new when plaster of Paris sets?|A hard solid that will not turn back|A gas|Sugar|It also gets warm as it sets.`),
wk('New materials and their inventors','Someone had to think of it first.','light-bulb',`
is a natural material|wool, wood, cotton, clay|It comes from plants, animals or the ground.
is a man-made material|nylon, plastic, glass, steel|People change raw materials to make it.`,`
Spencer Silver = made the weak glue on sticky notes
Ruth Benerito = helped make cotton that does not crease
Stephanie Kwolek = made Kevlar for bulletproof vests
Leo Baekeland = made an early plastic
polymer = a long chain, as in plastic
graphene = one layer of carbon, light and very strong`,`
What was special about the glue on sticky notes?|It was weak, so it peels off|It was the strongest|It was blue|A mistake became a useful idea.
Kevlar is much stronger than steel of the same weight. What is it good for?|Bulletproof vests|Pillows|Windows|It is light and very tough.
What is glass made from?|Sand|Clay|Oil|It is heated to about 1,700 °C.
What are most plastics made from?|Oil|Wood|Salt|That is one reason to reuse them.
Why do scientists want plastic made from plants?|It can rot away|It is louder|It is heavier|Normal plastic lasts for hundreds of years.`),
wk('Material detectives','Use what you know to solve a case.','detective',`
would be good for a bridge|steel, concrete, stone|It must be strong and last a long time.
would be good for a baby’s cup|plastic, wood|It must not shatter.
would keep a drink hot|foam, wool, cork|Heat must not get out.`,`
evidence = facts that help you decide
strength = how much force it takes to break it
hardness = how well it stands up to scratches
solubility = how well it dissolves
suitable = right for the job
durable = lasts a long time`,`
A white powder dissolves and tastes of nothing you should try. How do you test it safely?|Look at it and see if it dissolves|Taste it|Smell it up close|Never taste in science.
Which would you use to mop up a spill?|A paper towel|Foil|A plastic bag|It must be absorbent.
Why are drain covers made of iron?|It is strong and heavy|It floats|It is see-through|Cars drive over them.
Cup A cools 5 °C and cup B cools 20 °C in the same time. Which is the better insulator?|Cup A|Cup B|They are the same|It lost less heat.
Why is a saucepan lid useful?|It keeps heat in|It lets in air|It adds flavour|Hot air and steam cannot escape.`),
/* ---- space ---- */
wk('The solar system','Eight planets go round one star.','ringed-planet',`
is a rocky planet|Mercury, Venus, Earth, Mars|It is small with a hard surface.
is a giant planet|Jupiter, Saturn, Uranus, Neptune|It is huge and made mostly of gas or ice.
is not a planet|the Sun, the Moon, Pluto|One is a star, one is a moon and one is a dwarf planet.`,`
solar system = the Sun and all that goes round it
star = a huge ball of hot, glowing gas
planet = a large ball that goes round a star
orbit = the path round something in space
dwarf planet = a small round world such as Pluto
asteroid = a lump of rock in space`,`
Which planet is closest to the Sun?|Mercury|Venus|Mars|My Very Easy Method Just Speeds Up Naming.
Which planet is the biggest?|Jupiter|Saturn|Earth|All the others would fit inside it.
Which planet is the hottest?|Venus|Mercury|Mars|Its thick clouds trap heat.
What is at the centre of the solar system?|The Sun|The Earth|The Moon|Its gravity holds the planets.
Which planet is fourth from the Sun?|Mars|Earth|Jupiter|Mercury, Venus, Earth, Mars.
What are Saturn’s rings made of?|Bits of ice and rock|Gold|Solid metal|Some are as big as a house.`),
wk('Earth in the middle, or the Sun?','People changed their minds when they saw new evidence.','telescope',`
is an old idea|the Sun goes round the Earth, the Earth is flat, the sky is a dome|Careful looking showed it was wrong.
is an idea we have evidence for|the Earth goes round the Sun, the Earth is almost a sphere, the Moon goes round the Earth|We have photos and measurements.`,`
geocentric = with the Earth in the middle
heliocentric = with the Sun in the middle
Ptolemy = said the Earth was in the middle
Copernicus = said the Sun was in the middle
Galileo = used a telescope to look at Jupiter
sphere = the shape of a ball`,`
What did Galileo see going round Jupiter?|Four moons|A ring of fire|The Sun|So not everything goes round the Earth.
Which is a clue that the Earth is round?|Ships vanish bottom first over the horizon|The sky is blue|Rain falls down|The curve hides the hull.
What shape is the Earth’s shadow on the Moon?|Curved|Square|A star|Only a ball always makes a round shadow.
Who was an early Greek who thought we go round the Sun?|Aristarchus|Zeus|Homer|Few people believed it then.
Alhazen was a scholar about 1,000 years ago. What did he study?|Light and how we see|Dinosaurs|Trains|He said ideas must be tested.`),
wk('Day and night','The Earth spins once every 24 hours.','sunrise',`
is caused by the Earth spinning|day and night, sunrise, sunset, stars that seem to move|It turns once in 24 hours.
is caused by the Earth going round the Sun|the year, the seasons|It takes about 365 days.`,`
rotate = spin round
axis = the line the Earth spins round
sundial = tells the time with a shadow
time zone = places that share the same time
sunrise = when our side turns to face the Sun
horizon = where the sky seems to meet the land`,`
Does the Sun really move across the sky?|No, the Earth spins|Yes|Only in summer|It just looks as if it moves.
Where does the Sun seem to rise?|In the east|In the west|In the north|The Earth spins towards the east.
It is noon in London. What is it like in New Zealand?|Night|Noon|Sunset yesterday|It is on the other side.
When are shadows shortest?|At midday|At dawn|At sunset|The Sun is at its highest.
How far does the Earth turn in 1 hour?|15 degrees|90 degrees|360 degrees|360 ÷ 24 = 15
Why do we have an extra day every four years?|A year is about 365 and a quarter days|To rest|By mistake|Four quarters make a day.`),
back('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
wk('The Moon','It goes round us in about 27 days.','crescent-moon',`
is a phase of the Moon|a full moon, a crescent, a half moon, a new moon|It is how much of the bright side we see.
is something on the Moon|craters, dust, footprints, dark plains|Astronauts and telescopes have shown us.`,`
moon = a ball of rock that goes round a planet
phase = the shape of the Moon that we see
crater = a hole made by a space rock
waxing = the bright part is growing
waning = the bright part is shrinking
lunar = to do with the Moon`,`
Where does moonlight come from?|The Sun|The Moon makes it|Stars|The Moon is like a mirror.
Why does the Moon seem to change shape?|We see different amounts of its bright side|Clouds eat it|It shrinks|The Sun always lights half of it.
Who first walked on the Moon?|Neil Armstrong|Tim Peake|Galileo|It was in July 1969.
Why are there still footprints on the Moon?|There is no wind or rain|They are painted|People go every day|Nothing blows them away.
Do we ever see the far side from Earth?|No, the same side always faces us|Yes, each month|Only in June|It spins once each time it goes round.
What happens in an eclipse of the Sun?|The Moon blocks the Sun|The Sun goes out|The Earth stops|Never look at the Sun, even then.`),
wk('Seasons','The Earth leans. That is what makes summer and winter.','tulip',`
is true of summer in the UK|long days, a high Sun, short shadows at noon|We lean towards the Sun.
is true of winter in the UK|short days, a low Sun, long shadows at noon|We lean away from the Sun.`,`
tilt = lean to one side
equator = the line round the middle of the Earth
hemisphere = half of the Earth
solstice = the longest or shortest day
equinox = when day and night are the same length
year = one trip round the Sun`,`
Is summer hot because we are nearer the Sun?|No, it is because of the tilt|Yes|Only in July|In fact we are a little further away in July.
It is winter in the UK. What is it in Australia?|Summer|Winter|Spring|The other half leans to the Sun.
Which day has the most light in the UK?|About 21 June|About 21 December|1 January|It is the summer solstice.
What happens at the North Pole in June?|The Sun does not set|It is dark all day|It rains fire|It leans to the Sun all day long.
Why are there hardly any seasons at the equator?|The Sun is always high there|It is flat|It is cold|The tilt makes little difference.`),
wk('Explore space','From Sputnik to the space station.','rocket',`
was a first in space|Sputnik was the first satellite, Laika was the first dog in orbit, Yuri Gagarin was the first person|It happened between 1957 and 1961.
is used in space today|the space station, a Mars rover, a space telescope|It sends news back to Earth.`,`
satellite = something that goes round a planet
astronaut = someone who works in space
rover = a robot car on another world
gravity = pulls things towards a planet
light year = how far light goes in a year
galaxy = billions of stars held together`,`
Who was the first British astronaut?|Helen Sharman|Tim Peake|Neil Armstrong|She flew in 1991.
What is our galaxy called?|The Milky Way|The Moon|Orion|It has over 100 billion stars.
Why do astronauts float in the space station?|They are falling round the Earth all the time|There is no gravity at all|They are full of air|The station falls with them.
How do people on Earth use satellites?|For maps, weather and TV|To make rain|To light the night|Your phone finds its way with them.
Why can you not hear a bang in space?|There is no air to carry sound|It is too cold|It is too dark|Sound needs something to travel through.
What does the James Webb telescope look at?|Very old, far away light|The sea floor|Birds|Its light set off billions of years ago.`),
wk('Stars and star patterns','Every star is a sun, very far away.','star',`
is a pattern of stars|Orion, the Plough, Leo, Cassiopeia|People long ago joined up the dots.
is a planet you can see with your eyes|Venus, Mars, Jupiter, Saturn|It moves slowly past the stars.`,`
constellation = a pattern of stars with a name
North Star = the star that shows which way is north
light pollution = city lights that hide the stars
shooting star = a bit of space dust that burns up in the air
comet = a ball of ice and dust with a tail
astronomer = someone who studies space`,`
Which star is the closest to Earth?|The Sun|The North Star|Mars|It is about 150 million km away.
Why do stars look so small?|They are very far away|They are tiny|They are dim lamps|Some are far bigger than our Sun.
What colour are the hottest stars?|Blue|Red|Orange|Red ones are cooler.
Why can you not see stars in the day?|The Sun’s light is too bright|They go home|They turn off|They are still there.
How long does sunlight take to reach us?|About 8 minutes|1 second|1 year|Light is fast, but space is big.`),
/* ---- forces ---- */
wk('Gravity and weight','Gravity pulls things to the centre of the Earth.','red-apple',`
is a force|weight, a push, a pull, friction|We measure it in newtons.
is not a force|mass, temperature, length, speed|It has its own unit, not newtons.`,`
force = a push or a pull
gravity = the pull between two objects
mass = how much matter is in something
weight = the pull of gravity on you
newton = the unit for force
force meter = measures forces with a spring`,`
What did Isaac Newton think about when an apple fell?|Why things fall down|How to cook it|What colour it was|His laws of gravity came from this kind of question.
Your mass is 30 kg. What is it on the Moon?|30 kg|5 kg|0 kg|You are made of the same stuff.
What changes when you go to the Moon?|Your weight|Your mass|Your age|The Moon pulls about six times less.
1 kg weighs about how much on Earth?|10 newtons|1 newton|100 newtons|So 3 kg weighs about 30 newtons.
You drop a ball in Australia. Which way does it go?|Towards the ground|Up to the sky|Sideways|Down is always to the Earth’s centre.
Which planet would make you feel heaviest?|Jupiter|Mars|Mercury|It has the most mass.`),
wk('Air resistance','Air pushes back on things that move through it.','parachute',`
has a lot of air resistance|an open parachute, a flat sheet of paper, a big umbrella|Lots of air pushes on it.
has little air resistance|a dart, a racing car, a diving falcon, a ball of paper|Its shape cuts through the air.`,`
air resistance = the push of air that slows things down
streamlined = with a smooth shape that air slips round
parachute = catches air so you fall slowly
surface area = how much outside there is
drag = the push back from air or water
terminal velocity = the top speed of a falling thing`,`
Two sheets of paper fall. One is a ball. Which lands first?|The ball|The flat sheet|Both at once|The flat one has more air pushing on it.
On the Moon an astronaut dropped a hammer and a feather. What happened?|They landed together|The hammer won|The feather flew off|There is no air there.
How do you make a parachute fall more slowly?|Make it bigger|Make it smaller|Add a heavy toy|More air pushes up on it.
Why do cyclists bend low?|To cut air resistance|To rest|To see their feet|A small shape meets less air.
Which way does air resistance push on a falling leaf?|Up|Down|It does not push|It acts against the way it moves.`),
wk('Water resistance','Water pushes back even more than air.','sailboat',`
is streamlined for water|a dolphin, a shark, a canoe, a submarine|It is long and pointed.
is slow through water|a brick, an open net, a wide box|Lots of water pushes on it.`,`
water resistance = the push of water that slows things
streamlined = smooth and pointed
upthrust = water pushing up on things
float = stay on top of the water
hull = the bottom part of a boat
glide = move with no effort`,`
Why do swimmers wear tight caps?|To slip through water more easily|To keep warm only|To float|Loose hair adds drag.
You drop clay shapes into a tall jar of water. Which sinks fastest?|A thin pointed one|A flat disc|A cup shape|It has the least water resistance.
Why is it hard to run in a swimming pool?|Water resistance pushes back|Gravity is stronger|You are heavier|Water is much thicker than air.
Why does a steel ship float?|It pushes away enough water|Steel is light|It has wheels|The upthrust matches its weight.
What helps a duck to paddle?|Webbed feet that push lots of water|A sharp beak|Long legs|Here a big area is useful.`),
wk('Friction','Friction is a grip between two surfaces that rub.','running-shoe',`
is a place where we want friction|bike brakes, shoe soles, a match box, climbing gloves|We need it to grip or slow down.
is a place where we want less friction|a slide, skis on snow, a door hinge, a bike chain|We want it to move easily.`,`
friction = the force when two things rub
lubricant = oil that makes things slip
grip = hold on tightly
tread = the pattern on a tyre
rough = bumpy, with lots of friction
smooth = flat, with little friction`,`
Rub your hands together fast. What do you feel?|Heat|Cold|Nothing|Friction turns movement into heat.
Why do we put oil on a bike chain?|To cut friction|To add grip|To make it red|Then it does not wear out.
Why is ice slippery?|There is little friction|It is cold to touch|It is hard|Your shoes cannot grip.
A toy car stops soonest on which floor?|Carpet|Ice|Glass|It has the most friction.
Why do tyres have tread?|To push out water and keep grip|To look nice|To be lighter|A smooth tyre slides in the wet.`),
wk('Levers and pulleys','A small force can move a big load.','balance-scale',`
is a lever|a seesaw, a crowbar, scissors, a bottle opener|It turns on a pivot.
is worked by a pulley|a flagpole rope, a crane hook, a window blind|A rope runs over a wheel.`,`
mechanism = parts that work together to make a job easier
lever = a bar that turns on a pivot
pivot = the point a lever turns on
load = the thing you want to move
effort = the force you put in
pulley = a wheel with a rope over it`,`
How can a child lift an adult on a seesaw?|The adult sits near the pivot|The adult sits at the end|The child jumps off|A longer arm gives more force.
What do two pulleys do that one does not?|Halve the force you need|Double the load|Stop gravity|You pull twice as much rope.
Where should you push on a door?|Far from the hinge|Next to the hinge|In the middle of the wall|The hinge is the pivot.
What do you pay for a smaller force?|You must move it further|It costs money|It takes more people|You never get something for nothing.
What did Archimedes say he could move with a long lever?|The Earth|The Sun|A mouse|He said: give me a place to stand.`),
wk('Gears','When two gears touch, they turn opposite ways.','gear',`
has gears|a bike, a clock, a hand whisk, a car|Toothed wheels pass on the movement.
has no gears|a chair, a kite, a football, a spoon|It has no toothed wheels.`,`
gear = a wheel with teeth
teeth = the bumps that fit together
gear train = many gears in a row
clockwise = the way clock hands go
driver gear = the one you turn first
ratio = how many turns one makes for each turn of the other`,`
Gear A turns clockwise. It touches gear B. Which way does B turn?|Anticlockwise|Clockwise|It stays still|Next door gears turn opposite ways.
Three gears in a row. The first turns clockwise. What does the third do?|Clockwise|Anticlockwise|Stops|It swaps, then swaps back.
A gear with 20 teeth turns one with 10 teeth. How fast does the small one go?|Twice as fast|Half as fast|The same|20 ÷ 10 = 2 turns.
Which gear do you use to cycle up a steep hill?|A low, easy one|The highest one|None|Your legs spin fast with less force.
How does a hand whisk spin so fast?|A big gear drives a small one|A battery|Magic|One slow turn makes many quick ones.`),
wk('Balanced and unbalanced forces','Balanced: no change. Unbalanced: speed up, slow down or turn.','person-running',`
has balanced forces|a book on a table, a floating boat, a parked car|The pushes are equal, so nothing changes.
has unbalanced forces|a ball being kicked, a falling apple, a braking bus|One push is bigger, so it changes speed.`,`
balanced = equal and opposite
unbalanced = one is bigger
accelerate = speed up
arrow = shows how big a force is and which way it goes
support force = the push up from a table
thrust = the push from an engine`,`
Tug of war: 50 newtons left and 50 newtons right. What happens?|Nobody moves|Left wins|Right wins|The forces are balanced.
Tug of war: 60 newtons left and 45 newtons right. Which way does it go?|Left|Right|Nowhere|60 is more than 45.
A sky diver falls at a steady speed. What do we know?|Gravity and air resistance are equal|There is no gravity|There is no air|No change of speed means balanced.
Which arrow shows the bigger force?|The longer one|The shorter one|The red one|Length shows size.
You stop pedalling. Why do you slow down?|Friction and air resistance push back|Gravity pulls you back|The bike is tired|Nothing pushes you on.`),
back('Spring look back',15,25,'tulip'),
/* ---- summer term: life cycles ---- */
wk('Life cycles of mammals','Mammals give birth and feed their young on milk.','dog-face',`
is a mammal|a whale, a bat, a human, an elephant|It has hair and gives milk.
is not a mammal|a penguin, a frog, a shark, a bee|It does not feed its young on milk.`,`
life cycle = the stages from birth to having young
embryo = the very first stage of a baby
gestation = the time inside the mother
adolescent = between child and adult
offspring = the young of an animal
reproduce = make more of your own kind`,`
Which mammal lays eggs?|The platypus|The cat|The whale|It still feeds its young on milk.
How long is an elephant inside its mother?|About 22 months|2 weeks|9 months|It is the longest of all land mammals.
Which young lives in a pouch?|A kangaroo joey|A calf|A foal|It is as small as a bean when it is born.
What is the order?|Embryo, baby, child, adult|Baby, embryo, adult, child|Adult, child, baby, embryo|Each stage follows on.
A mouse is in its mother for 20 days, a horse for 11 months. What is the pattern?|Bigger animals often take longer|Smaller ones take longer|They are all the same|There are some that break the rule.`),
wk('Life cycles of birds','Egg, chick, fledgling, adult.','hatching-chick',`
is part of an egg|the yolk, the white, the shell, the air space|Each part helps the chick grow.
is a stage for a bird|a chick, a fledgling, an adult|It grows from one to the next.`,`
incubate = keep eggs warm until they hatch
hatch = break out of the egg
fledgling = a young bird learning to fly
yolk = food for the chick
nest = a safe home for eggs
brood = chicks from the same nest`,`
Which bird holds its egg on its feet?|The emperor penguin|The robin|The owl|The father keeps it off the ice.
What does a cuckoo do?|Lays its egg in another bird’s nest|Builds the best nest|Never lays eggs|The other bird feeds the chick.
Why must eggs be kept warm?|So that the chick can grow|So that they turn blue|To cook them|A cold egg will not hatch.
Which bird lays the biggest egg?|The ostrich|The eagle|The hen|It weighs about as much as 24 hens’ eggs.
How is a bird’s life cycle like a reptile’s?|Both lay eggs|Both have feathers|Both give milk|Reptile eggs often have soft shells.`),
wk('Metamorphosis: amphibians','A tadpole breathes in water. A frog breathes air.','frog',`
is true of a tadpole|it has a tail, it has gills, it eats plants at first|It lives in water.
is true of an adult frog|it has lungs, it has four legs, it eats insects|It lives on land and in water.`,`
metamorphosis = a big change of body shape
frogspawn = a jelly full of frog eggs
tadpole = a young frog with a tail
froglet = a tiny frog that still has some tail
gills = for breathing under water
lungs = for breathing air`,`
Which legs does a tadpole grow first?|The back legs|The front legs|All at once|Then the tail shrinks.
Why does a frog lay so many eggs?|Most are eaten|To make jelly|To hide|Only a few grow up.
What happens to the tail?|The body soaks it up|It falls off|It turns into a leg|It is used as food while the frog changes.
Which other animal is an amphibian?|A newt|A lizard|A fish|Toads and salamanders are too.
Why must frogs stay damp?|They breathe through their skin too|They like mud|To shine|Dry skin cannot take in air.`),
wk('Metamorphosis: insects','Some have four stages and some have three.','butterfly',`
has four stages|a butterfly, a bee, a ladybird, a fly|Egg, larva, pupa, adult.
has three stages|a grasshopper, a dragonfly, a cricket|Egg, nymph, adult: there is no pupa.`,`
larva = the hungry young stage, such as a caterpillar
pupa = the still stage where it changes
chrysalis = the pupa of a butterfly
nymph = a young insect that looks like a small adult
moult = shed its old skin
complete metamorphosis = with a pupa stage`,`
What is the job of a caterpillar?|To eat and grow|To lay eggs|To fly|It can grow 1,000 times heavier.
What happens inside a chrysalis?|The body breaks down and builds wings|It sleeps|It eats leaves|It comes out as a butterfly.
Why does a nymph moult?|Its skin does not grow|It is hot|To hide|It splits and a bigger one is under it.
What is a maggot?|The larva of a fly|A baby worm|An egg|It turns into a pupa next.
Why is it good that caterpillars and butterflies eat different food?|They do not fight over it|They get bored|Leaves run out|One eats leaves, the other drinks nectar.`),
wk('Compare life cycles','What is the same? What is different?','magnifying-glass-tilted-left',`
lays eggs|a hen, a turtle, a frog, a bee|The young grow outside the mother.
gives birth to live young|a cow, a dolphin, a rabbit|The young grow inside the mother.`,`
Jane Goodall = watched wild chimpanzees for years
David Attenborough = makes films about wildlife
Maria Merian = drew insects changing in the 1600s
naturalist = someone who studies nature
lifespan = how long an animal lives
fertilise = join with an egg to start new life`,`
Which stage do all animals have?|A stage when they grow|A pupa|A pouch|All start small.
How is a butterfly like a frog?|Both change shape as they grow|Both have gills|Both make milk|It is metamorphosis.
Which animal lives the longest?|A Greenland shark|A dog|A mouse|It can live over 250 years.
What did Jane Goodall see chimpanzees do?|Make tools|Read|Swim across the sea|They fished for termites with sticks.
What did people think before Maria Merian drew insects?|That they came from mud|That they came from space|That they were birds|She showed the egg, caterpillar and butterfly.`),
wk('How plants make new plants','Pollen meets egg, and a seed begins.','sunflower',`
is a male part of a flower|the anther, the filament, the pollen|Together the anther and filament are the stamen.
is a female part of a flower|the stigma, the style, the ovary|Together they are called the carpel.`,`
pollination = pollen lands on the stigma
fertilisation = pollen joins with the egg
ovary = where seeds grow
stamen = the male part
nectar = the sweet drink for insects
seed dispersal = how seeds spread`,`
What does a bee get from a flower?|Nectar and pollen|Seeds|Water only|In return it carries pollen.
Grass flowers are dull and green. How are they pollinated?|By the wind|By bees|By fish|They do not need to attract insects.
What does the ovary turn into?|The fruit|The root|The leaf|A tomato is a grown ovary.
Which seed is spread by the wind?|A dandelion|A coconut|A conker|It has its own parachute.
Which seed can float across the sea?|A coconut|An acorn|A poppy seed|Its husk is full of air.
Which seed sticks to fur?|Burdock|Sycamore|Pea|Its hooks gave us the idea for Velcro.`),
wk('New plants without seeds','A cutting is a copy of its parent.','potted-plant',`
grows new plants with no seeds|a strawberry runner, a potato, a daffodil bulb, a spider plant|There is only one parent.
grows from a seed|an oak, a sunflower, a bean|It has two parents, most of the time.`,`
asexual reproduction = with only one parent
sexual reproduction = with two parents
runner = a stem that creeps along and roots
bulb = a store of food under the ground
tuber = a swollen stem, such as a potato
cutting = a piece of plant that grows roots
clone = an exact copy`,`
How is a new plant from a cutting like its parent?|It is exactly the same|It is half the same|It is a new kind|It has just one parent.
You put a potato eye in soil. What grows?|A new potato plant|An apple tree|Nothing|Each eye is a bud.
How do strawberry plants spread fast?|They send out runners|They throw their fruit|Bees plant them|Each runner grows roots.
Why is it good to have two parents?|The young are all a bit different|It is quicker|It needs no water|Some may cope better if things change.
How do you take a cutting?|Snip a stem and put it in water or soil|Pick a petal|Dry a leaf|Roots appear in a few weeks.`),
wk('From baby to old age','You are always changing.','house',`
happens in the first two years|learn to walk, say the first word, grow the first tooth|A baby changes very fast.
happens in old age|hair turns grey, skin wrinkles, bones get weaker|The body slows down.`,`
infancy = from birth to about 2 years
childhood = from about 2 to 11
adolescence = the teenage years
adulthood = fully grown
old age = the later part of life
life expectancy = how long people live on average`,`
When do people grow the fastest?|In the first year|At age 30|At age 60|A baby’s weight is three times as much by its first birthday.
What is a foetus?|A baby growing inside its mother|A newborn|A toddler|It grows there for about 40 weeks.
How can older people keep well?|Stay active, eat well and see friends|Stay in bed|Eat only sweets|It helps the body and the mind.
What may get weaker with age?|Eyesight and hearing|Love|Stories|Glasses and hearing aids can help.
Which is the right order?|Infant, child, teenager, adult|Teenager, infant, adult, child|Child, adult, infant, teenager|It is the human timeline.`),
wk('Growing up','Bodies change at different times. That is normal.','person-standing',`
helps you while you grow|enough sleep, a wash each day, good food, someone to talk to|Your body and mind need care.
is a change that comes with growing up|you get taller, your voice gets deeper, you get spots, moods go up and down|It happens to people at different ages.`,`
puberty = when a child’s body starts to turn into an adult’s
hormones = chemicals that carry messages round the body
growth spurt = growing a lot in a short time
hygiene = keeping clean
sweat = salty water from your skin
average = in the middle of a group`,`
When does puberty start for most people?|Between about 8 and 14|At 3|At 40|Everyone has their own clock.
Your friend has grown taller than you. What does it mean?|You grow at different times|You are ill|You eat too little|There is no right time.
Why do you need to wash more as you grow?|You sweat more|You get dirtier shoes|Water is fun|Fresh sweat has no smell until bacteria feed on it.
You feel worried about a change. Who can you ask?|A parent, a nurse or a teacher|Nobody|A stranger online|Lots of people feel the same.
Who gets to touch or see your private parts?|Nobody, unless you need help from a doctor or carer|Anyone who asks|Friends|Your body belongs to you. Tell an adult you trust if something is wrong.`),
wk('Data about living things','Draw a graph. Look for a pattern.','bar-chart',`
belongs on a line graph|height each year, a plant’s growth each day, the temperature each hour|It shows change over time.
belongs on a bar chart|eye colour, favourite pet, the lifespan of five animals|It compares groups.`,`
data = facts and numbers you collect
scatter graph = shows if two things are linked
pattern = something that happens again and again
range = the biggest take away the smallest
mean = the total shared out equally
table = rows and columns of data`,`
Heights: 130, 135, 140, 135 cm. What is the mean?|135 cm|140 cm|540 cm|540 ÷ 4 = 135
Heights go from 121 cm to 149 cm. What is the range?|28 cm|149 cm|270 cm|149 − 121 = 28
People with longer legs jumped further. What kind of link is that?|As one goes up, so does the other|There is no link|As one goes up, the other goes down|You can see it on a scatter graph.
One plant grew 2 cm, 2 cm, 9 cm, 2 cm. Which looks like a mistake?|9 cm|2 cm|None|Check it again.
Why measure 30 children and not 3?|You can trust the pattern more|It is quicker|To make friends|A bigger sample is better.`),
wk('Review: be a scientist','Ask, plan, test, record, explain.','thumbs-up',`
is about forces|friction, gravity, air resistance, upthrust|It pushes or pulls.
is about space|orbit, crater, galaxy, phase|It is beyond our sky.
is about life cycles|larva, embryo, pollen, fledgling|It is about living things growing.`,`
hypothesis = an idea you can test
evidence = results that back an idea or not
reliable = you get the same result again
valid = it tests what you meant to test
theory = an idea with lots of evidence
peer review = other scientists check your work`,`
Your idea turns out to be wrong. What do you do?|Say so, and think again|Hide it|Change the numbers|That is how science moves on.
You want to test which paper plane flies furthest. What do you measure?|The distance|The colour|The day|Use a long tape measure.
How do you make that test fair?|Throw each one the same way|Use a new thrower each time|Throw one from a hill|Change only the shape.
Which one is an observation?|The leaf has turned brown|I think it is sad|Leaves are nice|You saw it.
Why do scientists share their work?|So that others can test it|To show off|It is the law|If others get the same, we can trust it.`),
wk('Animals that surprise us','Nature breaks its own rules.','fish',`
is a real animal fact|a seahorse father carries the eggs, an axolotl can grow a new leg, a clownfish can change from male to female|Scientists have seen it happen.
is a myth|lemmings jump off cliffs on purpose, bulls hate red, goldfish forget in 3 seconds|People tested it and it is not true.`,`
adaptation = something that helps an animal live where it does
extinct = there are none left
endangered = few are left
species = one kind of living thing
regenerate = grow a lost part again
migrate = travel a long way for food or to breed`,`
Which jellyfish can turn young again?|The immortal jellyfish|The box jellyfish|The peanut jellyfish|It goes back to an early stage and starts over.
Where do sea turtles lay their eggs?|On the beach where they hatched|In deep water|In trees|They find it again years later.
How do salmon find their river?|By its smell|By a map|By sound|They swim from the sea to where they were born.
Which bird travels from the Arctic to the Antarctic and back?|The Arctic tern|The penguin|The robin|It sees two summers each year.
Why does an octopus mother stop eating?|She guards her eggs until they hatch|She is on a diet|She is asleep|She gives her life for them.`),
back('The whole year look back',1,38,'trophy','This is everything you learned in Year 5. Well done for getting here!')
];
}
