/* SCIENCE, A WHOLE SCHOOL YEAR. 39 weeks for Year 2 and 39 for Year 3, five lessons in every week.
   wk(title, tip, picture, SORT, WORDS, FACTS, practice level)
   SORT  one group a line:  is living | a worm, a daisy | why        asks "Which one is living?" and takes wrong answers from the other groups
   WORDS one word a line:   habitat = the place where something lives
   FACTS one question a line:  question | right | wrong | wrong | how to work it out
   Never move a week: saved progress uses its number. */
{
const {R,pick,shuf,how} = KIT;
const rows=s=>s.trim().split('\n').map(l=>l.split('|').map(x=>x.trim()));
const up=s=>s[0].toUpperCase()+s.slice(1);
const c=(q,a,w,h)=>how({q,a:up(a),w:w.map(up)},[].concat(h));
const wk=(t,tip,pic,sort,words,facts,level,y)=>{
  const G=sort?rows(sort).map(([k,l,h])=>({k,l:l.split(',').map(x=>x.trim()),h})):null, W=words?words.trim().split('\n').map(l=>l.split('=').map(x=>x.trim())):null, F=facts?rows(facts):null, m=[];
  if(G)m.push(...Array(2).fill(()=>{const g=pick(G),a=pick(g.l),o=shuf([...new Set(G.filter(x=>x!==g).flatMap(x=>x.l))].filter(x=>!g.l.includes(x))).slice(0,2);return c(`Which one ${g.k}?`,a,o,[g.h,`So the answer is ${a}.`])}));
  if(W)m.push(()=>{const [a,x,y]=shuf(W);return R(0,1)?c(`What does ${a[0]} mean?`,a[1],[x[1],y[1]],`${up(a[0])} means ${a[1]}.`):c(`Which word means ${a[1]}?`,a[0],[x[0],y[0]],`${up(a[0])} means ${a[1]}.`)});
  if(F)m.push(...Array(2).fill(()=>{const [q,a,x,y,h]=pick(F);return c(q,a,[x,y],h)}));
  /* practice questions join in only when they have their own explanation */
  const old=level?GRADE_LEVELS[y].science.find(l=>l.t===level).q.filter(q=>q.how):[];if(old.length)m.push(()=>pick(old));
  return{t,tip,pic,make:()=>pick(m)()}};
const w2=(...a)=>wk(...a.concat(Array(7-a.length).fill(null)),2), w3=(...a)=>wk(...a.concat(Array(7-a.length).fill(null)),3);
const back=(y,t,a,b,pic,tip)=>({t,tip:tip||'You have seen all of these before. Take your time.',pic,make:()=>COURSE[y].science[R(a,b)-1].make()});

COURSE[2].science=[
/* ---- autumn term ---- */
w2('Being a scientist','Scientists ask questions, look closely, test and write down what they find.','microscope',`
helps you look closely|a magnifying glass, a microscope, binoculars|It makes things look bigger.
helps you measure|a ruler, a thermometer, a stopwatch, weighing scales|It gives you a number.
helps you record|a notebook, a table, a chart|It keeps what you found out.`,`
observe = look very closely
predict = say what you think will happen
record = write or draw what you find
compare = say what is the same and different`,`
What do you do first in a test?|Ask a question|Tidy up|Tell the answer|You need to know what you want to find out.
What should you do if a result surprises you?|Test it again|Hide it|Change it|Trying again shows if it was a mistake.
How can you find out which ball bounces highest?|Drop each one and measure|Ask the ball|Pick your favourite|A test gives you the answer.`),
w2('What living things do','Living things move, breathe, feed, grow and have young.','dog',`
is living|a worm, a daisy, a snail, a mushroom, an oak tree, a goldfish|It feeds, grows and can have young.
is not living|a toy car, a stone, a spoon, a cloud, a robot, a candle|It cannot feed, grow and have young.`,`
grow = get bigger
breathe = take in air
feed = take in food
young = babies of an animal`,`
A toy train moves. Is it alive?|No, it cannot grow or feed|Yes, because it moves|Yes, at night|Moving is not enough. Living things do all the life jobs.
Do plants move?|Yes, very slowly towards light|No, never|Only when watered|Watch a plant on a window sill. It leans to the light.
Fire grows and moves. Is it alive?|No, it is not made of living parts|Yes|Only when it is hot|Fire does not feed, breathe and have young as living things do.`,'Living, dead or never alive'),
w2('Living, dead or never alive','Ask: is it living now? Was it ever living?','fallen-leaf',`
is living|a ladybird, a rose bush, a frog, a kitten, grass in a field|It is growing and feeding now.
is dead but was once alive|a dry leaf, a wooden log, a feather, a shell on the beach, a picked flower|It came from a living thing.
was never alive|a coin, a glass jar, a plastic cup, a pebble, a metal key|It never grew, fed or breathed.`,null,`
A wooden table came from...|a tree that was alive|a rock|a factory of plastic|Wood is the trunk of a tree.
Paper is made from...|trees|stones|glass|Trees are cut up and made into paper.
A seed in a packet is...|alive, but resting|never alive|made of plastic|It will grow if you give it water and warmth.`,'Living, dead or never alive'),
w2('Signs of life outdoors','Look for tracks, holes, webs and nests.','bird',`
is a sign that an animal was here|a footprint, a nest, a spider’s web, a nibbled nut, a molehill|An animal made it.
is made by people|a fence, a road, a street lamp, a bench|People build these things.`,`
nest = a home that a bird builds
burrow = a hole where an animal lives
web = a sticky trap that a spider makes
track = a mark left by feet`,`
You find a leaf with small holes. What made them?|A caterpillar eating|The rain|The wind|Caterpillars munch leaves.
How should you look for animals?|Quietly and gently|By shouting|By running|Loud noises scare them away.
You find a nest with eggs. What do you do?|Leave it alone|Take an egg|Move it|The parents may not come back if you touch it.`),
w2('Habitats','A habitat is the place where an animal or plant lives.','deciduous-tree',`
lives in the sea|an octopus, a whale, a starfish, a crab, a dolphin|It needs salt water.
lives in a wood|a squirrel, a badger, an owl, a hedgehog, a deer|It finds food and shelter among trees.
lives in a hot desert|a camel, a cactus, a scorpion|It can live with very little water.`,`
habitat = the place where something lives
shelter = a safe place to rest and hide
woodland = land with many trees
desert = a very dry place`,`
What does a habitat give an animal?|Food, water and shelter|Toys and games|Money|These are the things it needs to live.
Why can a fish not live in a tree?|It needs water to breathe|It is too heavy|It dislikes leaves|Gills only work in water.`,'Homes for animals'),
w2('Life in a wood','Trees give food, shade and places to hide.','owl',`
lives in the trees|a squirrel, a woodpecker, an owl|It nests or feeds up in the branches.
lives under the ground|a mole, a worm, a badger, a rabbit|It digs a home in the soil.
is a woodland plant|a fern, a bluebell, an oak, moss|It grows in the shade of the wood.`,null,`
What does a squirrel store for winter?|Nuts|Fish|Grass|It buries nuts and seeds in autumn.
When does an owl hunt?|At night|At noon|Never|It can see and hear very well in the dark.
Why do hedgehogs sleep in winter?|There is little food|They are lazy|They like snow|This long sleep is called hibernation.
What do oak trees grow from?|Acorns|Conkers|Pebbles|Conkers come from horse chestnut trees.`),
w2('Life in a pond','Pond animals can swim, float or breathe under water.','frog',`
lives in or near a pond|a frog, a newt, a duck, a dragonfly, a water snail|It needs fresh water.
lives in the salty sea|a shark, a jellyfish, a seahorse, a lobster|It needs salt water.
lives in a dry place|a camel, a scorpion, a cactus|It would not do well in a wet place.`,null,`
Why do ducks have webbed feet?|To push through water|To climb trees|To dig holes|The skin between the toes works like a paddle.
What is frogspawn?|Frogs’ eggs|Frogs’ food|A pond plant|It looks like jelly with black dots.
Why do ducks not get wet through?|Their feathers are oily|They wear coats|They stay dry on land|Oil keeps water out.
What must you do near a pond?|Stay with a grown-up|Run along the edge|Go alone|Water can be deep.`),
w2('Seashore and ocean','The tide comes in and goes out, so shore animals must hold on or hide.','crab',`
lives in a rock pool|a crab, a limpet, a sea anemone, a starfish|It can live where the tide goes in and out.
lives in the open ocean|a whale, a dolphin, a shark, a tuna|It swims in deep water.
lives on a farm|a cow, a hen, a sheep, a pig|People look after it on land.`,`
tide = the sea coming in and going out
gills = parts that let fish breathe in water
shell = a hard cover for a soft body`,`
Why does a crab have a shell?|To protect its body|To help it fly|To keep food in|A hard shell keeps soft parts safe.
How does a limpet stay on its rock?|It sticks tight|It uses rope|It swims|It holds on so waves cannot wash it away.
What is seaweed?|A living thing that grows in the sea|A kind of fish|Wet paper|It uses sunlight to make food, as plants do.`),
w2('Hot deserts and icy lands','Animals have bodies that suit the place where they live.','camel',`
lives in an icy place|a polar bear, a penguin, a walrus, an Arctic fox|Thick fur, feathers or fat keep it warm.
lives in a hot desert|a camel, a scorpion, a meerkat, a desert lizard|It can keep cool and needs little water.`,`
blubber = thick fat that keeps an animal warm
hump = where a camel stores fat
camouflage = colours that help an animal hide
burrow = a hole where an animal lives`,`
Why is a polar bear white?|To hide in snow|To stay clean|To look nice|It is hard to see, so it can creep up on food.
Why do penguins huddle together?|To keep warm|To play|To sleep standing on heads|They take turns in the warm middle.
How does a cactus live with little rain?|It stores water in its stem|It drinks tea|It has wet leaves|Its thick stem holds water for a long time.
Why do many desert animals come out at night?|It is cooler|It is louder|They fear the moon|The day is too hot.`),
w2('Tiny habitats','A microhabitat is a very small home, such as under a stone.','snail',`
likes dark, damp places|a woodlouse, a slug, a worm, a centipede|Its body would dry out in the sun.
visits flowers|a bee, a butterfly, a hoverfly|It feeds on sweet nectar.`,`
microhabitat = a very small home
damp = a little bit wet
nectar = sweet juice in a flower
minibeast = a small animal with no backbone`,`
Where would you look for a woodlouse?|Under a log|On a sunny wall|In the sea|It likes the dark and damp.
What should you do with a stone after looking under it?|Put it back gently|Throw it|Take it home|It is a roof for tiny animals.
Why do worms come up when it rains?|The soil gets very wet|They want to swim|They are thirsty for tea|Wet ground lets them move about safely.`,'Tiny habitats'),
w2('Minibeasts','Count the legs to find out what kind of minibeast it is.','lady-beetle',`
has 6 legs|an ant, a bee, a beetle, a butterfly, a ladybird|All insects have 6 legs.
has 8 legs|a spider, a scorpion, a tick|These are arachnids, not insects.
has no legs|a worm, a slug, a snail|It slides along the ground.`,`
insect = an animal with 6 legs
antennae = feelers on the head
wings = parts used to fly`,`
How many parts does an insect’s body have?|3|2|8|Head, thorax and abdomen.
What does a snail leave behind?|A shiny trail|Footprints|A web|The slime helps it slide.
Which one makes honey?|A bee|A spider|A worm|Bees turn nectar into honey.
What does a ladybird eat?|Greenfly|Grass|Stones|Gardeners like ladybirds for this.`),
w2('Food chains','A food chain starts with a plant. Each arrow means is eaten by.','fox',`
starts a food chain|grass, a lettuce, an oak leaf, a carrot plant|Plants make their own food, so they come first.
eats plants|a rabbit, a caterpillar, a snail, a sheep|It is a herbivore.
eats other animals|a fox, an owl, a shark, a lion|It is a predator.`,`
food chain = who eats what, in order
predator = an animal that hunts others
prey = an animal that is hunted`,`
Lettuce → snail → bird. What does the bird eat?|The snail|The lettuce|Nothing|Follow the arrow that points to the bird.
Leaf → caterpillar → bird. What comes first?|The leaf|The caterpillar|The bird|Plants come first.
Grass → rabbit → fox. Which one is the predator?|The fox|The grass|The rabbit|It hunts the rabbit.
If all the rabbits left, the foxes would...|be hungry|grow bigger|eat stones|They would lose their food.`,'Food chains'),
w2('Who eats what?','Herbivores eat plants. Carnivores eat meat. Omnivores eat both.','lion',`
is a herbivore|a cow, a sheep, a horse, a giraffe, a rabbit|It eats only plants.
is a carnivore|a lion, a shark, an eagle, a crocodile|It eats only meat.
is an omnivore|a pig, a bear, a badger, a hedgehog|It eats plants and animals.`,`
herbivore = an animal that eats only plants
carnivore = an animal that eats only meat
omnivore = an animal that eats plants and animals`,`
What sort of teeth does a lion need?|Sharp ones|Flat ones|No teeth|Sharp teeth cut meat.
What sort of teeth does a cow need?|Flat ones for grinding|Long sharp ones|None|Flat teeth crush grass.
What are most people?|Omnivores|Carnivores|Minibeasts|Many people eat plants and meat. Some choose only plants.`,'Food chains'),
back(2,'Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
w2('What is it made from?','An object is a thing. A material is what it is made from.','teapot',`
is made from wood|a cricket bat, a pencil, a garden fence|Wood comes from trees.
is made from metal|a key, a saucepan, a coin, a nail|Metal is hard and strong, and often shiny.
is made from glass|a window pane, a jam jar, a mirror|You can see through clear glass.
is made from fabric|a T-shirt, a towel, a curtain|Fabric is soft and folds.`,`
object = a thing you can use or hold
material = what a thing is made from
fabric = cloth`,`
A spoon can be made from...|metal, wood or plastic|only metal|only glass|One object can be made from many materials.
What are bricks made from?|Clay|Wood|Wool|Clay is shaped and baked hard.`,'Choosing materials'),
w2('Wood, paper and card','Wood, paper and card all come from trees.','wood',`
comes from trees|paper, card, a wooden spoon, a newspaper|It starts as wood.
does not come from trees|a glass bottle, a steel nail, a plastic bag, a brick|It is made from something else.`,`
stiff = hard to bend
absorbent = soaks up water
flexible = easy to bend`,`
Why is card better than paper for a box?|It is stiffer|It is see-through|It is wetter|Stiff things keep their shape.
Why is wood good for a chair?|It is strong|It melts|It is stretchy|It must hold you up.
What happens to paper in water?|It goes soggy|It gets harder|It turns to glass|Paper soaks up water.
Why are saucepan handles often wooden?|They stay cool to touch|They look shiny|They bend|Heat does not pass through wood easily.`),
w2('Metal and plastic','Metal is strong and lets heat through. Plastic is light and waterproof.','cooking',`
is usually metal|a paper clip, a drill, scissor blades, a coin|It has to be strong and hard.
is usually plastic|a toothbrush, a drinks bottle, a bucket, a toy brick|It has to be light and waterproof.
is usually wool|a jumper, a pair of mittens, a winter scarf|It has to be soft and warm.`,`
waterproof = keeps water out
shiny = bright when light hits it
rigid = does not bend`,`
Why is a saucepan metal?|Heat goes through it and it does not melt|It is soft|It is see-through|The food inside must get hot.
Why is a raincoat not made of metal?|It would not bend|It would be too warm|It would float|Clothes must bend with you.
What happens to some metal left in the rain?|It goes rusty|It grows|It melts|Iron and water make orange rust.`),
w2('Glass, brick and rock','These materials are hard, but glass can break easily.','brick',`
is hard|a brick, a pebble, a marble, a dinner plate|You cannot squash it in your hand.
is soft|a cushion, a sponge, a cotton ball, a woolly hat|You can squash it in your hand.`,`
transparent = you can see through it
opaque = you cannot see through it
fragile = easy to break`,`
Why is glass good for windows?|It lets light in|It is soft|It is warm|Glass is transparent.
Why are walls made from brick?|It is strong and lasts|It bends|It is see-through|Walls hold up the roof in all weather.
Why should you be careful with glass?|It can break into sharp bits|It is heavy to look at|It smells|Tell a grown-up if some breaks.
Which rock is used for roof tiles?|Slate|Chalk|Sand|It splits into thin, flat, waterproof sheets.`),
w2('The best material for the job','Think: what must it do? Then choose.','umbrella',`
would make a good umbrella|plastic sheet, waterproof cloth|It keeps the water out.
would make a good towel|cotton cloth, soft fluffy fabric|It soaks up water.
would make a good bridge|steel, stone, thick wood|It is strong and holds weight.`,null,`
A chocolate teapot is a bad idea because...|it would melt|it is too heavy|it is see-through|Hot tea melts chocolate.
Which is best for a pillow?|Feathers|Bricks|Glass|It must be soft.
Which is best for a hammer head?|Metal|Paper|Wool|It must be hard and strong.
Which is best for a boat?|Wood|Tissue|Sponge|It must float and keep water out.`,'Choosing materials'),
w2('Testing: does it soak up water?','Drip the same amount of water on each one and look.','droplet',`
soaks up water|a sponge, a paper towel, a cotton cloth, tissue paper|It is absorbent.
keeps water out|a plastic bag, a rubber boot, kitchen foil, a glass plate|It is waterproof.`,`
absorbent = soaks up water
waterproof = keeps water out
fair test = change only one thing`,`
In the test, how much water should each one get?|The same amount|More for paper|None|If the water is the same, the test is fair.
Which one should you use to mop up a spill?|A sponge|Foil|A plastic bag|You need something absorbent.
Which boots are best for puddles?|Rubber boots|Woolly slippers|Paper boots|Rubber is waterproof.`),
w2('Squash, bend, twist and stretch','Some solid things change shape when you push or pull them.','sponge',`
stretches|an elastic band, a balloon, tights|It gets longer when you pull it.
snaps if you bend it hard|a dry twig, a biscuit, a stick of chalk|It is stiff and brittle.
can be squashed flat|dough, modelling clay, a soft cushion|It changes shape when you push it.`,`
stretch = pull to make longer
squash = push to make flatter
twist = turn the two ends different ways
bend = make a straight thing curved`,`
What does an elastic band do when you let go?|Goes back to its shape|Stays long|Turns to dust|Elastic things spring back.
How do you get water out of a cloth?|Twist it|Fold it neatly|Blow on it|Twisting squeezes the water out.`,'Squash, bend, twist, stretch'),
w2('People who invented materials','Clever people found new ways to use materials.','light-bulb',null,`
John McAdam = a man who made better, smoother roads
Charles Macintosh = a man who made waterproof cloth for coats
John Dunlop = a man who made air-filled tyres
inventor = a person who makes something new`,`
What did Charles Macintosh use to make cloth waterproof?|Rubber|Sugar|Glass|He put rubber between two layers of cloth.
Why were air-filled tyres a good idea?|The ride was less bumpy|They were heavier|They glowed|Air is squashy, so it takes away bumps.
Who made the first air-filled bicycle tyres that sold well?|John Dunlop|Tim Peake|Samuel Pepys|He made them for his son’s tricycle.
What did McAdam use for his roads?|Small broken stones|Wool|Glass|The stones packed together tightly.
What is a raincoat sometimes called after its inventor?|A mac|A dunlop|A pepys|It is short for Macintosh.
Why do people invent new materials?|To do a job better|To make a mess|To lose them|Each new material can do something useful.`,'Choosing materials'),
w2('Reuse and recycle','Using things again keeps rubbish out of nature.','recycling-symbol',`
can be recycled in many places|a glass jar, a drinks can, a newspaper, a cardboard box|It can be made into something new.
can go on a compost heap|an apple core, a banana skin, dead leaves|It rots and turns into soil food.`,`
recycle = make old things into new things
reuse = use something again
reduce = use less
litter = rubbish left on the ground`,`
How can you reuse a jam jar?|Keep pencils in it|Throw it in a river|Break it|It gets a second job.
Why is litter bad for animals?|They can eat it or get stuck|They like it|It keeps them warm|Plastic can hurt them.
What can an old can become?|A new can|A tree|A banana|Metal can be melted and used again.
How can you use less paper?|Draw on both sides|Use a new sheet each time|Throw it away|That is reducing.`),
w2('Animals and their young','Some young look like their parents. Some look very different.','baby-chick',`
looks like its parent when it is born|a foal, a calf, a kitten, a human baby|It is a small copy of the grown-up.
looks very different from its parent|a tadpole, a caterpillar, a maggot|It will change shape as it grows.`,`
offspring = the young of an animal
adult = a grown-up
foal = a baby horse
cygnet = a baby swan
joey = a baby kangaroo`,`
What does a caterpillar become?|A butterfly or moth|A bee|A worm|It changes inside a chrysalis or cocoon.
What does a duckling become?|A duck|A hen|A goose|Young animals grow into the same kind as their parents.
Which animal lays eggs?|A hen|A dog|A cow|Birds lay eggs. Dogs and cows have live young.`,'Babies and grown-ups'),
w2('Life cycles','A life cycle goes round and round: egg, young, adult, egg.','butterfly',`
is part of a butterfly’s life|a caterpillar, a chrysalis|Egg, caterpillar, chrysalis, butterfly.
is part of a frog’s life|a tadpole, frogspawn, a froglet|Frogspawn, tadpole, froglet, frog.
is part of a hen’s life|a chick, an egg with a shell|Egg, chick, hen.`,`
chrysalis = the case where a caterpillar changes
hatch = come out of an egg
froglet = a tiny frog with a tail`,`
What comes after the caterpillar?|Chrysalis|Egg|Frog|Egg, caterpillar, chrysalis, butterfly.
What grows first on a tadpole?|Back legs|Wings|Fur|The front legs grow later, and then the tail shrinks.
What comes first?|Egg|Chick|Hen on her nest with chicks|Egg, chick, hen.`),
back(2,'Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
w2('What animals need','Every animal needs water, food and air.','glass-of-milk',`
is something we need to stay alive|water, food, air|Without it an animal cannot live.
is something we want but can live without|a bicycle, a computer game, a balloon, a necklace|It is nice to have.`,`
survive = stay alive
thirsty = needing water
oxygen = the part of air our bodies use`,`
Which one can we live without for the shortest time?|Air|Food|Sleep|We need to breathe all the time.
How does a pet show it needs water?|It may pant or go to its bowl|It reads a book|It turns blue|Watch your pets and look after them.
How does a fish get air?|Through its gills|Through its tail|Through its eyes|Gills take oxygen from the water.
What does a pet need each day?|Food and fresh water|A new toy|A bath of milk|These are its basic needs.`,'What animals need'),
w2('Growing up','People change as they grow: baby, toddler, child, teenager, adult.','baby',`
can a baby learn first|sitting up, smiling, holding a rattle|Babies learn this in the first year.
is only for adults|driving a car, working as a doctor, voting|You must be grown up.`,`
toddler = a child who is learning to walk
teenager = a person from 13 to 19
adult = a grown-up
elderly = quite old`,`
Which is the right order?|Baby, child, adult|Child, baby, adult|Adult, child, baby|We start as babies.
What do babies drink first?|Milk|Cola|Soup|Milk has all they need.
What changes as you grow?|Your height|Your birthday|Your eyes turn square|Measure yourself on the wall each year.
Do all children grow at the same speed?|No|Yes|Only twins|Everyone is different, and that is fine.`),
w2('Exercise','Exercise makes your heart and muscles strong.','person-running',`
is good exercise|swimming, skipping, dancing, football, cycling|Your heart beats faster.
is resting|reading a book, sleeping, watching a film, sitting still|Your heart beats slowly.`,`
heart = pumps blood round your body
lungs = fill with air when you breathe in
muscles = pull to make you move
pulse = the beat you can feel at your wrist`,`
What happens to your breathing when you run?|It gets faster|It stops|It gets slower|Your body needs more air.
Why do you feel hot when you run?|Muscles make heat|The sun gets closer|Your shoes are warm|Working muscles warm you up.
How long should children be active each day?|About 60 minutes|1 minute|10 hours|An hour in total, and it can be in small bits.`,'Keeping healthy'),
w2('Eating well','Eat lots of fruit and vegetables, and only a little sugar.','green-salad',`
is a fruit or vegetable|a carrot, a pear, some peas, a tomato|Eat at least 5 portions a day.
is a starchy food|bread, rice, pasta, noodles|Starchy foods keep you going.
helps us grow and mend|fish, eggs, cheese, chicken|These foods have protein.
is a treat for now and then|sweets, cake, fizzy drinks|They have a lot of sugar.`,null,`
How many portions of fruit and vegetables should we aim for?|5 a day|1 a week|None|Remember 5 A Day.
Which drink is best for you?|Water|Cola|Milkshake with sweets|Water has no sugar.
Which food is good for bones?|Cheese|Crisps|Jelly|Milk foods have calcium.
What happens if we only eat sweets?|Our teeth and body suffer|We grow wings|Nothing|We need many kinds of food.`,'Keeping healthy'),
w2('Keeping clean','Germs are too small to see. Soap and water wash them off.','soap',`
helps to stop germs|washing hands, using a tissue, brushing teeth, having a bath|It takes germs away.
can spread germs|sneezing on a friend, sharing a toothbrush, eating with dirty hands|It passes germs on.`,`
germs = tiny living things that can make us ill
hygiene = keeping clean
dentist = a person who looks after teeth`,`
How long should you wash your hands?|About 20 seconds|1 second|1 hour|Sing Happy Birthday twice.
How often should you brush your teeth?|Twice a day|Once a week|Once a year|In the morning and before bed.
When must you wash your hands?|After using the toilet|Only on Mondays|Never|Germs can get on your hands there.
What can too much sugar do to teeth?|Make holes in them|Make them grow|Turn them to gold|Germs in the mouth use sugar to make acid.`,'Keeping healthy'),
w2('Seeds and bulbs','A seed or bulb holds food for a new plant.','seedling',`
grows from a seed|a sunflower, a tomato plant, a bean plant, a carrot|You can find its seeds.
grows from a bulb|a daffodil, a tulip, a hyacinth, a snowdrop|A bulb is round and stores food.`,`
seed = the start of a new plant
bulb = a round store of food under the soil
shoot = the first green part to come up
root = the part that grows down`,`
What comes out of a seed first?|The root|The flower|The leaf|It grows down to find water.
Does a seed need light to start growing?|No, it needs water and warmth|Yes, lots|Only moonlight|It is often dark under the soil.
What is inside a bean?|A tiny plant and its food|Air|A small stone|Open a soaked bean and look.
Which one is the biggest seed?|A coconut|A poppy seed|An apple pip|Some coconuts are as big as your head.`,'Growing plants'),
w2('What plants need','Water, light and the right temperature keep plants healthy.','potted-plant',`
helps a plant grow|water, sunlight, warmth, air|Plants need it to stay healthy.
harms a plant|a hard frost, no light, no water, being stepped on|It stops the plant growing well.`,`
wilt = go floppy
healthy = growing well
temperature = how hot or cold it is`,`
What happens to a plant in a dark cupboard?|It goes pale and thin|It gets greener|It grows flowers|It needs light to make its food.
What happens if you never water a plant?|It wilts and dies|It grows faster|It turns into a tree|Water keeps the stem firm.
Can you give a plant too much water?|Yes, its roots can rot|No, never|Only on Sundays|Roots need air too.`,'Growing plants'),
w2('Plant tests','Change one thing. Keep all the rest the same.','test-tube',`
is a good thing to measure|how tall it is, how many leaves it has|You can count or measure it.
should stay the same in a light test|the kind of seed, how much water, the size of pot|Then only the light is different.`,`
result = what happened in a test
fair test = change only one thing
measure = find out how big or how much`,`
You want to know if plants need light. What do you change?|The light|The pot|The seed|Change only the thing you are testing.
You put one plant in a cupboard and one in the sun. What stays the same?|The water they get|The light they get|Nothing|Keep the water the same so that the test is fair.
How often could you measure a sunflower?|Once a week|Once in ten years|Every second|A table can show how it grows.
How can you show how the plant grew?|Draw a chart|Hide it|Eat it|Charts help others see your results.`),
w2('Trees and flowers','Some trees lose their leaves in autumn. Some stay green all year.','evergreen-tree',`
is a tree that loses its leaves in winter|an oak tree, an apple tree, a horse chestnut tree|It is deciduous.
stays green all year|a holly tree, a pine tree, a fir tree|It is evergreen.
is a flower, not a tree|a daisy, a dandelion, a poppy|It has a thin soft stem.`,`
evergreen = green all year
deciduous = loses its leaves in winter
trunk = the thick stem of a tree
petals = the bright parts of a flower
stem = the part that holds up a flower`,`
What do roots do?|Hold the plant and take in water|Make seeds|Catch flies|They spread out under the soil.
Why are petals bright?|So that insects find them|To scare people|To make shade|Bees come for the nectar.`),
w2('Plants we eat','We eat roots, stems, leaves, fruits and seeds.','carrot',`
is a root we eat|a carrot, a beetroot, a radish, a parsnip|It grows under the soil.
is a leaf we eat|spinach, lettuce, cabbage, kale|It is green and flat.
is a fruit with seeds inside|an apple, a tomato, a melon, a cucumber|Cut it open and look for seeds.
is a seed we eat|a pea, sweetcorn, rice, a baked bean|A new plant could grow from it.`,null,`
Which part of celery do we eat?|The stalk|The seed|The root|It is the part that holds the leaf.
Which part of a broccoli plant do we eat?|Flower buds|Roots|Seeds|Leave it to grow and it opens yellow flowers.
Is a wild berry safe to eat?|Not unless a grown-up says so|Always|If it is red|Some berries are poisonous.`),
w2('Sorting and charts','Put things that are alike into the same group.','bar-chart',`
can fly|an eagle, a bee, a bat, a butterfly|It has wings that work.
cannot fly|a penguin, a snake, a frog, an elephant|It walks, swims, slides or hops.`,`
sort = put into groups
chart = a picture of numbers
group = things that are alike
label = a word that names a part`,`
Ella saw 6 bees, 2 ants and 4 snails. Which did she see most?|Bees|Ants|Snails|6 is the biggest number.
Sam counted 5 robins on Monday and 3 on Friday. How many altogether?|8|2|15|5 + 3 = 8
You sort animals by legs. Which goes with a dog?|A cat|A bird|A snake|Both have 4 legs.
You sort by covering. Which goes with a duck?|An owl|A fish|A cat|Both have feathers.`),
w2('Scientists and explorers','Science is done by all kinds of people.','telescope',null,`
botanist = a scientist who studies plants
vet = a doctor for animals
astronaut = a person who works in space
zoologist = a scientist who studies animals`,`
Who studied chimpanzees in the wild?|Jane Goodall|Queen Victoria|Neil Armstrong|She watched them quietly for many years.
Who showed that hand washing and clean wards saved lives?|Florence Nightingale|Guy Fawkes|Rosa Parks|She used numbers and charts to prove it.
Who found fossils on the beach at Lyme Regis?|Mary Anning|Amy Johnson|Emily Davison|She found her first big one when she was about 12.
Who makes TV programmes about animals and nature?|David Attenborough|Samuel Pepys|John Dunlop|He has made them for about 70 years.
Who can be a scientist?|Anyone who asks questions and tests ideas|Only old people|Only people in white coats|You are one too.
Who was the first British astronaut in space?|Helen Sharman|Mary Anning|Amy Johnson|She went to space in 1991.
What did Louis Pasteur find out?|Germs can make food go bad|The Moon is cheese|Fish can fly|Heating milk to kill germs is called pasteurising.`),
back(2,'The whole year look back',1,38,'trophy','This is everything you learned in Year 2. Well done for getting here!')
];

COURSE[3].science=[
/* ---- autumn term ---- */
w3('Asking and testing','A fair test changes one thing and keeps the rest the same.','test-tube',`
is used to measure time|a stopwatch, a sand timer, a clock|It counts seconds or minutes.
is used to measure temperature|a thermometer, a data logger with a heat probe|It gives degrees Celsius.
is used to measure length|a ruler, a tape measure, a metre stick|It gives millimetres, centimetres or metres.`,`
prediction = what you think will happen
conclusion = what you found out
fair test = change one thing and keep the rest the same
results = the numbers or facts you collect`,`
You test which paper plane flies furthest. What do you measure?|Distance|Colour|Weight of the floor|Furthest means the longest distance.
Why do scientists repeat a test?|To check the result|To use up time|To change the answer|If you get the same again, you can trust it more.
Which one is a science question?|Do bigger magnets pull more?|Which magnet is prettiest?|Who owns the magnet?|You can test it and measure it.`),
w3('We need the right food','Animals cannot make their own food. They get it from what they eat.','pot-of-food',`
makes its own food|a sunflower, an oak tree, grass, a rose|Green plants make food using sunlight.
has to eat to get food|a horse, a person, a shark, a beetle|Animals cannot make their own food.`,`
nutrition = getting the food a body needs
nutrients = the useful things in food
diet = what an animal usually eats
energy = what you need to move and grow`,`
Why do we need to eat?|For energy and growth|To feel heavy|To stay asleep|Food gives a body energy and building parts.
Do all animals need the same food?|No, it depends on the animal|Yes|Only pets do|A cow and a lion eat very different things.
Which animal needs the most food each day?|An elephant|A mouse|A bee|A very big body needs a lot of food.`,'Food and nutrition'),
w3('What is in our food?','Different foods do different jobs in your body.','cheese-wedge',`
has a lot of protein|eggs, fish, tuna, chicken|Protein helps you grow and mend.
has a lot of carbohydrate|bread, pasta, rice, noodles|Carbohydrates give you energy.
has a lot of fat|butter, cooking oil, cream|Fat stores energy and keeps you warm. We need a little.
is full of vitamins and fibre|broccoli, oranges, carrots, berries|They keep you healthy.`,`
protein = helps you grow and mend
carbohydrate = gives you energy
fibre = helps food move through you
vitamins = tiny amounts that keep you healthy
calcium = makes bones and teeth strong`,`
Which food gives calcium?|Milk|Apple|Rice|Calcium makes strong bones.
You will run a long race. What is good to eat before?|Pasta|Butter|Jelly sweets|Pasta gives energy that lasts.`,'Food and nutrition'),
w3('A balanced diet','Eat many kinds of food in the right amounts.','bento-box',`
should be eaten often|vegetables, fruit, wholemeal bread, beans|They give us much of what we need.
should be eaten only a little|sweets, crisps, cakes, sugary drinks|They have a lot of sugar, fat or salt.`,`
balanced diet = the right mix of foods
portion = one helping
hydrated = having enough water in your body`,`
Which plate is the most balanced?|Fish, rice and peas|Chips and more chips|Cake and sweets|It has protein, energy food and vegetables.
What should we drink most of?|Water|Cola|Gravy|About 6 to 8 cups of drinks a day.
How can you find out what is in a food?|Read the label|Weigh the packet|Shake it|Labels show sugar, fat and salt.
What do red, amber and green mean on food labels?|High, medium and low|Hot, warm and cold|Old, new and fresh|Red means high in fat, salt or sugar.`),
w3('Why we have skeletons','A skeleton supports, protects and helps us move.','skull',`
is protected by the skull|the brain|The skull is a hard case round it.
is protected by the ribs|the heart, the lungs|The ribs make a cage in your chest.
is protected by the backbone|the spinal cord|It runs down the middle of your back.`,`
skeleton = all the bones in a body
support = hold up
protect = keep safe
joint = where two bones meet`,`
What would happen with no skeleton?|You would be floppy|You would fly|You would be taller|Bones hold you up.
About how many bones does an adult have?|206|20|2,000|A baby has more. Some join up as you grow.
Which is a joint?|The knee|The ear|The hair|Two bones meet there, so it bends.
What job do ribs do?|Protect the heart and lungs|Help you hear|Digest food|Put a hand on your chest and feel them.`,'Skeletons and muscles'),
w3('Naming bones','Bones have science names. Many are fun to say.','bone',`
is a bone in the leg|the femur, the kneecap, the shin bone|It is below your hips.
is a bone in the head|the skull, the jawbone|It is above your neck.
is a bone in the chest or back|a rib, the spine, the breastbone|It is in your middle part.`,`
skull = the bones of the head
femur = the thigh bone
spine = the backbone
ribs = the curved bones in the chest
pelvis = the hip bones`,`
Which is the longest bone in your body?|The femur|The rib|The jaw|It goes from your hip to your knee.
Where is the smallest bone?|In the ear|In the toe|In the nose|It is about 3 mm long.
What is an X-ray for?|Seeing bones inside you|Measuring heat|Washing bones|Doctors use it to look for breaks.
What does a broken bone need to mend?|To be kept still|To be used a lot|To be painted|A cast keeps it still while it grows back.`),
w3('Different skeletons','Some skeletons are inside. Some are outside. Some animals have none.','crab',`
has a skeleton inside|a dog, a fish, a frog, a person, a snake|It has a backbone.
has a skeleton outside|a crab, a beetle, a spider, a prawn|It has a hard case called an exoskeleton.
has no hard skeleton|a jellyfish, a worm, a slug, an octopus|Its body is soft.`,`
vertebrate = an animal with a backbone
invertebrate = an animal with no backbone
exoskeleton = a skeleton on the outside`,`
How does a crab grow bigger?|It sheds its shell and grows a new one|It stretches its shell|It never grows|A hard case cannot stretch.
Which of these is a vertebrate?|A snake|A worm|A snail|A snake has a long backbone.
How does a jellyfish keep its shape?|Water holds it up|It has bones|It has a shell|On land it goes flat.`),
w3('Muscles','Muscles pull on bones. They work in pairs.','flexed-biceps',`
is a muscle|the biceps, the heart, the calf at the back of your leg|It can pull or squeeze.
is a bone|the skull, a rib, the femur|It is hard.`,`
muscle = a part that pulls to move you
contract = get shorter and tighter
relax = get longer and looser
biceps = the muscle at the front of your upper arm`,`
Can a muscle push a bone?|No, it can only pull|Yes|Only at night|That is why muscles work in pairs.
What happens to your biceps when you bend your arm?|It gets shorter and fatter|It gets longer|It goes away|Feel it with your other hand.
Which muscle never stops working?|The heart|The biceps|The tongue|It beats all day and all night.
Why should we warm up?|So that muscles do not get hurt|To get sleepy|To grow hair|Warm muscles stretch more easily.`,'Skeletons and muscles'),
w3('Three kinds of rock','Rocks can be made by heat, by layers, or by being squeezed and changed.','volcano',`
was made from melted rock|granite, basalt, pumice|It cooled and went hard. It is igneous.
was made in layers|sandstone, chalk, limestone|Bits settled and were pressed together. It is sedimentary.
was changed by heat and squeezing|marble, slate|It is metamorphic.`,`
igneous = made when melted rock cools
sedimentary = made from layers of bits
metamorphic = changed by heat and squeezing
magma = melted rock under the ground`,`
What is lava?|Melted rock that has come out of the ground|Hot mud|Red paint|Under the ground it is called magma.
Which rock may have fossils in it?|Limestone|Granite|Basalt|Fossils form in layers of mud and sand.
What was marble before it changed?|Limestone|Glass|Coal|Heat and squeezing turned it into marble.`,'Rocks and fossils'),
w3('Looking at rocks','Look for grains, crystals, layers and colour.','rock',`
is a hard rock|granite, marble, basalt|It is very hard to scratch.
is a soft rock|chalk, talc, soft sandstone|It rubs away easily.`,`
crystals = shiny pieces with flat sides
grains = small bits in a rock
layers = flat bands, one on top of another
texture = how something feels`,`
Which tool helps you see grains?|A magnifying glass|A thermometer|A ruler|It makes small things look bigger.
Which rock looks speckled with crystals?|Granite|Chalk|Slate|You can see pink, white and black bits.
What is a rock with tiny holes that can float?|Pumice|Slate|Marble|Gas bubbles were trapped in it.
How could you put rocks into groups?|By hardness, colour or grains|By their age in days|By their names only|Scientists group things by what they notice.`,'Rocks and fossils'),
w3('Testing rocks','Scratch it, drip water on it, and compare.','hammer-and-pick',`
is good for a strong statue|granite, marble|It is hard and lasts a long time.
is good for writing on a board|chalk|It is soft and leaves a white mark.
is good for roof tiles|slate|It splits into thin sheets and keeps out water.`,`
permeable = lets water soak in
impermeable = does not let water in
durable = lasts a long time`,`
Water soaks into a rock. The rock is...|permeable|impermeable|magnetic|Permeable rocks have tiny gaps.
You scratch two rocks with a nail. Which is harder?|The one with less of a mark|The one with a deep mark|The bigger one|Hard rocks are difficult to scratch.
How do you make the water test fair?|Use the same amount of water|Use more on big rocks|Use hot and cold|Change only the rock.
Which rock would you choose for a doorstep?|Granite|Chalk|Talc|Many feet will rub on it, so it must be hard.
What does the drip test show?|If water soaks in|How old the rock is|If it is magnetic|Watch the drop: does it sit on top or soak in?
Which rock would be bad for a statue in the rain?|Chalk|Granite|Marble|It is soft and wears away.`),
w3('Fossils','A fossil is what is left of a living thing, trapped in rock.','t-rex',`
could become a fossil|a shell, a bone, a tooth, a footprint in mud|It can be covered by mud and turn to rock.
could not become a fossil|a plastic cup, a pebble, a cloud|It never lived.`,`
fossil = the remains of a living thing in rock
palaeontologist = a scientist who studies fossils
ammonite = a sea animal with a curly shell
extinct = no longer living anywhere`,`
What happens first when a fossil forms?|An animal dies and is covered by mud|The rock is painted|A person digs a hole|Then layers build up on top.
What takes the place of the bone over time?|Minerals|Plastic|Air|They slowly turn it into rock.
How long does a fossil take to form?|Thousands of years or more|One week|One day|That is why they are so old.
Who found many fossils at Lyme Regis?|Mary Anning|Amy Johnson|Rosa Parks|She lived about 200 years ago.`,'Rocks and fossils'),
w3('Soil','Soil is made from tiny bits of rock and dead plants and animals.','worm',`
is found in soil|tiny bits of rock, dead leaves, water, air, worms|All of these are in healthy soil.
is not a natural part of soil|a crisp packet, a plastic fork, a glass bead|People dropped it there.`,`
humus = rotted plants and animals in soil
clay = sticky soil that holds water
sandy soil = gritty soil that water runs through
topsoil = the dark top layer where plants grow`,`
How do worms help soil?|They mix it and let air in|They eat the rocks|They make it cold|Their tunnels help roots and water.
Which soil drains the fastest?|Sandy soil|Clay soil|Soil with ice in it|Sand has big gaps between its grains.
You shake soil and water in a jar and wait. What do you see?|Layers|Bubbles for ever|Nothing|The heavy bits sink first.
Why do plants need soil?|For water, nutrients and to hold on|For colour|For noise|Roots take in what the plant needs.`),
back(3,'Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
w3('Sources of light','A light source makes its own light.','candle',`
is a source of light|the Sun, a candle flame, a torch that is on, lightning, a firefly|It makes its own light.
is not a source of light|the Moon, a mirror, a shiny spoon, a window|It only reflects light or lets it through.`,`
light source = something that makes its own light
reflect = bounce back
natural = not made by people`,`
Why does the Moon look bright?|It reflects light from the Sun|It is on fire|It has lamps|The Moon makes no light of its own.
Which light is natural?|Lightning|A lamp|A torch|People made the lamp and the torch.
Which is the biggest source of light for the Earth?|The Sun|The Moon|A lighthouse|The Sun is a star.`,'Light and shadows'),
w3('Light and dark','We need light to see. Dark is when there is no light.','flashlight',`
would be hard to see in a dark room|a black coat, a dark blue sock, a brown shoe|It reflects very little light.
is made to be seen at night|a reflective jacket, a bike light, a cat’s eye on the road|It shines or bounces light back.`,`
darkness = no light
pupil = the black hole in your eye that lets in light
reflective = bounces light back well`,`
How do we see a book?|Light bounces off it into our eyes|Our eyes shine on it|The book makes light|No light means we cannot see it.
What happens to your pupils in the dark?|They get bigger|They get smaller|They close|They open up to let in more light.
What should you wear to walk at night?|Something bright and reflective|All black|Sunglasses|Drivers can see you better.
Could you see in a cave with no light at all?|No|Yes, after a while|Yes, if you blink|We need some light to see.`),
w3('Reflecting light','Smooth, shiny surfaces reflect light best.','mirror',`
reflects light well|a mirror, kitchen foil, a polished spoon, still water|It is smooth and shiny.
reflects light badly|a wool jumper, a brick, a black cloth, tree bark|It is rough or dark.`,`
mirror = a very smooth, shiny surface that shows a picture of you
surface = the outside of something
dull = not shiny`,`
How does light travel?|In straight lines|In circles|In zigzags|It goes straight until it hits something.
You hold up your right hand to a mirror. Which side of the mirror is it on?|The same side as your right hand|The other side|The top|A mirror faces you, so the sides match up.
What does a periscope use to see over a wall?|Mirrors|Magnets|Water|Light bounces off two mirrors.
Which paint is best for a bright room?|White|Black|Dark brown|White reflects the most light.`),
w3('Sun safety','Light from the Sun can hurt your eyes and skin.','sunglasses',`
helps protect you from the Sun|sunglasses, a sun hat, sun cream, shade under a tree|It blocks or cuts down the Sun’s rays.
does not protect you from the Sun|a clear window, a necklace, a paper straw|The rays still reach you.`,`
UV rays = sunlight that can burn skin
SPF = a number that shows how well sun cream protects
shade = a place out of the Sun`,`
Is it safe to look straight at the Sun?|No, never|Yes, for a minute|Yes, through a telescope|It can damage your eyes for ever.
Do sunglasses make it safe to look at the Sun?|No|Yes|Only big ones|They help on bright days, but never look at the Sun.
When is the Sun strongest in summer?|From 11 am to 3 pm|At breakfast|At bedtime|Try to stay in the shade then.
Can you get burned on a cloudy day?|Yes|No|Only in winter|Some rays get through cloud.`),
w3('How shadows are made','A shadow forms when something blocks the light.','person-walking',`
makes a dark shadow|a book, a tree, a person, a wooden door|It is opaque, so light cannot get through.
makes almost no shadow|a clear glass, a clean window, cling film|Light goes through it.`,`
shadow = a dark shape where light is blocked
opaque = lets no light through
transparent = lets nearly all light through
translucent = lets some light through`,`
What shape is your shadow?|Like your outline|Always round|Always square|It is the shape of what blocks the light.
Where does your shadow fall?|On the side away from the light|Between you and the light|Above you|Turn your back to the Sun and look.
What do you need to make a shadow?|Light and something to block it|Only a wall|Only darkness|No light means no shadow.
What colour are most shadows?|Dark grey or black|Red|The colour of your clothes|It is a place with less light.`,'Light and shadows'),
w3('Shadows that change','A low Sun makes long shadows. A high Sun makes short ones.','sun',`
makes a shadow bigger|moving the puppet closer to the torch, moving the torch closer to the puppet|It blocks more of the light.
makes a shadow smaller|moving the puppet closer to the wall, moving the torch further away|It blocks less of the light.`,`
sundial = a clock that uses a shadow
midday = 12 noon
pattern = something that happens in the same way again`,`
When is your shadow shortest?|Midday|Early morning|Evening|The Sun is at its highest.
When is your shadow long?|Early morning|Midday|Midnight|The Sun is low in the sky.
Why does a shadow move during the day?|The Earth turns|The tree walks|The wind blows it|The Sun seems to move across the sky.
Where is the Sun in the morning?|In the east|In the west|In the north|The Sun rises in the east and sets in the west.
A stick’s shadow is 90 cm at 9 am and 30 cm at noon. How much shorter is it?|60 cm|120 cm|30 cm|90 − 30 = 60`),
w3('See-through or not?','Transparent, translucent or opaque: how much light gets through?','window',`
is transparent|clear glass, clean water, cling film|You can see clearly through it.
is translucent|tissue paper, frosted glass, greaseproof paper|Some light gets through, but it looks blurry.
is opaque|a brick, a wooden board, metal foil, thick card|No light gets through.`,null,`
Which is best for bedroom curtains?|Opaque cloth|Clear plastic|Thin tissue|It keeps the light out.
Why do bathroom windows often have frosted glass?|Light comes in but people cannot see in|It is cheaper|It is warmer to touch|Frosted glass is translucent.
How could you test which cloth blocks most light?|Shine a torch through each one|Weigh them|Wash them|Keep the torch and distance the same.
What is a lamp shade usually?|Translucent|Transparent like water|Made of brick|It lets out a soft light.`,'Light and shadows'),
w3('Pushes and pulls','A force is a push or a pull.','person-lifting-weights',`
is a push|kicking a ball, pressing a doorbell, squashing dough|You move it away from you or press it.
is a pull|opening a drawer, tugging a rope, lifting a bag by its handle|You move it towards you.`,`
force = a push or a pull
speed up = go faster
slow down = go less fast`,`
What can a force do?|Make things move, stop or change shape|Change their name|Make them alive|Try it with a ball of clay.
You kick a ball harder. What happens?|It goes further|It goes less far|It stops at once|A bigger force makes a bigger change.
What force pulls things down to the ground?|Gravity|Magnetism|Friction|Drop a ball to see it work.`,'Forces and surfaces'),
w3('Friction','Friction is a force between two surfaces that rub. It slows things down.','ice-skate',`
has a lot of grip|sandpaper, a rubber mat, a rough path, a bike tyre|Rough surfaces make more friction.
is slippery|ice, a wet floor, a polished slide|Smooth surfaces make less friction.`,`
friction = a force that slows things that rub
grip = hold without sliding
smooth = with no bumps
rough = bumpy or scratchy`,`
Why do your hands get warm when you rub them?|Friction makes heat|They are magic|The air is hot|Rubbing surfaces warm up.
How do brakes stop a bike?|They rub on the wheel|They push the road|They pull your feet|That is friction doing its job.
Why do we put oil on a bike chain?|To cut down friction|To make it heavy|To stop it moving|The parts slide more easily.
When is friction useful?|When walking|Never|Only on ice|Without it your feet would slip.`,'Forces and surfaces'),
w3('Testing surfaces','Roll a car down the same ramp onto different floors.','racing-car',`
would let a toy car go far|a wooden floor, a smooth tile, a glass table|There is little friction.
would stop a toy car quickly|a thick carpet, long grass, sandpaper, gravel|There is a lot of friction.`,null,`
What do you change in this test?|The surface|The car|The ramp|You want to find out about the surface.
What do you keep the same?|The car and the ramp height|The surface|The results|Then it is a fair test.
What do you measure?|How far the car goes|How pretty it is|How old it is|Use a tape measure.
Carpet 40 cm, wood 120 cm. How much further on wood?|80 cm|160 cm|40 cm|120 − 40 = 80
Tile 110 cm, grass 20 cm, wood 95 cm. Which has the most friction?|Grass|Tile|Wood|The car stopped soonest there.
Your three results are 90, 92 and 30 cm. Which looks wrong?|30 cm|90 cm|92 cm|It is far from the others. Test it again.`,'Forces and surfaces'),
w3('Touching or not touching','Most pushes and pulls need to touch. Magnets and gravity do not.','magnet',`
needs to touch|kicking a ball, friction, pushing a swing, pulling a rope|It is a contact force.
works without touching|a magnet pulling a pin, gravity pulling an apple down|It works at a distance.`,`
contact force = a force that needs touching
gravity = the pull of the Earth
magnetic force = the pull or push of a magnet`,`
Can a magnet work through paper?|Yes|No|Only red paper|Its force goes through thin things.
Can you push a door without touching it or anything else?|No|Yes|Only if it is open|A push from your hand is a contact force.
What makes an apple fall from a tree?|Gravity|Friction|A magnet|The Earth pulls it down.
You move a paper clip with a magnet under the table. What is this?|A force at a distance|Friction|A trick with glue|The magnet never touches the clip.`,'Magnets'),
back(3,'Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
w3('Magnets attract','Attract means pull together.','magnet',`
is attracted to a magnet|an iron nail, a steel paper clip, a fridge door, a steel pin|It has iron or steel in it.
is not attracted to a magnet|a wooden ruler, a plastic cup, a rubber, a glass bead|It has no iron, nickel or cobalt.`,`
attract = pull towards
repel = push away
magnetic = pulled by a magnet`,`
Do big magnets always pull more than small ones?|No, you have to test them|Yes, always|Magnets are all the same|Size does not tell you how strong it is.
How could you test how strong a magnet is?|Count how many paper clips it holds|Look at its colour|Smell it|More clips means a stronger magnet.
Magnet A holds 12 clips and B holds 7. How many more does A hold?|5|19|7|12 − 7 = 5`,'Magnets'),
w3('Which metals are magnetic?','Iron, steel, nickel and cobalt are magnetic. Many metals are not.','coin',`
is a magnetic metal|iron, steel, nickel, cobalt|A magnet pulls it.
is a metal that is not magnetic|copper, gold, silver, aluminium|A magnet does not pull it.
is not a metal|wood, plastic, glass, cotton|Magnets do not pull it.`,null,`
Are all metals magnetic?|No|Yes|Only shiny ones|Gold, silver and copper are not.
How can you sort steel cans from aluminium cans?|Use a magnet|Use water|Use a ruler|The magnet picks up the steel ones.
A ring is not pulled by a magnet. It could be...|gold|iron|steel|Gold is not magnetic.
What is steel mostly made from?|Iron|Gold|Wood|That is why it is magnetic.`,'Magnets'),
w3('North and south poles','Different poles attract. The same poles repel.','compass',`
will attract|north facing south, south facing north|Different poles pull together.
will repel|north facing north, south facing south|The same poles push apart.`,`
pole = the end of a magnet
attract = pull towards
repel = push away
compass = a tool with a magnet that points north`,`
How many poles does a bar magnet have?|2|1|4|One north and one south.
Where is a magnet strongest?|At its ends|In the middle|On one side only|Clips stick most at the poles.
Two magnets push apart. What do you know?|The same poles are facing|Different poles are facing|One is broken|Turn one round and they will pull.
What does a compass needle point to?|North|The Sun|Home|The needle is a small magnet.`,'Magnets'),
w3('Magnets at work','Magnets hold, sort and find things.','shopping-bags',`
often uses a magnet|a compass, a fridge door, a bag clasp, a toy train link|The magnet holds or points.
does not use a magnet|a wooden spoon, a paper plate, a woolly hat, a candle|It works without one.`,null,`
Why does a fridge door stay shut?|A magnet strip holds it|It is glued|It is heavy|Feel the soft strip round the door.
How do scrapyards lift old cars?|With a strong magnet|With string|With a spoon|Most car bodies are steel.
What should you keep magnets away from?|Phones and bank cards|Paper|Wooden toys|Strong magnets can harm some electronics.
You swallow a small magnet. What do you do?|Tell an adult at once|Wait a week|Swallow another|It is very dangerous and needs a doctor.
Why does a sailor use a compass?|To find the way|To tell the time|To catch fish|It always points north.
What could pick up spilled pins safely?|A magnet|Your bare hand|A sponge|Pins are made of steel.`,'Magnets'),
w3('Parts of a flowering plant','Roots, stem, leaves and flowers each have a job.','tulip',`
is under the ground|the roots, a bulb|It is in the soil.
is above the ground|the stem, the leaves, the flower, the petals|You can see it without digging.`,`
roots = take in water and hold the plant
stem = carries water and holds the plant up
leaves = make food using sunlight
flower = makes seeds
trunk = the stem of a tree`,`
Which part makes seeds?|The flower|The root|The leaf|After the petals fall, seeds grow.
What would happen with no roots?|The plant would fall and dry out|It would grow faster|It would fly|Roots hold on and drink.
Is a dandelion a flowering plant?|Yes|No|Only in winter|It has yellow flowers and many seeds.`,'Parts of a plant'),
w3('Roots and stems','Roots hold and drink. The stem carries and supports.','onion',`
is a job of the roots|taking in water, holding the plant in the soil, taking in nutrients|Roots are in the soil.
is a job of the stem|holding up the leaves, carrying water to the flower|The stem is in the middle.`,`
nutrients = useful things in soil
anchor = hold firmly in place
absorb = soak up
transport = carry from place to place`,`
Why do trees have big roots?|To hold a tall, heavy tree|To look nice|To catch birds|Wind pushes hard on a tall tree.
What is a potato?|An underground stem that stores food|A flower|A leaf|New shoots grow from its eyes.
What would happen if the stem snapped?|Water could not reach the leaves|More flowers would grow|Nothing|The stem is like a pipe.
Why are roots thin and spread out?|To reach more water|To hide|To make shade|More roots touch more soil.`,'Parts of a plant'),
w3('Leaves make food','Leaves use sunlight, water and air to make food.','herb',`
is needed by leaves to make food|sunlight, water, carbon dioxide from the air|The leaf puts them together to make sugar.
is not needed by leaves to make food|darkness, sand, salt|It does not help the leaf.`,`
photosynthesis = how leaves make food from light
carbon dioxide = a gas in the air that plants use
oxygen = a gas that plants give out in light
veins = tiny tubes in a leaf`,`
Why are many leaves flat and wide?|To catch more light|To keep dry|To scare birds|A big flat shape catches more sunlight.
You cover half the leaves with foil. What happens to the plant?|It grows less well|It grows faster|It turns blue|Those leaves cannot make food.
What makes leaves green?|Chlorophyll|Paint|Grass|It catches the light.
What do we breathe that plants make?|Oxygen|Smoke|Steam|That is one reason why trees matter.`),
w3('What plants need to grow','Air, light, water, nutrients from soil and room to grow.','sunflower',`
is something plants need|air, light, water, nutrients, room to grow|Without it a plant is not healthy.
is something plants do not need|toys, music, a hat, sugar lumps|A plant can grow well without it.`,`
crowded = without enough room
fertiliser = extra food for plants
shade = a place out of the Sun`,`
Two trays have the same soil. One has 5 seeds and one has 100. Which plants grow better?|The 5 with more room|The 100|All the same|Crowded plants fight for light and water.
Do all plants need the same amount of water?|No|Yes|Only trees do|A cactus needs far less than a fern.
Which plant likes shade?|A fern|A cactus|A sunflower|Ferns grow under trees.
Plant A grew 12 cm in the light. Plant B grew 4 cm in the dark. How much more did A grow?|8 cm|16 cm|4 cm|12 − 4 = 8`,'Parts of a plant'),
w3('How water moves in a plant','Water goes in at the roots, up the stem and out to the leaves.','droplet',null,`
transport = carry from place to place
xylem = tiny tubes that carry water
evaporate = turn from water into gas
transpiration = water leaving through the leaves`,`
You put a white flower in blue water. What happens?|The petals turn blue|The water turns white|The flower shrinks|The stem carries the blue water up.
Which is the right order?|Roots, stem, leaves|Leaves, stem, roots|Stem, roots, leaves|Water starts in the soil.
Where does water leave a plant?|Through tiny holes in the leaves|Through the roots|Through the soil|You cannot see it because it is a gas.
Why does celery stand in water for this test?|You can see the coloured tubes|It likes to swim|It tastes better|Cut it and look for coloured dots.
On which day does a plant lose most water?|A hot, windy day|A cold, wet day|A foggy day|Washing dries faster on that day too.
What would you change to test this?|The temperature of the room|The name of the plant|The day you were born|Change one thing and watch how fast the colour moves.`,'Parts of a plant'),
w3('Parts of a flower','Petals attract insects. The stamen has pollen. The carpel holds the eggs.','hibiscus',null,`
petal = bright part that attracts insects
stamen = the part that makes pollen
carpel = the part where seeds are made
sepal = green leaf that protects the bud
pollen = yellow dust from a flower
stigma = the sticky top that catches pollen`,`
Why do some flowers smell sweet?|To attract insects|To scare bees|To keep warm|Insects come for the nectar.
What protects a flower before it opens?|Sepals|Roots|Bees|They wrap round the bud.
Why is the stigma sticky?|To catch pollen|To catch rain|To hold petals|Pollen must land there to make seeds.
Grass flowers are small and green. How is their pollen carried?|By the wind|By bees|By fish|They do not need to attract insects.`,'Life cycle of a plant'),
w3('Pollination and seeds','Pollen moves from one flower to another. Then seeds can form and travel.','honeybee',`
spreads seeds by the wind|a dandelion, a sycamore tree, a poppy|The seeds are light or have wings.
spreads seeds by animals|a blackberry, a burdock with hooks, a cherry|Animals eat them or carry them on fur.
spreads seeds by water|a coconut palm, a water lily|The seeds float.`,`
pollination = pollen moving from flower to flower
fertilisation = pollen and egg joining to start a seed
dispersal = seeds spreading out
germination = a seed starting to grow`,`
Why must seeds travel away from the parent plant?|To find light and room|To get lost|To see the sea|Under the parent they would be crowded.
What comes just after pollination?|Seeds form|Roots grow|Leaves fall|Pollination, seeds form, seeds spread, seeds grow.
What would happen with no bees?|Many plants would make fewer seeds|Nothing|Flowers would sing|Bees help to pollinate many of our foods.`,'Life cycle of a plant'),
w3('The life cycle of a flowering plant','Seed, seedling, plant, flower, pollination, new seeds. Then it starts again.','seedling',`
is an early part of a plant’s life|a seed, a first root, a tiny shoot|It comes before the plant is fully grown.
is a later part of a plant’s life|an open flower, a ripe fruit, a seed head|The plant must grow up first.`,`
seedling = a very young plant
germination = a seed starting to grow
fruit = the part that holds the seeds
annual = a plant that lives for one year`,`
What comes just after the seed starts to grow?|A seedling|A fruit|A flower|First a root, then a shoot with small leaves.
What must happen before a fruit can grow?|The flower is pollinated|The roots fall off|The leaves turn red|Pollen must reach the flower first.
What does a pea pod hold?|Seeds|Pollen|Roots|A pod is the fruit of the pea plant.
Why is it called a cycle?|It goes round again and again|It has wheels|It happens once|New seeds grow into new plants.`,'Life cycle of a plant'),
back(3,'The whole year look back',1,38,'trophy','This is everything you learned in Year 3. Well done for getting here!')
];
}
