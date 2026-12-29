/* YEAR 1 SCIENCE (ages 5 to 6), A WHOLE SCHOOL YEAR. 39 weeks, five lessons in every week.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk,back}=KIT.weeks('science',1);
COURSE[1].science=[
/* ---- autumn term ---- */
wk('Look closely','Scientists look, ask and test.','magnifying-glass-tilted-left',`
helps you look|a magnifying glass, a microscope, binoculars|It makes things look bigger.
helps you measure|a ruler, a clock, a scale|It gives you a number.
is part of your body|a nose, an ear, a hand|It belongs to you.`,`
look = use your eyes
test = try something to find out
measure = find how big or how long`,`
What do scientists do?|Ask questions|Guess and stop|Sleep all day|They want to find out.
You want to know if a cork floats. What do you do?|Put it in water|Paint it|Eat it|A test shows you.
What do you do after a test?|Say what you saw|Hide it|Forget it|Then others can learn too.`),
wk('Parts of my body','Head, shoulders, knees and toes.','flexed-biceps',`
is on your face|a nose, a mouth, a chin, an eye|Look in a mirror.
is on your leg|a knee, a foot, an ankle, a toe|It is below your hip.
is on your arm|an elbow, a hand, a wrist, a finger|It is below your shoulder.`,`
elbow = where your arm bends
knee = where your leg bends
neck = joins your head to your body
skin = covers all of your body`,`
How many fingers are on two hands?|10|5|12|5 and 5 make 10.
What helps you chew?|Teeth|Hair|Elbows|They cut and crush food.
What is on top of your head?|Hair|Toes|Knees|It keeps your head warm.`),
wk('My five senses','See, hear, smell, taste, touch.','eyes',`
can you hear|a bell, a drum, thunder, a song|You use your ears.
can you smell|perfume, smoke, a rose, hot bread|You use your nose.
can you only see|the Moon, a picture, a shadow, a colour|You use your eyes.`,`
sight = seeing with your eyes
hearing = using your ears
taste = using your tongue
touch = using your skin
smell = using your nose`,`
How many senses do we name?|5|3|10|See, hear, smell, taste, touch.
Which part tells you a lemon is sour?|Your tongue|Your ear|Your eye|You taste with it.
How do you know a pillow is soft?|You touch it|You hear it|You taste it|Your skin feels it.`),
wk('Signs of autumn','Leaves fall and days get shorter.','fallen-leaf',`
is a sign of autumn|falling leaves, conkers, colder wind, ripe apples|It happens after summer.
is a sign of summer|hot days, swimming in the sea, very light evenings|It happens before autumn.`,`
autumn = the season after summer
season = one of four parts of the year
leaf = the flat green part of a plant
weather = sun, rain, wind and snow`,`
What colour do many leaves turn?|Orange and brown|Blue|Pink|They stop making green.
What do squirrels do in autumn?|Hide nuts|Fly south|Shed all fur|They save food for winter.
What happens to the days?|They get shorter|They get longer|They stay the same|It gets dark earlier.`),
wk('Animals with fur: mammals','A mammal has hair or fur and feeds its babies milk.','dog',`
is a mammal|a dog, a horse, a whale, a bat, a mouse|It feeds its babies milk.
is not a mammal|a robin, a frog, a snake, a shark, a bee|It does not feed its babies milk.`,`
mammal = an animal that feeds its babies milk
fur = soft thick hair
pet = an animal you look after at home`,`
Are people mammals?|Yes|No|Only babies|We have hair and drink milk as babies.
A whale lives in the sea. What is it?|A mammal|A fish|A bird|It breathes air and feeds its baby milk.
Which mammal can fly?|A bat|A cat|A cow|Its wings are made of skin.`),
wk('Birds','All birds have feathers and a beak.','bird',`
is a bird|an owl, a duck, a penguin, a robin, a parrot|It has feathers.
is not a bird|a bat, a butterfly, a bee, a dragonfly|It has no feathers.`,`
beak = the hard mouth of a bird
feather = what covers a bird
nest = where a bird lays eggs
wing = what a bird uses to fly`,`
Which bird cannot fly?|A penguin|A robin|A gull|It swims very well.
What do birds lay?|Eggs|Milk|Seeds|Chicks come out of them.
Why does a duck have webbed feet?|To swim|To climb|To dig|They push the water.`),
wk('Fish','Fish live in water and breathe with gills.','fish',`
is a fish|a shark, a goldfish, a salmon, a seahorse|It has gills.
is not a fish|a dolphin, a crab, an octopus, a seal|It is another kind of animal.`,`
gills = what a fish breathes with
fin = helps a fish swim and turn
scales = small hard plates on the skin
tail = pushes a fish along`,`
Where do fish live?|In water|In trees|Under beds|They breathe in water.
What pushes a fish along?|Its tail|Its nose|Its eye|It swings from side to side.
Which one is a very big fish?|A whale shark|A blue whale|A seal|A blue whale is a mammal.`),
wk('Frogs and snakes: amphibians and reptiles','A frog has wet skin. A snake has dry scales.','frog',`
is an amphibian|a frog, a toad, a newt|It has damp skin and starts life in water.
is a reptile|a snake, a lizard, a tortoise, a crocodile|It has dry scales.`,`
amphibian = lives in water, then on land too
reptile = has dry scaly skin
tadpole = a baby frog`,`
Where does a frog lay its eggs?|In water|In a tree|In sand|The eggs look like jelly.
What covers a snake?|Scales|Fur|Feathers|They feel dry and smooth.
Which reptile has a shell?|A tortoise|A snake|A lizard|It hides inside.`),
wk('What animals eat','Meat, plants or both.','lion',`
eats only plants|a cow, a rabbit, a sheep, a horse|It is a herbivore.
eats only meat|a lion, a shark, an eagle, a polar bear|It is a carnivore.
eats plants and meat|a pig, a badger, a hen|It is an omnivore.`,`
herbivore = eats only plants
carnivore = eats other animals
omnivore = eats plants and animals`,`
Why does a lion have sharp teeth?|To cut meat|To chew grass|To smile|Meat is tough.
What are most people?|Omnivores|Herbivores|Carnivores|Many eat plants and meat.
What do rabbits love?|Grass|Fish|Meat|They are herbivores.`),
wk('Looking after pets','A pet needs food, water, a clean home and love.','cat',`
is good for a pet|clean water, a warm bed, a walk, a visit to the vet|It keeps a pet well.
is bad for a pet|chocolate, a dirty cage, no water, a hot car|It can make a pet ill.`,`
vet = a doctor for animals
cage = a home for a small pet
groom = brush an animal`,`
How often does a pet need water?|Every day|Once a week|Never|All animals need water.
Your dog is ill. Who helps?|A vet|A baker|A pilot|Vets are animal doctors.
How do you stroke a cat?|Gently|Fast and hard|With a stick|Be kind and calm.`),
wk('Signs of winter','It is cold. Many trees have no leaves.','snowflake',`
is a sign of winter|frost, snow, bare trees, short days|It is the coldest season.
is a sign of spring|new lambs, daffodils, buds on trees, nests|It comes after winter.`,`
winter = the coldest season
frost = thin ice on the ground
bare = with no leaves on
hibernate = sleep all winter`,`
Which animal hibernates?|A hedgehog|A cow|A robin|It sleeps in a pile of leaves.
When does it get dark in winter?|Early|Very late|Never|Days are short.
What do you wear in winter?|A coat and gloves|A swimsuit|Sandals|They keep you warm.`),
wk('Evergreen or deciduous?','Some trees drop their leaves. Some stay green.','evergreen-tree',`
is evergreen|a holly tree, a pine tree, a fir tree|It stays green all year.
is deciduous|an oak tree, a horse chestnut, a birch tree, a maple tree|It drops its leaves in autumn.`,`
evergreen = green all year
deciduous = loses its leaves in autumn
bark = the hard skin of a tree
needle = a thin leaf on a pine tree`,`
Which tree do many people put up at Christmas?|A fir tree|An oak tree|An apple tree|It stays green in winter.
Which tree do conkers come from?|Horse chestnut|Pine|Holly|They fall in autumn.
What do acorns grow into?|Oak trees|Roses|Pine trees|An acorn is a seed.`),
wk('Night and day','The Sun lights the day. Never look right at it.','sunrise',`
do you see at night|the stars, an owl, street lamps lit up|It is dark.
do you see in the day|a rainbow, a bee on a flower, your shadow in the sun|It is light.`,`
Sun = the star that gives us light
Moon = the bright round thing in the night sky
shadow = a dark shape made when light is blocked`,`
Is it safe to look at the Sun?|No|Yes|Only with one eye|It can hurt your eyes.
Where does the Sun come up?|In the east|In the west|In the sea only|It goes down in the west.
Which animal is awake at night?|An owl|A hen|A butterfly|It sees well in the dark.
What does the Moon seem to do in a month?|Change shape|Turn green|Fall down|We see more or less of it.`),
back('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
wk('What is it made of?','The object is the thing. The material is what it is made of.','gear',`
is an object|a spoon, a chair, a window, a jumper|It is a thing you use.
is a material|wood, glass, metal, plastic|Things are made from it.`,`
object = a thing
material = what a thing is made of
wool = comes from a sheep
glass = you can see through it`,`
What is a window made of?|Glass|Wool|Paper|You can see through it.
What is a book made of?|Paper|Glass|Metal|It is easy to fold.
What is a spoon often made of?|Metal|Wool|Paper|It is hard and does not melt in soup.`),
wk('Wood, metal, plastic, glass','Look, touch and tap to tell them apart.','hammer',`
is made of wood|a log, a pencil, a cricket bat|It comes from a tree.
is made of metal|a coin, a key, a nail|It is hard and shiny.
is made of glass|a light bulb, a jam jar, a mirror|It is hard and can break.`,`
wood = comes from trees
metal = hard, shiny and cold to touch
plastic = made by people from oil`,`
Where does wood come from?|Trees|Sheep|Sand|Trees are cut into planks.
What is glass made from?|Sand|Milk|Wool|Sand is made very hot.
What is most Lego made of?|Plastic|Metal|Glass|It is light and strong.`),
wk('Hard or soft?','Press it with your finger. Does it squash?','teddy-bear',`
is hard|a brick, a stone, a key, a plate|You cannot squash it.
is soft|a pillow, a sponge, a teddy, a woolly hat|You can squash it.`,`
hard = does not squash
soft = squashes easily
strong = does not break easily`,`
Why is a pillow soft?|So your head is comfy|So it can float|So it can cut|Soft things feel nice to lie on.
Why is a hammer hard?|To hit nails|To sleep on|To wear|A soft hammer would squash.
Which would hurt if it fell on your toe?|A brick|A sponge|A sock|It is hard and heavy.`),
wk('Rough, smooth, shiny, dull','Use your eyes and fingers.','gem-stone',`
is smooth|a mirror, a marble, a glass cup|Your finger slides on it.
is rough|tree bark, sandpaper, a pine cone|It feels bumpy.`,`
shiny = light bounces off it
dull = not shiny
rough = bumpy to touch
smooth = flat and even to touch`,`
Which is shiny?|A new coin|A brown sock|A brick|Light bounces off it.
Which is dull?|A cardboard box|A mirror|A gold ring|Light does not bounce off it well.
How do you find out if a thing is rough?|Touch it|Smell it|Listen to it|Your skin can feel it.`),
wk('Bendy or stiff?','Try to bend it gently.','thread',`
is bendy|a rubber band, a piece of string, a jumper|It changes shape easily.
is stiff|a ruler made of wood, a brick, a metal spoon|It keeps its shape.`,`
bend = make it curved
stretch = pull it longer
twist = turn two ends in different ways
squash = press it flatter`,`
What does a rubber band do when you pull it?|Stretches|Melts|Breaks in two at once|Then it springs back.
Why are socks stretchy?|To fit your feet|To be loud|To float|They pull over your heel.
What shapes can you make by twisting clay?|Many shapes|No shapes|Only a cube|It is soft and bends.`),
wk('Does it keep water out?','Waterproof means water cannot get in.','umbrella',`
is waterproof|a rubber boot, a plastic raincoat, an umbrella|Water runs off it.
soaks up water|a paper towel, a sponge, a cotton T-shirt|Water goes into it.`,`
waterproof = keeps water out
absorb = soak up
dry = with no water`,`
Which is best for an umbrella?|Plastic|Paper|Wool|Water cannot get in.
Which is best to mop up a spill?|A cloth|A plate|A spoon|It soaks up water.
You test 3 cloths for a coat. What stays the same?|How much water you drip|The cloth|The answer|Then the test is fair.
Paper gets wet. What happens?|It goes soft and tears|It gets hard|It shines|Paper soaks up water.`),
wk('Float or sink?','Guess first. Then put it in water.','sailboat',`
floats|a cork, a feather, a rubber duck, a dry stick|It stays on top.
sinks|a stone, a coin, a key, a metal spoon|It goes to the bottom.`,`
float = stay on top of water
sink = go down in water
predict = say what you think will happen`,`
A big ship is made of metal. Does it float?|Yes, because of its shape|No|Only at night|It is hollow and full of air.
You roll clay into a ball. In water it...|sinks|floats|flies|Make it into a boat shape and it may float.
What do you do before the test?|Predict|Clean up|Go home|Say what you think will happen.`),
wk('Magnets and see-through things','Some metals stick to a magnet. Some things let light in.','magnet',`
sticks to a magnet|a steel paper clip, an iron nail, a steel tin|It has iron in it.
does not stick to a magnet|a wooden spoon, a plastic cup, a paper bag|It has no iron.`,`
magnet = pulls iron and steel
transparent = see-through
opaque = you cannot see through it`,`
Why is a window transparent?|To let light in|To keep light out|To smell nice|You can see outside.
What goes on a fridge with no glue?|A magnet|A leaf|A stone|The fridge door has steel in it.
Which can you see through?|A glass of water|A brick|A door made of wood|Light goes through it.`),
wk('Signs of spring','It gets warmer. New life begins.','cherry-blossom',`
is a sign of spring|lambs, daffodils, blossom, birds with nests|New life begins.
is a sign of autumn|conkers, falling leaves, mushrooms|It is getting colder.`,`
spring = the season after winter
bud = a tiny new leaf or flower
blossom = flowers on a tree
lamb = a baby sheep`,`
What happens to the days in spring?|They get longer|They get shorter|They stop|There is more light.
What do birds do in spring?|Build nests|Fall asleep|Grow fur|They lay eggs.
Which flower comes in spring?|A daffodil|A sunflower|Holly|It is yellow like a trumpet.`),
wk('Baby animals','Many babies look like their parents. Some do not.','hatching-chick',`
is a baby animal|a puppy, a calf, a lamb, a foal, a chick|It will grow up.
is a grown-up animal|a cow, a hen, a horse, a dog|It can have babies.`,`
calf = a baby cow
foal = a baby horse
kitten = a baby cat
duckling = a baby duck
piglet = a baby pig`,`
What does a caterpillar turn into?|A butterfly|A bird|A worm|It makes a case and changes.
What does a tadpole turn into?|A frog|A fish|A newt that flies|It grows legs.
What do all babies need?|Food and care|A phone|A car|So they can grow.`),
wk('Measure the weather','Scientists write the weather down each day.','cloud-with-rain',`
is weather|rain, snow, wind, fog, sunshine|It happens in the sky and air.
is not weather|a hill, a river, a road, a tree|It stays in its place.`,`
thermometer = tells how hot or cold it is
rain gauge = shows how much rain fell
cloud = tiny drops of water in the sky`,`
How do you see which way the wind blows?|Look at a flag|Look at a stone|Taste it|The flag moves in the wind.
Dark grey clouds often bring...|rain|sunshine|a rainbow with no rain|They are full of water.
When can you see a rainbow?|Sun and rain together|At midnight|In fog only|Light goes through the drops.`),
back('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
wk('Parts of a plant','Roots, stem, leaves, flower.','sunflower',`
is part of a plant|a root, a stem, a leaf, a petal|Plants grow it.
is part of an animal|a paw, a wing, a tail, a beak|Animals grow it.`,`
root = holds the plant in the soil and drinks water
stem = holds the plant up
petal = a bright part of a flower
seed = grows into a new plant`,`
Which part is under the ground?|The roots|The petals|The leaves|They grow down.
Which part do bees visit?|The flower|The root|The soil|They look for sweet nectar.
What colour are most leaves?|Green|Blue|Black|They use light to make food.`),
wk('Parts of a tree','A tree is a very big plant.','deciduous-tree',`
is part of a tree|the trunk, a branch, a twig, the bark|A tree grows it.
lives in or near a tree|a squirrel, an owl, a woodpecker|A tree is its home.`,`
trunk = the thick stem of a tree
branch = grows out from the trunk
twig = a small thin branch
fruit = the part with seeds in it`,`
Is a tree a plant?|Yes|No|Only if it has fruit|It has roots, a stem and leaves.
What is the trunk covered with?|Bark|Fur|Petals|It keeps the tree safe.
Rings inside a trunk tell you...|how old the tree is|its name|the time|One ring for each year.`),
wk('Wild plants and garden plants','Wild plants grow without help.','tulip',`
is a wild plant|a daisy, a dandelion, a nettle, a buttercup|It grows by itself.
is often planted in gardens|a rose, a tulip, a sunflower, a pansy|A person puts it there.`,`
wild = grows without help from people
weed = a plant growing where you do not want it
gardener = a person who grows plants`,`
Which plant can sting?|A nettle|A daisy|A tulip|Do not touch it.
What do you do with a dandelion clock?|Blow the seeds|Wind it up|Eat it|The wind carries the seeds.
May you pick lots of wild flowers?|No, leave them for the bees|Yes, all of them|Only the roots|Then others can enjoy them.`),
wk('Grow a seed','Seeds need water and warmth to start.','seedling',`
helps a plant grow|water, sunlight, warm air, soil|A plant needs it.
harms a plant|a hard frost, no water, a football|It can hurt a plant.`,`
soil = the brown earth that plants grow in
shoot = the first green part to come up
water = every plant needs it`,`
What comes out of a bean seed first?|A root|A flower|A leaf|It goes down to find water.
A plant is in a dark box. What happens?|It turns pale and weak|It gets very strong|Nothing|Plants need light.
How do you see how much it has grown?|Measure it each week|Pull it up|Shake it|Use a ruler.
Which seed grows into a very tall flower?|Sunflower|Daisy|Clover|It can be taller than you.`),
wk('Fruit, vegetables and seeds','We eat many parts of plants.','carrot',`
is a root we eat|a carrot, a radish, a beetroot|It grows under the ground.
is a fruit|an apple, a pear, a tomato, a plum|It has seeds inside.
is a leaf we eat|lettuce, spinach, cabbage|It is a green leaf.`,`
fruit = the part with seeds in it
vegetable = a plant part we eat, such as a carrot
pip = a small seed in an apple`,`
What is inside an apple core?|Pips|Milk|Leaves|They are seeds.
Where do potatoes grow?|Under the ground|On trees|In the sea|You dig them up.
What are peas?|Seeds|Roots|Leaves|They grow in a pod.`),
wk('Signs of summer','It is hot, and days are long.','sun',`
is good in hot sun|a sun hat, sun cream, shade, cold water|It keeps you safe.
is for cold days|a woolly scarf, mittens, a thick coat|It keeps you warm.`,`
summer = the hottest season
shade = a cool place out of the sun
sun cream = keeps your skin from burning`,`
When is it still light at bedtime?|In summer|In winter|Never|Summer days are long.
How many seasons are there?|4|2|12|Spring, summer, autumn, winter.
What comes after summer?|Autumn|Spring|Winter|Then the leaves fall.`),
wk('Minibeasts','Look under a log. Put it back gently.','lady-beetle',`
is a minibeast|a snail, an ant, a spider, a worm, a ladybird|It is small and has no bones.
is not a minibeast|a mouse, a frog, a robin, a kitten|It has bones.`,`
insect = has six legs
web = what a spider spins
shell = the hard home of a snail
antennae = feelers on an insect’s head`,`
How many legs does an insect have?|6|8|4|Count them in pairs: 2, 4, 6.
How many legs does a spider have?|8|6|10|So it is not an insect.
What do bees make?|Honey|Milk|Webs|They use nectar from flowers.`),
wk('Where animals live','Each home has food, water and a safe place.','hedgehog',`
lives in a pond|a newt, a dragonfly baby, a tadpole|It needs water.
lives in the woods|a badger, a squirrel, a woodpecker|It needs trees.
lives by the sea|a crab, a limpet, a seagull|It finds food on the shore.`,`
habitat = the place where a plant or animal lives
burrow = a hole where a rabbit lives
hive = where bees live
den = where a fox lives`,`
Where does a worm live?|In the soil|In a tree top|In the sea foam|It likes dark damp places.
Why does a crab have a hard shell?|To stay safe|To fly|To sing|Birds cannot eat it so easily.
Where does a polar bear live?|On the Arctic ice|In the desert|In a garden|Its thick fur keeps it warm.`),
wk('Sort the animals','Look for fur, feathers, scales or damp skin.','butterfly',`
has feathers|a swan, an ostrich, a hen|It is a bird.
has fur|a fox, a bear, a hamster|It is a mammal.
has scales|a snake, a goldfish, a lizard|It is a fish or a reptile.`,`
sort = put into groups that are the same
same = not different
group = things that belong together`,`
It has six legs and wings. What may it be?|A butterfly|A robin|A cat|It is an insect.
It has damp skin and can hop. What is it?|A frog|A rabbit|A bird|It is an amphibian.
It has a beak. What is it?|A bird|A fish|A dog|All birds have beaks.`),
wk('Fair tests','Change one thing. Keep the rest the same.','stopwatch',`
is a good question to test|which ball bounces highest, which paper soaks up most, which car rolls furthest|You can measure it.
is not easy to test|which colour is nicest, who is the kindest, what is the best song|People have different answers.`,`
fair = the same for all
result = what you found out
table = rows and boxes to write in`,`
You race two cars down a ramp. What must be the same?|The ramp|The cars|The winner|Then only the car changes.
How do you find which ball bounces highest?|Drop them from the same height|Throw one harder|Pick a red one|It must be fair.
Car A went 3 steps and car B 5 steps. Which went further?|Car B|Car A|The same|5 is more than 3.`),
wk('Great scientists','They asked: why?','telescope',null,`
Mary Anning = found big fossils by the sea
Isaac Newton = asked why an apple falls down
Tim Peake = a British man who went to space
Jane Goodall = watched chimps for many years
Charles Macintosh = made cloth that kept rain out`,`
What is a fossil?|A living thing turned to stone|A kind of fish|A new shell|It is millions of years old.
What did Charles Macintosh help to make?|Raincoats|Trains|Pens|Some people still call a raincoat a mac.
Why do things fall down?|Gravity pulls them|The wind|They are tired|Gravity pulls to the ground.
Where did Tim Peake live for six months?|A space station|A boat|The Moon|It goes round the Earth.
What did Jane Goodall see chimps do?|Use tools|Read books|Drive cars|They used sticks to get insects.`),
wk('Our year outside','Watch one tree for a whole year.','calendar',`
happens in winter|snow, very short days, a hedgehog asleep|It is cold.
happens in summer|ripe strawberries, long light evenings, very hot days|It is hot.
happens in spring|newborn lambs, blossom on trees, frogspawn|New life begins.`,`
year = four seasons and twelve months
season = one of four parts of the year
change = become different`,`
In which order?|Spring, summer, autumn, winter|Winter, summer, spring, autumn|Summer, spring, winter, autumn|Then it starts again.
In which season do leaves fall?|Autumn|Spring|Summer|Many trees drop their leaves.
In which season are nights longest?|Winter|Summer|Spring|It gets dark very early.`),
back('The whole year look back',1,38,'trophy','This is everything you learned in Year 1. Well done for getting here!')
];
}
