/* YEAR 6 SCIENCE (ages 10 to 11), A WHOLE SCHOOL YEAR. 39 weeks, five lessons in every week.
   Units: classifying living things, the heart and a healthy body, evolution, light, electricity, and getting ready for Year 7.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk,back}=KIT.weeks('science',6);
COURSE[6].science=[
/* ---- autumn term: living things ---- */
wk('Plan a fair test','One change, one thing to measure, all else the same.','test-tube',`
is a good question to test|does warm water make seeds sprout faster, which cloth lets most light through, does exercise raise your pulse|You can measure the answer.
is not a question you can test|is blue the best colour, are cats nicer than dogs, was the film good|It is an opinion.`,`
independent variable = what you change
dependent variable = what you measure
control variable = what you keep the same
prediction = what you think will happen and why
anomaly = a result that does not fit
evidence = results that back up an idea`,`
You test how light affects cress. What do you change?|The amount of light|The amount of water|The kind of seed|Change only one thing.
Four results are 21, 22, 20 and 45. Which is the anomaly?|45|20|22|It is far from the rest, so test again.
What is the mean of 21, 22 and 20?|21|22|63|63 ÷ 3 = 21
Why use more than one plant in each group?|One plant may be odd|It looks nice|To use up seeds|More plants make it more reliable.
Your results do not match your prediction. What do you do?|Report them honestly|Change them|Hide them|Surprises can teach the most.
Which graph shows if two sets of numbers are linked?|A scatter graph|A pie chart|A bar chart|Look for a pattern in the dots.`),
wk('Sort all living things','Kingdom, then smaller and smaller groups.','globe-with-meridians',`
is a kingdom of living things|animals, plants, fungi, bacteria|Each is a huge group.
is not alive|fire, a crystal, a cloud, a robot|It does not do all seven life processes.`,`
classify = put into groups
kingdom = one of the biggest groups of living things
species = a group that can breed together
organism = any living thing
taxonomist = a scientist who sorts living things
characteristic = something you can see or measure`,`
Why do scientists classify living things?|To make them easier to study|To make them behave|To sell them|All over the world they use the same groups.
Which one is a fungus?|A mushroom|Moss|A fern|It feeds on dead things and has no leaves.
How many kinds of living things have been named, more or less?|About 2 million|About 200|About 2,000|There are millions more to find.
Which life process does the N in MRS GREN stand for?|Nutrition|Noise|Night|Move, respire, sense, grow, reproduce, excrete, nutrition.
Why is a mushroom not a plant?|It does not make its own food|It is too small|It is not green on Mondays|Plants use sunlight. Fungi do not.
Is a virus a living thing?|Scientists do not agree|Yes, for sure|It is a plant|It can only copy itself inside a cell.`),
wk('Vertebrates','Fish, amphibians, reptiles, birds, mammals.','fish',`
is a mammal|a bat, a whale, a platypus, a human|It has hair and feeds its young on milk.
is a reptile|a crocodile, a tortoise, a snake, a gecko|It has dry scales.
is an amphibian|a frog, a newt, a toad, a salamander|It lives in water, then on land.
is a bird|a penguin, an ostrich, a kiwi, an owl|It has feathers.`,`
vertebrate = has a backbone
warm-blooded = keeps its body at the same heat
cold-blooded = its heat changes with the air or water
gills = take oxygen from water
scales = cover fish and reptiles
marsupial = a mammal with a pouch`,`
Which two groups are warm-blooded?|Birds and mammals|Fish and reptiles|Amphibians and birds|They use food to keep warm.
A platypus lays eggs. Why is it a mammal?|It feeds its young on milk|It can swim|It has a beak|It has fur too.
Why does a lizard lie in the sun?|To warm its body|To hide|To dry its fur|It cannot make its own heat.
Is a shark a mammal?|No, it is a fish|Yes|It is a reptile|It breathes with gills.
Which one has moist skin and no scales?|A frog|A lizard|A trout|It can breathe through its skin.
Which one does not belong: dolphin, seal, tuna?|Tuna|Dolphin|Seal|A tuna is a fish.`),
wk('Invertebrates','No backbone! That is 95 animals out of every 100.','lady-beetle',`
is an insect|a bee, a beetle, a butterfly, an ant|It has 6 legs and 3 body parts.
is an arachnid|a spider, a scorpion, a tick, a mite|It has 8 legs.
is a mollusc|a snail, an octopus, a slug, a mussel|It has a soft body, and some have a shell.
is a crustacean|a crab, a lobster, a prawn, a woodlouse|It has a hard shell and lots of legs.`,`
invertebrate = has no backbone
exoskeleton = a hard skeleton on the outside
thorax = the middle part of an insect
abdomen = the back part of an insect
antennae = feelers on the head
segmented = made of many rings, like a worm`,`
How many legs has an insect?|6|8|10|They are all on the thorax.
Which one is not an insect?|A spider|A wasp|A ladybird|Count its 8 legs.
Which is the odd one out: snail, slug, worm?|Worm|Snail|Slug|A worm has rings. The others are molluscs.
How does a crab grow in a hard shell?|It sheds it and makes a bigger one|The shell stretches|It does not grow|This is called moulting.
Which group has the most species on Earth?|Insects|Mammals|Birds|Over a million kinds have been named.
Which invertebrate is very clever and has three hearts?|The octopus|The slug|The sea sponge|It can open jars.`),
wk('Sort the plants','Flowers or no flowers? Seeds or spores?','herb',`
makes flowers|a rose, grass, an oak, a daisy|It makes seeds in a flower.
makes no flowers|moss, a fern, a pine tree, a liverwort|It uses spores or cones.`,`
spore = a tiny speck that can grow into a new plant
conifer = a tree with cones and needles
deciduous = drops its leaves in autumn
evergreen = has leaves all year
moss = a small plant with no real roots
algae = simple living things that make food in water`,`
Where do ferns keep their spores?|Under their leaves|In a flower|In a cone|Look for brown dots.
Does grass have flowers?|Yes, small ones|No|Only in Spain|The wind carries its pollen.
Why does moss live in damp places?|It has no tubes to carry water|It likes the dark only|It is a fish|It soaks up water like a sponge.
Which one is evergreen?|Holly|Oak|Ash|You see its green leaves at Christmas.
A pine has needles, not flat leaves. How does that help?|It loses less water|It looks good|It bites|It copes with cold and dry places.
Which one is a conifer?|A Scots pine|A beech|A willow|It has cones.`),
wk('Microbes: too small to see','Some help us. Some harm us.','microscope',`
is a helpful job microbes do|make yoghurt, make bread rise, rot dead leaves, help you digest food|We could not live without them.
is a harmful thing microbes do|cause a cold, make food go off, rot teeth, cause athlete’s foot|Wash your hands to stop them.`,`
microorganism = a living thing you need a microscope to see
bacteria = tiny living things with one cell
virus = causes colds and flu
yeast = a fungus that makes dough rise
decompose = rot and break down
antibiotic = a medicine that kills bacteria`,`
Why do we keep milk in a fridge?|Microbes grow slowly in the cold|To make it white|To kill them all|Warm food goes off fast.
Do antibiotics cure a cold?|No, a cold is a virus|Yes|Only for adults|They only work on bacteria.
How long should you wash your hands?|20 seconds|2 seconds|5 minutes|Sing Happy Birthday twice.
You leave bread in a damp bag and in a dry bag. Which goes mouldy first?|The damp one|The dry one|Neither|Mould needs water.
Who found that mould can kill bacteria in 1928?|Alexander Fleming|Isaac Newton|Marie Curie|It was called penicillin.
What would happen with no decomposers?|Dead things would pile up|Plants would grow faster|It would snow|They put goodness back in the soil.`),
wk('Use and make a key','Ask questions with a yes or no answer.','key',`
is a good question for a key|does it have wings, are there more than six legs, is the leaf edge smooth|The answer is yes or no.
is a poor question for a key|is it pretty, is it big, do you like it|People may not agree.`,`
classification key = questions that lead to a name
branching = splits in two each time
feature = a part you can see
lobed = a leaf with deep curves, like an oak
wingspan = from tip to tip of the wings
observe = look closely`,`
Four animals: robin, frog, trout, cat. Which question splits them two and two?|Is it warm-blooded?|Can it fly?|Does it purr?|The robin and cat are. The frog and trout are not.
You have 8 animals. How many good yes or no questions lead to one of them?|3|8|7|8, then 4, then 2, then 1.
Does it have fur? No. Does it have feathers? No. Does it have dry scales? Yes. What is it?|A lizard|A fox|A duck|It is a reptile.
Why not ask “Is it big?”|Big compared with what?|It is too short|It is rude|Say: is it longer than 10 cm?
Where can a key help in real life?|To name a tree or a bird on a walk|To open a door|To tell the time|Apps use keys as well.`),
wk('Carl Linnaeus and Latin names','Homo sapiens: that is you.','books',`
is a Latin name|Homo sapiens, Panthera leo, Canis lupus|It has two parts.
is a common name|robin, lion, daisy|It can change from place to place.`,`
Carl Linnaeus = the Swede who gave us two-part names
genus = the first part of a Latin name
Homo sapiens = the name for humans
Panthera leo = a lion
Canis lupus = a wolf
Tyrannosaurus rex = the best-known two-part name`,`
Why use Latin names?|They are the same in all lands|They are short|They are funny|One bird may have ten common names.
Panthera leo is a lion and Panthera tigris is a tiger. What does this tell you?|They are close relatives|They are the same|They are enemies|They share a genus.
How do you write a Latin name?|Capital for the first word only|All in capitals|No capitals|Homo sapiens.
What did Linnaeus use to sort plants?|The parts of their flowers|Their price|Their smell|He counted the parts.
Do scientists ever move a species to another group?|Yes, when they find new facts|No, never|Only on Fridays|DNA has changed many groups.`),
/* the body */
wk('Your heart and blood','Two pumps side by side.','anatomical-heart',`
is in your blood|red blood cells, white blood cells, platelets, plasma|Each has its own job.
is a tube for blood|an artery, a vein, a capillary|They reach every part of you.`,`
artery = takes blood away from the heart
vein = takes blood back to the heart
capillary = a tiny tube with thin walls
red blood cell = carries oxygen
white blood cell = fights germs
platelets = help you stop bleeding`,`
What does the right side of the heart do?|Pumps blood to the lungs|Pumps blood to the body|Makes food|The left side pumps to the body.
Why are artery walls thick?|The blood is pushed hard|To keep warm|To look red|You can feel each push as your pulse.
How many times does a heart beat in a day, more or less?|100,000|1,000|10 million|About 70 beats × 60 minutes × 24 hours.
What does blood pick up in the lungs?|Oxygen|Sugar|Water only|It drops off carbon dioxide.
How many rooms has the heart?|4|2|6|Two at the top and two at the bottom.
How much blood does an adult have?|About 5 litres|About 50 litres|Half a litre|You have about 3 litres.`),
wk('Pulse and exercise','Count, exercise, count again.','person-running',`
raises your pulse|running, dancing, fear, climbing stairs|Your muscles need more oxygen or your body gets ready to run.
lowers your pulse|sleeping, sitting still, slow breathing|Your body needs less.`,`
pulse = the beat you feel in an artery
resting heart rate = beats in a minute when you are still
recovery time = how long until your pulse is normal
respiration = cells use oxygen to get energy from food
carbon dioxide = the waste gas you breathe out
stamina = keeping going for a long time`,`
You count 18 beats in 15 seconds. What is your pulse in a minute?|72|18|180|18 × 4 = 72
Where is a good place to feel your pulse?|Your wrist or neck|Your knee|Your ear|Use two fingers, not your thumb.
You test pulse after star jumps. What must you keep the same?|The number of jumps and how long you count|Your socks|Your friends|Then it is a fair test.
Pulse: 80, 140, 110, 85. When was the exercise?|Just before 140|Just before 85|After 85|Then it fell as they rested.
Why do you breathe faster too?|To get more oxygen in|To cool your nose|To whistle|Your heart and lungs work as a team.
What happens to the heart if you exercise often?|It gets stronger|It gets tired for ever|It shrinks|It can pump more with each beat.`),
wk('Food, drugs and your body','What you put in changes how you work.','green-salad',`
is good for your heart|oats, fish, walking, fresh fruit|Your blood flows well.
harms your body|smoking, vaping, too much alcohol, too much salt|It can hurt your heart or lungs.`,`
nutrient = something useful in food
fibre = keeps food moving through you
protein = builds and mends the body
drug = changes how your body works
medicine = a drug that helps you if used well
addictive = very hard to stop`,`
What does smoking do to the lungs?|Clogs them with tar|Cleans them|Makes them bigger|It also makes the heart work harder.
Which group should fill most of your plate?|Fruit, vegetables and starchy foods|Sweets|Cheese|Look at the Eatwell Guide.
When is a medicine dangerous?|If you take too much or someone else’s|If it is pink|Never|Always ask an adult.
What is hidden in many fizzy drinks?|Sugar and sometimes caffeine|Fibre|Iron|One can may hold 7 teaspoons of sugar.
What does your body do with too much sugar?|Stores it as fat|Turns it to bone|Nothing|It harms your teeth too.
A friend says “Just try it.” What can you say?|No thanks, I am fine|OK then|Nothing|A real friend will accept it.`),
wk('How water and food travel','In, sorted, sent round, and out.','droplet',`
is a job of the kidneys|clean the blood, make urine, keep the right amount of water|You have two of them.
is a job of the small intestine|take food into the blood, finish digesting|It is about 6 metres long.`,`
kidney = cleans the blood
bladder = stores urine
small intestine = where food passes into the blood
large intestine = takes back water
dehydrated = without enough water
absorb = take in`,`
How much of your body is water?|More than half|One tenth|All of it|It is in your blood, cells and brain.
How does food get from the gut to your toes?|In the blood|In the bones|By air|First it is broken into tiny bits.
Why is the inside of the small intestine folded?|More surface to take in food|To look nice|To slow you down|Spread flat it would cover a small room.
Why do you need to drink more on a hot day?|You lose water as sweat|You eat more|The sun drinks it|A headache is an early sign.
Which part takes most of the water back?|The large intestine|The stomach|The mouth|If it goes wrong you get diarrhoea.`),
wk('Discoveries about the body','Ideas change when we find new proof.','stethoscope',`
is something William Harvey showed|the heart is a pump, blood goes round and round|He did it in 1628.
is an old idea that was wrong|blood is made from food and used up, blood goes through holes in the heart|People believed Galen for 1,400 years.`,`
William Harvey = showed that blood circulates
Galen = a Roman doctor who got some things wrong
vaccine = teaches your body to fight a germ
Edward Jenner = made the first vaccine
Marie Curie = used X-rays to help hurt soldiers
transplant = move an organ from one person to another`,`
Why did it take so long to prove Galen wrong?|People did not like to question him|He was right|He hid his work|Science needs people who ask.
What did Jenner notice about milkmaids?|They did not catch smallpox|They were tall|They liked cats|They had had cowpox, which is mild.
Who led the team for the first heart transplant in 1967?|Christiaan Barnard|Edward Jenner|Albert Einstein|It was in South Africa.
What disease has been wiped out by a vaccine?|Smallpox|The cold|Asthma|The last case was in the 1970s.
How do scientists share a new idea?|They publish it so others can test it|They keep it secret|They vote on it|If others get the same result, we trust it more.`),
back('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: evolution and light ---- */
wk('Fossils tell a story','Bones turned to stone, layer by layer.','sauropod',`
can become a fossil|a bone, a shell, a footprint, a leaf print|Hard parts last best.
rarely becomes a fossil|a jellyfish, a worm, a tongue|Soft parts rot first.`,`
fossil = remains or marks of something from long ago
palaeontologist = studies fossils
extinct = no longer living anywhere
sediment = sand and mud that settles
trace fossil = a mark such as a footprint
Mary Anning = found sea reptiles at Lyme Regis`,`
Which layer of rock is the oldest, most of the time?|The bottom one|The top one|The middle one|New layers settle on top.
What is the order? 1 It dies. 2 Mud covers it. 3 ...|It turns to stone over millions of years|It wakes up|It flies|Then wind and rain may uncover it.
What did Mary Anning find when she was about 12?|An ichthyosaur|A gold ring|A mammoth|It looked a bit like a dolphin.
Why are there gaps in what we know?|Few living things become fossils|People lost them all|Fossils are too heavy|It takes just the right place.
What can a tooth tell us?|What the animal ate|Its name|Its colour|Sharp ones cut meat and flat ones grind plants.`),
wk('Living things inherit features','Like parents, but not the same.','baby',`
is inherited|eye colour, blood group, a cat’s stripes|It comes from your parents.
is learned or caused by life|riding a bike, a scar, speaking French, dyed hair|You were not born with it.`,`
inherit = get from your parents
offspring = the young of an animal or plant
variation = differences within a species
DNA = the code inside your cells
gene = one part of that code
identical twins = have the same DNA`,`
Can a parent pass on a scar?|No|Yes|Only dads|It is not in the DNA.
Why do brothers and sisters look different?|Each gets a different mix of genes|They eat different food|By magic|You get half from each parent.
A tall dog and a small dog have puppies. What may they be like?|A mix of sizes|All tall|All tiny|That is variation.
Which one is partly inherited and partly from your life?|Height|Eye colour|A tattoo|Food and sleep help you to grow.
How do people make new breeds of dog?|They pick which dogs have puppies|They paint them|They train them|It is called selective breeding.`),
wk('Adapted to live there','The right tool for the right place.','cactus',`
helps an animal in the cold|thick fur, a layer of fat, small ears, white colour|It keeps heat in or hides it on snow.
helps an animal in the desert|big ears, being awake at night, storing fat in a hump, wide feet|It stays cool and walks on sand.`,`
adaptation = a feature that helps a living thing survive
habitat = where a plant or animal lives
camouflage = colours that hide you
nocturnal = awake at night
hibernate = sleep through the winter
mimic = look like something else`,`
Why has a cactus got spines, not leaves?|To lose less water and keep animals off|To look sharp|To catch birds|Its stem stores water.
Why is a polar bear’s skin black under its fur?|It may help to soak up heat|To hide in the dark|It is dirty|Its fur is not white but clear.
Which beak is best for cracking seeds?|Short and strong|Long and thin|Hooked|A thin one sips nectar.
A hoverfly looks like a wasp but cannot sting. How does this help?|Birds leave it alone|It makes friends|It flies faster|It is a mimic.
What might happen to an Arctic fox if the snow is gone for good?|It would be easy to see|It would turn blue|Nothing|Its white coat would not hide it.`),
wk('Evolution by natural selection','Those that fit best live to have young.','bird',`
is a step in natural selection|young are not all the same, some survive better, survivors have young, helpful features spread|It takes many generations.
is a mistake about evolution|a giraffe stretched its neck and passed it on, animals choose to change, it happens in one day|No animal plans it.`,`
evolution = change in living things over many generations
natural selection = the best suited survive and have young
Charles Darwin = wrote On the Origin of Species
Alfred Russel Wallace = had the same idea at the same time
generation = parents, then children, then grandchildren
Galapagos = islands where Darwin saw finches`,`
What was different about finches on each island?|Their beaks|Their legs|Their eggs were square|Each beak suited the food there.
Dark moths lived longer when trees were sooty. Why?|Birds could not see them|They were stronger|They ate soot|When the air got clean, pale moths did better.
Did humans come from chimps?|No, we share an ancestor|Yes|No, from fish last year|We split about 6 or 7 million years ago.
What was Darwin’s ship called?|HMS Beagle|HMS Victory|The Mayflower|He was away for almost five years.
Why did Darwin wait so long to tell people?|He knew it would upset many|He lost his pen|He was lazy|He spent 20 years finding proof.
Can we see evolution now?|Yes, in bacteria|No|Only in dinosaurs|Some no longer die from antibiotics.`),
wk('Evidence for evolution','Bones, fossils and DNA agree.','horse',`
is evidence for evolution|fossils that change layer by layer, the same bones in a bat’s wing and your hand, DNA that matches|Many clues point the same way.
is a living link to the dinosaurs|a hen, an ostrich, a robin|Birds came from small feathered dinosaurs.`,`
Archaeopteryx = a fossil with teeth, feathers and a tail
ancestor = a relative from long ago
Eohippus = the first horse, as small as a dog
common ancestor = one that two species share
vestigial = a part that is no longer used
transition = a stage in between`,`
What was the first horse like?|Small, with toes|Huge, with wings|Just like now|Over 50 million years it got bigger, with one hoof.
Which bones do your arm and a whale’s flipper share?|The same set in the same order|None|Just the thumb|It points to one ancestor.
How much DNA do you share with a chimp?|About 98%|About 5%|None|You share a lot with a banana too!
What does Archaeopteryx show?|Birds are linked to dinosaurs|Dinosaurs could talk|Horses had wings|It has parts of both.
Which part of you is left over from an old tail?|The tail bone|The thumb|The nose|It is at the end of your spine.`),
wk('Living things that change the future','What survives next?','bear',`
puts species at risk|cutting down forests, hunting, a hotter climate, plastic in the sea|They cannot adapt fast enough.
helps species survive|nature reserves, seed banks, less waste, breeding rare animals|People can help.`,`
endangered = at risk of dying out
conservation = looking after nature
biodiversity = many kinds of living things
climate change = the world’s weather is getting warmer
invasive species = a newcomer that harms the others
reserve = a safe place for wildlife`,`
Why did the dodo die out?|People and their animals came to its island|It was too cold|It flew away|It could not fly and had no fear.
Why is it bad if all bananas are the same kind?|One disease could kill them all|They taste dull|They roll|Variation keeps a species safe.
Grey squirrels came to Britain from America. What happened to red ones?|There are far fewer|They turned grey|There are more|Greys carry a disease and take the food.
Where are millions of seeds kept safe?|In a seed bank|In a shop|On the Moon|There is one at Kew’s Wakehurst and one in the Arctic.
What can you do at home?|Leave a wild corner in the garden|Use more plastic|Pick wild flowers|Even a window box helps bees.`),
wk('Light travels in straight lines','That is why you cannot see round corners.','flashlight',`
is a source of light|the Sun, a candle, a firefly, a television|It makes its own light.
only reflects light|the Moon, a mirror, a road sign, a cat’s eye|It shines because light hits it.`,`
ray = a thin line of light
source = where light comes from
reflect = bounce off
opaque = lets no light through
translucent = lets some light through
transparent = lets nearly all light through`,`
You make a hole in three cards. When does light get through?|When the holes are in a line|When they are bent|Never|It shows light goes straight.
How do we see a book?|Light bounces off it into our eyes|Our eyes send out light|The book makes light|With no light you see nothing.
How long does sunlight take to reach us?|About 8 minutes|1 second|A day|It travels 300,000 km each second.
How do you draw a ray?|A straight line with an arrow|A wavy line|A dot|Use a ruler. The arrow shows the way it goes.
Which is faster, light or sound?|Light|Sound|They are the same|You see lightning before you hear thunder.`),
wk('Mirrors and reflection','In at 30, out at 30.','mirror',`
reflects light well|a mirror, still water, shiny foil, a new spoon|It is smooth.
scatters light|paper, a wool jumper, a brick, sand|Its surface is rough.`,`
angle of incidence = the angle at which light arrives
angle of reflection = the angle at which it leaves
periscope = lets you see over a wall
image = the picture you see in a mirror
kaleidoscope = a tube of mirrors with patterns
scatter = bounce off in all directions`,`
Light hits a flat mirror at 40°. At what angle does it leave?|40°|80°|50°|The two angles are equal.
How many mirrors are in a simple periscope?|2|1|5|Each one turns the light by a right angle.
Why is AMBULANCE often written back to front?|So drivers can read it in a mirror|By mistake|To look odd|A mirror swaps left and right.
Why can you not see your face in paper?|It scatters the light|It has no colour|It is too thin|Look at it under a microscope: it is rough.
Where would a curved mirror help?|On a bend in the road|On a flat wall|In the dark|It shows a wider view.`),
wk('Shadows','Same shape as the object, with no light in it.','bust-in-silhouette',`
makes a shadow bigger|move the object close to the lamp, move the screen back|It blocks more light.
makes a clear dark shadow|an opaque object, one small bright lamp|Little light gets round it.`,`
shadow = a place where light is blocked
eclipse = one thing in space hides another
sundial = tells the time with a shadow
umbra = the darkest part of a shadow
silhouette = a dark shape with a light behind
shadow puppet = tells a story on a screen`,`
Why does a shadow have the same shape as the object?|Light goes in straight lines past its edges|It copies it|It is painted|No light bends round.
When is your shadow shortest?|At midday|At sunrise|At sunset|The Sun is at its highest.
Puppet to lamp: 10, 20 and 30 cm. Which gives the biggest shadow?|10 cm|20 cm|30 cm|Closer to the lamp blocks more light.
What makes a solar eclipse?|The Moon gets between us and the Sun|A big cloud|The Sun goes out|We are in the Moon’s shadow.
What colour is most shadow made by a red ball?|Dark grey or black|Red|White|A shadow is just missing light.`),
wk('Colour and the eye','White light is a mix of all colours.','rainbow',`
is a part of the eye|the pupil, the iris, the lens, the retina|They work together.
splits or bends light|a prism, a raindrop, a glass of water|It is called refraction.`,`
spectrum = red, orange, yellow, green, blue, indigo, violet
refraction = light bends as it goes into glass or water
prism = splits white light
pupil = the hole that lets light in
retina = the back of the eye that senses light
filter = lets only some colours through`,`
Why does a red apple look red?|It reflects red and soaks up the rest|It makes red light|It is hot|A black thing soaks up nearly all light.
What happens to your pupil in bright light?|It gets smaller|It gets bigger|It turns blue|It keeps the eye safe.
A straw in water looks bent. Why?|Light changes direction as it leaves the water|The straw is soft|The water pushes it|This is refraction.
Who split sunlight with a prism in the 1660s?|Isaac Newton|Thomas Edison|Mary Anning|Then he joined it back into white.
Green light shines on a red ball. What colour does it look?|Black|Red|Green|There is no red light to reflect.
What do you need to see a rainbow?|Sun behind you and rain in front|Snow|A full moon|Each drop acts like a prism.`),
wk('Light: be the scientist','Ask, measure, explain.','sunglasses',`
is good kit for a light test|a light meter, a ruler, a torch, a screen|You can measure with it.
is a job where light matters|an optician, a film maker, a lighthouse keeper, a surgeon with a laser|They use light each day.`,`
data logger = measures light and saves it
lux = the unit for how bright light is
fibre optic = sends light round bends
laser = one thin strong beam
UV = light from the Sun that can burn skin
optician = tests your eyes`,`
You test sunglasses. What do you measure?|How much light gets through|How much they cost|How big they are|Use a light meter behind each lens.
How does light go round bends in a fibre optic cable?|It bounces along the inside|It bends by itself|It melts|It carries the internet too.
Why should you never look at the Sun?|It can burn your retina|It will go out|It makes you tall|Not even with sunglasses.
Your torch gets dim during the test. What is wrong?|The test is no longer fair|Nothing|It is better|Use a new battery and start again.
Which is best for walking home at dusk?|A white coat with shiny strips|A black coat|A dark blue coat|Car lights bounce back off the strips.`),
back('Spring look back',15,25,'tulip'),
/* ---- summer term: electricity and beyond ---- */
wk('Circuit symbols','One drawing that everyone can read.','light-bulb',`
is a part with a circuit symbol|a cell, a bulb, a switch, a motor, a buzzer|Each symbol is the same all over the world.
is not a part of a circuit|a leaf, a cork, a shoelace|It does not conduct.`,`
cell = gives the push, drawn as one long and one short line
battery = two or more cells joined
bulb = drawn as a circle with a cross
motor = drawn as a circle with an M
switch = makes or breaks the circuit
wire = drawn as a straight line`,`
On the symbol for a cell, which end is the long line?|Positive (+)|Negative (−)|Neither|The short line is negative.
Why do we use symbols and not pictures?|They are quick and clear|They are pretty|Pictures are banned|An engineer in Japan can read yours.
How do you draw the wires?|With a ruler, joined up with no gaps|Curly|Dotted|A gap would mean it does not work.
A circle with a cross inside is a...|bulb|motor|cell|The M is for a motor.
A drawing has a switch that is open. Is the bulb on?|No|Yes|Half on|There is a gap in the circuit.`),
wk('More cells, more push','Volts measure the push.','battery',`
makes a bulb brighter|add a cell, take away another bulb, use a fresh battery|There is more push for each bulb.
makes a bulb dimmer|add another bulb in the loop, use an old battery, use very long thin wire|The push is shared or lost.`,`
voltage = how hard the electricity is pushed
volt = the unit of push
current = the flow of electricity
component = one part of a circuit
resistance = how hard it is for current to flow
mains = 230 volts from a wall socket, which can kill`,`
Three cells of 1.5 V in a row. What is the total?|4.5 V|1.5 V|3 V|3 × 1.5 = 4.5
What may happen with too many cells and one small bulb?|It burns out|It turns blue|Nothing|The push is too strong for it.
You add a cell. What does the buzzer do?|Gets louder|Gets quieter|Turns red|The motor would spin faster.
Two cells are put in the wrong way: + to +. What happens?|It does not work|It is twice as bright|It goes faster|They push against each other.
Which is safe to test in class?|A 1.5 V cell|A wall socket|A car battery|Mains electricity can kill.`),
wk('Fix the circuit','Check the loop, bit by bit.','wrench',`
stops a circuit from working|a loose wire, a flat cell, a broken bulb, a cell the wrong way round|Test each part.
could close a gap in a circuit|a coin, a steel spoon, a foil strip, a paper clip|Metals conduct.`,`
fault = something wrong
conductor = lets electricity through
insulator = does not let it through
complete circuit = a loop with no gaps
short circuit = a path that skips the bulb and gets hot
fuse = melts to keep you safe`,`
The bulb does not light. What do you do first?|Check that each join is tight|Buy a new one|Give up|Then swap the bulb, then the cell.
Which test shows that a cell is flat?|Try it with a bulb you know works|Shake it|Smell it|Change one thing at a time.
Why are wires covered in plastic?|Plastic is an insulator|It is pretty|It is warm|It keeps you safe.
A wire goes from one end of a cell right back to the other. What is the danger?|It gets very hot|It gets cold|It rings|This is a short circuit.
Graphite in a pencil lets electricity through. What kind of thing is it?|A conductor that is not a metal|A metal|An insulator|It is a kind of carbon.`),
wk('Series, parallel and switches','One loop or more?','electric-plug',`
is like a series circuit|old fairy lights that all go out at once, a torch with two cells in a line|There is one loop.
is like a parallel circuit|lamps in a house, traffic lights, car headlights|One can fail and the rest stay on.`,`
series = one loop
parallel = more than one path
dimmer = turns the light up and down
push switch = works while you hold it
sensor = a switch that works by itself
transistor = a tiny switch inside a chip`,`
In a series circuit one bulb breaks. What do the others do?|Go out|Get brighter|Stay on|The loop is broken.
In a parallel circuit one bulb breaks. What do the others do?|Stay on|Go out|Turn green|They have their own path.
How can you turn a stair light on from the top or the bottom?|Two switches that work together|Two bulbs|A longer wire|It is called two-way switching.
How many tiny switches can be on one computer chip?|Billions|Ten|A hundred|Each one is far thinner than a hair.
Which switch is best for a doorbell?|A push switch|A slide switch|A dimmer|It stops when you let go.`),
wk('Make and save electricity','Turn a magnet by a coil and you make current.','high-voltage',`
is renewable|wind, sunlight, waves, hot rocks|It will not run out.
is a fossil fuel|coal, oil, natural gas|It took millions of years to form.`,`
generator = turns movement into electricity
turbine = a big fan turned by wind, water or steam
renewable = will not run out
National Grid = the wires that link us all
solar panel = turns light into electricity
Michael Faraday = made the first generator`,`
What turns the turbine in a coal or nuclear power station?|Steam|Wind|People|Water is heated until it boils.
What is a problem with solar power?|It does not work at night|It is noisy|It makes smoke|Big batteries can store some of it.
Which one uses the most electricity?|A kettle|A phone charger|An LED bulb|Things that make heat use the most.
Which gas from burning coal warms the Earth?|Carbon dioxide|Oxygen|Helium|It traps heat.
Which way of saving energy is best?|Turn it off|Hide it|Paint it green|Each light you turn off helps.`),
wk('Forces and motion: a second look','Push, pull, twist.','rocket',`
is a contact force|friction, air resistance, a kick|The things must touch.
acts from a distance|gravity, magnetism, static electricity|The things need not touch.`,`
newton = the unit of force
gravity = pulls things together
friction = slows things that rub
upthrust = the push up from water
resultant = what is left when forces are added
mass = how much stuff there is, in kilograms`,`
A box is pushed 10 N right and 4 N left. What is the total push?|6 N right|14 N right|6 N left|10 − 4 = 6
A car goes at a steady speed. What are the forces?|Balanced|Zero|All forward|The push is equal to the drag.
A mass of 5 kg weighs about how much on Earth?|50 N|5 N|500 N|Each kilogram weighs about 10 N.
On the Moon, what changes?|Your weight|Your mass|Your height|Gravity is one sixth as strong.
How do you work out speed?|Distance ÷ time|Time ÷ distance|Distance × time|60 km in 2 hours is 30 km each hour.`),
wk('Particles: a first look at chemistry','Everything is made of tiny bits.','ice',`
is a solid|ice, iron, sand, wood|Its particles are packed close and just shake.
is a liquid|milk, oil, mercury, lava|Its particles slide past each other.
is a gas|steam, helium, oxygen, carbon dioxide|Its particles fly about.`,`
particle = a tiny bit of matter
atom = the smallest bit of an element
element = made of one kind of atom
molecule = atoms joined together
diffusion = particles spread out by themselves
H₂O = the formula for water`,`
You can squash air in a syringe but not water. Why?|There is space between gas particles|Water is wet|Air is weak|In water they already touch.
You smell toast from upstairs. How?|Particles spread through the air|The toast shouts|By light|This is diffusion.
What is in H₂O?|Two hydrogen and one oxygen|Two oxygen and one hydrogen|Only water|The small 2 goes with the H.
What happens to particles as you heat them?|They move faster|They stop|They get heavy|That is why things melt and boil.
Which one is an element?|Gold|Water|Salt|Gold has only gold atoms.`),
wk('Acids and alkalis','Lemon juice at one end, soap at the other.','lemon',`
is an acid|lemon juice, vinegar, cola, stomach juice|It has a pH under 7.
is an alkali|soap, toothpaste, bleach, baking soda in water|It has a pH over 7.`,`
acid = sour, with a pH below 7
alkali = soapy, with a pH above 7
neutral = pH 7, like pure water
indicator = changes colour to show the pH
pH scale = goes from 0 to 14
neutralise = cancel out an acid`,`
Red cabbage juice turns pink. What did you add?|An acid|An alkali|Water|It goes blue or green in an alkali.
What is the pH of pure water?|7|1|14|It is neutral.
Why does toothpaste help your teeth?|It cancels the acid made by bacteria|It is sweet|It is sticky|It is a weak alkali.
Soil is too acid for a crop. What can a farmer add?|Crushed lime, a weak alkali|Vinegar|Sugar|It cancels some of the acid.
Vinegar and baking soda fizz. Which gas is it?|Carbon dioxide|Oxygen|Hydrogen|It can put out a candle.
Should you taste a liquid to see if it is acid?|Never|Always|Only in the lab|Use an indicator.`),
wk('Cells: the building blocks','You began as just one.','microscope',`
is found in animal and plant cells|a nucleus, a cell membrane, cytoplasm|Both kinds have it.
is found only in plant cells|a cell wall, chloroplasts, a large sap space|They keep it stiff and make food.`,`
cell = the smallest unit of life
nucleus = controls the cell
cell membrane = lets things in and out
chloroplast = where plants make food
tissue = many cells of one kind
organ = tissues that work as a team`,`
How many cells are in your body?|Trillions|Thousands|Ten|About 30 to 40 trillion.
Who first used the word cell in 1665?|Robert Hooke|Charles Darwin|Galen|He looked at cork.
What is the right order, small to big?|Cell, tissue, organ|Organ, cell, tissue|Tissue, organ, cell|Many organs make a system.
Why is a nerve cell so long?|To carry messages far|To look like a worm|To store fat|One goes from your spine to your toe.
Eyepiece ×10, lens ×40. How much bigger does it look?|400 times|50 times|40 times|10 × 40 = 400`),
wk('Our planet: rocks, air and climate','One home, always changing.','globe-showing-europe-africa',`
is a gas in the air|nitrogen, oxygen, argon, carbon dioxide|Nitrogen is by far the most.
is a sign of climate change|melting ice, higher seas, more heatwaves, earlier springs|The Earth is about 1.3 °C warmer than in 1850.`,`
greenhouse effect = gases trap the Sun’s heat
atmosphere = the air round the Earth
water cycle = sea to cloud to rain to river
carbon footprint = how much carbon you add to the air
igneous = rock made from cooled lava
sedimentary = rock made from layers`,`
How much of the air is oxygen?|About 21%|About 78%|About 1%|Nitrogen is 78%.
Is the greenhouse effect all bad?|No, without it Earth would freeze|Yes|It is not real|The problem is too much of it.
Which has the lowest carbon footprint?|Walk to school|Drive to school|Fly to school|Bikes are great as well.
Where can you find fossils?|In sedimentary rock|In lava|In glass|Layers bury the bones.
What do trees take from the air?|Carbon dioxide|Nitrogen|Dust only|They give out oxygen.`),
wk('Scientists who changed the world','Curious, careful and brave.','test-tube',`
worked on living things|Charles Darwin, Jane Goodall, Rosalind Franklin|They studied nature or DNA.
worked on physics|Isaac Newton, Albert Einstein, Marie Curie|They studied forces, light or rays.`,`
Marie Curie = won two Nobel Prizes
Rosalind Franklin = took the photo that showed the shape of DNA
Jane Goodall = lived among chimpanzees
Katherine Johnson = did the maths for space flights
Tu Youyou = found a cure for malaria
Stephen Hawking = studied black holes`,`
What did Jane Goodall see chimps do?|Make and use tools|Read|Swim|Before that, people thought only humans did.
Where did Tu Youyou look for her cure?|In old Chinese medicine books|On the Moon|In the sea|She tested it on herself first.
What did Marie Curie name an element after?|Poland, her home|Her cat|Paris|It is called polonium.
What did Rosalind Franklin’s photo 51 help to show?|DNA is a double spiral|The Earth is round|Light bends|She was not given enough credit at the time.
What do good scientists do when they are wrong?|Say so and learn|Hide it|Blame a friend|That is how science moves on.`),
wk('Lab ready for Year 7','Goggles on, bags away.','goggles',`
is a lab rule|wear goggles, tie back hair, walk, tell the teacher if you spill|It keeps you safe.
is a piece of lab kit|a Bunsen burner, a beaker, a test tube, a tripod|You will use it at your new school.`,`
Bunsen burner = heats things with a flame
beaker = a glass jar for liquids
measuring cylinder = shows exact volume
tripod = stands over the flame
hazard = something that could hurt you
risk assessment = think what might go wrong`,`
Which Bunsen flame is the safety flame?|Yellow|Blue|Green|You can see it. The blue one is hotter.
How do you read a measuring cylinder?|At eye level, at the bottom of the curve|From above|From below|The curve is called a meniscus.
How should you smell a chemical?|Waft it towards you|Put your nose in|Do not breathe for an hour|Only if your teacher says so.
What does a picture of a flame in a red diamond mean?|It catches fire easily|It is warm|It is a toy|Learn the hazard signs.
You touch something hot. What do you do?|Cool it under running water for 20 minutes|Put butter on it|Blow on it|And tell your teacher at once.`),
back('The whole year look back',1,38,'trophy','This is everything you learned in Year 6. Well done for getting here!')
];
}
