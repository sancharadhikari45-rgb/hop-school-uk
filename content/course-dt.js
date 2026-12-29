/* DESIGN AND TECHNOLOGY, A WHOLE SCHOOL YEAR. 39 weeks for Year 2 and 39 for Year 3, one lesson a week.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:w2,back:b2}=KIT.weeks('dt',2), {wk:w3,back:b3}=KIT.weeks('dt',3);

COURSE[2].dt=[
/* ---- autumn term ---- */
w2('Design, make, evaluate','Think of an idea, make it, then ask: does it work?','hammer',`
is part of designing|drawing an idea, choosing who it is for, listing what you need|You do it before you make.
is part of making|cutting, joining, painting|You use tools and materials.
is part of evaluating|testing it, saying what works, thinking how to improve it|You do it at the end.`,`
design = plan how something will look and work
evaluate = say what works and what could be better
product = something that is made for people to use
user = the person who will use it`,`
What comes first?|Design|Make|Evaluate|Plan before you cut.
Who is a baby’s cup made for?|A baby|A teacher|A cat|Think about the user.
What makes a product good?|It does its job|It is heavy|It is hard to find|Ask what it is for.`,'Plan it and make it'),
w2('Who is it for? What is it for?','A good design fits the user and the job.','backpack',`
is made for a baby|a bib, a cot, a high chair, a rattle|It is safe and helps with baby needs.
is made for a grown-up at work|a hard hat, a briefcase, a tool belt|It helps with a job.`,`
purpose = what something is for
function = the job a thing does
safe = will not hurt you
comfortable = feels good to use`,`
What is the purpose of an umbrella?|To keep you dry|To keep you warm|To tell the time|Rain runs off it.
Why does a mug have a handle?|So you do not burn your hand|To look tall|To hang cats|The handle stays cool.
Why are baby spoons soft and small?|To suit a tiny mouth|To save money|To dig with|Designers think of the user.
What would you add to a bag for walking in the dark?|A shiny strip|A bell for lunch|A window|Drivers can see it.`,'Plan it and make it'),
w2('Drawing your design','Label the parts and the materials.','triangular-ruler',`
belongs on a design drawing|labels, sizes, names of materials, arrows|It tells others how to make it.
does not belong on a design drawing|your lunch menu, a joke, a map of France|It does not help you make the product.`,`
label = a word that names a part
model = a small copy of something
template = a shape you draw round
materials = what you make things from`,`
Why draw more than one idea?|To choose the best|To use up paper|To be slow|Your third idea may be the best one.
Why use a template?|To make pieces the same|To make a mess|To paint with|Draw round it each time.
What is a mock-up?|A quick model to test an idea|A rude joke|A kind of glue|It is often made from paper.`,'Plan it and make it'),
w2('Tools and safety','Use the right tool in a safe way.','scissors',`
is used to cut|scissors, a saw, a hole punch|It takes a piece away.
is used to join|glue, sticky tape, a stapler, a needle and thread|It holds pieces together.
is used to measure|a ruler, a tape measure|It has numbers on it.`,`
measure = find out how long something is
join = put together
goggles = glasses that keep your eyes safe
grip = hold firmly`,`
How do you carry scissors?|Closed, holding the blades|Open|Over your head|Then nobody can be hurt.
How do you pass scissors to a friend?|Handle first|Blade first|Throw them|You hold the closed blades.
What should you do with long hair near tools?|Tie it back|Let it hang|Wet it|It could get caught.`),
w2('Joining things','Choose the right way to join.','sewing-needle',`
is a join you can take apart|a paper clip, a button, a zip, string in a bow|You can open it again.
is a join that stays|strong glue, a nail, a staple|It is hard to undo.`,`
join = where two pieces meet
tab = a flap you fold and glue
split pin = a metal pin that lets parts turn
slot = a cut that another piece slides into`,`
You want a paper arm to swing. What do you use?|A split pin|Glue|A nail|It lets the arm turn.
Why hold glue for a while?|It needs time to dry|It is cold|It runs away|If you let go too soon, it slips.
How do you glue a tube to a base?|Cut tabs, fold them out and stick|Balance it|Blow on it|Tabs give a flat part to glue.`),
w2('Strong structures','A structure must stand up and hold a load.','brick',`
makes a tower steady|a wide base, a heavy bottom, straight sides|It will not fall easily.
makes a tower wobble|a tiny base, a heavy top, leaning to one side|It falls over easily.`,`
structure = something built from parts
stable = does not fall over easily
base = the bottom part
load = the weight something holds`,`
Which one is most stable?|A pyramid|A pencil on its end|A ball on a stick|Wide at the bottom, narrow at the top.
Your tower falls. What do you try?|A wider base|A taller top|Less at the bottom|Put more weight low down.
How are bricks placed in a wall?|So that the joins do not line up|In single stacks|On their ends|Overlapping makes the wall strong.`,'Strong structures'),
w2('Making paper strong','Fold it, roll it or make layers.','newspaper',`
makes paper stronger|folding it into a zigzag, rolling it into a tube, gluing layers together|Its shape or thickness holds more weight.
makes paper weaker|making it wet, cutting many holes, tearing it|It rips easily.`,`
layer = one sheet on top of another
corrugated = with a wavy layer inside
cylinder = the shape of a tube
strong = hard to break`,`
What is inside cardboard box walls?|A zigzag layer|Wood|Water|The wavy paper makes it stiff.
Which holds a book better?|Paper rolled in tubes|One flat sheet|A wet sheet|Tubes stand up and share the weight.
Which shape is strongest in a frame?|A triangle|A square|A long line|It cannot be pushed out of shape.`,'Strong structures'),
w2('Bridges','A bridge must hold weight across a gap.','bridge-at-night',`
is a kind of bridge|an arch bridge, a beam bridge, a suspension bridge|It gets people over a gap.
is a part of a bridge|a cable, a pillar, a deck|It helps the bridge to stand.`,`
beam = a long strong piece laid across
arch = a curved shape that holds weight
pillar = a post that holds something up
suspension bridge = a bridge that hangs from cables`,`
How do you test a paper bridge?|Add coins until it bends|Paint it|Fold it up|Count how many it holds.
What helps a long bridge?|Pillars in the middle|A new colour|A bell|They hold up the deck.
Which bridge in London can open?|Tower Bridge|London Bridge|Westminster Bridge|It lifts to let tall ships through.`,'Strong structures'),
w2('Build a chair for a bear','Think about size, strength and comfort.','teddy-bear',`
is a good idea for the bear’s chair|four legs the same length, a back to lean on, a wide seat|He can sit safely.
is a bad idea for the bear’s chair|one thin leg, a seat too small, legs of different lengths|It would tip or break.`,`
test = try it to see if it works
improve = make better
height = how tall something is
width = how wide something is`,`
What must you measure first?|The bear|The room|The door|The chair must fit him.
The chair wobbles. Why?|One leg is shorter|It is blue|It is new|Make all legs the same.
What can you add between legs?|A bar to make them stiff|A window|A wheel|It stops them from spreading.
How do you know it works?|The bear can sit without it breaking|It looks nice|It is finished|Test it.`,'Strong structures'),
w2('Levers','A lever turns on a point called a pivot.','balance-scale',`
is a lever|a see-saw, a pair of scissors, a door handle, a bottle opener|It turns on a pivot to move something.
is not a lever|a plate, a carpet, a box of tissues|No part of it turns on a pivot.`,`
lever = a bar that turns on a point
pivot = the point a lever turns on
push = move something away from you
pull = move something towards you`,`
What is the pivot of a see-saw?|The middle point|The seat|The end|It turns there.
You push one end of a see-saw down. The other end goes...|up|down|nowhere|It turns on the pivot.
What do you use for a pivot in card?|A split pin|A sticker|A stamp|The card can turn round it.`,'Wheels, levers and sliders'),
w2('Sliders and moving pictures','A slider moves in a straight line.','open-book',`
moves like a slider|a drawer, a zip, a sliding door, a curtain|It goes along in a line.
moves in a circle|a wheel, a windmill sail, a clock hand|It goes round.`,`
slider = a strip that moves in a straight line
slot = a cut that a slider moves in
mechanism = parts that make something move
flap = a piece that lifts up`,`
How would you make a fish swim across a card?|With a slider|With a split pin|With a nail|Swimming across is a straight line.
How would you make a crocodile’s mouth open?|With a lever|With a wheel|With a slot only|The jaw turns on a pivot.
Your slider sticks. What do you do?|Make the slot a little wider|Add glue|Pull hard|It needs room to move.`,'Wheels, levers and sliders'),
w2('Make a moving card','Plan the picture, then the moving part.','envelope',`
is a step in making the card|cut a slot, fold the card, tape the slider, draw the picture|It is part of the job.
is not a step in making the card|boil the kettle, water the plants, ring a friend|It does not help to make it.`,`
fold = bend one part over another
hidden = where you cannot see it
guide = a strip that keeps a slider straight
greeting = kind words on a card`,`
Which do you do first?|Try it on scrap paper|Colour it all in|Write the inside|Test the moving part first.
Why put tape guides on the back?|To keep the slider straight|To make it shiny|To hide a mistake|It stops the strip from falling out.
How do you know which way to pull?|Add an arrow|Shake it|Guess|A sign helps the user.`,'Wheels, levers and sliders'),
w2('Winter gifts','Make something useful for a person you know.','wrapped-gift',`
is a good gift to make for a person who reads|a bookmark, a cover for a book, a bookend|It suits the user.
is a good gift to make for a person who cooks|a pot holder, a recipe card, a jar of herbs|It suits the user.`,`
gift = something you give to a person
decorate = make something look nice
wrap = cover with paper
finish = the last touches that make it neat`,`
What should you think of first?|What the person likes|What you want|What is quickest|The gift is for them.
How do you find out how much paper a box needs?|Wrap it round to check|Weigh it|Guess|Measure before you cut.
What makes work look neat?|Cutting on the line|Rushing|Lots of glue on top|Take your time at the end.`),
b2('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
w2('Wheels and axles','A wheel turns with an axle or round it.','wheel',`
has wheels|a pram, a skateboard, a wheelbarrow, a suitcase you can pull|It rolls.
has no wheels|a sledge, a rowing boat, a pair of skis|It slides or floats.`,`
wheel = a round part that turns
axle = the rod that joins two wheels
chassis = the frame that holds the wheels
roll = move by turning over and over`,`
Why are wheels round?|They roll smoothly|They look nice|They are cheap|A square one would bump.
How many axles does a car have?|2|4|1|One at the front and one at the back.
What can you use for an axle?|A wooden stick|A sponge|A leaf|It must be straight and strong.`,'Wheels, levers and sliders'),
w2('Make a vehicle','Body, chassis, axles, wheels.','racing-car',`
can be used for wheels|bottle tops, card circles, cotton reels|It is round.
can be used for the body|a shoe box, a juice carton, a tube|It can hold something.`,`
vehicle = something that carries people or things
axle holder = a tube the axle turns in
straight = with no bends
test ramp = a slope for trying cars`,`
The car goes in a curve. Why?|The axles are not straight|It is red|It is new|Line up the axles.
The wheels do not turn. What is wrong?|The axle is stuck|The body is long|The floor is flat|It needs a loose holder.
Where must the hole in a wheel be?|Right in the middle|At the edge|Anywhere|If it is off centre, the car wobbles.
How do you make a fair test of two cars?|Use the same ramp|Push one harder|Use two ramps|Only the car should change.`,'Wheels, levers and sliders'),
w2('Winding up','Turn a handle to lift a load.','gear',`
winds something up|a fishing reel, a crane, a well with a bucket, a cotton reel|It turns to pull a string or rope.
does not wind anything|a spoon, a brick, a cushion|It has no turning part.`,`
winding mechanism = parts that turn to pull something
handle = the part you hold and turn
crane = a machine that lifts heavy things
load = the weight something holds`,`
You turn the handle and the string gets...|shorter|longer|hotter|It wraps round the reel.
What is a toy like Incy Wincy Spider’s web made to do?|Wind the spider up and down|Spin round|Cut paper|A string goes round a stick.
What stops a load from falling back?|A lock on the handle|A song|A bell|It holds the handle still.`,'Wheels, levers and sliders'),
w2('Playgrounds','Swings, slides and climbing frames are structures.','ferris-wheel',`
is found in a playground|a swing, a slide, a climbing frame, a roundabout|Children play on it.
is needed to make a playground safe|a soft floor, smooth edges, strong bolts|It stops people from getting hurt.`,`
frame = the hard shape that holds something up
rubber = a soft bendy material
bolt = a strong metal pin with a nut
designer = a person who plans how things look and work`,`
Why is the floor of a playground soft?|To make falls safer|To look like grass|To be warm|Rubber or bark takes the bump.
What shapes make a strong climbing frame?|Triangles|Circles only|Long thin lines|A triangle does not bend.
How could a child in a wheelchair play?|On a swing or roundabout made for all|They cannot|Only by watching|Good design is for everyone.`,'Strong structures'),
w2('Cloth and fabric','Some fabric is warm, some is thin, some is stretchy.','thread',`
is a warm fabric|wool, fleece, thick felt|It holds in air.
is a thin cool fabric|cotton, linen, silk|Air passes through it.`,`
fabric = cloth
felt = cloth that does not fray
fray = when threads come loose at the edge
stretchy = gets longer when you pull it`,`
Why is felt good for a first sewing job?|It does not fray|It is see-through|It is wet|The edges stay neat.
What fabric would you pick for a swimsuit?|One that stretches and dries fast|Thick wool|Paper|Think what it must do.
What is denim used for?|Jeans|Towels|Curtains for a bath|It is strong.`),
w2('Sewing','In, out, in, out: running stitch.','sewing-needle',`
is needed to sew|a needle, thread, fabric, small scissors|You use it to join cloth.
is needed to cook|a pan, a whisk, an oven glove|You use it in the kitchen.`,`
needle = a thin sharp tool with a hole for thread
eye = the hole in a needle
running stitch = a line of stitches that go in and out
knot = a tie at the end of a thread`,`
Why tie a knot at the end?|So the thread does not pull out|To look nice|To make it longer|It stops at the cloth.
How long should your thread be?|About as long as your arm|As long as the room|As short as a pin|A long thread gets tangled.
Where do you keep a needle when you stop?|In a pin cushion|On the floor|In your mouth|Then nobody sits on it.`),
w2('Make a hand puppet','Two matching pieces, sewn or glued round the edge.','performing-arts',`
is part of making a puppet|draw round your hand, cut two pieces, sew the edge, add eyes|It is a step in the job.
would spoil a puppet|sew up the bottom, cut it too small, cut only one piece|Your hand could not go in.`,`
puppet = a toy you move with your hand
seam = the line where two pieces are sewn
pattern = a paper shape used for cutting cloth
decorate = make something look nice`,`
Why cut bigger than your hand?|You need room for the seam|To use more cloth|To make it heavy|The stitches take up space.
Which edge must you leave open?|The bottom|The top|Both sides|Your hand goes in there.
How do you get two pieces the same?|Pin both together and cut once|Cut with closed eyes|Cut one next week|Or use the same pattern twice.`,'Plan it and make it'),
w2('Make a bag that lasts','Fold, sew, add handles, then test it.','shopping-bags',`
makes a bag strong|two rows of stitches, thick cotton, wide handles|It can carry more weight.
makes a bag weak|big gaps in the stitches, thin paper, one glued handle|It may rip.`,`
handle = the part you hold
hem = a folded edge that is sewn
strap = a long strip that goes over your shoulder
pocket = a small bag sewn on`,`
A handle comes off when you test it. What do you do?|Sew it on more firmly|Use the bag upside down|Hide the hole|Tests show you what to fix.
How do you test a bag?|Put in more and more books|Look at it|Fold it|See how much it can hold.
Why use a cloth bag again and again?|It saves plastic|It gets bigger|It is magic|Less waste is better for the world.`,'Plan it and make it'),
w2('Where food comes from: plants','Fruit, vegetables, grains and nuts come from plants.','carrot',`
grows under the ground|a potato, a carrot, an onion, a radish|You dig it up.
grows on a tree|an apple, a pear, a plum, a cherry|You pick it.
grows on a low plant|a strawberry, a lettuce, a pumpkin|It is near the soil.`,`
harvest = gather food when it is ripe
ripe = ready to eat
orchard = a field of fruit trees
grain = small hard seeds such as wheat`,`
What is bread made from?|Flour from wheat|Milk|Potatoes from trees|Wheat grains are ground into flour.
What are chips made from?|Potatoes|Bread|Apples|They are cut into sticks and cooked.
Where do peas grow?|In pods|Under the soil|On trees|Open the pod to find them.`,'Food and where it comes from'),
w2('Where food comes from: animals','Milk, eggs, meat, fish and honey.','hatching-chick',`
is made from milk|cheese, butter, yoghurt, cream|It comes from cows, goats or sheep.
comes straight from a bird|an egg, chicken meat, turkey meat|Farmers keep these birds.
comes from the sea|cod, prawns, tuna|People catch it from boats.`,`
dairy = foods made from milk
free range = hens that can walk outside
vegetarian = a person who does not eat meat or fish
vegan = a person who eats nothing from animals`,`
What makes honey?|Bees|Wasps|Birds|They use nectar from flowers.
Which animal gives us wool and meat?|A sheep|A bee|A hen|Sheep are kept for both.
Which one can a vegan eat?|Beans on toast|A boiled egg|Cheese|Beans and bread come from plants.`,'Food and where it comes from'),
w2('A balanced plate','Lots of fruit and vegetables, some starchy food, some protein.','green-salad',`
should fill a large part of your plate|vegetables, fruit, brown rice, wholemeal bread|These keep you well and full.
is best just now and then|sweets, crisps, fizzy drinks, doughnuts|They have a lot of sugar, fat or salt.`,`
balanced diet = the right mix of foods
portion = one helping
starchy food = bread, rice, pasta or potatoes
protein = food that helps you grow`,`
How many portions of fruit and vegetables a day?|At least 5|1|None|Try many colours.
Which lunch is the best mix?|A chicken wrap, carrots and an apple|Crisps and cake|Only bread|It has something from each group.
What is the best drink with lunch?|Water or milk|Cola|A milkshake with sweets|They have no added sugar.`,'Food and where it comes from'),
b2('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
w2('Clean kitchen','Wash your hands, tie back your hair, wear an apron.','soap',`
is a good kitchen habit|washing hands, wiping the table, washing fruit, wearing an apron|It keeps food clean.
is a bad kitchen habit|licking the spoon and putting it back, coughing on food, dropping food and using it|It spreads germs.`,`
hygiene = keeping things clean
germs = tiny living things that can make you ill
apron = something worn to keep clothes clean
use-by date = the last day food is safe`,`
When do you wash your hands?|Before you touch food|After you eat only|Never|Germs move from hands to food.
Where do you keep milk?|In the fridge|On the shelf|In the garden|The cold keeps it fresh.
You drop a strawberry on the floor. What do you do?|Put it in the bin or wash it well|Eat it|Put it back in the bowl|Floors have germs.`),
w2('Kitchen tools','Pick the right tool for the job.','fork-and-knife',`
is used to cut or grate food|a knife, a grater, a peeler|It has a sharp part.
is used to mix food|a whisk, a wooden spoon, a fork|It moves food round.
is used to measure food|scales, a jug with lines, a set of teaspoons|It tells you how much.`,`
grate = rub food on a rough tool to make small bits
peel = take off the skin
whisk = mix fast to add air
slice = cut a thin flat piece`,`
How do you hold food to cut it safely?|Like a bridge or a claw|With a flat hand under the knife|By one finger|Your fingers stay out of the way.
What do you do near a hot oven?|Stay back and ask an adult|Reach in|Play|Use oven gloves with help.
Which tool takes the skin off a carrot?|A peeler|A whisk|A jug|Push it away from you.`),
w2('Make a fruit salad','Wash, peel, cut, mix.','strawberry',`
must be peeled before you eat it|a banana, an orange, a pineapple, a mango|The skin is tough or bitter.
can be eaten with its skin on|a grape, a strawberry, a blueberry, a cherry|Just wash it first.`,`
juicy = full of juice
sour = sharp, like a lemon
recipe = steps for making food
ingredient = one of the foods in a recipe`,`
What stops cut apple from going brown?|Lemon juice|Milk|Sunlight|The juice keeps out the air.
How should grapes be cut for small children?|In quarters, long ways|Not at all|In circles|Whole grapes can make them choke.
Why use many colours of fruit?|They give different vitamins|They weigh less|They are louder|Eat a rainbow.
What do you do first?|Wash the fruit|Mix it|Serve it|Clean, then cut, then mix.`,'Food and where it comes from'),
w2('Make a sandwich or wrap','Think: bread, filling, crunch, sauce.','sandwich',`
is a filling with protein|egg, tuna, hummus, cheese|It helps you grow.
adds crunch|cucumber, lettuce, grated carrot, pepper|It is a crisp vegetable.`,`
filling = what goes inside
wrap = a thin flat bread that you roll
spread = put a thin layer on
wholemeal = made with all of the grain`,`
How do you stop a wrap from falling open?|Fold in the ends and roll it tight|Fill it to the top|Leave it flat|Less filling helps too.
What must you ask before you make food for a friend?|Is there a food that makes you ill?|How tall are you?|What is your pet called?|Some people have an allergy.
What do you put on last?|The top slice|The first slice|The butter underneath|It holds all in.`,'Food and where it comes from'),
w2('Taste test','Use your senses to describe food.','lemon',`
is a word for how food tastes|sweet, sour, salty, bitter|Your tongue tells you.
is a word for how food feels in your mouth|crunchy, smooth, chewy, creamy|Your teeth and tongue feel it.`,`
taste = what your tongue tells you
texture = how something feels
smell = what your nose tells you
favourite = the one you like the most`,`
What does a lemon taste like?|Sour|Salty|Sweet like sugar|It makes you pull a face.
6 children like apple, 9 like melon. Which wins?|Melon|Apple|Both|9 is more than 6.
Why drink water between tastes?|To clean your mouth|To fill up|To cool the room|Then one taste does not hide the next.
Why hide the names of the foods in a test?|So people choose by taste|To be rude|To save paper|It makes the test fair.`),
w2('Boxes and packets','Packaging keeps things safe and tells you what is inside.','package',`
is a job that packaging does|keeps food fresh, stops things breaking, shows what is inside|That is why we use it.
is a word you may see on a packet|best before, open here, keep cold|It gives you facts.`,`
packaging = the box or bag that something comes in
net = a flat shape that folds into a box
recycle = make old things into new things
fragile = easy to break`,`
What is an egg box made to do?|Stop eggs from breaking|Cook eggs|Count hens|Each egg has its own cup.
How many faces does a box have?|6|4|8|Top, bottom and four sides.
Which box is best for the planet?|Card you can recycle|Plastic you throw away|Three boxes in one|Use less and recycle it.`),
w2('Windmills','Wind pushes the sails and they turn.','cloud',`
is needed for a paper windmill|a square of paper, a split pin, a straw|It holds or makes the sails.
is a real use for the wind|making electricity, moving a sailing boat, drying clothes|Moving air can do work.`,`
sail = the part of a windmill that the wind pushes
turbine = a tall machine that makes electricity from wind
grind = crush into powder
turn = go round`,`
What did old windmills do?|Ground grain into flour|Made ice|Flew|The sails turned heavy stones.
The sails do not turn. What do you check?|Is the pin too tight?|Is it blue?|Is it Tuesday?|The sails need to spin freely.
A tall windmill falls over. What do you add?|A heavy wide base|A longer sail|A flag|Weight low down keeps it steady.`,'Strong structures'),
w2('Famous inventions','An inventor sees a problem and thinks of an answer.','light-bulb',null,`
invention = something new that someone makes
inventor = a person who invents
problem = something that needs an answer
idea = a thought about what to do`,`
What problem do cat’s eyes in the road solve?|Seeing the road in the dark|Feeding cats|Slow traffic|Percy Shaw made them in Yorkshire.
What problem does a zip solve?|Closing clothes fast|Staying dry|Finding shoes|It is quicker than many buttons.
Who sold the first vacuum cleaner with no bag in the UK?|James Dyson|Guy Fawkes|Henry VIII|He made more than 5,000 test models first.
What did Alexander Graham Bell invent?|A telephone|A bell|A car|He was born in Edinburgh.
What was Velcro copied from?|Seeds that stick to a dog|Glue|Spider webs|Tiny hooks hold on to loops.
Who invented windscreen wipers for cars?|Mary Anderson|Mary Anning|Mary Seacole|She thought of it on a snowy day in 1903.
What do most inventors do many times?|Try, fail and try again|Give up|Copy|Each mistake teaches them something.`),
w2('Puppet theatre: design it','A stage needs a frame, a curtain and light.','clapper-board',`
is part of a puppet theatre|the frame, the curtain, the stage, the backdrop|You need it to put on a show.
is part of the show itself|the story, the voices, the music|It is what people come to hear and see.`,`
backdrop = the picture behind the actors
curtain = cloth that opens at the start
frame = the part that holds it up
audience = the people who watch`,`
What could make a good frame?|A big cardboard box|A sock|A plate|Cut a window in one side.
How can the curtain open?|Slide it along a stick|Glue it shut|Tear it|A slider moves in a straight line.
The box tips over. What do you do?|Put something heavy in the bottom|Add height|Take off the back|Make the base heavy.`,'Plan it and make it'),
w2('Puppet theatre: make and test','Follow your plan, then try it with a friend.','hammer-and-wrench',`
is a good test for the theatre|can the audience see, does the curtain slide, does it stand up|It checks if it works.
is not a useful test|what day is it, is my friend tall, do I like cake|It tells you nothing about the theatre.`,`
check = look to see if it is right
adjust = make a small change
neat = tidy and done with care
improve = make better`,`
The curtain jams. What do you do first?|Look for where it sticks|Pull hard|Throw it away|Find the problem, then fix it.
What do you do if you have no strong tape?|Think of another way to join|Stop for good|Cry|Staples or glue could work.
What can you say about a friend’s work?|One thing you like and one idea|It is bad|Nothing|Be kind and helpful.`,'Plan it and make it'),
w2('Better for the planet','Can it be reused, mended or recycled?','recycling-symbol',`
is a good way to use an old thing again|a jar for pencils, a tyre as a swing, a shirt cut into dusters|It gets a new life.
is a waste|using a cup once, throwing away a toy with one loose screw, leaving the light on|It could be avoided.`,`
reuse = use again
repair = mend something broken
recycle = make old things into new things
waste = things thrown away`,`
A toy has a loose wheel. What is best?|Mend it|Bin it|Buy ten more|A small fix saves it.
Which bag can be used the most times?|A cloth bag|A thin plastic bag|A paper bag|It is strong and can be washed.
What can old plastic bottles become?|Fleece jackets|Trees|Milk|They are melted into threads.`),
w2('My best product','Say what you made, who it is for and how well it works.','trophy',`
tells people about your product|its name, who it is for, how it works, what it is made from|They can understand your design.
does not tell people about your product|your bedtime, the weather, your cat’s age|It has nothing to do with it.`,`
present = show and tell
proud = pleased with what you did
advert = something that makes people want to buy
name = what you call your product`,`
What is the best test of a product?|The user tries it|You look at it|You hide it|The user finds what works.
You would change one thing. Is that bad?|No, all designers improve things|Yes|Only if it is big|It shows you can evaluate.
What did you do in what order?|Design, make, evaluate|Make, sleep, design|Evaluate, make, eat|Think, do, check.`,'Plan it and make it'),
b2('The whole year look back',1,38,'trophy','This is everything you learned in Year 2. Well done for getting here!')
];
COURSE[2].dt.days=1;

COURSE[3].dt=[
/* ---- autumn term ---- */
w3('The design brief','A brief says what to make, for whom and why.','clipboard',`
belongs in a design brief|who will use it, what it must do, how much it can cost|The designer must know this.
is decided later in the design|the exact shade of blue, the name of the glue, where to cut|It comes after the brief.`,`
design brief = a short note that says what to make and why
design criteria = a list of what the product must do
target user = the person it is made for
research = finding out before you start`,`
Which is a good design criterion?|It must hold 1 kg|It must be nice|It must be good|You can test it.
How can you find out what users want?|Ask them in a survey|Guess|Copy the first one you see|Good research saves mistakes.
A lunch bag must be...|easy to clean|made of glass|too big to lift|Think about its job.`),
w3('Looking at products','Take things apart, on paper or for real, to see how they work.','magnifying-glass-tilted-left',`
is a good question about a product|who is it for, how was it joined, what is it made from|It helps you learn from it.
tells you nothing about a product|what is my name, is it raining, how old is the shop|It is not about the product.`,`
analyse = look closely to find out how something works
function = the job a thing does
aesthetics = how something looks
durable = lasts a long time`,`
Two torches: one shines far, one is easy to hold. Which is best?|It depends on the user|The red one|The big one|A cave guide and a small child need different things.
Why look at things that already exist?|To get ideas and see what works|To copy them|To break them|Designers learn from each other.
What does aesthetics mean?|How it looks|How it sounds|How much it costs|A thing can work well and look good.`),
w3('Drawing like a designer','Annotated sketches, cross-sections and exploded diagrams.','triangular-ruler',null,`
annotated sketch = a drawing with notes
cross-section = a drawing that shows the inside as if cut in half
exploded diagram = a drawing with the parts pulled apart
prototype = a first model to test an idea
scale drawing = a drawing where sizes match a rule`,`
Which drawing shows the layers in a sandwich?|A cross-section|A plan from above|A portrait|It shows the inside.
Which drawing helps you put a kit together?|An exploded diagram|A cross-section|A map|You see each part and where it goes.
1 cm on the drawing is 10 cm in real life. A line is 4 cm. How long is it really?|40 cm|14 cm|4 cm|4 × 10 = 40
What can a computer drawing do easily?|Change size and colour|Smell nice|Hold water|This is called computer-aided design.
Why make a prototype in card?|It is cheap and quick to change|It lasts for ever|It is the final one|Find the problems early.`),
w3('Measuring and marking','Measure twice, cut once.','straight-ruler',null,`
millimetre = one tenth of a centimetre
mark out = draw where to cut
right angle = a square corner
accurate = exactly right`,`
How many millimetres are in 1 cm?|10|100|1|Look at the small lines on a ruler.
How many millimetres are in 7 cm?|70|7|700|7 × 10 = 70
Where do you start to measure on a ruler?|At 0|At 1|At the end|Some rulers have a gap before 0.
You cut one strip 12 cm and need 4. How much in total?|48 cm|16 cm|3 cm|12 × 4 = 48
What tool helps you check a square corner?|A set square|A compass that shows north|A spoon|It has a right angle.
Why measure twice?|To find mistakes before you cut|It is a rule in law|To take longer|You cannot un-cut wood.
A piece is 95 mm but must be 90 mm. How much do you trim?|5 mm|15 mm|185 mm|95 − 90 = 5`),
w3('Shell structures','A shell is a hollow shape such as a box or an egg.','package',`
is a shell structure|a cereal box, an egg shell, a drinks can, a bike helmet|It is thin, hollow and strong.
is a frame structure|a tent, a climbing frame, a goal, a pylon|It is made from rods or bars.`,`
shell structure = a hollow shape that is strong on the outside
frame structure = a shape made from joined bars
net = a flat shape that folds up into a box
tab = a flap for glue`,`
How many faces does a cuboid net have?|6|4|8|One for each side of the box.
Why add tabs to a net?|To glue the box together|To carry it|To write on|They give the glue a place.
Where are dotted lines on a net?|Where you fold|Where you cut|Where you paint|Solid lines are for cutting.
How can you make a card box stiffer?|Add ribs or layers|Make holes|Make it wet|More layers bend less.`),
w3('Packaging with a purpose','Protect, inform, attract.','shopping-bags',`
must be on food packaging|the ingredients, the use-by date, the weight|The law says that people must be told.
is there to make people buy|a cartoon, a bright colour, the word new|It catches the eye.`,`
ingredient = one of the foods inside
allergy = when a food makes someone ill
logo = a small picture that stands for a company
attract = make people want to look`,`
Why are nuts written in bold on labels?|Some people are allergic|They taste best|To sell more|It keeps people safe.
What shape packs together with no gaps?|A cuboid|A ball|A cone|Think of boxes on a shelf.
Why have a window in a cake box?|To see what is inside|To let the cake breathe|To save money|People like to look first.
Which would protect a glass ornament best?|A box with soft paper inside|A paper bag|A thin envelope|It takes the knocks.`),
w3('Castles as structures','Towers, walls and gates had to be strong.','castle',`
made a castle stronger|thick walls, round towers, buttresses|It was hard to knock down.
made a castle weaker|a tunnel under the wall, rotten wood, a crack in the stone|Attackers looked for this.`,`
buttress = a support that leans on a wall
foundation = the strong part under the ground
load = the weight a structure holds
stable = does not fall over easily`,`
Why were round towers better than square ones?|They had no corners to break|They were prettier|They were cheaper|Rocks bounced off.
What do you do so a model tower stands?|Glue it to a wide base|Make it thinner|Lean it|The base stops it tipping.
What can you use for a drawbridge?|Card and string|Water|Salt|A string winds it up.
What makes card walls stand up at the corner?|Folding or tabs|A stamp|Paint|A folded sheet stands. A flat one falls.`),
w3('Sewing: stitches','Choose a stitch for strength or for looks.','sewing-needle',`
is a strong stitch for a seam|back stitch, over stitch|It leaves few gaps.
is mostly for decoration|cross stitch, chain stitch, French knots|It makes the cloth look good.`,`
seam = a line of stitches that joins cloth
hem = a folded edge that is sewn
thread = thin string for sewing
seam allowance = the extra cloth at the edge for the seam`,`
Which stitch goes over the edge of the cloth?|Over stitch|Running stitch|Cross stitch|It stops the edge from fraying.
Why sew inside out?|The stitches are hidden|It is faster|It is warmer|Then you turn it the right way.
Your stitches are too far apart. What happens?|Things fall through|It is stronger|It shrinks|Small stitches hold better.
What do you do if the thread tangles?|Stop and pull it gently loose|Pull hard|Cut the cloth|Use a shorter thread next time.`),
w3('Make a cushion or bag','Plan, pattern, cut, pin, sew, turn, fill.','shopping-bags',`
is a way to fasten a bag|a button, a zip, press studs, a drawstring|It keeps things in.
is a way to decorate a bag|appliqué, embroidery, fabric paint|It makes it look good.`,`
pattern = a paper shape used to cut cloth
appliqué = cloth shapes sewn on top of other cloth
fastening = something that closes a bag or coat
stuffing = soft filling`,`
Which comes first?|Pin the paper pattern on the cloth|Stuff it|Sew on the button|Pattern, cut, sew, turn, stuff.
What do you leave in the seam of a cushion?|A gap for the stuffing|A pin|A coin|Sew it up at the end.
Your bag must hold a heavy book. What do you choose?|Strong cotton and back stitch|Thin silk and running stitch|Paper and glue|Match the material to the job.`),
w3('Pneumatics: moving with air','Push air in one place and something moves in another.','balloon',`
uses air to work|a bicycle pump, a bouncy castle, bus doors that hiss, a balloon|Air pushes it.
does not use air to work|a zip, a door key, a see-saw|It works in another way.`,`
pneumatic = worked by air
syringe = a tube with a plunger that pushes air
plunger = the part you push
tube = a pipe that carries air or water
airtight = lets no air out`,`
Two syringes are joined by a tube. You push one in. What does the other do?|Moves out|Moves in|Nothing|The air has to go somewhere.
It does not move. What may be wrong?|Air is leaking out|It is too quiet|It is green|Check the joins.
What is air pressed into a small space called?|Compressed air|Fresh air|Hot air|It pushes back.`),
w3('Make a moving monster','Use air to open its mouth or raise its eyes.','t-rex',`
could move with air|a mouth that opens, eyes that pop up, hair that rises|A balloon or syringe can push it.
is only for show|painted scales, googly eyes that are glued, a card tongue|It does not move.`,`
mechanism = parts that make something move
hinge = a join that lets a lid open
hidden = where you cannot see it
control = make a machine do what you want`,`
Where should the balloon go to lift a lid?|Under the lid|On top|Outside the box|It pushes up as it fills.
Why hide the tube?|It makes the monster more of a surprise|Air is shy|It works faster|Good design looks neat.
Who is the user of a toy monster?|A child|A plumber|A pilot|So it must have no sharp parts.
The lid opens too little. What can you try?|A bigger balloon or more air|Less air|Heavier lid|More push gives more movement.`),
w3('Seasonal food','Some food is ready in spring, some in autumn.','pie',`
is ready in the UK in summer|strawberries, tomatoes, courgettes, raspberries|It needs the warm months.
is ready in the UK in autumn or winter|parsnips, leeks, sprouts, pumpkins|It grows ripe as it gets colder.`,`
seasonal = ready at one time of the year
local = from near where you live
food miles = how far food has travelled
import = bring in from another country`,`
Why buy food that is in season?|It is fresh and travels less|It is always blue|It is older|It often costs less too.
Strawberries in December come from...|a warm country or a heated greenhouse|a snowy field|the sea|It is too cold for them outside.
Which has the most food miles in the UK?|A mango|A potato from Norfolk|Milk from Devon|Mangoes grow in hot countries.
When are apples picked in the UK?|Autumn|Spring|Mid winter|Many are ripe in September and October.`),
w3('Make a soup or a tart','Wash, chop, cook, season, taste.','pot-of-food',`
is a way to cook food|boil, bake, fry, steam|It uses heat.
is a way to prepare food|chop, grate, peel, mix|You do it before you cook.`,`
savoury = not sweet
season = add salt, pepper or herbs
simmer = cook gently, just below boiling
dice = cut into small cubes`,`
Which grip keeps your fingers safe?|The claw grip|A flat hand|One finger on top of the blade|Curl your finger tips in.
You double a recipe with 3 carrots. How many carrots?|6|5|9|3 × 2 = 6
Why use a separate board for raw meat?|To stop germs from spreading|To save time|It looks nice|Raw meat can carry germs.
What makes a soup thicker?|Potato or lentils|More water|Ice|They break down and thicken it.`),
b3('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
w3('Levers and linkages','A linkage joins levers so that one push moves many parts.','gear',`
is a lever you can find at home|scissors, tongs, a tin opener, a light switch|It turns on a pivot.
is a part of a lever system|the pivot, the load, the effort|You need all of them.`,`
lever = a bar that turns on a pivot
linkage = levers joined together
fixed pivot = a pivot that is held to the back
loose pivot = a pivot that joins parts but can move
effort = the push or pull you put in`,`
You push down on one end of a lever. The other end...|goes up|goes down|stays still|The pivot is between them.
Where should you push a door to open it most easily?|Far from the hinge|Close to the hinge|In the hinge|A longer lever needs less push.
What do you use for a pivot in card?|A split pin|A glue stick|A ruler|It lets the parts turn.`),
w3('Make a pop-up book','Boxes, V-folds and sliders bring a page to life.','open-book',`
pops up when you open the page|a box fold, a V-fold, a layered scene|It uses the fold of the page.
moves when you pull or turn it|a slider, a wheel in a slot, a lever with a tab|The reader moves it.`,`
V-fold = a shape that stands up when the page opens
gutter = the fold in the middle of a book
tab = a flap you pull or glue
layer = one thing in front of another`,`
The pop-up sticks out of the closed book. What do you do?|Make it shorter|Make it taller|Tear the page|It must fold flat inside.
Where does a V-fold sit?|Across the middle fold|On the cover|At the page edge|The fold makes it stand.
Who are you making it for?|A reader, perhaps a small child|A robot|A builder|Choose big, strong tabs.
What must you do before the final book?|Test each mechanism on scrap|Glue all the pages|Write the end|Fix problems early.`),
w3('Gears','Gears are wheels with teeth. They turn each other.','gear',`
has gears|a bicycle, a clock, a hand whisk, a wind-up toy|Wheels with teeth turn each other.
has no gears|a ladder, a cup, a football|It has no turning teeth.`,`
gear = a wheel with teeth
teeth = the bumps on a gear
mesh = fit together, as gear teeth do
driver = the gear that you turn first`,`
Two gears touch. One turns clockwise. The other turns...|the other way|the same way|not at all|The teeth push it round.
Three gears in a line. The first turns clockwise. The third turns...|clockwise|the other way|not at all|Each one swaps the way.
A big gear turns a small gear. The small one turns...|faster|slower|at the same speed|It has fewer teeth to go round.
A gear with 40 teeth turns one with 10 teeth. One big turn makes how many small turns?|4|10|30|40 ÷ 10 = 4`),
w3('Pulleys','A pulley is a wheel with a rope that helps you lift.','kite',`
uses a pulley|a flag pole, a crane, a window blind, a lift|A rope runs over a wheel.
does not use a pulley|a spoon, a slide, a pillow|There is no rope on a wheel.`,`
pulley = a wheel with a groove for a rope
groove = a long cut that holds the rope
hoist = lift something up with a rope
load = the weight you lift`,`
With one pulley at the top, you pull down and the load goes...|up|down|sideways|Pulling down is easier than lifting up.
What happens if you add more pulleys?|Lifting feels easier|It gets heavier|The rope breaks at once|But you must pull more rope.
What did builders of old castles use?|Ropes, pulleys and ramps|Lorries|Drones|People walked in big wheels to lift stones.`),
w3('Cams','A cam turns round and makes something go up and down.','ferris-wheel',null,`
cam = a shape on an axle that pushes something up
follower = the part that rides on the cam
axle = the rod that turns
automaton = a toy that moves by itself when you turn a handle
rotary = going round`,`
What kind of movement does a cam start with?|Round and round|Up and down|Side to side|The handle turns the axle.
What kind of movement does the follower make?|Up and down|Round and round|None|It rides on the edge of the cam.
What happens with a perfectly round cam with a central hole?|The follower stays still|It jumps|It spins off|There is no high part to lift it.
Which cam gives a sudden drop?|A snail cam|A round cam|An egg cam|It climbs slowly, then falls off the edge.
Where should the hole be in a round cam to make it work?|Away from the centre|In the exact centre|Outside|Then one side is higher.
What could you make with a cam?|A bird that bobs|A kite|A soup|Turn the handle and it pecks.
The follower falls off the cam. What do you add?|A tube to guide it|More paint|A new handle|The tube keeps it upright.`),
w3('Simple circuits','A circuit is a loop that electricity can flow round.','battery',`
is part of a circuit|a battery, a bulb, a wire, a switch, a buzzer|Electricity flows through it.
lets electricity through|copper, steel, aluminium foil|It is a conductor.
stops electricity|plastic, wood, rubber|It is an insulator.`,`
circuit = a loop for electricity
battery = stores energy to push electricity
switch = opens and closes a circuit
conductor = lets electricity through
insulator = does not let electricity through`,`
The bulb does not light. What do you check?|Is there a gap in the loop?|Is it Monday?|Is the table clean?|The loop must be closed.
Why are wires covered in plastic?|To keep us safe|To look nice|To make them heavy|Plastic is an insulator.
Is it safe to use wall sockets for projects?|No, never|Yes|Only with wet hands|Mains electricity can kill. Use small batteries.`),
w3('Make a night light','Circuit, switch, case.','light-bulb',`
is good for the shade of a night light|tracing paper, thin white plastic, frosted card|It lets out a soft light.
is bad for the shade of a night light|thick black card, kitchen foil, a brick|No light gets through.`,`
translucent = lets some light through
LED = a small bulb that stays cool
switch = opens and closes a circuit
case = the part that covers and holds the rest`,`
Why use an LED?|It stays cool and uses little power|It is heavy|It is loud|A hot bulb near paper is not safe.
An LED does not light. What can you try?|Turn it the other way round|Shake it|Paint it|It works only one way round.
Who might use a night light?|A child who does not like the dark|A cat|A tree|Then it should be small and calm.
You must be able to change the battery. What do you add?|A door in the case|More glue|A lock|Think about how it will be used.`),
w3('Bridges that work','Beam, arch, truss, suspension.','bridge-at-night',`
is a famous suspension bridge|the Humber Bridge, the Clifton Bridge, the Golden Gate Bridge|The road hangs from cables.
is a very simple bridge|a log over a stream, a plank, stepping stones|People have used these since long ago.`,`
truss = a frame made of triangles
tension = a pulling force
compression = a squashing force
span = how far a bridge reaches`,`
Why do bridges use triangles?|They keep their shape|They are pretty|They are round|A square can lean. A triangle cannot.
What force is in the cable of a hanging bridge?|Tension|Compression|Friction|The cable is pulled tight.
What force is in the stones of an arch?|Compression|Tension|Magnetism|The stones push on each other.
Bridge A holds 24 coins and B holds 60. How many more?|36|84|46|60 − 24 = 36
Who designed the Clifton Suspension Bridge?|Isambard Kingdom Brunel|William Morris|Beatrix Potter|He also built railways and ships.`),
w3('Bread','Flour, water, yeast and salt.','bread',`
is a kind of bread|naan, pitta, baguette, soda bread, chapati|People bake it in many lands.
is a step in making bread|mix, knead, leave to rise, bake|It is part of the method.`,`
yeast = tiny living things that make bread rise
knead = push and fold dough
dough = soft mix of flour and water
prove = leave dough to rise`,`
What gas does yeast make?|Carbon dioxide|Oxygen|Steam only|The bubbles make the bread light.
Why knead dough?|To make it stretchy|To cool it|To dry it|Then it can hold the bubbles.
Where does dough rise best?|In a warm place|In the freezer|In bright snow|Yeast likes to be warm.
Which bread has no yeast?|Chapati|A white loaf|A baguette|It stays flat.
The bread has not risen. Why?|The yeast was old or the water too hot|Too much love|It was round|Very hot water kills yeast.`),
w3('Balanced meals','The Eatwell Guide shows how much of each food group.','green-salad',`
is in the starchy group|potatoes, rice, pasta, oats|It gives you energy.
is in the protein group|beans, fish, eggs, lentils|It helps you grow and mend.
is in the dairy group or a swap for it|milk, cheese, yoghurt, soya drink|It gives you calcium.`,`
Eatwell Guide = a picture of a healthy mix of foods
fibre = helps food move through you
calcium = makes bones and teeth strong
hydrated = having enough water in your body`,`
Which two groups should be the biggest?|Fruit and vegetables, and starchy food|Sweets and oil|Dairy and cake|They fill about two thirds of the guide.
How many drinks should you have a day?|About 6 to 8|1|20|Water is best.
Which swap adds fibre?|White bread for wholemeal|Apple for juice|Peas for sweets|Wholemeal has the whole grain.`),
w3('Allergies and choices','Ask before you serve food.','peanuts',`
is a food that some people are allergic to|peanuts, milk, eggs, fish, wheat|It must be shown on the label.
is a reason to choose certain foods|a faith, a love of animals, a health need|People have the right to choose.`,`
allergy = when the body reacts badly to something
vegetarian = does not eat meat or fish
vegan = eats nothing that comes from animals
halal = food that is allowed for Muslims
kosher = food that is allowed for Jewish people`,`
A friend is vegan. What can you make?|Vegetable soup|Cheese on toast|An omelette|It has no milk, eggs or meat.
A friend has a nut allergy. What do you do?|Read all the labels|Use fewer nuts|Give them a tiny taste|Even a little can be dangerous.
What do you do if someone has a bad reaction?|Call an adult and 999|Wait an hour|Give them cake|It can be serious very fast.`),
b3('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
w3('Choosing materials','Strong, light, cheap, waterproof: what does the job need?','wood',`
is a property of a material|strong, bendy, waterproof, light|It tells you how the material acts.
is a material|steel, oak, cotton, acrylic|Things are made from it.`,`
property = what a material is like
rigid = does not bend
flexible = bends without breaking
composite = made of two or more materials`,`
Which is best for a boat model?|Plastic bottle|Kitchen paper|Sugar cubes|It floats and stays dry.
Which is best for a book bag?|Canvas|Glass|Tissue paper|It is strong and folds.
Why is a bike frame made of aluminium?|It is light and strong|It is soft|It is see-through|You can go faster with less effort.
Why is a frying pan handle made of plastic or wood?|Heat does not pass through it well|It is shiny|It is heavy|Then you do not burn your hand.`),
w3('Wood work','Mark, clamp, saw, sand, join.','wood',`
is a tool for wood|a saw, a bench hook, sandpaper, a hand drill|You use it to cut or smooth wood.
is a tool for cloth|a needle, pinking shears, a thimble|You use it to cut or sew fabric.`,`
clamp = holds work still
sand = rub to make smooth
bench hook = a board that holds wood while you saw
dowel = a round wooden rod`,`
Why clamp the wood?|So it does not move|To warm it|To bend it|Both hands are free and safe.
What do you wear to saw?|Goggles|Sandals|A scarf that hangs|Dust and bits can fly up.
What makes a rough edge smooth?|Sandpaper|Glue|Water|Rub along the grain.
How do you join two strips at a right angle?|Glue a card triangle on the corner|Balance them|Use a paper clip|Triangles make corners strong.`),
w3('Frames and tents','Poles make the frame. Fabric makes the skin.','camping',`
is part of a tent|poles, pegs, guy ropes, a groundsheet|It helps to hold it up or keep you dry.
is a quality of a good tent|light to carry, keeps out rain, quick to put up|Campers want this.`,`
frame = the bars that hold up a structure
guy rope = a rope that holds a tent steady
peg = a pin that goes into the ground
waterproof = keeps water out`,`
Why are guy ropes pulled out to the sides?|To stop the wind from tipping the tent|To trip people|To dry socks|They pull against the wind.
A tent will be carried up a hill. It must be...|light|heavy|made of wood|Think about the user.
Which shape makes a stable simple tent?|A triangle|A ball|A thin tower|It has a wide base.
How could you test the fabric?|Drip water on it|Sing to it|Weigh your shoes|Look for drops coming through.`),
w3('Elastic power','A stretched or twisted elastic band stores energy.','rocket',`
stores energy when you wind or stretch it|an elastic band, a clock spring, a wind-up car|It lets the energy go when you release it.
gets energy from a battery|a torch, a remote control, a toy that beeps|It needs a circuit.`,`
elastic = goes back to its shape after a stretch
spring = a coil that pushes or pulls back
release = let go
propeller = blades that turn and push air or water`,`
You twist the band more times. What does the boat do?|Goes further|Goes less far|Sinks at once|More twists store more energy.
What happens if you twist it too much?|It snaps|It sings|It grows|Every material has a limit.
20 twists go 40 cm. 40 twists may go about...|80 cm|20 cm|41 cm|Twice the twists, about twice as far.
What turns on a rubber band plane?|The propeller|The wings|The tail|It pushes air back and the plane moves forward.`),
w3('Computer control','A program can turn things on and off.','robot',`
is an input for a control system|a push button, a light sensor, a heat sensor|It tells the program what is happening.
is an output for a control system|a motor, a buzzer, an LED|It does something.`,`
control = make a machine do what you want
sensor = notices light, heat or movement
micro:bit = a tiny computer you can code
motor = a part that turns`,`
If it is dark, turn on the lamp. What is the sensor for?|Light|Sound|Heat|It must know when it is dark.
A fan starts at 25°C. It is 22°C. What does the fan do?|Stays off|Starts|Goes backwards|22 is less than 25.
What does a pelican crossing wait for?|A person to press the button|A whistle|The rain|The button is the input.
What is a step counter’s input?|A movement sensor|A lamp|A speaker|It feels each step.`),
w3('Inventors and engineers','They changed how we live.','telescope',null,null,`
Who built the Rocket steam engine?|George and Robert Stephenson|Leonardo da Vinci|James Dyson|It won a contest in 1829.
Who built bridges, tunnels and the ship SS Great Britain?|Isambard Kingdom Brunel|Alexander Fleming|Guy Fawkes|He lived in Victorian times.
Who made a light bulb that was good enough to sell in America?|Thomas Edison|Henry VIII|Isaac Newton|Joseph Swan made one in England too.
Who invented a braking system for lifts?|Elisha Otis|Mary Anning|Walt Disney|It made tall buildings possible.
Who invented the bagless vacuum cleaner with cyclones?|James Dyson|Percy Shaw|Alan Turing|He made 5,127 models.
Who invented cat’s eyes for roads?|Percy Shaw|James Watt|Tim Peake|He came from Halifax.
Who made a better steam engine, and has a unit of power named after him?|James Watt|Lowry|Samuel Pepys|A bulb’s power is given in watts.
Who invented a light, strong fibre used in bulletproof vests?|Stephanie Kwolek|Amy Johnson|Rosa Parks|It is called Kevlar.
Who invented a code of raised dots for blind people?|Louis Braille|Louis Blériot|Morse|He was about 15 at the time.
Who designed the Mini car in 1959?|Alec Issigonis|Henry Ford|William Caxton|It was small outside and roomy inside.
Which chocolate treat came from a mix-up, as the story says?|The chocolate chip cookie|The apple|The potato|Ruth Wakefield made it in America.
What do engineers do?|Use science to solve problems|Drive only trains|Paint portraits|There are many kinds of engineer.
What was the wheel first used for?|Making pots|Cars|Bicycles|The potter’s wheel came before the cart.`),
w3('Design for everyone','Good design works for all kinds of people.','elevator',`
helps many people use a building|a ramp, a lift, wide doors, clear signs|People with prams and wheelchairs can get in too.
makes a building hard to use|steep steps only, tiny signs, heavy doors|Some people are left out.`,`
accessible = easy for all people to use
braille = writing made of raised dots
ergonomic = made to fit the body
inclusive = leaves nobody out`,`
Who does a ramp help?|People with wheelchairs, prams and cases|Only cats|Nobody|One idea helps many.
Why do crossings have bumpy paving?|To tell blind people where to cross|To clean shoes|To slow cars|You can feel it with your feet.
Why are some pens fat with soft grips?|They are easier to hold|They write louder|They are cheaper|They help people with sore hands.
A left-handed child needs which scissors?|Left-handed ones|Any|None|The blades are the other way round.`),
w3('Sustainable design','Make things that last and can be mended.','recycling-symbol',`
is a sustainable choice|using wood from forests that are replanted, making parts you can replace, using less packaging|It is kinder to the Earth.
is not a sustainable choice|a toy that breaks in a day, plastic used once, glued parts that cannot be mended|It makes more waste.`,`
sustainable = can go on without using everything up
upcycle = turn old things into something better
single-use = used once and then thrown away
life cycle = from raw material to rubbish or reuse`,`
What are the six Rs? One of them is...|repair|run|rest|Rethink, refuse, reduce, reuse, repair, recycle.
Old jeans become a bag. What is this?|Upcycling|Littering|Cooking|It has a new and better use.
Which is best of all for the planet?|Use less in the first place|Recycle more|Throw away neatly|Reduce comes before recycle.`),
w3('Money and making','What does it cost to make, and what can you sell it for?','coin',null,`
cost = what you pay to make something
price = what the buyer pays
profit = money left after you pay the costs
budget = the money you can spend`,`
A badge costs 20p to make. You sell it for 50p. What is the profit?|30p|70p|20p|50 − 20 = 30
You make 4 badges at 20p each. What do they cost?|80p|24p|60p|4 × 20 = 80
Your budget is £5. You spend £3.50. What is left?|£1.50|£2.50|£8.50|£5.00 − £3.50 = £1.50
You sell 10 cakes at 40p each. How much money comes in?|£4.00|£0.50|£40|10 × 40p = 400p
It costs £6 to make a cushion and you sell it for £5. What happens?|You lose £1|You gain £1|You gain £11|The cost is more than the price.
How can you lower the cost?|Use less material or a cheaper one|Pay more|Make it bigger|But it must still do its job.
Why do people pay more for some things?|They are better made or look better|They are older than the hills|They weigh more|Quality matters.`),
w3('Enterprise project: plan','Choose a product to sell at a school fair.','light-bulb',`
is a sensible product for a school fair|plant pots, bookmarks, healthy snacks, key rings|It is cheap, safe and quick to make.
is not a sensible product for a school fair|a car, a gold ring, a swimming pool|It costs far too much.`,`
market research = finding out what people would buy
brand = the name and look of a product
target user = the person it is made for
production line = each person does one job in turn`,`
20 people want bookmarks, 8 want badges. What do you make?|Bookmarks|Badges|Neither|More people want them.
Why work in a line?|It is faster to make many|It is more fun to queue|It is louder|Each person gets good at one job.
You need 30 and make 6 each day. How many days?|5|24|36|30 ÷ 6 = 5`),
w3('Enterprise project: make and sell','Check the quality, set the price, smile.','shopping-bags',`
is quality control|checking each one for loose parts, measuring the size, testing one from each batch|It finds faults before the buyer does.
is marketing|making a poster, giving it a good name, showing it at assembly|It tells people about it.`,`
quality control = checking that products are good enough
batch = a group made at the same time
customer = a person who buys
marketing = telling people about a product`,`
One in ten key rings breaks. You have 50. How many break?|5|10|40|50 ÷ 10 = 5
A customer says it is too small. What do you do?|Thank them and note it down|Argue|Hide|It helps the next version.
You sold 25 of 40. How many are left?|15|65|25|40 − 25 = 15
What should you do with the profit?|Decide together, perhaps give it to charity|Lose it|Eat it|Plan it before the fair.`),
w3('Evaluate like a designer','Go back to the criteria. Did it do what it had to?','thinking-face',`
is a strong evaluation|it held 1 kg as planned, two users found the strap too short, the paint came off in water|It uses facts from tests.
is a weak evaluation|it is good, I like it, it is fine|It gives no facts.`,`
criteria = what the product must do
strength = something that works well
weakness = something that could be better
modify = change a little to improve`,`
What do you check your product against?|The design criteria|Your friend’s hat|The weather|That is why you wrote them.
What should come after a weakness?|An idea to fix it|A sigh|A prize|Say how you would modify it.
Who gives the most useful opinion?|The people who will use it|Someone who has not seen it|A fish|They know if it does the job.`),
b3('The whole year look back',1,38,'trophy','This is everything you learned in Year 3. Well done for getting here!')
];
COURSE[3].dt.days=1;
}
