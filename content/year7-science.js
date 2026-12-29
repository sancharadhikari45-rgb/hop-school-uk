/* YEAR 7 SCIENCE (ages 11 to 12), THE FIRST YEAR OF SECONDARY SCHOOL. 39 weeks, five lessons in every week.
   Units: the lab, cells, the skeleton, particles, atoms, reactions, acids, forces, speed, sound, light, plants, new life, food webs, electricity, space.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk,back}=KIT.weeks('science',7);
COURSE[7].science=[
/* ---- autumn term: the lab, cells, bones and particles ---- */
wk('Welcome to the lab','Goggles on, hair tied back, bags under the bench.','goggles',`
is safe in a lab|wearing goggles, tying back long hair, standing up to heat things, telling the teacher about a spill|It keeps you from harm.
is not safe in a lab|tasting a chemical, running with a beaker, sitting down to heat acid, leaving bags on the floor|Somebody could be hurt.`,`
Bunsen burner = a gas flame for heating
beaker = a wide glass pot with a lip
conical flask = a glass pot you can swirl
measuring cylinder = measures the volume of a liquid
tripod = three legs that hold things over a flame
hazard = something that could hurt you
risk = how likely it is that you will be hurt`,`
What colour is the safety flame of a Bunsen burner?|Yellow|Blue|Green|You can see it, and it is cooler. The air hole is closed.
Which flame is hottest?|The roaring blue flame|The yellow flame|They are the same|The air hole is open, so the gas burns well.
Why do we stand up to heat things?|To move away fast|To see the clock|To keep warm|If it spills it will not land in your lap.
You read a measuring cylinder. Where do you look?|At the bottom of the curve|At the top of the curve|At the rim|The curve is called the meniscus. Put your eye level with it.
What does a skull on a bottle mean?|Toxic: it can poison you|Pirates|It will burn|Never taste or smell it.
What does a flame on a bottle mean?|It catches fire easily|It is hot now|It is a match|Keep it away from the Bunsen.
What goes under a tripod?|A heatproof mat|Paper|A book|It saves the bench.`),
wk('Measure like a scientist','Units, repeats and the right tool.','straight-ruler',`
is a unit|metre, second, kilogram, newton|It says what you counted in.
is a measuring tool|ruler, stopwatch, balance, thermometer|You read a number from it.
is a kind of graph|bar chart, line graph, scatter graph|It shows a pattern.`,`
accurate = close to the true value
precise = results that are very close to each other
range = the biggest take away the smallest
variable = something that can change
control variable = something you keep the same
conclusion = what your results tell you
repeatable = you get the same result again`,`
What do you use to find the mass of a rock?|A balance|A ruler|A stopwatch|Mass is measured in grams or kilograms.
Which unit is for volume of a liquid?|cm³|cm²|kg|1 cm³ is the same as 1 ml.
Times are 12 s, 13 s, 11 s and 25 s. What do you do with 25?|Check it and leave it out of the mean|Double it|Put it first|It is an anomaly.
What is the mean of 12, 13 and 11?|12|36|13|12 + 13 + 11 = 36, and 36 ÷ 3 = 12
Your data is time and temperature. Which graph?|A line graph|A pie chart|A tally|Both are numbers that can take any value.
Which goes on the bottom axis of a graph?|What you changed|What you measured|The title|The independent variable goes along the bottom.
What should a table heading have as well as a name?|A unit|A picture|Your age|Time (s), for example.`),
wk('Use a microscope','A whole world in a drop of water.','microscope',`
is part of a microscope|the stage, the eyepiece lens, the focus wheel, the objective lens|You can point to it.
is something you look at|an onion skin, a cheek cell, pond water|It goes on a slide.`,`
magnify = make something look bigger
stage = the shelf where the slide sits
eyepiece = the lens you look through
objective lens = the lens close to the slide
slide = a thin strip of glass
cover slip = a tiny thin sheet on top
stain = a dye that makes parts easy to see`,`
Eyepiece ×10, objective ×4. What is the total?|×40|×14|×6|Multiply them: 10 × 4.
Eyepiece ×10, objective ×40. What is the total?|×400|×50|×30|10 × 40 = 400
Which lens do you begin with?|The lowest power|The highest power|Any lens|You see more, so it is easier to find the cell.
Why is the sample thin?|So light can pass through|To save money|So it dries|If it is thick you just see a dark blob.
Why lower the cover slip slowly?|To stop air bubbles|To make a noise|To warm it|Bubbles look like black rings.
Who first used the word cell, in 1665?|Robert Hooke|Isaac Newton|Marie Curie|He looked at cork and saw tiny boxes.
Who saw tiny living things in water first?|Antonie van Leeuwenhoek|Charles Darwin|Albert Einstein|He made his own lenses in the 1670s.`),
wk('Animal and plant cells','Plants have three extra parts.','leafy-green',`
is in both plant and animal cells|the nucleus, the cytoplasm, the cell membrane, mitochondria|All of these cells need it.
is only in a plant cell|the cell wall, chloroplasts, a large vacuole|It helps the plant stand up or make food.`,`
nucleus = controls the cell and holds its DNA
cytoplasm = the jelly where reactions happen
cell membrane = lets some things in and out
mitochondria = where energy is released
cell wall = a strong layer that gives shape
chloroplast = where food is made with light
vacuole = a bag of sap that keeps a cell firm`,`
What is a cell wall made of?|Cellulose|Bone|Glass|It is strong and stiff.
Why are chloroplasts green?|They hold chlorophyll|They hold paint|They are old|Chlorophyll traps the light.
Do onion skin cells have chloroplasts?|No|Yes, lots|Only at night|An onion bulb grows under the ground with no light.
Which part acts like the walls and gates of a castle?|The cell membrane|The vacuole|The cytoplasm|It chooses what goes through.
Which part lets energy out of food?|Mitochondria|The cell wall|The vacuole|It is called respiration.
A cell has a wall and chloroplasts. What is it from?|A leaf|A dog|Your cheek|Animal cells have neither.
What happens to a plant when its vacuoles lose water?|It wilts|It flies|It turns to stone|The cells go soft and floppy.`),
wk('Cells with special jobs','The shape fits the job.','brain',`
is a special animal cell|a red blood cell, a nerve cell, a sperm cell, a muscle cell|It is found in animals.
is a special plant cell|a root hair cell, a leaf palisade cell|It is found in plants.`,`
red blood cell = carries oxygen round the body
nerve cell = carries messages fast
root hair cell = takes in water from soil
palisade cell = packed with chloroplasts to make food
muscle cell = can get shorter and pull
egg cell = joins with a sperm to start a new life
specialised = made for one special job`,`
Why does a red blood cell have no nucleus?|To leave room for oxygen|It lost it|It is dead|It is a bendy disc full of haemoglobin.
Why is a nerve cell so long?|To carry messages a long way|To look good|To hold water|One can go from your back to your toe.
Why does a root hair cell stick out?|To give it more surface|To hold hands|To see|More surface means more water taken in.
Where in a leaf are palisade cells?|Near the top|Near the bottom|In the stalk|That is where most light lands.
Why does a sperm cell have a tail?|To swim|To hold on|To eat|It must reach the egg.
Why do muscle cells have many mitochondria?|They need lots of energy|They are green|To make sap|They pull all day long.
Do root hair cells have chloroplasts?|No|Yes|Only in rain|There is no light under the soil.`),
wk('One cell is enough','Some living things are just one cell.','petri-dish',`
is made of one cell|an amoeba, a bacterium, yeast, euglena|The whole living thing is one cell.
is made of many cells|a frog, a daisy, a human, an ant|It has cells for different jobs.`,`
unicellular = made of one cell
multicellular = made of many cells
amoeba = a one-celled blob that changes shape
euglena = one cell that swims and makes food
flagellum = a tail that whips to swim
binary fission = one cell splits into two
diffusion = spreading out from a lot to a little`,`
How does an amoeba eat?|It flows round its food|With teeth|With a straw|Then the food is digested inside.
One bacterium splits every 20 minutes. How many are there after 1 hour?|8|3|6|1, 2, 4, 8: it doubles three times.
How does oxygen get into a tiny cell?|By diffusion|Through lungs|In blood|It moves from more to less.
Why can an amoeba not grow as big as a dog?|Food and oxygen could not reach the middle|It is shy|It has no legs|Diffusion is too slow over long distances.
What does yeast help us make?|Bread|Glass|Salt|It makes bubbles of gas.
Is a virus a cell?|No|Yes|Only a big one|It has no cytoplasm or membrane of its own to live by.
Euglena has chloroplasts. What can it do?|Make food with light|Fly|Hear|It can also take in food when it is dark.`),
wk('From cells to body systems','Cell, tissue, organ, system, you.','anatomical-heart',`
is an organ|the heart, the stomach, the lungs, the brain|Different tissues work as one.
is a tissue|muscle, fat, blood, skin lining|It is lots of the same kind of cell.
is an organ system|the digestive system, the nervous system, the skeletal system|Organs work as a team.`,`
tissue = a group of similar cells
organ = tissues that do a job together
organ system = organs that work as a team
organism = a whole living thing
digestive system = breaks down food
circulatory system = moves blood round the body
nervous system = carries messages from the brain`,`
Put them in order, smallest first.|cell, tissue, organ|organ, cell, tissue|tissue, organ, cell|Cells build tissues, and tissues build organs.
Which system are the lungs in?|The breathing system|The digestive system|The skeletal system|They swap oxygen and carbon dioxide.
Which organ pumps blood?|The heart|The liver|The kidney|It beats about 100,000 times a day.
What do kidneys do?|Clean the blood|Pump the blood|Break up food|They make urine.
Which one is a plant organ?|A leaf|A chloroplast|Sap|So are roots, stems and flowers.
What is the largest organ of your body?|The skin|The brain|The heart|It covers all of you.
Which two systems bring oxygen to a muscle?|Breathing and circulatory|Digestive and nervous|Skeletal and digestive|Lungs take it in and blood carries it.`),
wk('The skeleton','206 bones, four big jobs.','bone',`
is a job of the skeleton|holding you up, protecting organs, helping you move, making blood cells|Bones do this.
is not a job of the skeleton|digesting food, seeing things, pumping blood|Another organ does this.`,`
skull = protects your brain
ribs = protect your heart and lungs
femur = the long bone in your thigh
spine = your backbone
pelvis = your hip bones
marrow = soft part of bone that makes blood cells
humerus = the bone in your upper arm`,`
How many bones does an adult have?|206|106|306|Babies have more. Some join up as they grow.
What makes bones strong?|Calcium|Sugar|Salt|Milk, cheese, tofu and leafy greens have it.
Where are red blood cells made?|In bone marrow|In the lungs|In the hair|Marrow is found inside some big bones.
What is the smallest bone?|The stirrup bone, in the ear|The little toe|A rib|It is about 3 mm long.
What does an X-ray show best?|Bones|Skin|Thoughts|Bones stop the rays, so they look white.
Which animal has no skeleton at all?|A jellyfish|A snake|A frog|Water holds it up.
A crab has its skeleton on the outside. What is it called?|An exoskeleton|A shellbone|A pelvis|Insects have one too.`),
wk('Joints and muscles','Muscles pull. They can never push.','flexed-biceps',`
is a hinge joint|the elbow, the knee|It bends one way, like a door.
is a ball and socket joint|the hip, the shoulder|It can turn in many ways.
is a muscle|the biceps, the triceps, the calf, the heart|It pulls by getting shorter.`,`
joint = where two bones meet
ligament = joins bone to bone
tendon = joins muscle to bone
cartilage = smooth stuff that stops bones rubbing
contract = get shorter and pull
relax = stop pulling and get longer
antagonistic pair = two muscles that work against each other`,`
Your arm bends at the elbow. Which muscle contracts?|The biceps|The triceps|The calf|The triceps relaxes at the same time.
Your arm goes straight. Which muscle contracts?|The triceps|The biceps|Neither|The biceps relaxes.
Why do muscles come in pairs?|They can only pull|In case one breaks|To look strong|One pulls it up, and the other pulls it back.
What does the fluid in a joint do?|Lets it move smoothly|Makes blood|Feeds the skin|It works like oil.
Where is the Achilles tendon?|At the back of the ankle|In the neck|In the hand|It joins your calf muscle to your heel.
What is the skull’s kind of joint?|Fixed|Hinge|Ball and socket|The plates have joined and do not move.
What unit measures the force of a muscle?|newton|litre|second|N is short for newton.`),
wk('The particle model','Everything is made of tiny bits that move.','ice',`
is a solid|ice, iron, wood, salt|Particles are packed in rows and only shake.
is a liquid|water, oil, milk|Particles touch but slide past each other.
is a gas|steam, oxygen, helium|Particles are far apart and fly about.`,`
particle = a tiny bit that matter is made of
solid = keeps its shape
liquid = flows and takes the shape of its pot
gas = spreads out to fill its pot
vibrate = shake on the spot
compress = squash into a smaller space
density = how much mass is packed into a space`,`
Which one can you squash?|A gas|A solid|A liquid|There is lots of space between the particles.
Why can you not squash water in a syringe?|Its particles already touch|It is wet|It is too cold|There is no space left to close.
In which state do particles only shake?|Solid|Liquid|Gas|Strong forces hold them in place.
Sand can be poured. Is it a liquid?|No, each grain is a solid|Yes|It is a gas|Look at one grain: it keeps its shape.
What is between the particles of a gas?|Nothing at all|Air|Water|Air is a gas itself, so there is only empty space.
Why does ice float?|It is less dense than water|It is heavier|It is cold|Water spreads out a little as it freezes.
What happens to particles when they get hotter?|They move faster|They grow|They melt into dots|The particles do not get bigger. They just need more space.`),
wk('Changing state','Melt, freeze, boil, condense.','melting-face',`
needs heat to be put in|melting, boiling, evaporating, subliming|Particles break free.
gives heat out|freezing, condensing|Particles slow down and come together.`,`
melting = solid to liquid
freezing = liquid to solid
evaporating = liquid to gas at any temperature
boiling = liquid to gas with bubbles all through
condensing = gas to liquid
sublimation = solid straight to gas
melting point = the temperature where a solid melts`,`
At what temperature does pure water boil at sea level?|100 °C|0 °C|50 °C|It freezes at 0 °C.
Which one turns from solid to gas with no liquid?|Dry ice|Butter|Chocolate|It is frozen carbon dioxide.
You heat melting ice. What does the thermometer do?|Stays at 0 °C until it has all melted|Goes up at once|Goes down|The heat is used to pull particles apart.
Why do puddles dry when it is not 100 °C?|Fast particles escape from the top|The road drinks it all|It boils|That is evaporation.
Why does your bathroom mirror go foggy?|Water vapour condenses on it|It melts|It freezes|The glass is cold.
100 g of ice melts. What is the mass of the water?|100 g|90 g|110 g|No particles were lost.
A solid melts at 1,538 °C. What is it?|Iron|Water|Butter|Iron is still solid in a kitchen oven.`),
wk('Diffusion and gas pressure','Particles on the move.','balloon',`
is diffusion|perfume crossing a room, ink spreading in water, the smell of toast upstairs|Particles spread out by themselves.
is gas pressure at work|a blown-up tyre, a tight balloon, a football|Particles hit the walls and push.`,`
diffusion = particles spreading out by themselves
concentration = how much is packed in one place
gas pressure = the push of particles hitting the walls
collision = when two things hit each other
vacuum = a space with no particles
Brownian motion = specks jiggled by tiny particles
atmosphere = the air round the Earth`,`
Why does diffusion go faster in warm water?|Particles move faster|Water is thicker|Ink is lighter|Tea spreads faster in hot water too.
Why does diffusion not happen in solids, more or less?|Particles stay in place|They are too hot|They are wet|They only shake.
You pump more air into a tyre. What happens?|The pressure goes up|The pressure goes down|Nothing|More particles hit the walls.
A sealed can is heated. What happens to the pressure inside?|It goes up|It goes down|It stays the same|It could burst, so never heat one.
Why does a crisp packet swell on a high mountain?|The air outside pushes less|The crisps grow|It is cold|There is less air above you up there.
Which way do particles diffuse?|From more to less|From less to more|Only up|They end up evenly spread.
A balloon is put in a freezer. What does it do?|Shrinks|Grows|Pops|Slow particles push less.`),
wk('Pure or mixed? Separate it!','Pick the method to match the mixture.','alembic',`
is a pure substance|distilled water, gold, oxygen|There is only one kind of thing in it.
is a mixture|air, sea water, milk, ink|Different things are mixed but not joined.`,`
filtration = sieves out bits that do not dissolve
evaporation = leaves the solid when the water goes
distillation = boils a liquid, then cools the vapour
chromatography = separates colours on paper
solute = the solid that dissolves
solvent = the liquid that does the dissolving
saturated = can hold no more solute`,`
How do you get pure water from sea water?|Distillation|Filtration|A magnet|The salt is left behind.
How do you see which dyes are in a pen?|Chromatography|Distillation|A sieve|The colours travel at different speeds.
How do you get sand out of water?|Filtration|Chromatography|Freezing|Sand does not dissolve.
What stays in the filter paper?|The residue|The filtrate|The solvent|The filtrate goes through.
You add 5 g of salt to 100 g of water. What is the mass now?|105 g|100 g|95 g|The salt is still there.
Why draw the start line in pencil for chromatography?|Pencil will not run|It is cheap|It smells|Ink would spread up the paper.
How would you tell pure water from tap water?|Boil it: pure water has one exact boiling point|Taste it|Look at it|Mixtures boil over a range.`),
back('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: atoms, reactions, acids and forces ---- */
wk('Atoms and elements','About a hundred kinds of atom make everything.','atom-symbol',`
is an element|gold, oxygen, carbon, iron|It has just one kind of atom.
is not an element|water, salt, air, steel|It has more than one kind of atom in it.`,`
atom = the smallest bit of an element
element = has only one kind of atom
symbol = one or two letters for an element
O = the symbol for oxygen
Fe = the symbol for iron
Na = the symbol for sodium
C = the symbol for carbon`,`
What is the symbol for gold?|Au|Go|Gd|It is from aurum, the Latin for gold.
What is the symbol for hydrogen?|H|Hy|Hd|It is the lightest element.
Why is iron Fe and not Ir?|From its Latin name, ferrum|By mistake|From fever|Ir is iridium.
How is a symbol written?|A capital, then a small letter if there is one|All capitals|All small|CO is not the same as Co.
What is the most common element in the universe?|Hydrogen|Gold|Iron|The Sun is mostly hydrogen.
Which element is in all living things?|Carbon|Gold|Helium|It can join up in long chains.
Which gas makes up most of the air?|Nitrogen|Oxygen|Carbon dioxide|About 78 parts in 100.`),
wk('The periodic table','A map of the elements.','bar-chart',`
is a metal|copper, silver, zinc, magnesium|It is shiny and carries heat and electricity.
is a non-metal|sulfur, chlorine, neon, oxygen|It is on the right of the table.`,`
group = a column of the periodic table
period = a row of the periodic table
conductor = lets heat or electricity through
malleable = can be hammered into shape
ductile = can be pulled into wire
brittle = snaps or shatters easily
Mendeleev = left gaps in his table for new elements`,`
Who made the table famous in 1869?|Dmitri Mendeleev|Isaac Newton|Marie Curie|He left gaps, and he was right.
What do elements in one group share?|They react in similar ways|The same name|The same mass|Lithium, sodium and potassium all fizz in water.
Which metal is liquid at room temperature?|Mercury|Iron|Tin|It was used in old thermometers, but it is toxic.
Which metals are magnetic?|Iron, cobalt and nickel|Gold, silver and copper|All metals|Most metals are not magnetic.
Where are the metals in the table?|On the left and in the middle|Only on the right|At the very top|Most elements are metals.
Neon and helium do not react. What are they called?|Noble gases|Lazy gases|Metals|They are in the last column.
Which element was named after Marie Curie?|Curium|Mariem|Radium|She found radium and polonium.`),
wk('Compounds and formulas','Atoms join up to make something new.','salt',`
is a compound|water, salt, carbon dioxide, rust|Different atoms are joined.
is an element|copper, helium, sulfur|It has one kind of atom.`,`
compound = different atoms joined together
molecule = two or more atoms joined
formula = shows which atoms and how many
H₂O = water
CO₂ = carbon dioxide
O₂ = an oxygen molecule
NaCl = table salt`,`
How many atoms are in one H₂O molecule?|3|2|1|Two of hydrogen and one of oxygen.
How many oxygen atoms are in CO₂?|2|1|3|The small 2 belongs to the O.
Sodium is dangerous and chlorine is poison. What do they make?|Salt you can eat|Poison|Metal|A compound is nothing like its elements.
What is the name of FeS?|Iron sulfide|Iron sulfur|Steel|The non-metal ending changes to -ide.
What is the name of MgO?|Magnesium oxide|Manganese oxygen|Magnet|Oxygen changes to oxide.
How can you get the iron from iron sulfide?|Only with a chemical reaction|With a magnet|With tweezers|The atoms are joined, not just mixed.
How many atoms are in CH₄?|5|4|2|1 carbon and 4 hydrogen. It is methane.`),
wk('Chemical reactions','New stuff is made, and no atoms are lost.','fire',`
is a chemical reaction|baking a cake, rusting, burning wood, milk going sour|Something new is made.
is a physical change|melting ice, breaking glass, dissolving salt, boiling water|It is still the same stuff.`,`
reactant = what you start with
product = what is made
reaction = when new substances are made
exothermic = gives out heat
endothermic = takes in heat
conserved = kept the same
catalyst = speeds up a reaction and is not used up`,`
Which one is a sign of a reaction?|Bubbles of a new gas|It got wet|It broke in two|Colour change, light and heat are signs too.
Iron + sulfur → ?|iron sulfide|iron and sulfur|steel|The arrow means “makes”.
In magnesium + oxygen → magnesium oxide, what is the product?|Magnesium oxide|Magnesium|Oxygen|It is on the right of the arrow.
10 g of A reacts with 5 g of B, and no gas escapes. What is the mass made?|15 g|5 g|50 g|Mass is conserved.
A hand warmer gets hot. What kind of reaction is it?|Exothermic|Endothermic|Frozen|Heat comes out. Exo means out.
A sports cold pack gets cold. What kind of reaction is it?|Endothermic|Exothermic|Burning|It takes heat in from your skin.
What happens to the atoms in a reaction?|They are rearranged|They are destroyed|They shrink|The same atoms find new partners.`),
wk('Burning and rusting','Fuel, heat, oxygen: take one away and the fire is out.','fire-extinguisher',`
is a fuel|petrol, wood, methane, coal|You burn it to get energy.
helps to put out a fire|a fire blanket, sand, carbon dioxide foam|It cuts off heat or oxygen.`,`
combustion = the science word for burning
fuel = stores energy and can be burned
oxidation = joining with oxygen
fire triangle = heat, fuel and oxygen
rust = iron oxide with water in it
fossil fuel = coal, oil or natural gas
galvanise = coat iron with zinc`,`
Which gas is needed for burning?|Oxygen|Nitrogen|Helium|It is about 21 parts in 100 of the air.
Methane burns. What is made?|Carbon dioxide and water|Oxygen and salt|Only ash|Energy is given out too.
A pan of oil is on fire. What must you never do?|Pour water on it|Turn off the heat|Get out and call 999|Water sinks, turns to steam and throws burning oil out.
What two things does iron need to rust?|Water and oxygen|Salt and light|Heat and sand|Salt makes it faster.
Why do we paint bridges?|To keep out air and water|To make them light|To hide them|No water and oxygen, no rust.
Magnesium burns in air. What do you see?|A bright white light|A blue drip|Nothing|Do not look straight at it.
Magnesium is burned, and its mass goes up. Why?|Oxygen has joined it|It got wet|It grew|Oxygen atoms have mass too.`),
wk('Acids and alkalis','Lemon juice at one end, bleach at the other.','lemon',`
is an acid|vinegar, lemon juice, stomach juice, cola|Its pH is less than 7.
is an alkali|soap, bleach, oven cleaner, toothpaste|Its pH is more than 7.`,`
acid = pH less than 7
alkali = pH more than 7
neutral = pH of exactly 7
corrosive = eats away skin and other things
irritant = makes skin red or itchy
dilute = with lots of water
concentrated = with very little water`,`
What is the acid in your stomach?|Hydrochloric acid|Lemon acid|Sulfuric acid|It helps to break down food and kill germs.
What do you do if acid touches your skin?|Wash it with lots of cold water|Wipe it on your shirt|Wait|Then tell the teacher.
Which acid is in vinegar?|Ethanoic acid|Citric acid|Nitric acid|Citric acid is in oranges and lemons.
How do most acids in food taste?|Sour|Salty|Sweet|Never taste things in a lab, though.
How do alkalis feel?|Soapy|Rough|Sticky|They turn the oil on your skin into soap. Do not touch!
How do you dilute an acid safely?|Add the acid to water, slowly|Add water to the acid|Shake it|It can get very hot, so lots of water goes first.
What does the picture of a hand and drops being eaten away mean?|Corrosive|Toxic|Flammable|Wear goggles and gloves.`),
wk('Indicators and the pH scale','Colours tell you how strong it is.','rainbow',`
is the pH of an acid|pH 1, pH 3, pH 5|It is below 7.
is the pH of an alkali|pH 9, pH 11, pH 14|It is above 7.`,`
indicator = changes colour in acid or alkali
universal indicator = shows many colours for pH 0 to 14
litmus = red in acid and blue in alkali
pH scale = runs from 0 to 14
red cabbage = a plant you can make an indicator from
pH meter = gives pH as a number
strong acid = has a very low pH`,`
Universal indicator goes red. What is it?|A strong acid|Neutral|A strong alkali|pH 1 or 2.
Universal indicator goes green. What is it?|Neutral|A strong acid|A strong alkali|pH 7, like pure water.
Universal indicator goes purple. What is it?|A strong alkali|A strong acid|Neutral|pH 13 or 14.
What is the pH of pure water?|7|0|14|Right in the middle.
Which is the stronger acid?|pH 1|pH 4|pH 6|The lower the number, the stronger the acid.
Blue litmus goes red. What is there?|An acid|An alkali|Water|A for acid, red like a danger sign.
Why use a pH meter and not a colour?|It gives an exact number|It is red|It is a toy|People see colours in different ways.`),
wk('Neutralise it!','Acid + alkali → salt + water','tooth',`
uses neutralisation|tummy ache tablets, lime on acid soil, toothpaste after sweets|An acid is cancelled out.
does not use neutralisation|a fire blanket, a filter paper, a magnet|No acid is cancelled.`,`
neutralisation = an acid and an alkali cancel out
salt = made when an acid is neutralised
base = neutralises an acid
antacid = a tablet for too much stomach acid
lime = spread on fields to make soil less acid
chloride = a salt made with hydrochloric acid
sulfate = a salt made with sulfuric acid`,`
Acid + alkali → salt + ?|water|oxygen|acid|The pH moves towards 7.
Hydrochloric acid + sodium hydroxide → water + ?|sodium chloride|sodium sulfate|iron|That is table salt!
Which salt does nitric acid make?|A nitrate|A chloride|A sulfate|Farmers use nitrates to feed plants.
Alkali is added to acid. What does the pH do?|Goes up towards 7|Goes down to 0|Stays the same|Add too much and it goes above 7.
Why do gardeners test soil pH?|Plants like different pH|To see worms|For fun|Blueberries like acid soil.
Acid + metal → salt + ?|hydrogen|water|helium|Test it: a lit splint makes a squeaky pop.
What gas fizzes when vinegar meets baking soda?|Carbon dioxide|Hydrogen|Oxygen|It turns limewater cloudy.`),
wk('Forces and arrows','Big arrow, big force.','bow-and-arrow',`
is a contact force|friction, air resistance, upthrust, tension|Things must touch.
is a non-contact force|gravity, magnetism, static electricity|It works across a gap.`,`
newton = the unit of force
newton meter = measures force
upthrust = the push up from water or air
tension = the pull in a stretched rope
reaction = the push back from a surface
resultant force = the one force left when you add them up
balanced = equal and in opposite directions`,`
8 N pushes right and 5 N pushes left. What is the resultant?|3 N to the right|13 N to the right|3 N to the left|8 − 5 = 3, the way of the bigger one.
6 N and 4 N both push right. What is the resultant?|10 N to the right|2 N to the right|24 N to the right|The same way, so add.
Forces on a moving car are balanced. What does it do?|Keeps the same speed|Stops at once|Speeds up|No resultant force means no change.
A boat floats. What is equal to its weight?|Upthrust|Friction|Tension|The two forces are balanced.
What does the length of a force arrow show?|How big the force is|How long it lasts|How heavy the arrow is|The arrow also shows the direction.
Can forces change the shape of a thing?|Yes|No|Only of metal|They change speed, direction or shape.
You push a wall. What does the wall do?|Pushes back on you|Nothing|Pulls you in|Forces come in pairs.`),
wk('Stretch and squash','Double the force, double the stretch.','magnet',`
is elastic|a rubber band, a spring, a hair bobble, a trampoline|It goes back to its old shape.
is not elastic|clay, wet paper, putty|It stays in its new shape.`,`
extension = how much longer it gets
elastic = goes back to its old shape
compress = squash
Hooke’s law = extension goes up in step with force
elastic limit = stretch past this and it stays stretched
directly proportional = double one and the other doubles
load = the weight you hang on it`,`
A spring is 10 cm. With a load it is 14 cm. What is the extension?|4 cm|14 cm|24 cm|14 − 10 = 4
2 N stretches a spring 3 cm. What does 4 N do?|6 cm|5 cm|3 cm|Double the force, double the stretch.
1 N gives 5 cm. What force gives 20 cm?|4 N|15 N|100 N|20 ÷ 5 = 4
What does the graph look like?|A straight line from zero|A circle|A zigzag|Force and extension go up together.
You stretch a spring too far. What happens?|It does not go back|It gets shorter|It gets lighter|It has gone past its elastic limit.
Which tool has a spring inside?|A newton meter|A beaker|A ruler|The stretch shows the force.
Where are springs squashed?|In a mattress|In a rope|In a kite string|They push back up at you.`),
wk('Mass, weight and gravity','Same mass on the Moon, much less weight.','full-moon',`
is about mass|measured in kilograms, the same everywhere|Mass is how much stuff there is.
is about weight|measured in newtons, less on the Moon, a force|Weight is the pull of gravity.`,`
mass = how much matter is in a thing
weight = the pull of gravity on a thing
gravity = pulls all masses together
kilogram = the unit of mass
gravitational field strength = about 10 N on each kg on Earth
orbit = a path round a planet or star
free fall = falling with only gravity pulling`,`
What is the weight of 3 kg on Earth?|30 N|3 N|13 N|3 × 10 = 30
What is the weight of 60 kg on Earth?|600 N|60 N|70 N|60 × 10 = 600
A bag weighs 50 N on Earth. What is its mass?|5 kg|50 kg|500 kg|50 ÷ 10 = 5
On the Moon each kg is pulled by 1.6 N. What does 10 kg weigh?|16 N|100 N|1.6 N|10 × 1.6 = 16
An astronaut of 70 kg goes to the Moon. What is their mass there?|70 kg|12 kg|0 kg|They have the same amount of stuff.
Why do planets with more mass pull harder?|More mass, more gravity|They are bright|They spin|Jupiter pulls more than twice as hard as Earth.
On the Moon a hammer and a feather fall. What happens?|They land together|The hammer wins|The feather wins|There is no air to slow the feather. Apollo 15 did it!`),
back('Spring look back',15,25,'tulip'),
/* ---- summer term: speed, sound, light, life, electricity and space ---- */
wk('Speed','Distance divided by time.','high-speed-train',`
is a unit of speed|metres per second, miles per hour, kilometres per hour|It has a distance and a time.
is not a unit of speed|kilograms, seconds, newtons, miles|It has no “per” time.`,`
speed = distance divided by time
distance = how far you go
time = how long it takes
m/s = metres per second
average speed = total distance divided by total time
stationary = not moving
relative motion = how fast one thing moves compared with another`,`
You go 100 m in 20 s. What is your speed?|5 m/s|2,000 m/s|80 m/s|100 ÷ 20 = 5
A car goes 150 miles in 3 hours. What is its speed?|50 mph|450 mph|153 mph|150 ÷ 3 = 50
You walk at 2 m/s for 30 s. How far do you go?|60 m|15 m|32 m|Distance is speed × time.
How long does 200 m take at 4 m/s?|50 s|800 s|196 s|Time is distance ÷ speed.
Two cars go the same way at 70 mph and 60 mph. How fast does one pull away?|10 mph|130 mph|65 mph|70 − 60 = 10
Two trains go towards each other at 80 mph and 90 mph. How fast do they close in?|170 mph|10 mph|85 mph|80 + 90 = 170
What does a light gate measure?|Time, very exactly|Mass|Colour|It is better than a thumb on a stopwatch.`),
wk('Distance and time graphs','Steep is fast. Flat is stopped.','chart-increasing',`
means moving on a distance-time graph|a line that slopes up, a steep line, a line that slopes down|The distance is changing.
means not moving|a flat line, a stop at a bus shelter|The distance stays the same.`,`
distance-time graph = shows how far you have gone at each time
gradient = how steep a line is
flat line = not moving
steep line = moving fast
straight sloping line = steady speed
curve getting steeper = speeding up
line back to zero = going home`,`
What is on the bottom of the graph?|Time|Distance|Speed|Distance goes up the side.
A line goes from 0 m to 40 m in 10 s. What is the speed?|4 m/s|400 m/s|30 m/s|40 ÷ 10 = 4
Line A is steeper than line B. What is true?|A is faster|B is faster|They are the same|More distance in the same time.
The line is flat for 5 minutes. What is going on?|A stop|A sprint|A fall|Time goes on, but distance does not change.
The line curves up and gets steeper. What is going on?|Speeding up|Slowing down|Stopping|This is acceleration.
The line slopes down to 0. What is going on?|Coming back to the start|Going downhill|Falling|It is distance from the start, not height.
A trip is 6 km in 2 hours with a 1 hour rest in it. What is the average speed?|3 km/h|6 km/h|2 km/h|Use the total time: 6 ÷ 2 = 3`),
wk('Sound waves','Something shakes, and the air passes it on.','speaker-high-volume',`
can carry sound|steel, water, air, wood|It has particles to pass on the shake.
cannot carry sound|a vacuum, empty space|There are no particles.`,`
vibration = fast shaking to and fro
sound wave = a shake passed on by particles
frequency = how many waves in one second
hertz = the unit of frequency
amplitude = how big the wave is
pitch = how high or low a sound is
longitudinal = particles move along the same line as the wave`,`
In which one does sound go fastest?|A solid|A liquid|A gas|The particles are closest.
How fast is sound in air, more or less?|340 m/s|34 m/s|300,000,000 m/s|Light is about a million times faster.
Bigger amplitude means the sound is...|louder|higher|slower|Hit the drum harder.
Higher frequency means the sound is...|higher in pitch|louder|quieter|A whistle has more waves each second than a drum.
Why do you see lightning before you hear thunder?|Light is much faster|Thunder comes later|Your ears are slow|Count the seconds: 3 seconds is about 1 km.
Can you hear an explosion in space?|No|Yes|Only a big one|There are no particles to carry it.
Which machine draws a sound wave on a screen?|An oscilloscope|A telescope|A stethoscope|Tall waves are loud, and close waves are high.`),
wk('Hearing and echoes','From the air to your brain in no time.','ear',`
is part of the ear|the eardrum, the cochlea, the auditory nerve, the tiny bones|Sound passes through it.
soaks up sound|curtains, carpet, foam, cushions|Soft things stop echoes.`,`
eardrum = a thin skin that shakes
cochlea = a coiled tube with tiny hairs
auditory nerve = carries the message to the brain
echo = a sound that bounces back
ultrasound = too high for humans to hear
decibel = the unit of loudness
range of hearing = the lowest to the highest sound you can hear`,`
What is the usual range of human hearing?|20 Hz to 20,000 Hz|1 Hz to 10 Hz|2 Hz to 200 Hz|Dogs can hear higher sounds.
How do bats find moths in the dark?|With echoes of ultrasound|With torches|By smell only|It is called echolocation.
A ship sends sound down. It comes back in 2 s at 1,500 m/s. How deep is the sea?|1,500 m|3,000 m|750 m|It went down and back, so 1 s each way.
How do doctors see a baby before it is born?|With ultrasound|With a mirror|With a torch|It is safe, and echoes make the picture.
What can very loud music do?|Kill hair cells in the ear for ever|Make you taller|Clean your ears|They do not grow back. Turn it down.
Why does an empty room echo?|Hard walls bounce the sound|It is cold|It is dark|Furniture and carpet soak it up.
What are the three tiny bones called?|Hammer, anvil and stirrup|Femur, rib and skull|Drum, stick and bell|They make the shake bigger.`),
wk('Light bends: refraction','Light slows down and turns.','magnifying-glass-tilted-left',`
is caused by refraction|a straw that looks bent in water, a pool that looks shallow, a lens making a picture|Light changes speed.
is caused by reflection|your face in a mirror, the Moon shining, a cat’s eye in the road|Light bounces off.`,`
refraction = light bends as it changes speed
reflection = light bounces off
transparent = you can see through it
translucent = lets light through but not a clear view
opaque = lets no light through
convex lens = fat in the middle, brings light together
retina = the back of the eye, where the picture lands`,`
Light goes from air into glass. What does it do?|Slows down|Speeds up|Stops|Glass is more dense than air.
Going into glass, which way does light bend?|Towards the normal|Away from the normal|Backwards|The normal is a line at right angles to the surface.
A ray hits a mirror at 35° from the normal. At what angle does it leave?|35°|55°|70°|Angle in is the same as angle out.
What does a convex lens do to light?|Brings it to a point|Spreads it out|Blocks it|That point is called the focus.
Which part of the eye is a hole?|The pupil|The iris|The retina|The iris changes its size.
How does a pinhole camera show things?|Upside down|The right way up|In 3D|Light goes in straight lines and crosses over in the hole.
How fast is light?|300,000 km every second|300 km every second|3 km every second|It gets from the Sun to you in about 8 minutes.`),
wk('Colour and filters','A red apple sends red light back to you.','rainbow',`
is a primary colour of light|red, green, blue|Mix all three for white.
is a secondary colour of light|cyan, magenta, yellow|It is two primaries mixed.`,`
spectrum = the band of colours in white light
prism = a block of glass that splits light
filter = lets only some colours through
absorb = take in
dispersion = splitting white light into colours
cyan = green light plus blue light
magenta = red light plus blue light`,`
What does red light plus green light make?|Yellow light|Brown light|Blue light|Mixing light is not like mixing paint.
All three primary lights make what?|White|Black|Grey|Your screen does it with tiny dots.
Why does a blue book look blue?|It reflects blue and absorbs the rest|It makes blue light|It absorbs blue|Your eyes only get the blue light.
What colour is a blue book in red light?|Black|Blue|Purple|There is no blue light for it to reflect.
What does a red filter let through?|Red|All but red|Green and blue|It absorbs the others.
Why does a black T-shirt get hot in the sun?|It absorbs all colours|It is heavier|It reflects all colours|White reflects most of the light, so it stays cooler.
Who split white light with a prism?|Isaac Newton|Robert Hooke|Charles Darwin|He showed that the colours were in the light all along.`),
wk('Flowers and pollination','Pollen moves, and a seed can begin.','hibiscus',`
is a male part of a flower|the anther, the filament, pollen|It makes or holds up pollen.
is a female part of a flower|the stigma, the style, the ovary, an ovule|It takes in pollen and makes seeds.`,`
anther = makes pollen
stigma = the sticky top that catches pollen
ovary = holds the ovules
ovule = turns into a seed
pollination = pollen lands on a stigma
fertilisation = the pollen nucleus joins the egg
petal = bright, to call insects`,`
Which flowers have big bright petals?|Those pollinated by insects|Those pollinated by wind|Those with no pollen|They also have scent and nectar.
What is the pollen of a wind-pollinated plant like?|Light, and there is lots of it|Heavy and sticky|Bright blue|Most of it never lands on a flower.
Why does a bee go to a flower?|For nectar|To help it|To sleep|Pollen sticks to its fur by luck.
What does the pollen grain grow down the style?|A tube|A leaf|A root|Its nucleus travels down it.
What does the ovary become?|A fruit|A petal|A root|A tomato is a ripe ovary.
Why should we care about bees?|They pollinate much of our food|They make silk|They eat weeds|Apples, beans and strawberries need them.
Is pollination the same as fertilisation?|No, it comes first|Yes|It comes last|First it lands, then the nuclei join.`),
wk('Seeds on the move','Fly, float, stick or be eaten.','coconut',`
is spread by the wind|a dandelion seed, a sycamore seed|It is light or has wings.
is spread by animals|a blackberry seed, a burdock hook, an acorn|It is eaten, stuck on fur or buried.
is spread by water|a coconut, a water lily seed|It floats.`,`
seed dispersal = moving seeds away from the plant
germination = when a seed starts to grow
fruit = holds the seeds
embryo = the baby plant in a seed
seed coat = the tough outside of a seed
compete = try to get the same light or water
explosive = the pod bursts and throws seeds`,`
Why do seeds need to travel?|So they do not compete with the parent|To see the world|To get old|Light, water and space are hard to share.
What does a seed need to germinate?|Water, oxygen and warmth|Light, soil and salt|Cold and dark|Think WOW: water, oxygen, warmth.
Which part of a bean grows first?|The root|The flower|The leaf|It takes in water and holds on.
Why do berries turn red when they are ripe?|To call birds and animals|To hide|To scare them|The seeds pass through and come out far away.
How do gorse and pea pods spread seeds?|They burst|They swim|They walk|The pod dries, twists and pops.
You drop paper spinners with long and short wings. What do you measure?|The time to fall|The colour|The price|A longer fall means the wind can take it further.
Where is the food for the baby plant?|In the seed|In the soil|In the flower|It uses that until it has leaves.`),
wk('Growing up and new life','Everyone changes, at their own time.','baby',`
helps a baby grow before it is born|the placenta, the umbilical cord, the fluid around it|It feeds or protects the baby.
happens to most people as they grow up|getting taller, new body hair, spots, changing moods|It is part of puberty and is normal.`,`
puberty = when a child’s body starts to become an adult’s
adolescence = the years from child to adult
hormone = a message sent in the blood
fetus = a baby growing in the womb
placenta = passes food and oxygen to the baby
umbilical cord = joins the baby to the placenta
gestation = the time a baby grows before birth`,`
About how long is a human pregnancy?|40 weeks|10 weeks|80 weeks|That is about 9 months.
Where does a baby grow before birth?|In the uterus|In the stomach|In the lungs|Womb is another word for uterus.
How does a baby in the womb get oxygen?|From its mother’s blood through the placenta|It breathes air|It does not need it|Their blood does not mix.
What starts the changes of puberty?|Hormones|Food|Sleep|It can start at any time from about 8 to 14.
Is it a problem to start puberty later than a friend?|No, we are all different|Yes|Only for boys|Talk to an adult you trust if you are worried.
Why is smoking bad for an unborn baby?|It gets less oxygen|It gets too warm|It grows too big|The baby may be born too small.
Whose gestation is about 22 months?|An elephant|A mouse|A cat|A mouse takes only about 3 weeks.`),
wk('Food webs','If one goes, all feel it.','rabbit',`
is a producer|grass, seaweed, an oak tree, algae|It makes its own food from light.
is a consumer|a fox, a rabbit, a hawk, a caterpillar|It eats other living things.
is a decomposer|a mushroom, mould, soil bacteria|It breaks down dead things.`,`
producer = makes its own food
primary consumer = eats plants
predator = hunts other animals
prey = is hunted
ecosystem = living things and the place they live
interdependence = living things need each other
bioaccumulation = poison builds up along a food chain`,`
What does the arrow in a food chain show?|Which way the energy goes|Who is bigger|Who runs faster|It points to the eater.
Grass → rabbit → fox. The rabbits die out. What happens to the grass?|There is more of it|There is less of it|It turns brown|Nothing eats it.
In the same chain, what happens to the foxes?|There are fewer|There are more|No change|They have less food.
Where does the energy in a food web begin?|The Sun|The soil|The fox|Plants trap it.
Why are there fewer foxes than rabbits?|Energy is lost at each step|Foxes are shy|Rabbits are faster|Much of it is used to move and keep warm.
Farm poison washes into a lake. Who gets most of it?|The bird at the top|The algae|The tiny shrimps|It builds up at each step.
What do decomposers give back to the soil?|Minerals|Light|Plastic|Plants use them to grow.`),
wk('Current, voltage and resistance','What flows, what pushes, what slows.','battery',`
is a conductor|copper, silver, salty water, graphite|It lets current flow.
is an insulator|rubber, plastic, dry wood, glass|It stops current.`,`
current = the flow of charge
voltage = the push from the cell
resistance = how hard it is for current to flow
ampere = the unit of current
volt = the unit of voltage
ohm = the unit of resistance
electron = the tiny charge that moves in a wire`,`
Which meter measures current?|An ammeter|A voltmeter|A thermometer|Put it in series, in the loop.
Where does a voltmeter go?|Across the part, in parallel|In the loop, in series|On the switch|It compares the two sides.
In a series circuit, what is the current like?|The same everywhere|Used up by the lamp|Biggest at the end|Current is not used up.
You double the voltage. What does the current do in a simple wire?|Doubles|Halves|Stops|A bigger push moves more charge.
A lamp has 6 V and 2 A. What is its resistance?|3 ohms|12 ohms|8 ohms|Voltage ÷ current: 6 ÷ 2 = 3
A long thin wire has what kind of resistance?|High|Low|None|It is like a long narrow straw.
Rub a balloon on your hair and it sticks. Why?|It gains a charge|It is wet|It is magnetic|Electrons jump from your hair to the balloon.`),
wk('Our place in space','From your street to the edge of what we can see.','milky-way',`
is in our solar system|Mars, the Moon, a comet, Saturn|It goes round the Sun, or round a planet that does.
is outside our solar system|the Pole Star, the Andromeda galaxy, Sirius|It is light years away.`,`
galaxy = billions of stars held by gravity
Milky Way = the name of our galaxy
light year = how far light goes in a year
exoplanet = a planet round another star
satellite = something that orbits a planet
asteroid = a lump of rock that orbits the Sun
axis = the line a planet spins round`,`
What does a light year measure?|Distance|Time|Brightness|It is about 9.5 million million km.
Which star is nearest to us?|The Sun|The Pole Star|Sirius|The next one is over 4 light years away.
Order them, smallest first.|planet, star, galaxy|star, galaxy, planet|galaxy, planet, star|The Sun is over a hundred Earths wide.
Why do we have seasons?|The Earth’s axis is tilted|We go near the Sun in summer|The Sun gets hotter|The tilt is about 23.5°.
It is summer in the UK. What is it in Australia?|Winter|Summer|Spring|The other half leans away.
Why do we see the Moon’s phases?|We see different parts of its sunlit half|Clouds cover it|The Earth’s shadow covers it each night|It goes round us in about 27 days.
You look at a star 100 light years away. When did that light leave it?|100 years ago|Now|Yesterday|You are looking into the past!`),
back('The whole year look back',1,38,'trophy','This is everything you learned in Year 7. Well done for getting here!')
];
}
