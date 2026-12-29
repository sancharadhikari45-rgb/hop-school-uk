/* YEAR 11 SCIENCE (ages 15 to 16). 39 weeks, five lessons in every week.
   Units: cells, the body, disease, atoms and bonding, energy, radioactivity, Newton, nerves, rates, electrolysis, salts, resources, mains, sound, DNA, classification, exam sums, practicals.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk,back}=KIT.weeks('science',11);
COURSE[11]=COURSE[11]||{};
COURSE[11].science=[
/* ---- autumn term: cells, health, atoms, energy ---- */
wk('Cells under the microscope','Image size ÷ real size.','microscope',`
is found in plant cells but not in animal cells|a cell wall, a chloroplast, a large vacuole|Plants need stiffness and a place to catch light.
is found in animal cells and plant cells|a nucleus, a cell membrane, a ribosome|Both kinds of cell need these parts.`,`
eukaryotic = with a nucleus
prokaryotic = with no nucleus, like bacteria
plasmid = a small ring of extra DNA in bacteria
ribosome = the place where proteins are made
resolution = how close two dots can be and still look like two
electron microscope = a machine that sees far smaller things than light can show
micrometre = a millionth of a metre`,`
An image is 40 mm wide and the real cell is 0.1 mm. What is the magnification?|× 400|× 4|× 40|40 ÷ 0.1 = 400.
How many micrometres are in 1 mm?|1,000|100|10|Turn mm into μm by timesing by 1,000.
Where is the DNA in a bacterium?|Loose in the cytoplasm|In a nucleus|In the wall|There is one long loop, and often some plasmids.
Why do we stain cells?|To see the parts more clearly|To kill germs|To make them grow|Iodine is a good stain for onion cells.
Why does a sperm cell have many mitochondria?|To release energy for swimming|To store sugar|To hold DNA|It has a long way to go.
Why does a root hair cell have a long thin shape?|It has more surface to take in water|It holds the plant up|It catches light|It has no chloroplasts, as it is in the dark.
What can an electron microscope do better than a light one?|Show much finer detail|Show live colour|Fit in a pocket|It has a higher resolution and magnification.`),
wk('One cell becomes two','Copy, line up, pull apart, split.','dna',`
is a use of mitosis|growing taller, healing a cut, replacing old skin|Mitosis makes cells that match the first one.
is a kind of tumour|benign, malignant|A tumour is a lump made by cells that divide too much.`,`
mitosis = cell division that makes two identical cells
chromosome = a long coil of DNA
stem cell = a cell that can turn into other kinds of cell
differentiation = when a cell becomes a special type
benign = staying in one place and not spreading
malignant = able to spread to other parts of the body
meristem = the part of a plant where stem cells are found`,`
How many chromosomes has a normal human body cell?|46|23|92|They come in 23 pairs.
A human skin cell divides by mitosis. How many chromosomes has each new cell?|46|23|92|The DNA is copied first, so none is lost.
What must happen before a cell splits?|The DNA is copied|The wall melts|It loses its nucleus|It makes more mitochondria and ribosomes too.
What raises the risk of some cancers?|Smoking and too much sun|Drinking water|Reading at night|Genes can play a part as well.
Why might stem cells help people with diabetes?|They could become cells that make insulin|They eat sugar|They kill germs|It is still being tested.
Why do some people object to embryo stem cells?|They believe that an embryo is a life|They are too heavy|They are too common|Science says what we can do, and ethics asks if we should.
What can you grow from a plant’s meristem?|A whole new plant|Only a leaf|Only a root|They are clones, so rare plants can be saved.`),
wk('In and out of cells','From a lot to a little. Or pay to go the other way.','droplet',`
needs no energy from the cell|osmosis, diffusion|They go down the slope, from high to low.
needs energy from the cell|active transport of mineral ions, active transport of sugar in the gut|They go up the slope, from low to high.`,`
diffusion = spreading out from high to low concentration
osmosis = water moving through a partly permeable membrane
active transport = moving a substance against the concentration gradient
partly permeable = letting small molecules through but not big ones
turgid = full of water and firm
flaccid = limp, with too little water
alveoli = tiny air sacs in the lungs`,`
A potato chip sits in very salty water. What happens to its mass?|It goes down|It goes up|It stays the same|Water leaves by osmosis.
A potato chip sits in pure water. What happens to its mass?|It goes up|It goes down|It turns to starch|Water goes in by osmosis.
A chip goes from 5.0 g to 5.5 g. What is the percentage change?|10% up|0.5% up|50% up|0.5 ÷ 5.0 × 100 = 10.
What makes diffusion faster?|A bigger surface and a thin wall|A cold day|A thick wall|A steeper gradient helps too.
What are alveoli good for?|Swapping gases quickly|Making blood|Breaking food down|There are millions of them, with walls one cell thick.
A cube has sides of 2 cm. What is its surface to volume ratio?|3:1|2:1|24:1|Surface 24, volume 8. 24:8 = 3:1.
Why do big animals need lungs and a heart?|Their surface is too small for their volume|They sleep more|They are warmer|Diffusion alone would be far too slow.`),
wk('Heart and blood','Right to the lungs. Left to the body.','anatomical-heart',`
is a part of the blood|plasma, platelets, red blood cells|Blood also has white blood cells.
is a type of blood vessel|artery, vein, capillary|Blood vessels are the tubes.`,`
artery = a thick tube that takes blood away from the heart
vein = a tube with valves that brings blood back to the heart
capillary = a tiny tube with walls one cell thick
aorta = the biggest artery in the body
coronary artery = a tube that feeds the heart muscle itself
stent = a small wire tube that holds an artery open
statin = a drug that lowers cholesterol`,`
Which side of the heart has the thicker wall?|The left|The right|They are the same|It must push blood round the whole body.
Where does the right side of the heart send blood?|To the lungs|To the brain|To the legs|It picks up oxygen there.
What does haemoglobin do?|It carries oxygen|It fights germs|It makes clots|It is the red stuff in red blood cells.
Why do red blood cells have no nucleus?|There is more room for oxygen|They are dead|They lost it in a fight|Their dented shape gives more surface too.
What do platelets do?|Help blood to clot|Carry sugar|Make hormones|They stop you from bleeding too much.
What causes coronary heart disease?|Fat builds up inside the coronary arteries|The heart is too big|Too much sleep|Less blood gets to the heart muscle.
The heart beats 70 times a minute and pumps 60 cm³ each time. How much in a minute?|4,200 cm³|130 cm³|420 cm³|70 × 60 = 4,200, or 4.2 litres.`),
wk('Germs and how we fight them','Skin, acid, white cells, memory.','microbe',`
is caused by a virus|measles, HIV, flu|Antibiotics do not work on viruses.
is caused by bacteria|salmonella, gonorrhoea|Antibiotics can treat these.
is not caught from a germ|a broken leg, scurvy|You cannot pass these on.`,`
pathogen = a microbe that causes disease
antigen = a marker on the surface of a cell
antibody = a protein that locks on to one antigen
phagocyte = a white cell that eats germs
vaccine = a safe form of a germ that trains your body
placebo = a fake medicine with no drug in it
monoclonal antibodies = copies of one antibody, made from one clone of cells`,`
What does a vaccine leave behind?|Memory cells|A fever for life|Antibiotics|They make antibodies very fast next time.
Why do we not give antibiotics for a cold?|A cold is caused by a virus|They taste bad|They are only for animals|Using them too much breeds resistant bacteria.
Who discovered penicillin?|Alexander Fleming|Edward Jenner|Marie Curie|He saw mould killing bacteria on a dish in 1928.
What spreads malaria?|Mosquitoes|Dirty hands|Cold air|The germ is a protist. Nets help to stop it.
What is a double-blind trial?|Neither doctor nor patient knows who has the real drug|It is done in the dark|Two people take one pill|It stops people from fooling themselves.
What is a new drug tested on first?|Cells and tissues|Sick children|The public|Then animals, then healthy volunteers, then patients.
What is herd immunity?|When most people are immune, germs cannot spread|Cows never get ill|Everyone is ill at once|It protects those who cannot have the jab.`),
wk('Inside the atom','Tiny centre. Mostly empty space.','atom-symbol',`
is found in the nucleus|proton, neutron|The nucleus is tiny, but it has nearly all the mass.
is an idea about the atom from the past|plum pudding, a tiny solid ball|New evidence made scientists change the model.`,`
isotope = an atom of the same element with a different number of neutrons
atomic number = the number of protons
mass number = the number of protons and neutrons together
electron shell = a level where electrons are found
ion = an atom that has lost or gained electrons
relative atomic mass = the average mass of the isotopes of an element
model = a way to picture something that we cannot see`,`
Sodium has 11 protons and mass number 23. How many neutrons?|12|11|34|23 − 11 = 12.
What did Rutherford’s team fire at gold foil?|Alpha particles|Electrons|Light|Most went through, and a few bounced back.
What did the alpha scattering test show?|The atom has a tiny, heavy, positive centre|Atoms are solid|Gold is soft|Most of an atom is empty space.
Who found the neutron?|James Chadwick|Niels Bohr|J. J. Thomson|It was in 1932. Neutrons have no charge, so they were hard to find.
What did Bohr add to the model?|Electrons sit at fixed distances|Neutrons|Plums|We call these levels shells.
75% of chlorine atoms are 35 and 25% are 37. What is the average?|35.5|36|72|0.75 × 35 + 0.25 × 37 = 35.5.
How is the electron pattern of magnesium (12) written?|2, 8, 2|2, 10|8, 4|Fill the inside shell first.`),
wk('Three ways to bond','Give, share or swim in a sea.','handshake',`
is an ionic compound|sodium chloride, magnesium oxide, potassium bromide|A metal gives electrons to a non-metal.
is made of small covalent molecules|water, methane, ammonia|Non-metals share electrons.`,`
ionic bond = the pull between ions of opposite charge
covalent bond = a shared pair of electrons
metallic bond = the pull between metal ions and a sea of electrons
lattice = a regular pattern that goes on and on
delocalised = free to move
intermolecular force = a weak pull between molecules
electrostatic = between positive and negative charges`,`
Why does salt have a high melting point?|Strong forces pull in every direction|It is white|It is wet|It takes a lot of energy to break the lattice.
When does salt conduct electricity?|When it is melted or dissolved|Always|Never|The ions must be free to move.
Why does methane boil at a low temperature?|The forces between molecules are weak|Its bonds are weak|It is light green|The covalent bonds do not break. The molecules just move apart.
Why do metals conduct electricity?|Electrons are free to move|They are shiny|They have ions that swim|They conduct heat for the same reason.
Why can you bend a metal?|Layers of ions slide over each other|It is hollow|It is wet|The sea of electrons holds it together.
What charge does a magnesium ion have?|2+|1+|2−|It is in Group 2, so it loses two electrons.
What is the formula of magnesium chloride?|MgCl₂|MgCl|Mg₂Cl|One Mg²⁺ needs two Cl⁻ to balance.`),
wk('Carbon’s many faces','Diamond, graphite, graphene, balls.','gem-stone',`
is a form of pure carbon|diamond, graphite, graphene|The same atoms, joined in different ways.
has carbon and other elements in it|methane, sugar, chalk|These are compounds.`,`
diamond = carbon where each atom has four strong bonds
graphite = carbon in layers that can slide
graphene = a single layer of graphite, one atom thick
fullerene = a hollow ball or tube of carbon
nanoparticle = a bit between 1 and 100 nanometres wide
giant covalent = a huge structure held by shared electrons
alloy = a metal mixed with other elements`,`
Why is graphite good in a pencil?|Its layers slide off|It is very hard|It is a metal|There are only weak forces between the layers.
Why does graphite conduct electricity?|Each atom has one free electron|It is black|It has ions|It is odd, as it is not a metal.
Why is diamond so hard?|Every atom has four strong bonds|It is cold|It is old|There are no weak places to break.
Why are alloys harder than pure metals?|Different sized atoms stop the layers from sliding|They are heavier|They are colder|Pure gold is soft, so rings are alloys.
Why are nanoparticles so reactive?|They have a huge surface for their volume|They are heavy|They are wet|So you need far less of them.
What are carbon nanotubes good for?|Making things light and very strong|Making glue|Making bread|Some tennis rackets have them.
Where might you find nanoparticles?|In some sun creams|In tap water pipes only|In the Moon|They block harmful rays and look clear. People still study the risks.`),
wk('Hot and cold reactions','Breaking costs. Making pays.','fire',`
gives out heat|burning gas, neutralising an acid, a hand warmer|Exothermic: the things around it get hotter.
takes in heat|a sports ice pack, heating limestone to break it down|Endothermic: it pulls energy in.`,`
exothermic = giving out energy to the surroundings
endothermic = taking in energy from the surroundings
activation energy = the energy needed to start a reaction
bond energy = the energy needed to break one mole of a bond
reaction profile = a graph of energy during a reaction
fuel cell = a device that makes electricity from hydrogen and oxygen
rechargeable = able to be used again after you put energy back`,`
Does breaking bonds take in or give out energy?|Take in|Give out|Neither|Making new bonds gives energy out.
Breaking takes 800 kJ. Making gives 1,000 kJ. What is the change?|−200 kJ|+200 kJ|1,800 kJ|800 − 1,000 = −200. Minus means exothermic.
On a profile, the products are lower than the reactants. What is it?|Exothermic|Endothermic|Impossible|Energy has gone out to the surroundings.
What does a catalyst do to a profile?|It makes the hump lower|It makes the hump higher|It moves the end|It gives an easier path.
What is the only waste from a hydrogen fuel cell?|Water|Smoke|Carbon dioxide|But making the hydrogen can still cause pollution.
Why do we use a polystyrene cup to test heat change?|It keeps the heat in|It is pretty|It melts|A lid helps as well.
Why does a non-rechargeable cell go flat?|One of the chemicals is used up|It gets tired|The wires melt|In a rechargeable one, the reaction can go backwards.`),
wk('Energy on the move','It never vanishes. It only moves.','roller-coaster',`
is a store of energy|kinetic, thermal, gravitational, chemical|Energy sits in a store until it moves.
is a way that energy is moved|by heating, by a force, by an electric current|These are the pathways between stores.`,`
kinetic energy = the energy of something that moves
gravitational potential energy = the energy that something has because it is high up
elastic potential energy = the energy in a stretched spring
conservation of energy = energy is never made or destroyed
dissipated = spread out into the surroundings
system = the objects that you are looking at
work done = energy moved by a force`,`
Kinetic energy = ½mv². m = 2 kg and v = 3 m/s. What is it?|9 J|6 J|18 J|½ × 2 × 9 = 9.
A car goes twice as fast. What happens to its kinetic energy?|It is 4 times as big|It doubles|It stays the same|The speed is squared.
Ep = mgh. m = 5 kg, g = 10 N/kg, h = 2 m. What is it?|100 J|70 J|20 J|5 × 10 × 2 = 100.
A ball falls with no drag. What does its 50 J of height become?|50 J of kinetic energy|0 J|100 J of heat|Nothing is lost.
A spring has k = 200 N/m and stretches 0.1 m. Ee = ½ke². What is it?|1 J|10 J|20 J|½ × 200 × 0.01 = 1.
Where does a swing’s energy go in the end?|Into heating the air and the ropes|Nowhere|It is destroyed|It is dissipated by drag and friction.
How do we cut wasted energy from rubbing parts?|Oil them|Paint them|Heat them|A lubricant cuts friction.`),
wk('Power and where it comes from','How fast do you use it?','battery',`
is renewable|solar, wind, tidal, geothermal|It will not run out.
is a fossil fuel|coal, oil, natural gas|It took millions of years to form.`,`
power = energy moved each second
watt = one joule each second
efficiency = useful energy out ÷ total energy in
reliable = there whenever you need it
renewable = able to be replaced as fast as we use it
insulation = something that slows down heat loss
biofuel = fuel made from plants or waste`,`
A motor moves 600 J in 20 s. What is its power?|30 W|12,000 W|580 W|600 ÷ 20 = 30.
A lamp takes in 50 J and gives 10 J of light. How efficient is it?|20%|10%|80%|10 ÷ 50 = 0.2.
Two people run up the same stairs. Who has more power, if they weigh the same?|The faster one|The slower one|Both the same|The same work, in less time.
What is a problem with wind power?|Some days there is no wind|It makes smoke|It is running out|So we need storage, or a mix of sources.
What is a problem with nuclear power?|Waste that stays dangerous for a long time|It makes lots of carbon dioxide|It only works at night|But it is reliable and low in carbon.
How does thick loft insulation help?|It slows heat going through the roof|It makes heat|It lets heat in|Trapped air is a poor conductor.
Which one can start up fastest when demand jumps?|Hydroelectric|Nuclear|Coal|Just let the water go.`),
wk('Heating things up','Water is slow to warm, and slow to cool.','thermometer',`
is a change of state|melting, boiling, condensing, freezing|It is a physical change. The mass stays the same.
is a chemical change|burning, rusting|Something new is made.`,`
specific heat capacity = energy to warm 1 kg by 1 °C
specific latent heat = energy to change the state of 1 kg with no change in temperature
latent heat of fusion = energy to melt 1 kg of a solid
latent heat of vaporisation = energy to boil 1 kg of a liquid
internal energy = the total energy of all the particles
sublimate = to go straight from solid to gas
conduction = heat passed on from particle to particle`,`
E = mcΔθ. m = 2 kg, c = 4,200, rise of 10 °C. What is E?|84,000 J|8,400 J|42,000 J|2 × 4,200 × 10 = 84,000.
Ice melts at 0 °C. What happens to the temperature as it melts?|It stays the same|It goes up|It goes down|The energy breaks the bonds between particles instead.
Why is the sea still warm in September?|Water has a high specific heat capacity|The sun is closer|Fish warm it|It takes a lot of energy to warm, and it cools slowly.
E = mL. m = 0.5 kg and L = 334,000 J/kg. What is E?|167,000 J|668,000 J|334 J|Half of 334,000.
What is a flat part on a heating graph?|A change of state|A broken thermometer|The end|Energy still goes in, but the temperature waits.
Which particles have the most energy?|Those in a gas|Those in a solid|Those in a liquid|They move fast and are far apart.
How do you make a heat test more accurate?|Wrap the block in insulation|Use a bigger room|Stir the air|Less heat escapes.`),
wk('Radioactivity','Alpha, beta, gamma: paper, metal, lead.','radioactive',`
is a kind of nuclear radiation|alpha, beta, gamma|They come from the nucleus of an unstable atom.
is a source of background radiation|rocks, cosmic rays, some food|It is around us all the time, and it is mostly harmless.`,`
alpha particle = two protons and two neutrons
beta particle = a fast electron from the nucleus
gamma ray = a wave with a lot of energy
ionising = able to knock electrons off atoms
irradiated = hit by radiation from outside
contaminated = with radioactive stuff on you or in you
becquerel = one decay each second`,`
What stops alpha?|A sheet of paper|Only thick lead|Nothing|It is big, so it soon hits something.
What stops beta?|A few mm of aluminium|A sheet of paper|Only thick concrete|It goes further than alpha.
What does it take to cut gamma down?|Thick lead or concrete|A coat|A window|It is a wave, and it goes a long way.
An atom gives out an alpha particle. What happens to its mass number?|It goes down by 4|It goes up by 4|It does not change|Its atomic number goes down by 2.
An atom gives out a beta particle. What happens to its atomic number?|It goes up by 1|It goes down by 1|It goes down by 4|A neutron turns into a proton.
Which one is most harmful inside your body?|Alpha|Gamma|Radio waves|It is the most ionising, and it cannot get out.
Can we tell which atom will decay next?|No, it is random|Yes, the oldest|Yes, the biggest|But with many atoms we can say how many will.`),
back('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: nuclear, forces, nerves, rates, electrolysis ---- */
wk('Half-life, splitting and joining','Half, and half again.','hourglass-done',`
is a use of radiation|killing cancer cells, finding leaks in pipes, sterilising tools|We pick the right type for the job.
is a way to stay safe with radiation|keeping your distance, a lead apron, a short time|Less dose means less risk.`,`
half-life = the time for half of the atoms to decay
fission = splitting a big nucleus
fusion = joining two small nuclei
chain reaction = when each split sets off more splits
tracer = a radioactive drop that doctors can follow in the body
control rod = a part that soaks up neutrons in a reactor
dose = how much radiation you get`,`
80 g has a half-life of 3 days. How much is left after 9 days?|10 g|40 g|0 g|80, 40, 20, 10. That is three halves.
A count falls from 400 to 100 in 10 hours. What is the half-life?|5 hours|10 hours|2.5 hours|400, 200, 100: two halves in 10 hours.
Where does fusion happen in nature?|In stars|In volcanoes|In lightning|Hydrogen joins to make helium.
Why is fusion hard on Earth?|It needs huge heat and pressure|There is no hydrogen|It is illegal|Two positive nuclei push each other away.
What starts a fission chain reaction?|A neutron hits a big nucleus|A match|A magnet|Uranium splits, and two or three more neutrons fly out.
Why does a medical tracer need a short half-life?|So that it soon stops being active|So that it is cheap|So that it glows|The patient gets a small dose.
Why do smoke alarms use alpha?|It is stopped by smoke|It smells smoke|It is loud|The current drops, and the alarm goes off.`),
wk('Newton’s three laws','Keep going, F = ma, push back.','ice-skate',`
is a vector|force, velocity, acceleration|It has a size and a direction.
is a scalar|mass, time, energy|It only has a size.`,`
resultant force = the single force that does the job of them all
inertia = how hard it is to change something’s motion
weight = the pull of gravity on a mass
balanced = equal and opposite, so there is no change
acceleration = how quickly the velocity changes
free body diagram = a drawing of all the forces on one object
newton = the unit of force`,`
F = ma. m = 4 kg and a = 3 m/s². What is F?|12 N|7 N|0.75 N|4 × 3 = 12.
A force of 20 N pushes 5 kg. What is the acceleration?|4 m/s²|100 m/s²|15 m/s²|20 ÷ 5 = 4.
Thrust is 500 N and drag is 500 N. What does the car do?|It keeps a steady speed|It stops|It speeds up|The forces are balanced. That is Newton’s first law.
You push a wall with 50 N. What does the wall do?|It pushes you with 50 N|Nothing|It pushes you with 100 N|Every action has an equal and opposite reaction.
What do you weigh, if your mass is 50 kg and g = 9.8 N/kg?|490 N|50 N|5.1 N|50 × 9.8 = 490.
A 3 N force and a 4 N force act at right angles. What is the resultant?|5 N|7 N|1 N|√(9 + 16) = 5.
Are your weight and the push of the chair a Newton’s third law pair?|No, they are different kinds of force|Yes, always|Only on Monday|A pair must be the same type and act on two different things.`),
wk('Stopping and falling','Think, then brake.','automobile',`
makes the thinking distance longer|being tired, drink or drugs, using a phone|Your brain takes longer to react.
makes the braking distance longer|worn tyres, an icy road, bad brakes|The car takes longer to stop once you press the pedal.`,`
thinking distance = how far you go before you press the brake
braking distance = how far you go after you press the brake
stopping distance = thinking distance and braking distance together
reaction time = how long it takes you to respond
terminal velocity = the steady top speed of a falling object
air resistance = the drag of the air
crumple zone = a part of a car that folds to make a crash take longer`,`
You go at 20 m/s and react in 0.7 s. How far is the thinking distance?|14 m|20.7 m|28.6 m|20 × 0.7 = 14.
You go twice as fast. What happens to the braking distance?|It is about 4 times as long|It doubles|It is the same|The kinetic energy is 4 times as big.
A skydiver falls at a steady speed. What is true?|Drag is equal to weight|There is no gravity|Drag is zero|So there is no resultant force.
What happens when the parachute opens?|Drag jumps, and the diver slows down|The diver goes up|Weight gets less|Then there is a new, lower terminal velocity.
What is a normal reaction time?|Between 0.2 and 0.9 seconds|About 5 seconds|0 seconds|You can test it by catching a ruler.
How does a seat belt keep you safe?|It makes you stop more slowly|It makes you lighter|It stops the car|A longer time means a smaller force.
What do hot brakes tell us?|Kinetic energy has gone to heat|They are new|They are wet|If they get too hot, they may fail.`),
wk('Work, graphs and circles','Force × distance. The area tells you more.','chart-increasing',`
is what a slope or area on a graph can show|speed, acceleration, distance|Slopes and areas each tell a story.
is a unit|joule, newton, pascal|Each one is named after a scientist.`,`
gradient = how steep a line on a graph is
velocity = speed in a stated direction
displacement = how far you are from the start, and in which direction
deceleration = slowing down
joule = the work done by 1 N over 1 m
uniform = steady and not changing
tangent = a straight line that just touches a curve`,`
W = Fs. You push with 30 N for 5 m. How much work?|150 J|35 J|6 J|30 × 5 = 150.
You run 400 m round a track and end where you began. What is your displacement?|0 m|400 m|200 m|Displacement only cares about start and end.
v² − u² = 2as. u = 0, a = 2 and s = 9. What is v?|6 m/s|18 m/s|36 m/s|v² = 36.
What does the area under a velocity graph give you?|Distance|Force|Mass|Count the squares if it is a curve.
A satellite goes round at a steady speed. Is its velocity changing?|Yes, its direction changes|No|Only at night|So there is an acceleration, towards the Earth.
What is a typical walking speed?|1.5 m/s|15 m/s|0.1 m/s|Running is about 3 m/s and cycling is about 6 m/s.
You hold a heavy bag still. How much work do you do on it?|None|A lot|10 J each second|Nothing moves, so there is no work, though your arm gets tired.`),
wk('Nerves and the brain','Stimulus, receptor, coordinator, effector, response.','brain',`
is part of the central nervous system|the brain, the spinal cord|CNS for short.
is an effector|a muscle, a gland|Effectors carry out the response.
is a sense organ|the eye, the ear, the skin|They have receptors in them.`,`
neurone = a nerve cell
synapse = the tiny gap between two nerve cells
reflex = a fast response that you do not think about
stimulus = a change that you can sense
cerebral cortex = the wrinkled part of the brain used for thought
cerebellum = the part of the brain for balance
medulla = the part of the brain that keeps heart and breath going`,`
How does a signal cross a synapse?|Chemicals drift across the gap|It jumps like a spark|Through a wire|They fit receptors on the other side.
Which order is right for a reflex?|Sensory, relay, motor|Motor, relay, sensory|Relay, motor, sensory|The relay neurone is in the spinal cord.
Why are reflexes useful?|They keep you from harm|They help you think|They are slow|Your hand moves before you feel the pain.
How do doctors look inside a living brain?|MRI scans|A microscope|A torch|It uses magnets, and it does not hurt.
Why is it hard to treat a damaged brain?|It is complex and delicate|It is too cold|It heals too fast|We still do not know all that each part does.
How are hormones different from nerves?|Slower, but they last longer|Faster and shorter|They are the same|Hormones go in the blood.
Drinks with caffeine may change reaction time. How do you test it?|Drop a ruler and see where it is caught|Weigh the person|Ask how they feel|Do it before and after, and repeat.`),
wk('The eye','Bend the light on to the back.','eye',`
is part of the eye|the retina, the iris, the cornea|Each one has its own job.
can correct bad sight|glasses, contact lenses, laser surgery|They bend light so that it lands on the retina.`,`
retina = the layer at the back of the eye that senses light
iris = the coloured ring that controls the pupil
cornea = the clear front of the eye
optic nerve = the nerve that takes signals to the brain
accommodation = changing the shape of the lens to focus
myopia = short sight
hyperopia = long sight`,`
What happens to the pupil in bright light?|It gets smaller|It gets bigger|It closes for ever|It protects the retina. It is a reflex.
What shape is the lens for near things?|Fat|Thin|Square|The ciliary muscles squeeze, and the ligaments go slack.
What shape is the lens for far things?|Thin|Fat|Hollow|The ligaments pull it flat.
In short sight, where does the light focus?|In front of the retina|Behind the retina|On the iris|Far things look blurred.
Which lens helps short sight?|Concave|Convex|Flat|It spreads the light a little before it goes in.
Which cells see colour?|Cones|Rods|Platelets|Rods work in dim light, but only in shades of grey.
Why is there a blind spot?|The optic nerve leaves the eye there|The eye is dirty|The lens has a hole|There are no light cells at that point.`),
wk('Plants: hormones and illness','They bend. They ripen. They fight back.','sunflower',`
is a plant hormone|auxin, ethene, gibberellin|Growers use them to control plants.
is a way that plants defend themselves|thorns, tough bark, poisons in leaves|Plants cannot run away.
is a sign that a plant is ill|spots on leaves, stunted growth|Look for changes in leaf and stem.`,`
auxin = a hormone that makes shoots bend to light
phototropism = growing towards or away from light
gravitropism = growing with or against gravity
ethene = a gas that ripens fruit
gibberellin = a hormone that wakes up seeds
aphid = a small insect that sucks plant sap
chlorosis = yellow leaves from too little magnesium`,`
A shoot is lit from one side. Where does the auxin go?|To the shaded side|To the lit side|To the roots only|The shaded side grows more, so the shoot bends.
What does more auxin do in a root?|It slows growth|It speeds up growth|It makes leaves|So roots bend down.
What do plants need nitrate ions for?|To make proteins|To make chlorophyll|To catch flies|Without them, plants stay small.
What do plants need magnesium ions for?|To make chlorophyll|To make wood|To drink|Without it, leaves turn yellow.
What causes rose black spot?|A fungus|A virus|A wasp|Take off the leaves and burn them.
What does tobacco mosaic virus do?|It makes a pattern of pale patches|It makes flowers bigger|It kills ants|Less chlorophyll means less food.
How are bananas ripened in the shop?|With ethene|With auxin|With salt|They are picked green so that they travel well.`),
wk('How fast does it go?','More hits, harder hits.','stopwatch',`
speeds up a reaction|heating it, crushing the solid, a stronger solution, a catalyst|More hits each second, or harder ones.
slows down a reaction|cooling it, adding water, using bigger lumps|Fewer hits each second.`,`
rate of reaction = how fast reactants are used up
collision theory = particles must hit with enough energy to react
frequency = how often something happens
turbidity = how cloudy a liquid is
gas syringe = a tube that measures the volume of a gas
surface area = the total outside of a solid
concentrated = with a lot dissolved in a small volume`,`
60 cm³ of gas is made in 30 s. What is the mean rate?|2 cm³/s|0.5 cm³/s|90 cm³/s|60 ÷ 30 = 2.
Why does powder react faster than lumps?|It has more surface to hit|It is lighter|It is whiter|The particles meet more often.
Why does heat speed things up so much?|Hits are more often, and more have enough energy|It adds a catalyst|The bonds vanish|Both reasons are worth a mark.
What does a flat line on a rate graph mean?|The reaction has stopped|It is at top speed|It has gone back|One reactant is used up.
How do you find the rate at one moment?|Draw a tangent to the curve|Read the top|Guess|Then find its gradient.
What is left of a catalyst at the end?|All of it|None|Half|It is not used up, so a little goes a long way.
Why do we watch a cross vanish under a flask?|To time how fast the liquid goes cloudy|To test our eyes|To heat it|Sulfur makes it cloudy.`),
wk('Splitting with electricity','Positive to the negative. Negative to the positive.','high-voltage',`
is made at the negative electrode from its melted salt|sodium, lead, zinc|Metal ions are positive, so they go to the cathode.
is made at the positive electrode from its salt|chlorine, bromine, iodine|These ions are negative, so they go to the anode.`,`
electrolysis = using electricity to break down a compound
electrolyte = a liquid that conducts because its ions can move
cathode = the negative electrode
anode = the positive electrode
oxidation = losing electrons
reduction = gaining electrons
inert = not reactive`,`
What does OIL RIG stand for?|Oxidation is loss, reduction is gain|Oil is light, rock is ground|Oxygen in, lead out|It is about electrons.
Why must salt be melted or dissolved first?|So that its ions can move|So that it is cleaner|So that it is cold|Solid salt does not conduct.
What do you get from salty water at the cathode?|Hydrogen|Sodium|Chlorine|Sodium is more reactive than hydrogen, so hydrogen comes off.
How do we get aluminium?|Electrolysis of its melted oxide|Heating with carbon|Digging up pure metal|It is too reactive for carbon to take the oxygen.
Why is cryolite added to aluminium oxide?|It lowers the melting point|It adds colour|It makes it smell|That saves a lot of energy.
Why must the carbon anodes be changed?|They burn away in the oxygen|They get cold|They turn to gold|Carbon and oxygen make carbon dioxide.
Which test shows chlorine gas?|It bleaches damp litmus paper|A lit splint pops|Limewater goes cloudy|Hydrogen is the one that pops.`),
wk('Acids and salts','Acid + base → salt + water.','test-tube',`
is an acid|hydrochloric, sulfuric, nitric|They give out H⁺ ions in water.
is an alkali|sodium hydroxide, ammonia solution|They give out OH⁻ ions in water.
is a salt|copper sulfate, sodium chloride|An acid and a base make a salt.`,`
base = something that neutralises an acid
alkali = a base that dissolves in water
neutralisation = when an acid and a base cancel each other out
strong acid = one whose molecules all split up in water
weak acid = one whose molecules only partly split up in water
crystallise = form solid crystals from a solution
excess = more than is needed`,`
What gas comes from an acid and a carbonate?|Carbon dioxide|Hydrogen|Oxygen|It fizzes, and it turns limewater cloudy.
What gas comes from an acid and a metal?|Hydrogen|Oxygen|Chlorine|It pops with a lit splint.
Which acid makes nitrates?|Nitric|Hydrochloric|Sulfuric|Hydrochloric makes chlorides, and sulfuric makes sulfates.
pH goes from 5 to 3. How many times as many H⁺ ions?|100|2|20|Each step is 10 times. 10 × 10 = 100.
How do you make pure copper sulfate crystals?|Warm acid, add excess copper oxide, filter, let it dry slowly|Freeze the acid|Burn copper|The excess makes sure that all the acid is gone.
What is the ionic equation for neutralisation?|H⁺ + OH⁻ → H₂O|H₂ + O → H₂O|H₂O → H⁺ + OH⁻|It is the same for every acid and alkali.
Which is a weak acid?|Ethanoic|Hydrochloric|Nitric|It is in vinegar.`),
wk('Using what the Earth gives','Use less, use again, make new.','recycling-symbol',`
stops iron from rusting|paint, grease, zinc plating|Keep the air and water away, or give up another metal first.
is a stage in cleaning drinking water|filter beds, adding chlorine|First take out the solids, then kill the germs.`,`
corrosion = when a metal is eaten away by its surroundings
galvanised = coated with zinc
potable = safe to drink
desalination = taking the salt out of water
life cycle assessment = adding up the harm that a product does from start to end
finite = able to run out
composite = two materials joined to make a better one`,`
What does iron need to rust?|Air and water|Air only|Salt only|Salt makes it faster, but it needs both of these.
Why does zinc protect iron even when it is scratched?|Zinc is more reactive, so it goes first|Zinc is prettier|Zinc is thicker|It is called sacrificial protection.
How do you turn sea water into drinking water?|Distillation or reverse osmosis|A paper filter|Leave it in the sun for a minute|Both take a lot of energy.
What is bronze made of?|Copper and tin|Copper and zinc|Iron and carbon|Copper and zinc make brass.
What kind of glass is in most windows?|Soda-lime|Borosilicate|Bulletproof|Borosilicate melts at a higher temperature, so it is good for ovens.
What are the stages of a life cycle assessment?|Raw materials, making, using, throwing away|Birth, school, work|Red, amber, green|Transport is counted all the way along.
Why recycle metal?|It uses less energy and leaves less waste|It is shinier|It costs more|There is less quarrying too.`),
back('Spring look back',15,25,'tulip'),
/* ---- summer term: electricity, waves, genes, exams ---- */
wk('Electricity at home','230 volts, 50 hertz.','electric-plug',`
is a wire in a UK plug|live, neutral, earth|Brown, blue, and green with yellow.
keeps you safe from a fault|a fuse, a circuit breaker|They cut off the current.`,`
alternating current = current that keeps changing direction
direct current = current that goes only one way
live wire = the brown wire at 230 volts
neutral wire = the blue wire that completes the circuit
earth wire = the green and yellow wire for safety
fuse = a thin wire that melts if the current is too big
National Grid = the network of cables that takes power round the country`,`
P = VI. A kettle runs at 230 V and 10 A. What is its power?|2,300 W|23 W|240 W|230 × 10 = 2,300.
Which fuse suits an appliance that uses 2 A?|3 A|13 A|1 A|Pick the one just above.
Why does the Grid use a very high voltage?|Less current, so less energy is lost as heat|It looks better|It is safer to touch|Power lost = I²R.
A 2 kW heater runs for 3 hours. How much energy is that?|6 kWh|5 kWh|1.5 kWh|2 × 3 = 6.
What does a kettle’s metal case need?|An earth wire|A battery|A second plug|If the live wire touches it, the current goes safely away.
What does double insulated mean?|The case is plastic, so it needs no earth|It has two plugs|It is waterproof|Your hair dryer is likely to be one.
E = QV. 5 C goes through 12 V. How much energy?|60 J|17 J|2.4 J|5 × 12 = 60.`),
wk('Static and fields','Rub it, charge it, zap.','balloon',`
can be charged by rubbing|a plastic comb, a balloon, a nylon jumper|They are insulators, so the charge stays put.
lets charge flow away|a copper wire, your body, wet ground|These conduct.`,`
static electricity = charge that stays still on an insulator
electric field = the space where a charge feels a force
repel = push away
attract = pull closer
spark = charge that jumps through the air
insulator = something that does not let charge flow
earthed = joined to the ground so that charge can flow away`,`
What moves when you rub a balloon?|Electrons|Protons|Neutrons|Protons are stuck in the nucleus.
A cloth loses electrons. What charge has it now?|Positive|Negative|None|Losing negatives leaves it positive.
Two negative balls hang side by side. What do they do?|Push apart|Pull together|Nothing|Like charges repel.
Which way do electric field lines point?|From positive to negative|From negative to positive|In circles|They show the push on a positive charge.
Where is the field strongest?|Close to the charge|Far away|It is the same everywhere|The lines are closer together there.
Why is a plane joined to the ground when it takes on fuel?|To stop a spark|To stop it rolling|To weigh it|Fuel rushing through a pipe can build up charge.
Why does a lightning rod work?|It gives charge an easy path to the ground|It pushes clouds away|It is hot|It is a thick strip of metal.`),
wk('Sound, echoes and quakes','Bounce it, time it, halve it.','speaker-high-volume',`
is a longitudinal wave|sound, ultrasound, a P-wave|The particles move along the same line as the wave.
is a transverse wave|light, an S-wave, a ripple on water|It moves at right angles to the way it travels.`,`
ultrasound = sound too high for us to hear
echo = a sound that has bounced back
P-wave = a fast wave from a quake that goes through solids and liquids
S-wave = a slower wave from a quake that cannot go through liquids
sonar = finding depth with sound
hertz = one wave each second
eardrum = the thin skin that shakes when sound hits it`,`
What range can young people hear?|20 to 20,000 Hz|1 to 10 Hz|20,000 to 90,000 Hz|The top end drops as we get older.
A ship’s echo takes 0.2 s. Sound goes at 1,500 m/s in water. How deep is it?|150 m|300 m|7,500 m|1,500 × 0.2 = 300, and then halve it.
Why do we think that the outer core is liquid?|S-waves do not go through it|It is very cold|We have been there|There is a shadow where no S-waves arrive.
Why use ultrasound, not X-rays, on a baby in the womb?|It does not ionise|It is louder|It is cheaper to paint|X-rays could harm cells.
Where does sound go fastest?|In a solid|In a gas|In space|The particles are close together.
How do you find the speed of sound outside?|Bang, and time the echo from a wall|Shout at a dog|Weigh the air|Use a big distance, to make timing errors small.
What does a wave do at a boundary?|Some reflects and some goes through|It always stops|It turns green|That is how scans see layers.`),
wk('Heat rays and colour','Every warm thing glows.','rainbow',`
is a good absorber of heat rays|matt black paint, a dark road|Dark and dull things also give out heat well.
is a poor absorber of heat rays|shiny foil, white paint|They bounce it back.`,`
infra-red = the radiation that we feel as heat
black body = an object that absorbs all the radiation that hits it
absorb = take in
emit = give out
transparent = letting light straight through
opaque = letting no light through
filter = a sheet that only lets some colours through`,`
Why does a red apple look red?|It reflects red and absorbs the rest|It gives out red light|It absorbs red|In green light it would look black.
What does a blue filter let through?|Only blue|All but blue|Only red|It absorbs the others.
A metal bar gets hotter and hotter. How does its colour change?|Red, then yellow, then white|Blue, then green|It never changes|Hotter things give out shorter waves.
The Earth takes in more than it gives out. What happens?|It warms up|It cools down|It speeds up|That is what greenhouse gases are doing.
Why are survival blankets shiny?|They reflect body heat back|They look good|They are heavy|They are poor emitters, too.
What is the tool called that shows heat from four surfaces?|A Leslie cube|A Bunsen burner|A prism|One side is black, one white, one shiny and one dull.
An object is at a steady temperature. What is true?|It gives out as much as it takes in|It gives out nothing|It takes in nothing|It is in balance.`),
wk('DNA and how you are made','Three letters, one amino acid.','dna',`
is a base in DNA|A, T, C, G|A pairs with T, and C pairs with G.
is made by meiosis|a sperm, an egg|They have half the chromosomes.`,`
meiosis = cell division that makes sex cells
gamete = a sex cell
nucleotide = one unit of DNA
genome = all the DNA of a living thing
mutation = a change in the DNA
amino acid = the building block of a protein
double helix = the twisted ladder shape of DNA`,`
How many cells does one meiosis make?|Four, all different|Two, the same|One|There are two splits.
How many chromosomes are in a human egg?|23|46|12|The sperm brings the other 23.
One side of DNA reads A C G. What is across from it?|T G C|A C G|G T A|A with T, C with G.
How many bases code for one amino acid?|3|1|10|It is called a triplet.
Where are proteins put together?|At the ribosomes|In the nucleus|In the vacuole|A copy of the gene is carried there.
What does a protein’s shape decide?|What it can do|Its smell|Its colour only|Change the order, and it may fold the wrong way.
Do most mutations matter?|Most have little or no effect|All are deadly|All are helpful|A few cause harm, and very few help.`),
wk('Sorting life','Kingdom, phylum, class, order, family, genus, species.','butterfly',`
is evidence for evolution|fossils, resistant bacteria, DNA that matches|Many different clues point the same way.
is a possible cause of extinction|a new predator, a new disease, a sudden change of climate|It happens when a species cannot adapt in time.`,`
species = living things that can breed and have fertile young
genus = the first part of a Latin name
binomial = a name in two parts
three domains = archaea, bacteria and eukaryota
extinct = with none left alive
speciation = when one species splits into two
evolutionary tree = a drawing of who is related to whom`,`
Who gave us two-part Latin names?|Carl Linnaeus|Charles Darwin|Gregor Mendel|He sorted by body shape.
Homo sapiens: what is Homo?|The genus|The species|The kingdom|Genus first, with a capital letter.
Who came up with the three domains?|Carl Woese|Alfred Wallace|Isaac Newton|He used chemistry, not just looks.
Who worked on evolution at the same time as Darwin?|Alfred Russel Wallace|Albert Einstein|Robert Hooke|He studied warning colours as well.
How can one species become two?|A barrier parts them, and they change until they cannot breed|They move house|They eat more|This takes many generations.
Why are there gaps in the fossil record?|Soft bodies rot, and rocks are destroyed|Nobody looked|They are hidden by law|So we are not sure how life began.
Why was Darwin’s idea slow to be accepted?|It went against beliefs, and nobody knew about genes|It was in Latin|He was not famous|He could not say how traits were passed on.`),
wk('Feeding everyone, saving wild places','Eat, but leave room for others.','honeybee',`
helps to protect wildlife|planting hedges, breeding rare animals, saving peat bogs|Biodiversity keeps an ecosystem steady.
harms wildlife|cutting down rainforest, dumping waste, draining peat|Fewer homes means fewer species.`,`
biodiversity = the range of different species in a place
food security = having enough food for everyone
eutrophication = when too much fertiliser kills the life in a pond
biomass = the mass of living things
trophic level = a step in a food chain
mycoprotein = food made from a fungus
quota = a limit on how much you may catch`,`
About how much biomass passes up each step of a food chain?|10%|50%|90%|The rest goes on moving, warmth and waste.
100 kg of plants feed the rabbits. About how much rabbit is that?|10 kg|90 kg|100 kg|10% of 100.
Why does eating less meat feed more people?|There are fewer steps to lose biomass|Meat is heavy|Cows are rare|You eat lower down the chain.
Why do fish farms keep fish in cages?|They move less, so they grow faster|To teach them|To keep them warm|Some people worry about their welfare.
What does burning peat give off?|Carbon dioxide|Oxygen|Helium|Peat bogs also hold rare species.
How do fishing nets with big holes help?|Young fish can get out and breed|They are cheaper|They sink|Quotas help too.
Which fungus makes mycoprotein?|Fusarium|Penicillium|Yeast|It grows in big tanks with sugar and oxygen.`),
wk('Chemistry sums','Moles are the middle step.','abacus',`
is right for the number of moles|mass ÷ Mr, volume of gas ÷ 24 dm³|Both give you moles.
is a reason why the yield is under 100%|some is left on the filter, the reaction can go backwards|You nearly never get it all.`,`
percentage yield = what you got ÷ what you could have got × 100
atom economy = how much of the mass ends up as what you want
limiting reactant = the one that runs out first
titration = finding out how much acid cancels an alkali
concordant = close together, within 0.10 cm³
theoretical yield = the most that you could make
Mr = the relative mass of one formula`,`
You make 8 g but could have made 10 g. What is the yield?|80%|8%|125%|8 ÷ 10 × 100.
What is the volume of 2 moles of any gas at room temperature?|48 dm³|24 dm³|12 dm³|2 × 24 = 48.
Mr of CO₂? (C = 12, O = 16)|44|28|38|12 + 16 + 16 = 44.
How many moles are in 11 g of CO₂? (Mr = 44)|0.25|4|0.5|11 ÷ 44 = 0.25.
0.1 moles are in 0.5 dm³. What is the concentration?|0.2 mol/dm³|0.05 mol/dm³|5 mol/dm³|0.1 ÷ 0.5 = 0.2.
Why do factories like a high atom economy?|Less waste|It is faster|It is hotter|It saves money and is better for the planet.
What is the percentage by mass of carbon in CH₄? (Mr = 16)|75%|12%|25%|12 ÷ 16 × 100 = 75.`),
wk('Practicals: living things','What do you change, measure, keep the same?','petri-dish',`
is a way to make results more reliable|repeating the test, taking a mean, leaving out anomalies|One go could be a fluke.
is a hazard|hot water, broken glass, strong acid|A hazard is something that could hurt you.`,`
independent variable = the thing that you change
dependent variable = the thing that you measure
control variable = something that you keep the same
anomaly = a result that does not fit
quadrat = a square frame for counting plants
transect = a line along which you take samples
zone of inhibition = the clear ring where no bacteria grow`,`
Why do we heat plates in a school lab to only 25 °C?|So that harmful germs do not grow|To save money|So that they dry|Hospitals use 37 °C.
Why pass the wire loop through a flame?|To kill germs on it|To bend it|To light it|It is called aseptic technique.
A quadrat of 1 m² has 4 daisies on average. The field is 200 m². How many daisies?|800|50|204|4 × 200 = 800.
How do you place a quadrat fairly?|Use random numbers for the place|Pick the best spot|Throw it at a friend|Choosing would make it biased.
Which test uses blue-black?|Iodine for starch|Biuret for protein|Benedict’s for sugar|Iodine starts off orange-brown.
The clear ring has a radius of 5 mm. What is its area? Use π = 3.14.|78.5 mm²|31.4 mm²|15.7 mm²|3.14 × 25 = 78.5.
Why use a water bath and not a flame?|It gives a steady heat|It is prettier|It is colder|It is safer with things that burn, too.`),
wk('Practicals: chemicals and forces','Read it at eye level.','triangular-ruler',`
is used to measure volume|a burette, a pipette, a measuring cylinder|Read the bottom of the curve.
is used in a circuit to measure|an ammeter, a voltmeter|One goes in line, and one goes across.`,`
precise = close to each other
accurate = close to the true value
resolution = the smallest change that a tool can show
zero error = when a tool does not start at nothing
systematic error = a mistake that is the same every time
random error = a mistake that goes both ways
uncertainty = half of the range of your results`,`
Results are 4.1, 4.3 and 4.2. What is the mean?|4.2|12.6|4.3|12.6 ÷ 3.
Results go from 4.1 to 4.3. What is the uncertainty?|± 0.1|± 0.2|± 4.2|Half of 0.2.
How do you find the volume of a stone?|See how much water it pushes out|Use a ruler|Weigh it only|A eureka can helps.
How does a voltmeter go in a circuit?|Across the part, in parallel|In line|In the plug|An ammeter goes in line.
Why switch off the current between readings?|So that the wire does not warm up|To save time|To charge it|A hot wire has more resistance.
Why use a pipette, not a cylinder, for a titration?|It is more accurate|It is bigger|It is cheaper|Add the acid drop by drop near the end.
What do flame tests show for copper?|Green|Red|Lilac|Potassium is lilac, and lithium is crimson.`),
wk('Equations you must know','Write it. Swap it. Units last.','memo',`
is measured in joules|work done, kinetic energy, heat|Energy of any kind is in joules.
is measured in newtons|weight, drag, thrust|Forces are in newtons.`,`
density = mass ÷ volume
pressure = force ÷ area
power = energy ÷ time
speed = distance ÷ time
wave speed = frequency × wavelength
momentum = mass × velocity
moment = force × distance from the pivot`,`
How many metres are in 5 km?|5,000|500|50|Always change to metres first.
How many seconds are in 2 minutes?|120|200|60|2 × 60.
Q = It. 3 A flows for 60 s. How much charge?|180 C|20 C|63 C|3 × 60.
V = IR. 12 V and 4 Ω. What is the current?|3 A|48 A|8 A|12 ÷ 4 = 3.
What does milli mean?|A thousandth|A thousand|A millionth|5 mA is 0.005 A.
What does mega mean?|A million|A thousand|A billion|MW is a million watts.
What is 0.00045 in standard form?|4.5 × 10⁻⁴|4.5 × 10⁴|45 × 10⁻³|Move the point four places.`),
wk('A taste of A level','The rules get stranger, and better.','milky-way',`
is made of quarks|a proton, a neutron|Each one has three quarks.
is not made of quarks|an electron, a neutrino|These are leptons, and they have no smaller parts that we know of.`,`
quark = a tiny part inside a proton
photon = a packet of light
orbital = a cloud where an electron is likely to be
entropy = a measure of disorder
enzyme inhibitor = a molecule that slows an enzyme down
epigenetics = how the way you live can switch genes on and off
wave-particle duality = acting like a wave and like a bit at the same time`,`
What is light, in new physics?|Both a wave and a particle|Only a wave|Only a particle|It depends on the test that you do.
How fast is light?|300,000,000 m/s|300,000 m/s|340 m/s|Nothing goes faster through space. 340 m/s is sound in air.
What does E = mc² say?|Mass can become energy|Energy is always cold|Mass is square|Stars shine because of it.
What is antimatter?|Like matter, but with the opposite charge|Nothing at all|Dark clouds|When they meet, they vanish in a flash of energy.
What does entropy tend to do in the universe?|Go up|Go down|Stay at zero|Things get mixed. An egg will not unscramble.
Which science joins life and chemistry?|Biochemistry|Geology|Optics|It looks at how molecules make us live.
What will a scientist say when the proof changes?|I have changed my mind|I was never wrong|Hide it|That is how science gets better.`),
back('The whole year look back',1,38,'trophy','This is everything you learned in Year 11. Well done for getting here!')
];
}
