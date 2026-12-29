/* YEAR 10 SCIENCE (ages 14 to 15). 39 weeks, five lessons in every week.
   Units: enzymes, plants, breathing and exercise, the periodic table, moles, metals, circuits, gases, forces, waves, hormones, equilibrium, organic chemistry, the air, magnets, space, genes, evolution and ecosystems.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk,back}=KIT.weeks('science',10);
COURSE[10]=COURSE[10]||{};
COURSE[10].science=[
/* ---- autumn term: enzymes, plants, moles, metals, circuits ---- */
wk('Enzymes','Lock and key. Do not cook the lock.','key',`
is an enzyme|amylase, protease, lipase, carbohydrase|Many enzyme names end in ase.
is what an enzyme makes|glucose, amino acids, fatty acids|These small molecules can pass into your blood.`,`
enzyme = a protein that speeds up a reaction in living things
active site = the part of an enzyme where the other molecule fits
substrate = the molecule that an enzyme works on
denatured = with an active site that has lost its shape
optimum = the best temperature or pH
catalyst = something that speeds up a reaction and is not used up
metabolism = all the reactions in your body`,`
What happens to an enzyme at 80 °C?|It is denatured|It is killed|It works faster|It was never alive. Its shape changes, so the key no longer fits.
Which pH suits pepsin in the stomach?|About 2|About 7|About 10|Your stomach is full of acid.
What does lock and key mean?|Only one shape fits the active site|Enzymes are made of metal|Cells are locked|So each enzyme does just one job.
Why do enzymes work slowly in the cold?|They hit the substrate less often|They are denatured|They freeze solid|Warm them up and they work again.
Amylase takes 50 s to break down starch. What is the rate, as 1 ÷ time?|0.02 per second|50 per second|0.5 per second|1 ÷ 50 = 0.02.
What tells you that all the starch has gone?|Iodine stays orange|Iodine goes black|Iodine goes red|Black means that starch is still there.
What is the best temperature for most human enzymes?|About 37 °C|About 10 °C|About 60 °C|It is the temperature of your body.`),
wk('Digestion','Big molecules in, small molecules out.','cut-of-meat',`
makes digestive juices|the pancreas, the salivary glands, the liver|These organs add enzymes or bile.
is a food group that enzymes break down|starch, protein, fat|They are too big to pass through the gut wall.`,`
bile = a green liquid that breaks fat into tiny drops
gall bladder = the small bag where bile is kept
villi = tiny fingers that line the small intestine
absorb = take in through a surface
emulsify = break fat into tiny drops
salivary gland = the part that makes spit
faeces = the solid waste that leaves the body`,`
Where is bile made?|The liver|The gall bladder|The stomach|It is kept in the gall bladder.
What are two jobs of bile?|It splits fat into drops, and it neutralises acid|It makes blood and sugar|It kills germs and makes bone|Tiny drops give lipase more surface to work on.
What does protease make?|Amino acids|Sugar|Fatty acids|Protein is a chain of amino acids.
What does lipase make?|Fatty acids and glycerol|Amino acids|Glucose|Lipids are fats and oils.
Which colour does Benedict’s solution go if there is a lot of sugar?|Brick red|Blue|Purple|You must heat it. Blue means no sugar.
Which test shows protein?|Biuret solution goes purple|Iodine goes black|Ethanol goes cloudy|Biuret starts off blue.
Why are villi good at absorbing food?|They have a huge surface and a good blood supply|They are thick and hard|They make acid|Their walls are just one cell thick.`),
wk('Photosynthesis','Light, water, carbon dioxide. Sugar and oxygen.','herb',`
goes into photosynthesis|carbon dioxide, water, light energy|The leaf and the roots take these in.
comes out of photosynthesis|oxygen, glucose|The plant uses the glucose and lets out oxygen.
does not take part|nitrogen gas, helium|These gases are not in the equation.`,`
chlorophyll = the green stuff that traps light
chloroplast = the part of a leaf cell where photosynthesis happens
limiting factor = the thing in shortest supply that slows the rate
endothermic = taking in energy
glucose = a simple sugar that plants make
stomata = tiny holes under a leaf
inverse square law = twice as far, a quarter as bright`,`
What is the word equation for photosynthesis?|Carbon dioxide + water → glucose + oxygen|Glucose + oxygen → carbon dioxide + water|Oxygen + water → glucose|It needs light. The other way round is respiration.
Which three things can limit the rate?|Light, carbon dioxide, temperature|Oxygen, soil, wind|Sugar, salt, sound|Chlorophyll matters too.
A lamp moves from 10 cm to 20 cm away. How bright is it now?|A quarter|A half|Twice|1 ÷ 2² = ¼.
How do you measure the rate with pondweed?|Count bubbles of oxygen each minute|Weigh the lamp|Smell the water|Or collect the gas and measure it.
The graph goes flat as you add more light. Why?|Something else is now the limit|The plant is full|Light is used up|It may be carbon dioxide or warmth.
What does a plant do with glucose?|Respiration, cellulose, starch, fats, proteins|It lets it all out|It turns it to light|It needs nitrates to make proteins.
Why do farmers burn paraffin in a greenhouse?|It adds heat and carbon dioxide|It adds oxygen|It makes it dark|Crops grow faster, if the profit is worth the cost.`),
wk('How plants move water','Xylem up. Phloem both ways.','potted-plant',`
speeds up water loss|wind, heat, bright light, dry air|Water vapour leaves the leaf more quickly.
slows down water loss|damp air, darkness, cold|Closed stomata or wet air slow it down.`,`
xylem = tubes that carry water up a plant
phloem = tubes that carry sugar around a plant
transpiration = the loss of water from leaves
translocation = the movement of sugar in a plant
guard cells = the two cells that open and close a stoma
root hair cell = a cell with a long arm to take in water
potometer = a tool to measure how much water a shoot takes up`,`
How do root hairs take in minerals?|By active transport|By diffusion only|By osmosis|There is less in the soil than in the cell, so it takes energy.
What are xylem tubes made from?|Dead cells joined end to end, with lignin|Living cells full of sugar|Nerves|Lignin makes them strong.
When do guard cells open the hole?|When they are full of water|When they are dry|At night only|They swell and bend apart.
Why are most stomata under the leaf?|It is cooler and shaded there|To catch rain|To hide from bees|So less water is lost.
What pulls water up a tall tree?|Water leaving the leaves|A pump in the roots|Gravity|One long stream is drawn up behind it.
Why does a cactus have spines, not leaves?|To lose less water|To look nice|To make more food|Spines have a very small surface.
What do phloem cells have in their end walls?|Tiny holes|Locks|Lignin|Sugar can pass from cell to cell.`),
wk('Respiration and exercise','Oxygen debt is real.','person-running',`
is true of aerobic respiration|it needs oxygen, it gives out a lot of energy, it makes carbon dioxide and water|It is the one you use most of the time.
is true of respiration in a sprinting muscle|it makes lactic acid, it happens without oxygen, it makes muscles tired|This is anaerobic respiration.`,`
aerobic = with oxygen
anaerobic = without oxygen
lactic acid = what tired muscles make without oxygen
oxygen debt = the extra oxygen you need after hard exercise
fermentation = yeast turning sugar into alcohol and carbon dioxide
mitochondria = the parts of a cell where aerobic respiration happens
exothermic = giving out energy`,`
What is the word equation for aerobic respiration?|Glucose + oxygen → carbon dioxide + water|Carbon dioxide + water → glucose + oxygen|Glucose → lactic acid|It gives out energy.
What does yeast make without oxygen?|Ethanol and carbon dioxide|Lactic acid|Oxygen|That is how bread rises and beer is made.
Why do you still pant after a race?|To pay back the oxygen debt|To cool the lungs|To lose weight|Oxygen helps to break down the lactic acid.
Where does the blood take lactic acid?|To the liver|To the kidneys|To the skin|There it is turned back to glucose.
What goes up when you run?|Heart rate, breathing rate, breath size|Heart rate only|Nothing|Muscles need more oxygen and glucose.
Why do living things need energy?|To move, keep warm and build molecules|To make light|To get lighter|Plants need it too.
Does respiration mean breathing?|No, it is a reaction in cells|Yes|Only at night|Breathing just brings in the air.`),
wk('The periodic table','Same group, same habits.','atom-symbol',`
is in Group 1|lithium, sodium, potassium|They have 1 electron in the outer shell.
is in Group 7|fluorine, chlorine, bromine, iodine|They have 7 electrons in the outer shell.
is in Group 0|helium, neon, argon|They have full outer shells, so they hardly react.`,`
group = a column of the periodic table
period = a row of the periodic table
alkali metals = the soft, fast-reacting metals in Group 1
halogens = the elements in Group 7
noble gases = the elements in Group 0
displacement = when a more reactive element takes the place of another
transition metals = the hard metals in the middle block`,`
Why did Mendeleev leave gaps?|For elements not yet found|He ran out of time|To make it neat|He even told people what they would be like, and he was right.
What decides the order today?|The number of protons|The weight|The colour|It is called the atomic number.
What happens as you go down Group 1?|They react faster|They react more slowly|They turn to gas|The outer electron is further out and easier to lose.
What happens as you go down Group 7?|They react more slowly|They react faster|They turn into metals|It is harder to pull in one more electron.
What do you see when sodium meets water?|It fizzes, floats and melts into a ball|It sinks and sleeps|It turns to gold|It makes hydrogen and an alkali.
Chlorine is added to potassium bromide. What happens?|It turns orange as bromine is made|Nothing|It freezes|Chlorine is more reactive, so it pushes bromine out.
Why are noble gases calm?|Their outer shell is full|They are cold|They are heavy|They have no need to share or swap.
What is iodine like at room temperature?|A grey solid|A green gas|A clear liquid|Warm it and it gives a purple gas.`),
wk('Moles','A mole is a number, like a dozen. A very big one.','input-numbers',`
is one mole|12 g of carbon, 18 g of water, 44 g of carbon dioxide|Its mass in grams is the same as its formula mass.
is two moles|24 g of carbon, 36 g of water, 88 g of carbon dioxide|It is twice the formula mass in grams.`,`
mole = 6.02 × 10²³ particles
Avogadro constant = the number of particles in one mole
formula mass = the masses of all the atoms added up
limiting reactant = the one that runs out first
excess = more than you need
yield = how much you really make
atom economy = how much of what you start with ends up useful`,`
How do you find moles?|Mass ÷ formula mass|Mass × formula mass|Formula mass ÷ mass|36 g of water ÷ 18 = 2 moles.
How many moles are in 10 g of calcium carbonate (100)?|0.1|10|1,000|10 ÷ 100 = 0.1.
What is the mass of 3 moles of water (18)?|54 g|6 g|21 g|3 × 18 = 54.
How many molecules are in 2 moles?|1.204 × 10²⁴|6.02 × 10²³|2|2 × 6.02 × 10²³.
You could make 20 g and you make 15 g. What is the yield?|75%|133%|5%|15 ÷ 20 × 100 = 75.
Why is the yield never really 100%?|Some is lost, or does not react|Atoms vanish|The scales lie|Some may stick to the filter paper.
2Mg + O₂ → 2MgO. How many moles of oxygen does 4 moles of magnesium need?|2|4|8|Two of Mg to one of O₂.
What volume does 1 mole of any gas fill at room temperature?|24 dm³|1 dm³|100 dm³|It is the same for every gas.`),
wk('How strong is a solution?','Grams per cubic decimetre.','test-tube',`
is an alkali that you could titrate|sodium hydroxide, potassium hydroxide, limewater|Their pH is above 7.
is an acid that you could titrate|hydrochloric acid, nitric acid, sulfuric acid|Their pH is below 7.`,`
concentration = how much is dissolved in each cubic decimetre
titration = finding the exact amount of acid that neutralises an alkali
burette = a long tube with a tap that lets out drops
pipette = a tube that measures one exact volume
indicator = a dye that changes colour with pH
concordant = within 0.1 cm³ of each other
strong acid = an acid that splits up fully in water`,`
How many cm³ are in 1 dm³?|1,000|100|10|It is the same as one litre.
5 g is dissolved in 0.25 dm³. What is the concentration?|20 g/dm³|1.25 g/dm³|5 g/dm³|5 ÷ 0.25 = 20.
How many moles are in 0.5 dm³ of 2 mol/dm³ acid?|1|4|2.5|Volume × concentration = 0.5 × 2.
Why do you put a white tile under the flask?|To see the colour change|To keep it warm|To stop spills|The end point is just one drop.
Why do you swirl the flask?|To mix it|To cool it|To see the bottom|Then you do not go past the end point.
Which results should you use for the mean?|The concordant ones|All of them|The first one|Leave out the rough one.
The pH goes from 3 to 2. How does the H⁺ ion count change?|10 times more|Half|1 more|Each step of pH is 10 times.
Is a strong acid the same as a concentrated one?|No|Yes|Only for vinegar|Strong is about splitting up. Concentrated is about how much there is.`),
wk('Metals from rock','How badly does it want to stay in the rock?','pick',`
is got out by electricity|aluminium, sodium, magnesium|They are above carbon in the reactivity series.
is got out with carbon|iron, zinc, copper|They are below carbon in the reactivity series.
is found as a metal in the ground|gold, platinum|They hardly react with anything.`,`
ore = rock with enough metal in it to be worth digging
oxidation = losing electrons, or gaining oxygen
reduction = gaining electrons, or losing oxygen
reactivity series = metals in order of how fast they react
phytomining = using plants to take in copper from the soil
bioleaching = using bacteria to get copper out
alloy = a mix of a metal with something else`,`
What does OIL RIG stand for?|Oxidation is loss, reduction is gain|Oil is lost, rig is gone|Oxygen in, rust is good|It is about electrons.
Iron oxide + carbon. What is reduced?|Iron oxide|Carbon|Nothing|It loses its oxygen.
Why is aluminium dear to make?|It takes a lot of electricity|It is rare|It is heavy|Yet it is one of the most common metals in the rocks.
Why is cryolite added to aluminium oxide?|To lower the melting point|To add colour|To make it magnetic|That saves energy.
Zinc is put in copper sulfate. What do you see?|Copper on the zinc, and less blue|It explodes|Nothing|Zinc is more reactive, so it takes copper’s place.
What needs to be there for iron to rust?|Water and oxygen|Only water|Only salt|Salt makes it faster.
How does zinc protect a steel bucket?|It reacts first|It is magnetic|It is warm|This is called galvanising, and the zinc is the sacrifice.
Why is an alloy harder than a pure metal?|Atoms of other sizes stop the layers sliding|It is wet|It has no atoms|Pure gold is too soft for a ring.`),
wk('Series and parallel','One loop, or many.','electric-plug',`
is true of a series circuit|the current is the same everywhere, the resistances add up, one broken bulb stops it all|There is only one path.
is true of a parallel circuit|each branch gets the full voltage, the currents in the branches add up, one bulb can go off alone|There is more than one path.`,`
series = in one single loop
parallel = on separate branches
ammeter = a meter that you put in line to measure current
voltmeter = a meter that you put across a part
resistor = a part that slows the current
charge = what flows in a circuit, measured in coulombs
potential difference = the proper name for voltage`,`
Three resistors of 2 Ω, 3 Ω and 5 Ω are in series. What is the total?|10 Ω|2 Ω|30 Ω|Just add them.
Two resistors are in parallel. What is the total like?|Less than the smallest one|More than the biggest|The same as one|There are more paths for the current.
A 12 V battery feeds two equal bulbs in series. What does each get?|6 V|12 V|24 V|They share it.
A 12 V battery feeds two bulbs in parallel. What does each get?|12 V|6 V|24 V|Each branch goes right back to the battery.
How is your home wired?|In parallel|In series|In a star|So the fridge stays on when the light goes off.
Charge = current × time. How much flows with 2 A for 60 s?|120 C|30 C|62 C|2 × 60 = 120.
Where does an ammeter go?|In line with the part|Across the part|Next to it, not joined|All of the current must go through it.`),
wk('Parts of a circuit','Every part has its own graph.','radio',`
changes with heat or light|a thermistor, an LDR|These are used as sensors.
lets current go only one way|a diode, an LED|Its resistance is huge the other way.
gets hot and glows|a filament lamp, an old light bulb|As it heats up, its resistance rises.`,`
thermistor = a part whose resistance falls as it gets hotter
LDR = a part whose resistance falls as it gets brighter
diode = a part that lets current flow one way only
ohmic conductor = a part that gives a straight line on a graph of current and voltage
filament = the thin wire that glows in a lamp
static electricity = charge that builds up when things are rubbed
electric field = the space round a charge where it can push or pull`,`
Why does the graph for a filament lamp bend?|It gets hot, so the resistance goes up|It is broken|The battery dies|The atoms shake more and get in the way.
Which part would you use to turn on lights at dusk?|An LDR|A diode|A fuse|It feels the dark.
Which part would you use in a fire alarm?|A thermistor|An LDR|A motor|It feels the heat.
What moves when you rub a balloon?|Electrons|Protons|Atoms|The one that gains them is negative.
What do two negative charges do?|Push each other away|Pull together|Nothing|Like charges repel.
Power = current² × resistance. What is it for 3 A and 4 Ω?|36 W|12 W|48 W|3 × 3 × 4 = 36.
A wire is twice as long. What happens to its resistance?|It doubles|It halves|Nothing|There are twice as many atoms in the way.
What makes a spark?|Charge jumping through the air|Fire|Magnets|The voltage has got too big.`),
wk('Density and gas pressure','Squash it. Heat it. Watch it push.','balloon',`
raises the pressure of a gas|heating it, squashing it, adding more gas|Particles hit the walls harder or more often.
lowers the pressure of a gas|cooling it, giving it more room, letting some out|Particles hit the walls less.`,`
density = how much mass is packed into each cubic metre
internal energy = all the energy of the particles in a thing
latent heat = the energy needed to change state
specific heat capacity = the energy to heat 1 kg by 1 °C
pressure = force on each square metre
Brownian motion = the jiggling of tiny bits hit by air or water
displacement can = a can with a spout, to find the volume of an odd shape`,`
How do you find the volume of a stone?|Put it in water and see how much it moves|Weigh it|Melt it|Archimedes thought of it in his bath.
A block is 240 g and 30 cm³. What is its density?|8 g/cm³|7,200 g/cm³|210 g/cm³|240 ÷ 30 = 8.
Will a block of 0.9 g/cm³ float on water?|Yes|No|Only when hot|Water is 1 g/cm³.
You halve the volume of a gas at the same temperature. What happens to the pressure?|It doubles|It halves|Nothing|Pressure × volume stays the same.
Gas at 100 kPa fills 6 m³. What is the pressure in 2 m³?|300 kPa|33 kPa|200 kPa|100 × 6 ÷ 2 = 300.
Why does ice at 0 °C stay at 0 °C as it melts?|The energy goes on breaking bonds|The heat is lost|It is magic|This is latent heat.
Why does a bike pump get warm?|You do work on the gas|The sun|Friction with the road|Work done on a gas gives it more energy.`),
wk('Springs and stretching','F = k × e, up to a limit.','clamp',`
is stored as elastic energy|energy in a pulled bow, energy in a squashed spring, energy in a stretched band|It comes back when you let go.
is stored as gravitational energy|energy in a book on a shelf, energy in a lifted weight, energy in water behind a dam|It comes from being high up.`,`
extension = how much longer it has got
spring constant = the force needed to stretch it by 1 m
limit of proportionality = where the graph stops being straight
elastic = able to go back to its first shape
inelastic = stretched for good
Hooke’s law = double the force, double the stretch
newton = the unit of force`,`
A 10 cm spring is now 14 cm. What is the extension?|4 cm|14 cm|24 cm|Take away the first length.
A spring has k = 50 N/m. What force stretches it by 0.2 m?|10 N|250 N|50.2 N|50 × 0.2 = 10.
6 N stretches a spring by 0.03 m. What is k?|200 N/m|0.18 N/m|18 N/m|6 ÷ 0.03 = 200.
How many forces do you need to stretch a thing?|At least two|One|None|One force alone would just move it.
What does the slope of a force and extension graph tell you?|The spring constant|The mass|The speed|Steeper means stiffer.
Elastic energy = ½ke². What is it for k = 200 N/m and e = 0.1 m?|1 J|10 J|20 J|½ × 200 × 0.01 = 1.
How do you make this test safer?|Wear goggles|Turn off the light|Use longer hair|A spring could snap.`),
back('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: forces, waves, hormones, equilibrium ---- */
wk('Turning and pressing','Longer spanner, easier turn.','wrench',`
is a lever|a seesaw, a spanner, a pair of scissors, a crowbar|It turns about a pivot.
uses pressure in a liquid|a car brake, a digger arm, a car jack|The liquid passes the push along.`,`
moment = the turning effect of a force
pivot = the point that a thing turns about
gear = a wheel with teeth that passes on a turn
upthrust = the push up from a liquid
atmosphere = the layer of air round the Earth
fluid = a liquid or a gas
pascal = the unit of pressure`,`
A 20 N force acts 0.5 m from a pivot. What is the moment?|10 N m|40 N m|20.5 N m|Force × distance.
A 300 N child sits 2 m from the pivot. Where must a 400 N child sit?|1.5 m away|2 m away|2.5 m away|300 × 2 = 600, and 600 ÷ 400 = 1.5.
A small gear turns a gear with twice as many teeth. What happens?|It turns at half the speed with more force|It turns twice as fast|It stops|What you lose in speed, you gain in turn.
Pressure = force ÷ area. What is it for 60 N on 0.02 m²?|3,000 Pa|1.2 Pa|300 Pa|60 ÷ 0.02 = 3,000.
Why does pressure grow as you dive?|There is more water above you|It is colder|Fish push you|Your ears can feel it.
Why is the air thinner on Everest?|There is less air above|It is windy|It is nearer the Sun|So the pressure is only about a third.
When does a thing float?|When the upthrust equals its weight|When it is small|When it is warm|It sinks until it pushes aside its own weight of water.`),
wk('Momentum','Mass × velocity. It is never lost.','racing-car',`
makes a crash gentler|an air bag, a seat belt, a crumple zone, a crash mat|It makes the stop last longer.
makes a crash worse|more speed, more mass, a hard wall|There is more momentum to lose, or less time.`,`
momentum = mass times velocity
conserved = the same before and after
collision = two things hitting
recoil = the kick back when something is fired
crumple zone = the part of a car that folds up in a crash
closed system = one with no outside forces
impulse = force times time`,`
What is the momentum of a 60 kg runner at 5 m/s?|300 kg m/s|12 kg m/s|65 kg m/s|60 × 5 = 300.
A 2 kg trolley at 3 m/s sticks to a still 1 kg trolley. How fast do they go?|2 m/s|3 m/s|1 m/s|6 ÷ 3 = 2.
A gun fires a shell forwards. What does the gun do?|Moves back|Stays still|Moves forwards|The total was zero, and it stays zero.
Why do you bend your knees as you land?|To take longer to stop|To jump again|To look good|A longer time means a smaller force.
Force = change in momentum ÷ time. 600 kg m/s is lost in 0.2 s. What is the force?|3,000 N|120 N|600 N|600 ÷ 0.2 = 3,000.
Two skaters push apart. The light one goes...|faster|slower|nowhere|Equal and opposite momentum.
Is momentum a vector?|Yes, it has a direction|No|Only for cars|Going left can be negative.`),
wk('Waves','They carry energy, not stuff.','water-wave',`
is a transverse wave|light, a wave on a rope, radio waves|It shakes at right angles to the way it goes.
is a longitudinal wave|sound, ultrasound, a push along a spring|It shakes back and forth the way it goes.`,`
amplitude = the height of a wave from the middle
wavelength = the length of one full wave
frequency = how many waves pass each second
hertz = one wave a second
period = the time for one wave
refraction = bending as a wave changes speed
reflection = bouncing off a surface`,`
Wave speed = frequency × wavelength. What is it for 50 Hz and 6 m?|300 m/s|8.3 m/s|56 m/s|50 × 6 = 300.
What is the period of a 20 Hz wave?|0.05 s|20 s|0.5 s|1 ÷ 20 = 0.05.
A duck sits on a pond as waves go by. What does it do?|Bobs up and down|Goes with the wave|Sinks|The water does not travel along. Only the energy does.
What does a louder sound have?|A bigger amplitude|A longer wavelength|A higher speed|Higher notes have a higher frequency.
What can most young people hear?|20 to 20,000 Hz|1 to 100 Hz|1 to 1 million Hz|Above that is ultrasound.
What are S-waves from an earthquake unable to cross?|Liquid|Rock|Ice|That is how we know that the outer core is liquid.
How do ships measure the depth of the sea?|They time an echo|They use a stick|They smell it|Halve the time, as the sound goes there and back.
How do you measure a wave in a ripple tank?|Measure ten and divide by 10|Guess one|Use a scale|It makes the error smaller.`),
wk('The electromagnetic spectrum','Radio, micro, infra-red, light, UV, X, gamma.','rainbow',`
can harm living cells|X-rays, gamma rays, ultraviolet|They carry enough energy to damage DNA.
is used to send messages|radio waves, microwaves, visible light in fibres|They pass through air, space or glass.`,`
radio waves = the longest waves, for TV and radio
microwaves = waves for phones, satellites and cooking
infra-red = waves you feel as heat
ultraviolet = waves that give you a tan and can harm the skin
X-rays = waves that go through flesh but not bone
gamma rays = the waves with the most energy
ionising = able to knock electrons off atoms`,`
What do all of these waves share?|They go at the speed of light in space|The same wavelength|The same energy|It is 300 million metres a second.
Which has the highest frequency?|Gamma rays|Radio waves|Red light|It has the shortest wavelength too.
Which colour of light has the longest wavelength?|Red|Violet|Green|Red is next to infra-red.
Which surface gives out the most infra-red?|Matt black|Shiny silver|Shiny white|It is the best at taking it in as well.
Why can satellites use microwaves?|They pass through the air with ease|They are warm|They are heavy|Radio waves can bounce off a high layer of the air.
How does the radiographer stay safe?|They stand behind a screen|They hold their breath|They wear a hat|They work with X-rays all day long.
How are gamma rays used to help people?|To kill cancer cells|To cook|To light a room|They also clean surgical tools.
What does an aerial do?|Turns radio waves into a current|Makes light|Cools the air|Then your radio can turn it into sound.`),
wk('Light and lenses','Bend it to see better.','glasses',`
is true of a convex lens|it is fat in the middle, it brings rays together, it fixes long sight|It is also called a converging lens.
is true of a concave lens|it is thin in the middle, it spreads rays out, it fixes short sight|It is also called a diverging lens.`,`
convex = curving out
concave = curving in
focal length = the distance from a lens to where rays meet
normal = a line at right angles to a surface
real image = one that you can put on a screen
virtual image = one that you see but cannot put on a screen
opaque = letting no light through`,`
What is the law of reflection?|The angles in and out are equal|Light stops|The angles add up to 180°|Measure both from the normal.
Light goes from air into glass. Which way does it bend?|Towards the normal|Away from the normal|Backwards|It slows down in glass.
Why does a red book look red?|It reflects red and takes in the rest|It makes red light|It takes in red|White reflects them all.
What colour does a red book look in blue light?|Black|Red|Purple|There is no red light for it to reflect.
What does a blue filter do?|Lets only blue through|Turns light blue|Adds blue|It takes in all the other colours.
What is the image like in a magnifying glass?|Bigger, upright and virtual|Small and upside down|Real and flat|You hold the thing closer than the focal length.
Image is 6 cm tall. The thing is 2 cm tall. What is the magnification?|3|4|12|6 ÷ 2 = 3. It has no unit.`),
wk('Blood sugar','Insulin down. Glucagon up.','candy',`
is true of type 1 diabetes|it often starts in childhood, the pancreas makes little or no insulin, it is treated with insulin|The body needs insulin from outside.
is true of type 2 diabetes|cells stop responding to insulin, it is linked to obesity, diet and exercise often help|It is by far the more common type.`,`
insulin = the hormone that lowers blood sugar
glucagon = the hormone that raises blood sugar
glycogen = a store of sugar in the liver and muscles
pancreas = the organ that watches your blood sugar
homeostasis = keeping things steady inside the body
negative feedback = a change that sets off its own correction
receptor = a part that senses a change`,`
You eat a big cake. What does the pancreas do?|Lets out insulin|Lets out glucagon|Sleeps|Blood sugar has gone up.
What does insulin tell cells to do?|Take in glucose|Let out glucose|Divide|The liver stores the extra as glycogen.
You have not eaten for hours. Which hormone rises?|Glucagon|Insulin|Bile|It tells the liver to turn glycogen into glucose.
Why does glucose in urine worry a doctor?|It may be a sign of diabetes|It means a cold|It is normal|Healthy kidneys take all of it back.
Who first used insulin on a person?|Banting and Best’s team, in 1922|Fleming, in 1928|Jenner, in 1796|The first patient was Leonard, aged 14.
Glucagon and glycogen. Which is the hormone?|Glucagon|Glycogen|Both|You need glucagon when the glucose is gone!
Where does insulin travel?|In the blood|In nerves|In the lungs|All hormones do.`),
wk('Keeping cool, keeping clean','Skin, sweat and two busy kidneys.','thermometer',`
happens when you are too hot|sweat comes out, blood vessels in the skin get wider|Heat leaves the skin.
happens when you are too cold|you shiver, blood vessels in the skin get narrower, tiny hairs stand up|The body holds on to its heat.`,`
vasodilation = blood vessels in the skin getting wider
vasoconstriction = blood vessels in the skin getting narrower
urea = the waste made from extra amino acids
kidney = an organ that cleans the blood
ADH = the hormone that tells the kidneys to save water
dialysis = cleaning the blood with a machine
hypothalamus = the part of the brain that checks your temperature`,`
How does sweat cool you?|It takes heat away as it evaporates|It is cold|It blocks the sun|That is why damp days feel worse.
Why do you shiver?|Muscles respire more, and that makes heat|To shake off snow|You are afraid|Muscles give out heat when they work.
Where is urea made?|In the liver|In the kidneys|In the bladder|The kidneys then filter it out.
You drink very little. What does your urine do?|Turns darker, with less water|Turns clear|Stops for good|More ADH is let out.
What do kidneys take back into the blood?|All the glucose, and some water and ions|All the urea|Nothing|They filter first, then take back what is good.
Why might a person choose a transplant over dialysis?|No more hours on a machine|It has no risk|It is instant|But they must take drugs to stop rejection.
What is core body temperature?|About 37 °C|About 30 °C|About 42 °C|Enzymes work best there.`),
wk('Hormones and new life','A 28-day story told by four hormones.','baby-bottle',`
is a hormone in the menstrual cycle|FSH, LH, oestrogen, progesterone|They are messages carried in the blood.
is a barrier method of contraception|a condom, a diaphragm|It stops sperm from getting to the egg.`,`
FSH = the hormone that makes an egg ripen
LH = the hormone that sets the egg free
oestrogen = the hormone that builds up the lining of the womb
progesterone = the hormone that keeps the lining in place
testosterone = the main hormone made by the testes
ovulation = when an egg is let out
IVF = joining egg and sperm in a lab`,`
On about which day is an egg let out?|Day 14|Day 1|Day 28|Of a 28-day cycle. It is different for different people.
What happens on day 1 of the cycle?|A period begins|An egg is let out|FSH stops|The lining of the womb breaks down.
What makes up the pill?|Hormones that stop eggs ripening|Vitamins|Antibiotics|They hold back FSH.
Which method also helps to stop infections?|Condoms|The pill|An implant|It is a barrier.
What happens in IVF?|Eggs are fertilised in a dish and put in the womb|An egg is frozen for ever|Sperm are painted|The name means in glass.
What is one problem with IVF?|It does not always work|It is quick|It is free for all|It can be hard on the body and on the mind.
What does adrenaline do?|Gets you ready for fight or flight|Makes you sleep|Grows bones|Your heart beats faster to send oxygen to muscles.
What does thyroxine control?|Your metabolic rate|Your eye colour|Your height only|It is kept steady by negative feedback.`),
wk('Reactions that go both ways','Push it, and it pushes back.','left-right-arrow',`
moves the balance towards fewer gas molecules|raising the pressure|The system tries to bring the pressure down.
moves the balance the endothermic way|raising the temperature|The system tries to cool itself down.
does not move the balance at all|adding a catalyst|It only gets you there faster.`,`
reversible = able to go both ways
equilibrium = when both ways go at the same rate
Le Chatelier’s principle = change it, and it moves to undo the change
anhydrous = with no water in it
hydrated = with water in its crystals
closed vessel = one where nothing gets in or out
forward reaction = the one that goes left to right`,`
What does ⇌ mean?|The reaction goes both ways|Equal mass|Stop|Two half arrows.
Blue copper sulfate is heated. What happens?|It turns white and gives off water|It turns black|It explodes|Add water and it goes blue again.
At equilibrium, has the reaction stopped?|No, both ways go at the same rate|Yes|Only when cold|So the amounts stay the same.
The forward reaction gives out heat. What does heating do?|Makes less product|Makes more product|Nothing|It pushes it back the other way.
You add more reactant. What happens?|More product is made|Less product is made|It freezes|It uses up some of what you added.
N₂ + 3H₂ ⇌ 2NH₃. How many gas molecules are on each side?|4 and 2|3 and 2|2 and 4|So high pressure helps to make ammonia.
One way takes in 50 kJ. What does the other way do?|Gives out 50 kJ|Takes in 50 kJ|Gives out 100 kJ|Energy is conserved.`),
wk('Feeding the world: ammonia','Bread from air.','sheaf-of-rice',`
is used in the Haber process|nitrogen, hydrogen, an iron catalyst|They make ammonia.
is found in an NPK fertiliser|nitrates, phosphates, potassium salts|Plants need N, P and K.`,`
Haber process = the way we make ammonia from nitrogen and hydrogen
fertiliser = plant food that you add to soil
compromise = a choice between two good things
recycle = use again
ammonia = NH₃, a gas with a sharp smell
phosphate rock = a rock that is treated with acid for plant food
formulation = a mix made to an exact recipe`,`
Where does the nitrogen come from?|The air|The sea|Rocks|Air is about 78% nitrogen.
Where does the hydrogen mostly come from?|Natural gas|The air|Coal ash|Making it gives out carbon dioxide.
What are the conditions for the Haber process?|450 °C, 200 atmospheres, iron|20 °C, 1 atmosphere, gold|1,000 °C, no pressure, zinc|It is a compromise.
Why not use a much lower temperature?|It would be far too slow|It would explode|It would cost more|You would get more in the end, but you would wait too long.
Why not use an even higher pressure?|It is costly and dangerous|It makes no ammonia|It is too slow|The pipes must be very strong.
What happens to nitrogen and hydrogen that did not react?|They are used again|They are let out|They are burned|The ammonia is cooled to a liquid and taken away.
What did Fritz Haber’s work also make possible?|Explosives in World War I|The telephone|Television|Science can feed people and hurt them.
What can too much fertiliser do to a lake?|Make algae grow until fish have no oxygen|Make it warm|Make it salty|It is called eutrophication.`),
wk('Alkanes, alkenes, alcohols','One bond more changes everything.','fuel-pump',`
is an alkane|methane, ethane, propane, butane|All of the bonds are single.
is an alkene|ethene, propene, butene|There is a double bond between two carbons.
is an alcohol|methanol, ethanol, propanol|They have an OH group.`,`
saturated = with only single bonds between carbons
unsaturated = with a double bond between two carbons
functional group = the part of a molecule that decides how it reacts
homologous series = a family of molecules that react in the same way
cracking = breaking long chains into short ones
carboxylic acid = an acid with a COOH group, as in vinegar
ester = a sweet-smelling molecule made from an acid and an alcohol`,`
What is the formula for alkanes?|CₙH₂ₙ₊₂|CₙH₂ₙ|CₙHₙ|Methane is CH₄: 2 × 1 + 2 = 4.
What is the formula for ethene?|C₂H₄|C₂H₆|CH₄|Alkenes have twice as many H as C.
How do you test for an alkene?|Bromine water goes from orange to clear|A lit splint goes out|Limewater goes milky|The double bond opens and takes in the bromine.
What is cracking for?|To make petrol and alkenes from long chains|To make cola|To crack rock|Short chains are worth more.
How can you make ethanol from sugar?|With yeast, warm, with no air|With ice|With iron at 450 °C|This is fermentation.
How else is ethanol made?|From ethene and steam|From sand|From salt|It is fast and pure, but it uses crude oil.
What is ethanoic acid better known as?|Vinegar|Salt|Soap|About 5% in water.
What do alkanes make when they burn fully?|Carbon dioxide and water|Carbon only|Hydrogen|With too little air they make deadly carbon monoxide.`),
back('Spring look back',15,25,'tulip'),
/* ---- summer term: molecules, air, magnets, space, genes, ecosystems ---- */
wk('Giant molecules','Beads on a string.','beans',`
is a polymer made by living things|DNA, starch, protein, cellulose|Life has made long chains for billions of years.
is a polymer made in a factory|nylon, polythene, polyester, PVC|Chemists join small molecules from oil.`,`
monomer = a small molecule that can join into a chain
polymer = a very long chain molecule
addition polymer = one made when double bonds open and join
condensation polymer = one that lets out a small molecule at each join
nucleotide = the monomer of DNA
amino acid = the monomer of protein
double helix = the twisted ladder shape of DNA`,`
What is the monomer of poly(ethene)?|Ethene|Ethane|Ethanol|Take away the poly.
What is let out as polyester forms?|Water|Oxygen|Gold|So it is a condensation polymer.
How many kinds of nucleotide does DNA have?|4|20|2|A, T, C and G.
What is the monomer of starch?|Glucose|Amino acid|Ethene|Your enzymes cut it back into sugar.
Why do most plastics last so long in the ground?|Microbes cannot break them down|They are cold|They are alive|The C–C chain is too strong for them.
Which plastic can be melted and moulded again?|Thermosoftening|Thermosetting|Neither|It has no strong links between its chains.
What did Rosalind Franklin help to show?|The shape of DNA|The shape of the Earth|The moon’s age|Her X-ray photo 51 was the key.`),
wk('Is it pure?','Run a race up the paper.','artist-palette',`
is pure to a chemist|distilled water, 24-carat gold, oxygen|There is only one kind of thing in it.
is a formulation|paint, medicine, shampoo, fertiliser|It is a mix made to an exact recipe.`,`
pure = with only one element or compound in it
mobile phase = the part that moves, such as water
stationary phase = the part that stays still, such as paper
solvent front = how far the water has climbed
chromatogram = the pattern of spots that you get
flame test = finding a metal by the colour it burns
precipitate = a solid that forms in a liquid`,`
A spot moves 4 cm. The water moves 10 cm. What is the Rf value?|0.4|2.5|14|Spot ÷ water = 4 ÷ 10.
Why draw the start line in pencil?|Pencil does not dissolve|It is neat|It is cheap|Ink would run up the paper too.
What does pure water do that impure water does not?|Boils at exactly 100 °C|Boils over a range|Tastes salty|Impure water boils a little higher.
What does one spot in several solvents suggest?|It may be a pure substance|It is a mix of three|It is broken|A mix would split.
Which metal burns lilac?|Potassium|Sodium|Copper|Sodium is yellow, and copper is green.
Which metal burns crimson?|Lithium|Calcium|Barium|Calcium is orange-red.
Add sodium hydroxide to copper ions. What forms?|A blue solid|A white gas|A red flame|Iron(II) gives green, and iron(III) gives brown.
Why might a lab use a machine for these tests?|It is fast, exact and needs only a tiny bit|It is cheap|It is older|It is called an instrumental method.`),
wk('The story of the air','Volcanoes, then oceans, then green life.','volcano',`
was common in the early air|carbon dioxide, water vapour, methane|Volcanoes let these gases out.
is most of the air today|nitrogen, oxygen|Together they are about 99% of dry air.`,`
atmosphere = the layer of gases round a planet
photosynthesis = how algae and plants made oxygen
sedimentary rock = rock such as limestone that locked up carbon
fossil fuel = coal, oil or gas made from dead living things
algae = simple green life that began to make oxygen
particulates = tiny bits of soot in the air
sulfur dioxide = a gas that makes acid rain`,`
How much of dry air is oxygen?|About 21%|About 78%|About 50%|Nitrogen is about 78%.
How did the oceans form?|Water vapour cooled and fell as rain|Ice from space only|Rivers|It rained for a very long time.
What put the first oxygen in the air?|Algae|Volcanoes|Fish|From about 2.7 billion years ago.
Where did most of the early carbon dioxide go?|Into the sea, rocks and fossil fuels|Into space|Into the Moon|Shells became limestone.
Why is carbon monoxide so dangerous?|You cannot see or smell it, and it stops blood carrying oxygen|It is hot|It is loud|Fit an alarm at home.
What does carbon dioxide make up today?|About 0.04%|About 4%|About 21%|It is a small part with a big effect.
Which gases make acid rain?|Sulfur dioxide and nitrogen oxides|Helium and neon|Oxygen and argon|They come from burning fuels.`),
wk('A warming world','A blanket that is getting thicker.','globe-showing-europe-africa',`
is a greenhouse gas|carbon dioxide, methane, water vapour|It takes in the heat that the Earth gives out.
is not a greenhouse gas|nitrogen, oxygen, argon|It lets that heat go straight through.`,`
greenhouse effect = gases holding heat in like a blanket
carbon footprint = all the greenhouse gases that a thing gives out in its life
climate change = a long-term change in weather patterns
peer review = when other scientists check the work
renewable = never running out
carbon capture = trapping carbon dioxide before it gets out
deforestation = cutting down forests`,`
What would the Earth be like with no greenhouse effect?|Far too cold for us|Just the same|Hotter|It would be about −18 °C on average.
Which human activity makes the most methane?|Farming cows and rice|Flying|Reading|Landfill makes methane too.
How do we know what the air was like long ago?|Bubbles trapped in old ice|Old books|Guessing|Ice cores go back 800,000 years.
Which is an effect of climate change?|Rising sea levels|More hours in a day|A bigger Moon|Ice melts, and warm water takes up more room.
Why is it hard to be sure what will happen?|The climate is a very complex system|No one measures it|It never changes|Models are good, but they are still models.
How could you cut your carbon footprint?|Walk, waste less food, use less power|Leave the lights on|Fly more|Small things add up. Big rules do more.
What does peer review help to stop?|False claims|Rain|Costs|Others must be able to repeat the work.`),
wk('Magnets and motors','Thumb, first finger, second finger.','magnet',`
is a magnetic metal|iron, nickel, cobalt, steel|These are pulled by a magnet.
is not a magnetic metal|copper, aluminium, gold, tin|A magnet does not pull these.`,`
magnetic field = the space where a magnet can push or pull
solenoid = a long coil of wire
electromagnet = a magnet that you can switch on and off
induced magnet = a metal that is a magnet only when near another
motor effect = the push on a wire that carries a current in a field
Fleming’s left-hand rule = a way to find which way the wire moves
tesla = the unit of magnetic field strength`,`
Which way do field lines go?|From north to south|From south to north|In no direction|Where they are close, the field is strong.
How do you make an electromagnet stronger?|More current, more turns, an iron core|Paint it|A longer wire with no coils|All three help.
In Fleming’s left-hand rule, what is the first finger?|Field|Current|Motion|First finger Field, seCond finger Current, thuMb Motion.
F = B × I × l. What is it for 0.2 T, 3 A and 0.5 m?|0.3 N|3.7 N|30 N|0.2 × 3 × 0.5 = 0.3.
How do you make a motor spin the other way?|Swap the current or the field|Turn it over|Heat it|Swap both and nothing changes!
Why does a motor need a split ring?|To swap the current every half turn|To look nice|To cool it|It keeps the coil going the same way.
How does a loudspeaker work?|A changing current shakes a cone|Air is blown|A battery sings|The coil moves in and out in a field.
Why does a compass point north?|The Earth is a giant magnet|It likes the cold|The Sun pulls it|Its core is mostly iron.`),
wk('Making electricity','Move a magnet, make a current.','wind-face',`
makes the voltage bigger|a faster magnet, more turns, a stronger magnet|The wire cuts more field lines each second.
makes no voltage|a magnet at rest in a coil, a coil at rest next to a magnet|Nothing is changing.`,`
generator effect = making a voltage by moving a magnet and a wire
transformer = a machine that changes the voltage of a.c.
step-up = making the voltage bigger
step-down = making the voltage smaller
primary coil = the coil where the current goes in
National Grid = the wires that take power round the country
alternating current = a current that keeps changing direction`,`
Why does the Grid use very high voltage?|So the current is low and less heat is lost|So it is faster|To be safe|Heat loss goes with current squared.
What does a transformer need to work?|Alternating current|Direct current|A battery|The field must keep changing.
A transformer has 100 turns in and 1,000 turns out. 20 V goes in. What comes out?|200 V|2 V|1,120 V|10 times the turns, 10 times the volts.
What is the core of a transformer made of?|Iron|Copper|Wood|It is easy to magnetise.
What does a dynamo on a bike make?|Direct current|Alternating current|Heat only|An alternator makes a.c.
How does a microphone work?|Sound moves a coil and makes a current|A tiny person|Light|It is a loudspeaker the other way round.
What does an induced current always do?|Pushes against the change that made it|Helps the change|Nothing|You have to do work to get electricity.
Vp × Ip = Vs × Is. In: 230 V and 2 A. Out: 23 V. What is the current out?|20 A|0.2 A|2 A|460 ÷ 23 = 20.`),
wk('Stars and space','We are made of star dust.','milky-way',`
happens to a star like the Sun|it becomes a red giant, it ends as a white dwarf|It is not heavy enough to explode.
happens to a much bigger star|it becomes a red supergiant, it explodes as a supernova, it leaves a neutron star or black hole|Its core falls in on itself.`,`
nebula = a giant cloud of gas and dust
protostar = a ball of gas that is starting to get hot
main sequence = the long, steady part of a star’s life
supernova = the explosion of a giant star
red shift = light from far galaxies stretched to longer waves
orbit = a path round another thing in space
Big Bang = the start of space and time`,`
What makes stars shine?|Nuclear fusion|Burning coal|Electricity|Hydrogen joins to make helium.
Why does a star stay the same size for so long?|Gravity in, pressure out, in balance|It is solid|It is cold|This is the main sequence.
Where were elements heavier than iron made?|In supernovas and star crashes|In the Sun|In volcanoes|The gold in a ring is older than the Earth.
What does red shift tell us?|Galaxies are moving away|Space is red|Stars are cold|The further away, the faster they go.
How old is the universe?|About 13.8 billion years|About 4.5 billion years|About 1 million years|The Earth is about 4.5 billion years old.
What is dark matter?|Something with gravity that we cannot see|A black hole|Night|Galaxies spin as if there is much more mass than we see.
A satellite moves to a lower orbit. What happens to its speed?|It goes faster|It goes slower|It stops|Gravity is stronger nearer in.
What is our galaxy called?|The Milky Way|Andromeda|Orion|It has more than 100 billion stars.`),
wk('Genes','Two copies. One wins, or both lose.','dna',`
is homozygous|a plant with two tall alleles, a pea with two green alleles|Homo means the same. Both alleles match.
is heterozygous|a plant with one tall and one short allele, a pea with one green and one yellow allele|Hetero means different. The alleles do not match.`,`
gene = a short piece of DNA that codes for one protein
allele = one version of a gene
dominant = shows up with just one copy
recessive = shows up only with two copies
genotype = the alleles that you have
phenotype = what you see
meiosis = cell division that makes sex cells`,`
How many chromosomes are in a human body cell?|46|23|92|23 pairs.
How many are in an egg or a sperm?|23|46|12|They add up to 46 when they join.
Which chromosomes make a baby male, as a rule?|XY|XX|YY|The sperm brings the X or the Y.
Bb × Bb. What is the chance of bb?|1 in 4|1 in 2|3 in 4|BB, Bb, Bb, bb.
Bb × bb. What is the chance of bb?|1 in 2|1 in 4|All|Bb, bb, Bb, bb.
What did Mendel study?|Pea plants|Mice|Flies|No one saw how great his work was until after he died.
What is the genome?|All the DNA of a living thing|One gene|A cell wall|The human one was first read in full in this century.
How do meiosis and mitosis differ?|Meiosis makes 4 different cells|Meiosis makes 2 the same|There is no difference|Mitosis is for growth and repair.`),
wk('Changing genes','Bred, edited, copied.','lab-coat',`
is a case of selective breeding|cows bred for more milk, dogs bred to be gentle, wheat bred to be short|People pick the parents for many generations.
is a case of genetic engineering|bacteria that make human insulin, crops given a gene to fight insects|A gene is cut out and put into another living thing.`,`
mutation = a change in DNA
cystic fibrosis = a recessive disorder that makes thick mucus
polydactyly = having extra fingers or toes, from a dominant allele
carrier = a person with one recessive allele who is well
vector = something that carries a gene into a cell
GM crop = a plant with a gene put in by people
inbreeding = breeding close relatives`,`
Both parents are carriers of cystic fibrosis. What is the chance that a child has it?|1 in 4|1 in 2|None|The child needs two copies.
One parent is Dd for polydactyly. The other is dd. What is the chance?|1 in 2|1 in 4|All|It is dominant, so one copy is enough.
What cuts a gene out of DNA?|An enzyme|A laser pen|A magnet|Another enzyme sticks it into a plasmid.
Why is a small gene pool a risk?|One new disease could kill them all|They grow too tall|They get bored|Some pedigree dogs have trouble breathing too.
Why do some people worry about GM crops?|They may affect wild plants and insects|They glow|They are blue|Many studies show that they are safe to eat.
What is golden rice?|Rice with a gene to help make vitamin A|Rice with gold|Old rice|It could help to stop blindness.
What does a mutation do most of the time?|Little or nothing|Gives super powers|Kills at once|Just now and then it helps.`),
wk('Evolution','Vary, survive, pass it on.','bird',`
is evidence for evolution|fossils, matching DNA, bacteria that resist drugs|Many kinds of proof tell the same story.
is not evidence for evolution|a comic, a lucky guess, a film about dinosaurs|Science needs things that can be checked.`,`
natural selection = the best suited live on and have young
variation = differences between living things
extinct = with none left alive
species = a group that can breed and have fertile young
speciation = when one species becomes two
fossil = a trace of life from long ago
three-domain system = bacteria, archaea and everything with a nucleus`,`
What are the steps of natural selection?|Variation, survival, breeding, passing on|Wish, try, grow, change|Eat, sleep, run, hide|Living things do not choose to change.
Who came up with the idea at the same time as Darwin?|Alfred Russel Wallace|Isaac Newton|Carl Linnaeus|They published together in 1858.
Why did many people not believe Darwin at first?|It went against religion, and genes were not yet known|He was too young|He never left home|Proof came later.
Why do antibiotics stop working?|The bacteria that resist them survive and breed|The pills get old|We drink too much water|So always finish the course that your doctor gives you.
Why are there few fossils of the first life?|It was soft, so it rotted away|It was too big|No one has looked|Rocks have moved and melted too.
Who gave living things two Latin names?|Linnaeus|Woese|Mendel|Homo sapiens: genus, then species.
Two groups are split by a mountain. What may happen?|They become two species|They turn to stone|Nothing, ever|Each side is selected for in its own way.
Which is one of the best-known superbugs?|MRSA|DNA|ADH|It is a bacterium that resists many antibiotics.`),
wk('Ecosystems and cycles','Everything is used again.','mushroom',`
is a biotic factor|food, predators, disease, rivals|Bio means life.
is an abiotic factor|light, water, temperature, soil pH|A means not.`,`
biotic = living
abiotic = not living
community = all the living things in a place
interdependence = every species needing the others
quadrat = a square frame for counting plants
decomposer = a living thing that breaks down dead matter
biodiversity = the variety of life in a place`,`
How does carbon get into living things?|Photosynthesis|Burning|Breathing out|Plants take in carbon dioxide.
How does carbon get back to the air?|Respiration and burning|Photosynthesis|Freezing|Decomposers respire too.
10 quadrats of 1 m² hold 40 daisies. How many are in a field of 500 m²?|2,000|20,000|400|4 in each m², times 500.
Why put quadrats down at random?|To be fair|To be quick|To find the best spot|You could pick numbers from a hat.
How much energy moves up each step of a food chain?|About a tenth|About half|All|The rest is lost as heat, waste and movement.
What does a transect show?|How life changes along a line|How deep a lake is|How old a tree is|Try it from the sea up the beach.
What is one way to save biodiversity?|Keep hedges and breed rare animals|Burn peat|Fish more|Peat bogs hold a lot of carbon.
Why were wolves put back in Yellowstone?|To keep deer in check, so trees could grow|For films|To scare people|Taking out one species can change them all.`),
wk('Ready for Year 11','Plan it, plot it, doubt it.','scientist',`
is a random error|a slip in reading the scale, a shaky hand on the stopwatch|It changes every time. A mean helps.
is a systematic error|a balance that always starts at 2 g, a ruler with a worn end|It is wrong by the same amount each time.`,`
independent variable = the one that you change
dependent variable = the one that you measure
control variable = the one that you keep the same
anomaly = a result that does not fit
repeatable = you get the same again
reproducible = other people get the same too
uncertainty = how far off a result may be`,`
Which way up does a graph go?|What you change goes along the bottom|What you change goes up the side|Any way|What you measure goes up the side.
Results: 12, 13, 12, 25. What is the mean without the anomaly?|12.3|15.5|25|37 ÷ 3 = 12.3.
What does a line through (0, 0) mean?|Directly proportional|No link|An error|Double one and you double the other.
Range is 0.8. What is the uncertainty?|± 0.4|± 0.8|± 1.6|It is half of the range.
What is a hazard?|Something that could cause harm|How likely harm is|A safety coat|Risk is how likely it is.
How many significant figures has 0.0450?|3|5|2|4, 5 and the last 0.
What does a 6-mark question want?|Linked points in a good order|Six words|A drawing only|Use because and so.
What should you always write with a number?|The unit|Your name|A star|5 what?`),
back('The whole year look back',1,38,'trophy','This is everything you learned in Year 10. Well done for getting here!')
];
}
