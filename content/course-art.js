/* ART AND DESIGN, A WHOLE SCHOOL YEAR. 39 weeks for Year 2 and 39 for Year 3, one lesson a week.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:w2,back:b2}=KIT.weeks('art',2), {wk:w3,back:b3}=KIT.weeks('art',3);

COURSE[2].art=[
/* ---- autumn term ---- */
w2('What do artists do?','Artists look, try things out and make.','artist-palette',`
is something an artist makes|a painting, a statue, a print, a collage|It is a kind of art.
is something an artist uses|a brush, some clay, a pencil, a sketchbook|It is a tool or a material.`,`
artist = a person who makes art
sketchbook = a book for trying out ideas
gallery = a place where art is shown
sculptor = a person who makes statues`,`
What is a sketchbook for?|Trying ideas|Doing sums|Keeping lunch|It does not need to be neat.
Can art be wrong?|No, there are many ways to make art|Yes, always|Only on paper|Each person has their own ideas.
Where can you see art outdoors?|In a sculpture park|In a cupboard|In a pencil case|Some statues are as tall as a house.`),
w2('Kinds of line','A line can be thick, thin, wavy, zigzag, curly or straight.','pencil',`
is a word for a line|wavy, zigzag, curly, dotted|It tells you how the line moves.
is a word for a colour|purple, crimson, turquoise|It tells you which colour it is.`,`
zigzag = a line that goes up and down in points
curved = a line that bends
dotted = a line made of dots
thick = wide, not thin
horizontal = a line that goes from side to side`,`
Which line looks like the sea?|A wavy line|A straight line|A dotted line|It goes up and down gently.
How do you make a pencil line darker?|Press a bit harder|Blow on it|Draw faster|Press softly for a light line.
Paul Klee said drawing is taking a line for a...|walk|swim|sleep|Let your pencil go where it likes.`),
w2('Looking and drawing','Look at the thing more than you look at the paper.','eyes',`
is a good drawing habit|look closely, draw lightly first, start with big shapes|It helps your drawing look right.
is a poor drawing habit|press hard at once, rush, only look at the paper|It makes changes harder.`,`
observe = look very closely
outline = the line round the edge of a shape
detail = a small part of something
sketch = a quick drawing`,`
What do you draw first?|The big shape|The tiny details|Your name in the middle|Add details last.
A cat’s head is most like which shape?|A circle|A square|A long line|Find simple shapes in what you see.
What helps you see small details?|A magnifying glass|A hat|A ruler|It makes things look bigger.`,'Draw, paint, make'),
w2('Primary colours','Red, yellow and blue.','crayon',`
is a primary colour|red, yellow, blue|You cannot make it by mixing.
is a secondary colour|green, orange, purple|You make it from two primary colours.`,`
primary colours = red, yellow and blue
secondary colours = green, orange and purple
mix = put colours together
palette = a board for mixing paint`,`
Which colours can you not make by mixing paint?|Red, yellow and blue|Green and orange|Purple and pink|They are the first colours.
How many primary colours are there in paint?|3|6|10|Red, yellow, blue.
Which colour is not primary?|Green|Red|Blue|Green is blue and yellow mixed.`,'Colours'),
w2('Mixing secondary colours','Two primary colours make a secondary colour.','rainbow',null,`
orange = red and yellow mixed
green = blue and yellow mixed
purple = red and blue mixed
brown = all three primary colours mixed`,`
Red and yellow make...|orange|green|purple|Think of the Sun going down.
Blue and yellow make...|green|orange|brown|Think of the sea and the Sun making grass.
Red and blue make...|purple|green|orange|Think of blackberries.
You want orange. Which two do you mix?|Red and yellow|Red and blue|Blue and yellow|Add a little red to the yellow.
Your purple is too red. What do you add?|Blue|Yellow|More red|Blue pulls it back.
What should you do between colours?|Wash the brush|Eat|Change the paper|Clean brushes keep colours bright.
Too many colours mixed make...|brown|white|gold|Stop at two for a bright colour.`,'Colours'),
w2('Lighter and darker','Add white to make a tint. Add black to make a shade.','paintbrush',`
makes a colour lighter|adding white, adding more water|It becomes pale.
makes a colour darker|adding black, adding a dark blue|It becomes deep.`,`
tint = a colour with white added
shade = a colour with black added
tone = how light or dark a colour is
pale = light in colour`,`
Red and white make...|pink|purple|orange|It is a tint of red.
Blue and white make...|light blue|navy blue|green|Think of the sky at noon.
Which do you add a tiny bit at a time?|Black|White|Water|Black is very strong.
Navy blue is blue with a little...|black|white|yellow|It is a shade of blue.`,'Colours'),
w2('Warm and cool colours','Warm colours feel like fire. Cool colours feel like ice.','fire',`
is a warm colour|red, orange, yellow|It makes you think of the Sun or fire.
is a cool colour|blue, green, turquoise|It makes you think of water or ice.`,`
warm colours = red, orange and yellow
cool colours = blue, green and purple
mood = how a picture makes you feel
background = what is behind the main thing`,`
Which colours suit a picture of a hot beach?|Yellow and orange|Dark blue and grey|Black and purple|Warm colours feel sunny.
Which colours suit an icy sea?|Blue and pale green|Red and orange|Yellow and brown|Cool colours feel cold.
How can colour show an angry mood?|Strong reds|Pale pink|Soft green|Colours can show feelings.`,'Colours'),
w2('Painting well','Pick the right brush and wash it often.','paintbrush',`
is a job for a big brush|a wide sky, a whole field, the background|It covers a lot of paper.
is a job for a small brush|eyelashes, a tiny flower, cat whiskers|It makes thin lines.`,`
bristles = the hairs of a brush
wash = thin watery paint over a big area
layer = one coat of paint on top of another
watercolour = paint that you mix with water`,`
Why let paint dry before the next layer?|So the colours do not run|So it smells better|To save water|Wet paint mixes on the page.
How do you leave a brush after painting?|Clean, with the hairs up|Dirty|Standing on its hairs|The hairs keep their shape.
Which do you paint first?|The background|The whiskers|Your name|Work from back to front.`,'Draw, paint, make'),
w2('Texture: how things feel','Rough, smooth, bumpy, soft, spiky.','hedgehog',`
feels rough|tree bark, sandpaper, a brick, a pine cone|It is bumpy or scratchy.
feels smooth|glass, a polished pebble, silk, a new balloon|Your finger slides over it.`,`
texture = how something feels or looks as if it feels
rubbing = a picture made by colouring over a bumpy thing
smooth = with no bumps
rough = bumpy or scratchy`,`
How do you make a leaf rubbing?|Put paper on top and rub with a crayon|Paint a tree|Cut the leaf|The bumps show through.
Which side of a leaf is best for rubbing?|The side with bumpy veins|The shiny side|Both are flat|The veins make lines.
Short quick marks could show...|fur|glass|a calm lake|Marks can look like textures.`,'Draw, paint, make'),
w2('Patterns','A pattern repeats.','wavy-dash',`
is a pattern in nature|zebra stripes, a honeycomb, a spider’s web, spots on a ladybird|Nature made it.
is a pattern made by people|a tartan scarf, floor tiles, wallpaper, a patchwork quilt|People made it.`,`
pattern = shapes or colours that repeat
repeat = do again
symmetry = both halves match like a mirror
motif = the shape that repeats in a pattern`,`
Red, blue, red, blue, red... What comes next?|Blue|Red|Green|It goes red, then blue.
Star, star, moon, star, star... What comes next?|Moon|Star|Sun|Two stars, then a moon.
What does a butterfly’s wing pattern show?|Symmetry|A map|Writing|One side matches the other.`),
w2('Printing','Press a shape in paint and stamp it again and again.','leaf-fluttering-in-wind',`
can be used to print|a potato half, a leaf, a sponge, a cotton reel|Dip it in paint and press it down.
is no good for printing|water, a cloud, smoke|It has no hard shape to press.`,`
print = a picture made by pressing
block = a shape that you cover in ink to print
ink = coloured liquid for printing or writing
roller = a tool that spreads ink evenly`,`
You use too much paint on a stamp. What happens?|The print is a blob|It is perfect|It turns blue|A thin layer shows the details.
You print the letter b. How must it look on the block?|Back to front|The same|Upside down only|Prints come out as a mirror picture.
How do you print a row of leaves?|Press, lift and move along|Rub it round|Press once|Repeat the same steps.`,'Draw, paint, make'),
w2('Collage','Cut, tear and stick to make a picture.','scissors',`
is good to stick in a collage|torn paper, fabric scraps, tissue paper, old magazines|It is flat and light.
is too heavy for a paper collage|a brick, a saucepan, a full bottle|The paper would rip.`,`
collage = a picture made from stuck pieces
overlap = put one piece partly over another
arrange = move things until they look right
tear = pull paper apart with your hands`,`
What do you do before you glue?|Arrange the pieces|Throw them|Paint your hands|You can still move them.
Who made pictures with cut and painted paper late in life?|Henri Matisse|Henry VIII|Tim Peake|He called it painting with scissors.
Torn edges look...|soft and rough|sharp and straight|shiny|Scissors make a clean edge.`,'Draw, paint, make'),
w2('Portraits: drawing faces','A portrait is a picture of a person.','framed-picture',null,`
portrait = a picture of a person
self-portrait = a picture you make of yourself
expression = the look on a face
pose = how a person sits or stands for a picture`,`
Where are your eyes on your head?|About half way down|At the very top|Next to your chin|Look in a mirror and measure.
What shape is most like a head?|An egg|A square|A star|It is wider at the top.
Where do the tops of your ears line up?|With your eyes|With your chin|With your hair|Look from the front.
What helps you make a self-portrait?|A mirror|A map|A clock|You can look at yourself.
How do you show a happy face?|The mouth goes up|The mouth goes down|No mouth|The eyes may look smaller too.
How many eyes would fit across a face?|About five|Two|Ten|There is a gap of one eye between your eyes.
Which artist made many self-portraits with flowers in her hair?|Frida Kahlo|Queen Victoria|Amy Johnson|She was from Mexico.`),
b2('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
w2('Vincent van Gogh','He painted with thick swirls of bright paint.','sunflower',`
was painted by Van Gogh|The Starry Night, Sunflowers, his bedroom in Arles|It has thick paint and strong colours.
was not painted by Van Gogh|a pop art soup can, the Mona Lisa, a square of plain colours by Mondrian|Another artist made it.`,`
swirl = a line that turns round and round
brushstroke = the mark a brush makes
Sunflowers = paintings by Van Gogh of yellow flowers
thick paint = paint that stands up from the canvas`,`
Where was Van Gogh from?|The Netherlands|England|Egypt|He later lived in France.
What does the sky look like in The Starry Night?|Full of swirls|Plain white|Empty|The stars seem to move.
Did he sell many paintings in his life?|No, very few|Yes, thousands|He gave up at once|Now they are worth millions.`,'Looking at artists'),
w2('Claude Monet and light','He painted the same place at different times of day.','lotus',`
was painted by Monet|water lilies, a bridge in his garden, haystacks at sunset|He loved light and water.
was painted by Van Gogh|Sunflowers, The Starry Night|These have thick swirls and strong yellow.`,`
Impressionist = a painter who shows light with quick dabs
dab = a quick light touch of paint
reflection = a picture you see in water or a mirror
pond = a small area of still water`,`
Why did Monet paint one thing many times?|The light kept changing|He forgot|He had one brush|Morning and evening look different.
Where was his famous garden?|Giverny in France|London|New York|You can still visit it.
Up close a Monet looks like...|lots of dabs|a photo|a map|Step back and the picture appears.`,'Looking at artists'),
w2('Piet Mondrian','Straight black lines with red, yellow and blue.','red-square',`
is used in Mondrian’s famous pictures|straight black lines, squares and rectangles, red blue and yellow blocks|He liked simple shapes.
is not used in Mondrian’s famous pictures|wavy green lines, a smiling face, a sunset with clouds|They show only shapes and colours.`,`
abstract = art that does not show a real thing
rectangle = a shape with 4 straight sides and 4 right angles
grid = lines that cross to make boxes
balance = when no part of a picture feels too heavy`,`
Which colours did Mondrian use most?|Red, yellow and blue|Pink and green|Brown and gold|They are the primary colours.
What tool helps you make a Mondrian picture?|A ruler|A sponge|A whisk|The lines are very straight.
Where was he from?|The Netherlands|India|Wales|Van Gogh was too.`,'Looking at artists'),
w2('Kandinsky: colour and music','He painted what music made him feel.','musical-notes',`
could show loud music|big bold shapes, bright red, thick zigzags|It feels strong.
could show quiet music|pale blue, small dots, thin soft lines|It feels gentle.`,`
Kandinsky = a Russian artist who linked colour and music
abstract = art that does not show a real thing
circle = a perfectly round shape
rhythm = a pattern of beats or shapes`,`
What did Kandinsky often paint in squares?|Circles inside circles|Horses only|Houses|They are called concentric circles.
How would you draw a fast tune?|Many short quick marks|One long slow line|An empty page|Let the sound guide your hand.
Is there one right way to draw a song?|No|Yes|Only for adults|We all hear and feel in our own way.`,'Looking at artists'),
w2('Yayoi Kusama and dots','She is a Japanese artist who loves dots.','mushroom',`
has a pattern of dots|a ladybird, a Dalmatian, a toadstool, a Kusama pumpkin|Spots cover it.
has a pattern of stripes|a zebra, a tiger, a bee, a barber’s pole|Lines cover it.`,`
polka dots = round spots in a pattern
installation = art that fills a whole room
sculpture = art you can walk round
contrast = when two things look very different`,`
Which vegetable does Kusama often make?|A pumpkin|A carrot|A leek|Some are big enough to walk into.
What does she use to make rooms look endless?|Mirrors|Maps|Fog|The lights repeat for ever.
Dots that get smaller look as if they are...|going further away|getting heavier|melting|Small things look far.`,'Looking at artists'),
w2('What is sculpture?','A sculpture is 3D. You can see it from all sides.','moai',`
is 3D art|a statue, a clay pot, a wire bird, a mask|It is not flat.
is 2D art|a drawing, a painting, a photo, a print|It is flat.`,`
sculpture = art you can walk round
statue = a sculpture of a person or animal
carve = cut a shape out of wood or stone
model = make a shape from clay or dough`,`
What can sculptures be made from?|Wood, stone, metal or clay|Only paper|Only paint|Some are even made of ice.
What is the Angel of the North made of?|Steel|Chocolate|Wool|It stands near Gateshead and is 20 m tall.
Who made the Angel of the North?|Antony Gormley|Claude Monet|Beatrix Potter|Its wings are as wide as a big plane.`),
w2('Working with clay','Roll, pinch, squash, join.','amphora',`
is something you do to soft clay|roll it, pinch it, squash it, score it|It changes shape easily.
is done to dry clay|paint it, glaze it, fire it in a kiln|The shape is finished.`,`
clay = soft earth that goes hard when baked
kiln = a very hot oven for clay
slip = runny clay used as glue
score = scratch lines so that pieces stick
pinch pot = a bowl made with your thumb and fingers`,`
How do you join two bits of clay?|Scratch them, add slip and press|Use sticky tape|Wait|The scratches help them grip.
How do you start a pinch pot?|Push your thumb into a ball|Roll it flat|Cut it in half|Then pinch round and round.
Clay gets dry and cracks. What does it need?|A little water|Sugar|Sunshine|Do not add too much.`,'Draw, paint, make'),
w2('Making with paper','Fold, roll, curl and cut to make paper stand up.','page-facing-up',`
makes paper stand up|folding it, rolling it into a tube, making a cone|Its new shape makes it strong.
leaves paper flat|drawing on it, painting it, writing on it|It does not change the shape.`,`
fold = bend one part over another
curl = roll the end round
origami = the Japanese art of folding paper
slot = a cut that another piece fits into`,`
What does ori mean in origami?|Fold|Cut|Colour|Kami means paper.
How do you curl a strip of paper?|Roll it round a pencil|Wet it|Iron it|Hold it tight for a moment.
Which bird is a famous origami shape?|A crane|A duck|An ostrich|In Japan it stands for peace and long life.`),
w2('Weaving','Over, under, over, under.','thread',`
can be used for weaving|wool, ribbon, strips of paper, grass|It is long and bends easily.
cannot be used for weaving|a stone, a plate, a marble|It does not bend.`,`
weave = cross threads over and under
loom = a frame for weaving
warp = threads that go up and down
weft = threads that go from side to side`,`
The first row goes over, under. How does the next row start?|Under, over|Over, under|Over, over|The rows must swap.
What can you make by weaving?|A mat, a basket or cloth|Soup|A glass|People have done it for thousands of years.
Which animal weaves a web?|A spider|A cat|A worm|It makes its own thread.`),
w2('Art from nature: Andy Goldsworthy','He makes art outdoors from leaves, ice, stones and sticks.','fallen-leaf',`
is a natural material|leaves, pebbles, twigs, petals, feathers|You can find it outdoors.
is a material made by people|plastic straws, glitter, tin foil, sticky tape|It is made in a factory.`,`
natural = made by nature
temporary = lasts for only a short time
photograph = a picture taken with a camera
arrange = put things in an order you like`,`
What happens to a leaf picture outside?|The wind takes it|It lasts for ever|It grows|The art changes with nature.
How does Goldsworthy keep his art?|He takes a photo|He puts it in a box|He freezes it all|The photo lasts longer.
How could you make a circle of colour?|Put leaves in order from yellow to red|Mix them up|Bury them|Slow changes look lovely.`,'Looking at artists'),
w2('Look and talk','Say what you see, what you think and what you feel.','thinking-face',`
is a good question about a picture|what is happening, how does it make you feel, why did they use blue|It helps you think.
is not about the picture|what is for tea, is it Friday, where is my coat|It has nothing to do with the art.`,`
describe = say what you can see
opinion = what you think
foreground = the front of a picture
background = the back of a picture`,`
Two people like different paintings. Who is right?|Both of them|The tallest one|Nobody|An opinion is your own.
How do you finish the words: I like it because...?|Give a reason|Say the end|Shrug|A reason tells others what you see.
Which things look bigger in a picture?|Things that are near|Things far away|Things at the top|A near tree looks taller than a far hill.`,'Looking at artists'),
b2('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
w2('Landscapes','A landscape is a picture of a place.','sunrise',`
belongs in the sky of a landscape|clouds, the Sun, birds in flight|It is at the top of the picture.
belongs on the ground of a landscape|a path, a hedge, a farm, a river|It is lower in the picture.`,`
landscape = a picture of the land
horizon = the line where the sky meets the land
seascape = a picture of the sea
cityscape = a picture of a city`,`
What is the horizon?|Where the sky and land seem to meet|The top of the page|A kind of paint|It is a line far away.
Far hills look...|paler and bluer|brighter and redder|bigger|The air between makes them pale.
Which way round is most landscape paper?|Wide|Tall|Round|There is room for the view.`),
w2('Seascapes and Turner','J. M. W. Turner painted storms, ships and light.','water-wave',`
is a colour for a stormy sea|dark grey, deep green, inky blue|It feels wild and cold.
is a colour for a sunset|gold, orange, pink|It feels warm.`,`
storm = very bad weather with wind and rain
Turner = an English painter of light and sea
wash = thin watery paint over a big area
wave = a moving hill of water`,`
How can you show a wild sea?|Big swirly strokes|One flat line|Small neat squares|Move the brush as the water moves.
What did Turner love to paint?|Light, sky and sea|Shoes|Maps|Some people called him the painter of light.
Which tool can you use to lift wet paint for clouds?|A sponge or tissue|A fork|A stapler|Dab it gently.`,'Looking at artists'),
w2('L. S. Lowry','He painted factories and crowds in the north of England.','factory',`
can be seen in a Lowry painting|tall chimneys, thin people, a busy street, a dog|He painted what he saw near Manchester.
is not in Lowry’s street paintings|palm trees, camels, rockets|It does not belong in a Lancashire town.`,`
crowd = a lot of people together
factory = a place where things are made
figure = a person in a picture
matchstick = a thin stick, like Lowry’s people`,`
How many colours did Lowry mostly use?|Five|One hundred|Two|Black, white, red, blue and yellow.
What colour was often his background?|White|Pink|Gold|It looks like a smoky sky.
How do you draw a Lowry person?|Thin, with a bent back and big boots|As a circle|With wings|They look as if they walk in the wind.`,'Looking at artists'),
w2('Drawing animals','Start with circles and ovals.','rabbit',`
has fur to draw|a rabbit, a bear, a fox|Use short lines that go one way.
has scales to draw|a fish, a snake, a lizard|Use small curved shapes in rows.
has feathers to draw|an owl, a parrot, a duck|Use long soft shapes that overlap.`,`
oval = a shape like an egg
scales = small hard plates on skin
fur = thick soft hair on an animal
shape = the outside form of something`,`
Which shapes make a simple mouse?|Two ovals and a long tail|A square|Ten triangles|A big oval and a small one.
What did people long ago paint in caves?|Animals|Cars|Clocks|There are horses and bulls at Lascaux in France.
Where should the light spot in an eye go?|Near the top|Under the chin|On the ear|It makes the eye look alive.`),
w2('Light and shadow','Shading makes a flat circle look like a ball.','full-moon',`
makes a mark darker|pressing harder, going over it again, a softer pencil|More pencil stays on the paper.
makes a mark lighter|pressing softly, smudging with a finger, using a rubber|Less pencil stays on the paper.`,`
shading = making some parts darker
highlight = the brightest part
shadow = the dark part where light is blocked
smudge = rub softly with a finger
charcoal = burnt wood used for drawing`,`
The light comes from the left. Where is the shadow?|On the right|On the left|On top|Shadows are on the other side.
Which makes a circle look like a ball?|Shading one side|A thick outline|Colouring it all black|It looks round.
Which pencil is softer and darker?|6B|2H|HB|B is for black and H is for hard.`),
w2('Pop art','Pop art uses bright colours and things from shops and comics.','sparkles',`
is a subject for pop art|a soup can, a comic, a drinks bottle, a film star|It is something we see every day.
is a subject for a landscape|a valley, a river, a forest|It is a view of the land.`,`
pop art = bright art about everyday things
bold = strong and clear
comic = a story told in pictures
Andy Warhol = the artist who painted soup cans`,`
What did Andy Warhol paint many times?|Soup cans|Water lilies|Snow|He made one picture for each flavour.
What do you see in pop art made like comics?|Dots, thick lines and words like POW|Tiny pale marks|No colour|Roy Lichtenstein made these.
How do you make a pop art hand?|Draw it four times in four colours|Draw it once in grey|Trace a tree|Repeat with new colours.`,'Looking at artists'),
w2('Making a mask','Masks are used in plays, dances and festivals.','performing-arts',`
can be part of a mask|eye holes, a nose, a string, feathers|It helps you wear it or gives it a look.
is not part of a mask|shoelaces for boots, a wheel, a door bell|You do not need it for a mask.`,`
mask = something that covers a face
papier-mâché = paper and glue that dries hard
symmetry = both halves match
festival = a special time when people celebrate`,`
What must you check for safety?|Can you see and breathe?|Is it heavy?|Is it blue?|Eye holes must be big enough.
How can you make a mask match on both sides?|Fold the paper in half and cut|Cut with your eyes shut|Paint one side|Both sides are cut at once.
Which city in Italy has a famous mask carnival?|Venice|Paris|Leeds|People wear masks and cloaks.`),
w2('Buildings in art','Look for shapes: squares, arches, triangles.','classical-building',`
is a shape you find on a house|a rectangle door, a triangle roof, a square window|Buildings are made of simple shapes.
is part of a church or castle|a spire, a tower, a pointed arch|It makes it look tall and grand.`,`
architect = a person who designs buildings
arch = a curved top over a door or window
column = a tall round post that holds up a roof
dome = a roof like half a ball`,`
Which artist’s buildings look like melting shapes?|Antoni Gaudí|Isaac Newton|Guy Fawkes|You can see them in Barcelona.
What do you draw first for a street?|The tops of the houses|The door knobs|The cat|Get the big shapes first.
What makes a building look old?|Worn stone and small windows|A solar panel|A lift|Look for clues.`),
w2('Paul Klee and shapes','He painted castles and cities from squares and triangles.','castle',null,`
Paul Klee = a Swiss artist who loved shapes and lines
triangle = a shape with 3 sides
square = a shape with 4 equal sides
shape = the outside form of something
imagine = make a picture in your mind`,`
Which shape makes a good tower top?|A triangle|A long thin line|A dot|It looks like a pointed roof.
How many sides has a square?|4|3|5|They are all the same length.
What is Castle and Sun made of?|Coloured blocks|Fur|Words|The Sun is a circle.
Which colours would make a night castle?|Blue and purple|Yellow and orange|White only|Cool dark colours feel like night.
How can you make shapes neat?|Draw round something|Shake your hand|Look away|A box or a lid is a good guide.`,'Looking at artists'),
w2('Making books','Words and pictures tell the story together.','open-book',`
is part of a picture book|the cover, the title, the pages, the pictures|You can see it when you open the book.
is a job in making a picture book|writing, drawing, printing|A person does this to make the book.`,`
illustrator = a person who draws pictures for books
author = a person who writes books
cover = the outside of a book
spine = the edge that holds the pages`,`
Who drew the pictures for many Roald Dahl books?|Quentin Blake|Claude Monet|Piet Mondrian|His lines are quick and scratchy.
Who wrote and painted Peter Rabbit?|Beatrix Potter|Mary Anning|Rosa Parks|She lived in the Lake District.
What should a picture in a book do?|Help to tell the story|Hide the words|Be all black|It can show what the words do not say.`,'Looking at artists'),
w2('Make a big picture together','Share ideas, share jobs, share space.','handshake',`
helps a team make art|taking turns, listening, sharing the paint, saying what you like|Everyone can join in.
spoils team art|grabbing, painting over a friend’s part, shouting|It upsets people.`,`
mural = a big painting on a wall
team = people who work together
plan = decide what to do before you start
scale = how big or small something is`,`
How do you make a small drawing big for a wall?|Draw a grid and copy each square|Stretch the paper|Look closer|One square at a time.
Who decides the colours?|The team|One child|The paint|Talk and agree.
Where can you see murals?|On walls in towns|In the sea|In a matchbox|Some cover a whole building.`,'Draw, paint, make'),
w2('Our gallery','Choose, name and show your best work.','framed-picture',`
goes on a label by a picture|the title, the name of the artist, the year, what it is made from|It tells people about the art.
does not go on a label|your shoe size, a phone number, a shopping list|It has nothing to do with the art.`,`
exhibition = a show of art
frame = the edge that goes round a picture
title = the name of a piece of art
visitor = a person who comes to look`,`
What do visitors do in a gallery?|Look, but do not touch|Paint on the walls|Run|Hands can harm old art.
How high should pictures hang?|At eye level|On the floor|On the ceiling|People can see them well.
What is kind to say?|I like how you used blue|That is wrong|Nothing at all|Say what works well.`),
b2('The whole year look back',1,38,'trophy','This is everything you learned in Year 2. Well done for getting here!')
];
COURSE[2].art.days=1;

COURSE[3].art=[
/* ---- autumn term ---- */
w3('Sketchbooks','Use it to look, try, note and plan.','notebook',`
belongs in a sketchbook|quick studies, colour tests, notes, ideas that did not work|It shows how you think.
belongs on a gallery wall|a finished painting, a framed print|It is the final piece.`,`
study = a drawing made to learn about something
annotate = add notes to a picture
medium = what art is made with
composition = how things are placed in a picture`,`
Why keep ideas that did not work?|You can learn from them|They are pretty|You must|Each try teaches you something.
Whose notebooks have flying machines and mirror writing?|Leonardo da Vinci’s|Lowry’s|Banksy’s|He lived about 500 years ago.
What could you write next to a colour test?|How you mixed it|The time of lunch|Your address|Then you can make it again.`),
w3('Pencil grades','H is hard and light. B is soft and dark.','pencil',null,`
H pencil = a hard pencil that makes light lines
B pencil = a soft pencil that makes dark lines
HB = a pencil in the middle, used for writing
graphite = the grey material in a pencil`,`
Which is the darkest?|6B|2B|HB|A bigger number with B is softer and darker.
Which is the lightest?|4H|HB|2B|H pencils make thin pale lines.
Which one is best for deep shadows?|6B|4H|2H|Soft pencils leave more graphite.
Which one is best for a light first sketch?|2H|6B|8B|It is easy to rub out.
What is a pencil lead made of?|Graphite and clay|Lead|Coal|There is no lead in it at all.
What does the B stand for?|Black|Blue|Big|And H stands for hard.
How do you hold a pencil for wide shading?|On its side|Straight up|Upside down|More of the tip touches the paper.`),
w3('Tone and shading','Tone is how light or dark something is.','full-moon',`
is a way to shade|hatching, cross-hatching, stippling, smudging|It makes parts look darker.
is a kind of colour mixing|adding white, adding red to yellow, adding blue to red|It changes the colour, not the pencil marks.`,`
hatching = lines side by side
cross-hatching = lines that cross over each other
stippling = lots of small dots
highlight = the brightest part
gradient = a slow change from light to dark`,`
How do you make hatching look darker?|Put the lines closer together|Use fewer lines|Make them longer|Less white shows.
Light comes from the top right. Where is the shadow?|Bottom left|Top right|In the middle|It is on the other side.
What does shading give a flat drawing?|Form, so it looks 3D|A frame|A smell|A circle turns into a ball.`),
w3('Drawing what you really see','Measure with your eyes and compare sizes.','eyes',`
helps you get the size right|holding up a pencil to measure, comparing two parts, drawing light guide lines|It is a way to check.
does not help you get the size right|guessing, starting with the eyelashes, never looking back|Mistakes get bigger.`,`
proportion = how big one part is next to another
guide line = a light line that helps you
negative space = the shape of the gap round a thing
still life = a picture of things that do not move`,`
What is negative space in a drawing of a chair?|The gaps between the legs|The seat|The back|Draw the gaps and the chair appears.
What could be in a still life?|Fruit in a bowl|A running dog|A storm|The things stay still while you draw.
Why draw lightly at first?|You can change it|It saves the pencil|It is darker|Heavy lines are hard to rub out.
Who painted many apples and pears on tables?|Paul Cézanne|Lowry|Andy Goldsworthy|He said he would amaze Paris with an apple.`),
w3('The colour wheel','Primary, secondary, and the ones in between.','rainbow',null,`
primary colour = red, yellow or blue
secondary colour = green, orange or purple
tertiary colour = a primary mixed with a secondary next to it
complementary colours = opposites on the colour wheel`,`
What is opposite red on the colour wheel?|Green|Orange|Purple|Green is made from the other two primaries.
What is opposite blue on the colour wheel?|Orange|Green|Purple|Orange is made from red and yellow.
What is opposite yellow on the colour wheel?|Purple|Orange|Green|Purple is made from red and blue.
Yellow and green make...|yellow-green|brown|purple|It is a tertiary colour.
Blue and purple make...|blue-purple|orange|red|It is a tertiary colour.
What happens when complementary colours are side by side?|Each looks brighter|They vanish|They turn grey|Think of red berries on green leaves.
What happens when you mix complementary colours?|You get brown or grey|You get white|You get pink|All three primaries are then in the mix.`),
w3('Tints, tones and shades','White for a tint, grey for a tone, black for a shade.','paintbrush',null,`
tint = a colour with white added
tone = a colour with grey added
shade = a colour with black added
monochrome = made with one colour in light and dark`,`
Pink is a tint of...|red|blue|green|Red and white.
Navy is a shade of...|blue|red|yellow|Blue and black.
How do you mix a light tint?|Start with white and add a little colour|Start with colour and add a lot of white|Use only water|You will waste less paint.
Picasso had a time when he used mostly one colour. Which?|Blue|Orange|Green|It is called his Blue Period.
Which picture is monochrome?|One in blues from pale to dark|A rainbow|A red and green flag|Mono means one.
Maroon is a shade of...|red|green|yellow|Red and a little black.
What does more water do to watercolour?|Makes it paler|Makes it darker|Makes it thicker|The white paper shows through.`),
w3('Stone Age art','People painted animals on cave walls with earth and charcoal.','ox',`
was used to make cave paint|red earth, charcoal, animal fat, crushed rock|People found it around them.
was not known to cave painters|felt-tip pens, spray cans, canvas, glitter|It was made thousands of years later.`,`
ochre = coloured earth used as paint
charcoal = burnt wood used for drawing
pigment = the powder that gives paint its colour
Lascaux = a cave in France with famous paintings`,`
How did they make hand prints on walls?|They blew paint round a hand|With a camera|With a stamp|It left the shape of the hand.
Which animals are painted at Lascaux?|Horses, bulls and deer|Dogs in hats|Penguins|They hunted some of them.
How did they see in the cave?|With lamps that burned animal fat|With torches from a shop|They did not|Some paintings are deep inside.
How were the paintings at Lascaux found in 1940?|By teenagers with a dog|By a plane|By a king|Now visitors see a copy, to keep the real ones safe.`),
w3('Printing with a block','Draw, cut, ink, press, lift.','leaf-fluttering-in-wind',`
is needed to make a block print|a roller, ink, paper, a tile with a design|You use it in the steps of printing.
is needed to make a clay pot|slip, a kiln, a pottery wheel|You use it to shape or bake clay.`,`
relief print = a print from the parts that stick up
printing block = the shape you cover with ink
edition = a set of prints from one block
roller = a tool that spreads ink evenly
overprint = print a second colour on top`,`
You cut a line into a foam tile. What colour is it in the print?|The colour of the paper|The colour of the ink|Black|Ink does not reach the cut.
Your print is patchy. What do you need?|More even ink and firm pressing|Less paper|Hot water|Roll the ink until it sounds sticky.
In a print, your name on the block must be...|back to front|the right way|very small|It turns round when you print it.
Who made The Great Wave as a wood block print?|Hokusai|Turner|Van Gogh|He was a Japanese artist.`),
w3('William Morris','He made patterns of leaves, birds and flowers for homes.','herb',`
is in a William Morris pattern|curling leaves, birds, flowers, berries|He loved nature.
is not in a William Morris pattern|cars, robots, skyscrapers|He did not like machine-made things.`,`
wallpaper = patterned paper for walls
motif = the shape that repeats in a pattern
textile = cloth
craft = making things well by hand`,`
When did William Morris live?|In Queen Victoria’s time|In the Stone Age|Last year|From 1834 to 1896.
Which birds are in his design Strawberry Thief?|Thrushes|Penguins|Owls|They stole fruit from his garden.
What is a repeat pattern?|The same motif again and again|A drawing with no lines|One big face|The edges must match up.
What did he say to have in your home?|Only useful or beautiful things|As much as you can|Nothing|It is one of his famous sayings.`),
w3('Islamic patterns','Shapes with straight sides fit together with no gaps.','mosque',`
fits together with no gaps|equal triangles, squares, regular hexagons|These shapes tessellate.
leaves gaps when you fit it together|circles, ovals, five-pointed stars|There are spaces left between them.`,`
tessellate = fit together with no gaps
geometric = made of shapes such as squares and triangles
tile = a flat piece of baked clay
rotational symmetry = looks the same as you turn it`,`
What will you often see in Islamic art?|Stars, geometric shapes and leaves|Cartoon faces|Cars|You can see them in many mosques.
Which tools were used to draw them?|A compass and a ruler|A sponge|A camera|Everything starts from circles and lines.
Which palace in Spain has famous tile patterns?|The Alhambra|The Louvre|Windsor Castle|It is in Granada.
Which insect makes a hexagon pattern?|A bee|A fly|An ant|Look at a honeycomb.`),
w3('Weaving and sewing','Warp threads go up and down. Weft threads go across.','yarn',`
is a kind of stitch|running stitch, cross stitch, back stitch|It joins or decorates cloth.
is a kind of cloth|felt, cotton, denim, silk|You can sew it.`,`
warp = threads that go up and down on a loom
weft = threads that go across
embroidery = pictures made with thread
textile = cloth
felt = cloth made from wool that is pressed together`,`
Which stitch looks like a dotted line?|Running stitch|Cross stitch|Back stitch|In and out, in and out.
Which stitch has no gaps?|Back stitch|Running stitch|A loose knot|It goes back a bit each time, so it is strong.
What does the Bayeux Tapestry show?|The Battle of Hastings|A tea party|The Moon|It is nearly 70 m long and is really embroidery.
Where is kente cloth from?|Ghana|Norway|Japan|Its bright colours have meanings.`),
w3('Portraits with feeling','A face can tell a story.','grinning-face',`
is a sign of a happy face|raised cheeks, a mouth that turns up, small creases by the eyes|Look at a friend who smiles.
is a sign of an angry face|eyebrows pushed down, a tight mouth, a frown|Try it in a mirror.`,`
expression = the look on a face
profile = a face seen from the side
self-portrait = a picture you make of yourself
sitter = the person in a portrait`,`
Half way down the head you find...|the eyes|the nose|the mouth|Many people draw them too high.
The bottom of the nose is about half way from eyes to...|chin|hair|ears|Use light guide lines.
Who painted the Mona Lisa?|Leonardo da Vinci|Pablo Picasso|Frida Kahlo|It is in the Louvre in Paris.
What did Rembrandt paint about 80 times?|Himself|A bridge|His cat|You can see him grow old.`),
w3('Picasso and Cubism','Cubists show one thing from many sides at once.','input-symbols',`
is found in Cubist art|sharp shapes, a face from two sides at once, broken up pieces|It shows many views in one.
is found in Impressionist art|soft dabs of light, water that shimmers, misty mornings|It shows a moment of light.`,`
Cubism = art that shows many sides at the same time
Pablo Picasso = a Spanish artist who helped to start Cubism
viewpoint = where you look from
geometric = made of simple shapes`,`
Where was Picasso born?|Spain|Wales|China|He later lived in France.
How do you start a Cubist face?|Join a side view and a front view|Trace a photo|Draw one dot|One eye may look forward and one to the side.
Which bird did Picasso draw for peace?|A dove|An eagle|A duck|It is still used as a sign of peace.
Who worked with Picasso on Cubism?|Georges Braque|Claude Monet|William Morris|Their paintings looked very alike for a time.`),
b3('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
w3('Ancient Egyptian art','Heads from the side, eyes and shoulders from the front.','amphora',`
is a rule of Egyptian art|the head is seen from the side, the eye is seen from the front, important people are bigger|Artists kept the same rules for 3,000 years.
is not a rule of Egyptian art|faces are always smiling, people look tiny next to cats, bodies float in the air|It does not fit what we see in tombs.`,`
tomb painting = a picture on the wall of a grave
papyrus = a kind of paper made from reeds
profile = a face seen from the side
scale = how big or small something is`,`
Why is the pharaoh the biggest person in a picture?|He was the most important|He was a giant|He was closest|Size showed power.
Which colour stood for new life?|Green|Black|Grey|Osiris often has green skin.
What was gold a sign of?|The gods and the Sun|The sea|Sadness|It never goes dull.
What were pictures in tombs for?|To help the dead person in the next life|To sell|To hide the wall|They show food, boats and family.`),
w3('Clay: slabs and coils','Roll a slab, or roll long snakes and build up.','amphora',`
is a way to build with clay|coil, slab, pinch|You shape the clay by hand.
is a way to decorate clay|press in a pattern, paint with slip, add a glaze|You do it to the surface.`,`
coil = a long clay snake
slab = a flat piece of clay
slip = runny clay used as glue
glaze = a shiny glassy coat
kiln = a very hot oven for clay`,`
How do you keep a slab the same thickness?|Roll between two sticks|Sit on it|Guess|The sticks stop the rolling pin.
Why must clay have no air bubbles in a kiln?|It may crack or burst|It floats|It turns blue|Hot air pushes out.
What do you do before you join two coils?|Score and add slip|Dry them|Paint them|Rough and wet parts stick.
Which very old pots were made with coils?|Stone Age and Bronze Age pots|Plastic pots|Tin pots|There was no potter’s wheel in Britain yet.`),
w3('Sculpture: Hepworth and Moore','Smooth shapes, curves and holes.','moai',`
is true of Barbara Hepworth’s art|smooth curves, holes you can look through, wood and stone|She worked in St Ives in Cornwall.
is not true of Barbara Hepworth’s art|soup cans, comic dots, tiny painted soldiers|It belongs to other artists.`,`
form = the 3D shape of something
abstract = art that does not show a real thing
carve = cut a shape out of a block
bronze = a metal used for statues
plinth = the base a statue stands on`,`
Where can you see Hepworth’s garden of art?|St Ives|Paris|Cairo|It is just as she left it.
What did Henry Moore often sculpt?|People lying down|Trains|Clocks|They look like hills and bones.
Why put a hole in a sculpture?|You see the space through it|It is a mistake|To save glue|The gap is part of the art.
What gave Moore ideas?|Pebbles, bones and shells|Computer games|Maps|He picked them up on walks.`),
w3('Wire sculpture: Calder','Alexander Calder drew in the air with wire.','performing-arts',`
is good for a wire sculpture|bendy wire, pliers, tape over sharp ends|You need it to shape the wire safely.
is good for a painting|a canvas, an easel, watercolours|You need it to paint.`,`
mobile = a sculpture that hangs and moves
wire = thin bendy metal
balance = when both sides weigh the same
frame = the hard shape inside a model`,`
What moves a Calder mobile?|Air|A motor|A cat|Even a small breath makes it turn.
What did Calder make a tiny model of?|A circus|A farm|A castle|He gave shows with it.
One side of your mobile drops. What do you do?|Move the string towards the heavy side|Add more to the heavy side|Cut it off|The balance point must shift.
What do you do with sharp wire ends?|Bend them in and tape them|Leave them|Point them at a friend|Be safe.`),
w3('Giacometti: tall thin people','He made very thin bronze figures.','person-walking',null,`
Giacometti = a Swiss artist who made very thin figures
figure = a person in art
armature = a wire frame inside a sculpture
modroc = bandage with plaster for making models
posture = how a body stands or moves`,`
What do Giacometti’s figures look like?|Tall, thin and rough|Fat and shiny|Flat and round|They seem to be far away.
What holds up a clay figure from inside?|An armature|A shadow|A ribbon|It is like a skeleton.
What is his famous walking sculpture called?|Walking Man|Running Dog|The Kiss|It is taller than a real man.
How do you show a person who is running?|Lean the body and bend the legs|Keep it straight|Take off the head|Look at how joints move.
What can you use at school for a frame?|Pipe cleaners or foil|Ice|Jelly|They bend and hold a shape.
What do you do first?|Sketch the pose|Paint it|Break it|Plan the shape on paper.`),
w3('Perspective: near and far','Things look smaller when they are far away.','motorway',`
makes something look far away|making it smaller, making it paler, placing it higher up the page|Your eye reads it as distance.
makes something look close|making it bigger, adding clear details, placing it low on the page|Your eye reads it as near.`,`
perspective = showing near and far on flat paper
horizon = the line where sky and land seem to meet
vanishing point = where lines seem to meet far away
foreground = the front of a picture
middle ground = the part between front and back`,`
Two railway lines seem to do what far away?|Meet|Bend up|Cross many times|They meet at the vanishing point.
Two trees are the same height. The far one looks...|smaller|bigger|the same|Try it from a window.
One thing covers part of another. Which is nearer?|The one on top|The one that is hidden|Neither|This is called overlapping.`),
w3('Landscape painters','Constable, Turner and Hockney painted British places.','deciduous-tree',`
is a painting or subject by Constable|The Hay Wain, Suffolk fields, clouds over a mill|He loved the farms where he grew up.
is a painting or subject by Turner|a steam train in the rain, ships in a storm, a burning sunset over the sea|He loved wild light.
is a painting or subject by David Hockney|a swimming pool in California, bright Yorkshire woods, drawings on a tablet|He is a modern artist with bright colours.`,null,`
What is the wagon standing in, in The Hay Wain?|A river|A road|A shop|It is by Flatford Mill.
What did Turner name his train painting?|Rain, Steam and Speed|Choo Choo|The Station|It is from 1844.
What did Hockney use to draw from 2010?|A tablet|A feather|A stamp|Artists try new tools.
Why did Constable make cloud studies?|To learn how skies change|To tell the time|To sell rain|He wrote the time and weather on the back.`),
w3('Watercolour skills','Work from light to dark.','droplet',`
is a watercolour skill|a flat wash, wet on wet, lifting colour with a tissue|It uses water to change the paint.
is a skill with thick paint|spreading with a knife, building up bumps, making peaks|It uses paint like icing.`,`
wet on wet = putting wet paint on wet paper
wash = thin watery paint over a big area
wax resist = drawing with wax so that paint does not stick
blend = mix softly so that there is no edge`,`
Why start with light colours?|You cannot make dark watercolour white again|Dark paint is dear|Light paint dries slowly|Save dark parts for last.
You draw with a white candle, then paint over. What happens?|The wax shows as white lines|It all goes black|The paper burns|Wax keeps out water.
Salt on wet paint makes...|a frosty pattern|a hole|a smell of fish|It soaks up the water.
What do you paint wet on wet?|Soft clouds|Sharp bricks|A thin wire|The colours run into each other.`),
w3('Art from around the world','People everywhere make art that tells who they are.','globe-showing-asia-australia',`
is an art from Japan|origami, wood block prints, haiku with ink pictures|It began or grew famous there.
is an art from West Africa|kente cloth, adinkra stamps, carved wooden masks|It is made in lands such as Ghana.
is an art from Mexico|paper skulls, bright clay suns, papel picado banners|You see it at festivals there.`,null,`
What do dots show in some Aboriginal art?|Stories and places|Rain only|Numbers|Aboriginal people have made art for over 50,000 years.
What are rangoli made with?|Coloured powder, rice or petals|Oil paint|Metal|Families make them at Diwali.
What is mehndi?|Patterns drawn on hands with henna|A clay pot|A flute|It is often done for weddings.
What are Celtic knots?|Lines that weave with no end|Ropes on a ship|Hair clips|You see them on old stone crosses.
What is a totem pole?|A tall carving from the north-west coast of North America|A flag|A tent pole|It can tell the story of a family.
What are Matryoshka?|Russian dolls that fit inside each other|Dutch shoes|Kites|Open one and you find a smaller one.`),
w3('Banksy and street art','Art outside a gallery can make people think.','house',`
is street art|a mural on a wall, chalk drawings on a path, a stencil on a bridge|You see it outdoors.
is art in a gallery|a framed oil painting, a vase in a glass case|You see it indoors.`,`
stencil = a cut-out shape you paint through
mural = a big painting on a wall
message = what the art wants to tell you
anonymous = with no name given`,`
Do we know for sure who Banksy is?|No, it is kept secret|Yes, a king|Yes, a baker|Banksy is said to come from Bristol.
What does the girl in one Banksy picture reach for?|A heart-shaped balloon|A sandwich|A cat|The picture shredded itself when it was sold.
Can you paint on any wall you like?|No, you must have permission|Yes|Only at night|It belongs to someone.
Why use a stencil?|You can repeat a shape fast|It smells nice|It is 3D|Cut once, print many times.`),
w3('Photography as art','Frame it, light it, choose the moment.','camera-with-flash',`
is a choice a photographer makes|where to stand, what to leave out, when to press the button|It changes the picture.
is a choice a potter makes|which glaze to use, how thick the clay is|It changes the pot.`,`
close-up = a photo taken from very near
viewpoint = where you look from
frame = what is inside the edges of a photo
silhouette = a dark shape with light behind it
focus = make a picture sharp`,`
A photo from low down makes a dog look...|tall and strong|tiny|flat|You look up at it.
A photo from high up makes people look...|small|huge|angry|You look down on them.
What is the rule of thirds?|Put the subject to one side, not in the middle|Take three photos|Use three colours|It often looks more interesting.
Were the first photos in colour?|No, black and white|Yes|Only in France|Some people painted them by hand.`),
b3('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
w3('Roman mosaics','Tiny tiles called tesserae make a picture.','classical-building',`
was used for a Roman mosaic|small cubes of stone, pieces of glass, wet mortar|Workers set the pieces one by one.
was not used for a Roman mosaic|plastic beads, sticky tape, felt-tip pens|It was made much later.`,`
mosaic = a picture made from small pieces
tessera = one small tile in a mosaic
border = a pattern round the edge
grout = paste that fills the gaps`,`
Where did Romans put mosaics?|On floors and walls|On hats|On boats’ sails|Rich homes had very fine ones.
Why leave small gaps?|For the grout and to bend round curves|It is a mistake|To let air in|Gaps help the lines flow.
What was often in the middle?|A god, an animal or a scene|A clock|A door|There was a border round it.
Which way should tiles go round a face?|They follow the curve|All one way|At random|Lines of tiles give it shape.`),
w3('Hokusai and The Great Wave','He made this print in about 1831.','water-wave',`
is in The Great Wave|three boats, Mount Fuji far away, white foam like claws|Look closely at the print.
is not in The Great Wave|a steam train, a castle, a rainbow|You will not find it there.`,`
woodblock = a flat piece of wood cut to make prints
Mount Fuji = the highest mountain in Japan
foam = white bubbles on a wave
foreground = the front of a picture`,`
What looks tiny in the picture?|Mount Fuji|The wave|The foam|It is far away.
Which colour was new and special to him?|Prussian blue|Pink|Green|It had come from Europe.
How old was he when he made it?|About 70|12|25|He said he would keep getting better until he was 100.
How many blocks were needed?|One for each colour|Only one ever|One hundred|Colours were printed on top of each other.`),
w3('Matisse: painting with scissors','He cut big shapes from painted paper.','scissors',`
is in Matisse’s cut-outs|seaweed shapes, bright paper, a snail made of blocks|He made these late in his life.
is in Monet’s paintings|water lilies, haystacks, a misty river|He painted light outdoors.`,`
cut-out = a shape cut from paper
positive shape = the shape you cut
negative shape = the hole that is left
organic shape = a wavy shape like those in nature
geometric shape = a shape with exact sides`,`
Why did Matisse start to cut paper?|He was ill and could not stand to paint|He lost his brush|He had no paint|He worked from his bed or a chair.
How is The Snail made?|Blocks of colour that turn in a spiral|One long line|Clay|It is almost 3 m tall.
What can you do with the hole that is left?|Use it as a shape too|Nothing|Hide it|Positive and negative shapes go together.
Which pairs look brightest side by side?|Opposite colours|Two pale greys|Two browns|Try orange next to blue.`),
w3('Drawing plants','Botanical artists draw plants exactly.','hibiscus',`
is something a botanical artist does|draws each vein, counts the petals, shows the roots and seeds|It helps scientists too.
is something a cartoonist does|gives a flower a smile, makes the eyes huge, adds speech bubbles|It is for fun.`,`
botanical = about plants
vein = a thin line in a leaf
life size = as big as the real thing
specimen = one example to study`,`
Who painted huge close-ups of flowers?|Georgia O’Keeffe|Lowry|Banksy|She wanted people to stop and look.
Why draw a plant and not only take a photo?|You can show all its parts clearly|It is faster|It needs no light|You can leave out what is in the way.
Who travelled the world painting plants in Victorian times?|Marianne North|Amy Johnson|Emily Davison|Her paintings fill a gallery at Kew Gardens.`),
w3('Henri Rousseau’s jungles','He painted jungles but never saw one.','tiger',`
is in a Rousseau jungle|huge leaves, a tiger, a storm, bright fruit|He made up a wild world.
would look odd in a Rousseau jungle|a snowman, a bus stop, a penguin|It does not belong in a jungle.`,`
layer = one thing in front of another
imagination = making pictures in your mind
overlap = cover part of something
foliage = the leaves of plants`,`
Where did Rousseau get ideas for plants?|From gardens in Paris|From the Amazon|From the Moon|He also looked in books.
Which animal hides in Surprised!?|A tiger|A lion cub|A whale|It is in a storm, painted in 1891.
How many greens did he use in one painting?|Many, even more than 20|One|Two|Mix blue, yellow, white and black in new ways.
What makes the jungle look deep?|Layers of leaves|One flat green|A frame|Dark leaves at the back and light ones in front.`),
w3('Optical art: Bridget Riley','Lines and shapes trick the eye.','wavy-dash',`
makes a flat page seem to move|curved lines close together, squares that get thinner, black and white stripes|Your eyes try to follow it.
helps a page feel calm|one plain colour, a lot of empty space|Your eyes can rest.`,`
op art = art that tricks the eye
illusion = something that is not what it seems
contrast = when two things look very different
Bridget Riley = a British artist who paints op art`,`
Which two colours have the most contrast?|Black and white|Blue and navy|Cream and white|One is very light and one is very dark.
What must op art lines be?|Neat and exact|Messy|Invisible|Small mistakes spoil the trick.
How do you make a ball seem to rise from a grid?|Curve the lines|Rub it out|Fold it|Bent lines look like a bump.
Does the picture really move?|No, your eyes are tricked|Yes|Only on Sundays|Your brain fills in the movement.`),
w3('Design a poster','Clear words, one strong picture, few colours.','loudspeaker',`
makes a poster work|big clear words, one strong picture, space round the text|People get it in a few seconds.
makes a poster hard to read|tiny words, ten colours at once, words over a busy photo|People walk past.`,`
logo = a small picture that stands for a group
slogan = a few words that are easy to remember
lettering = the way letters are drawn
graphic designer = a person who designs posters and logos`,`
A poster is for young children. What should it have?|A big picture and few words|A long letter|Tiny notes|Think who will look at it.
Which must a poster for a fair tell you?|When and where|The price of milk|Who drew it first|People need to know how to get there.
Who made posters of dancers in Paris?|Toulouse-Lautrec|Turner|Hokusai|He used flat shapes and strong lines.`),
w3('Architecture','Buildings can be art too.','cityscape',`
is a building known for its shape|the Shard, the Gherkin, the Sydney Opera House, the Sagrada Família|People know it at once.
is a part of a building|an arch, a dome, a column, a spire|Many buildings have one.`,`
architect = a person who designs buildings
model = a small copy made to show an idea
column = a tall post that holds up a roof
facade = the front of a building`,`
Who designed St Paul’s Cathedral?|Christopher Wren|Antoni Gaudí|Zaha Hadid|He did it after the Great Fire of London.
Who designed the London Aquatics Centre with its wave roof?|Zaha Hadid|Barbara Hepworth|William Morris|She was born in Iraq and worked in Britain.
What does an architect draw to show rooms from above?|A plan|A portrait|A comic|It is a bird’s-eye view.
Why make a small model first?|To test the idea|To sell toys|To play|It is cheap to change.`),
w3('Art and feelings','Colour, line and shape can show how you feel.','thinking-face',`
could show calm|soft blue, long smooth lines, wide empty space|It feels slow and quiet.
could show anger or fear|jagged black lines, strong red, crowded shapes|It feels loud and tense.`,`
mood = the feeling of a picture
symbol = something that stands for an idea
Expressionism = art that shows strong feelings
The Scream = a famous painting by Edvard Munch`,`
What does the person in The Scream do?|Holds their face|Eats soup|Rides a horse|The sky swirls in red and orange.
What does a dove often stand for?|Peace|War|Food|It is a symbol.
Two people feel different things from one picture. Is that OK?|Yes|No|Only in a gallery|We bring our own thoughts to art.
How can you show loneliness?|One small person in a big empty space|A full page of faces|Bright balloons|Space can speak.`),
w3('Talk like an art critic','Describe, explain, compare, judge.','loudspeaker',`
is a word about colour|vivid, pale, muted, warm|It tells how the colour looks.
is a word about texture|rough, bumpy, silky, scratchy|It tells how it feels or seems to feel.
is a word about shape|curved, angular, round, pointed|It tells about the form.`,`
critic = a person who gives opinions about art
compare = say what is the same and different
vivid = very bright
muted = soft and dull in colour`,`
Which is the strongest comment?|The dark sky makes the ship look in danger|It is nice|I do not know|It says what you see and what it does.
What are you doing when you say both use blue?|Comparing|Painting|Guessing|You found something the same.
What should you give with an opinion?|A reason|A prize|A sigh|Use the word because.`),
w3('Improve your work','Look again, get feedback, change one thing.','repeat-button',`
is a way to improve a piece|darken the shadows, simplify the background, add a highlight|One change can help a lot.
is a way to plan a piece|make a mood board, try thumbnails, test colours|You do it before you start.`,`
draft = an early try
thumbnail = a tiny quick sketch of an idea
mood board = pictures and colours that give ideas
refine = make small changes to improve
evaluate = say what works and what does not`,`
How do you see your work with fresh eyes?|Look in a mirror or from far away|Stare very close|Close your eyes for good|Mistakes show up.
Austin’s butterfly got better with each draft. Why?|He got kind, clear feedback|He traced it|He was lucky|He made six drafts.
When do you know a piece is done?|When more would not help it|When the paint runs out|After 5 minutes|Knowing when to stop is a skill.`),
w3('Put on an exhibition','Choose, frame, label, hang and welcome.','framed-picture',`
is a job before the show|making labels, choosing the pieces, hanging the art|The room must be ready.
is a job during the show|welcoming visitors, answering questions, talking about your work|People are there.`,`
curator = a person who chooses art for a show
exhibition = a show of art
theme = the idea that joins the pieces
catalogue = a list of all the art in a show`,`
Which goes on a label?|Title, artist, year and materials|The price of the frame only|A joke|People want to know more.
How should pieces be placed?|With space between them|On top of each other|In the dark|Each one can be seen on its own.
Where are the Mona Lisa and many more?|The Louvre in Paris|The British Museum|Tate St Ives|It is one of the biggest museums in the world.`),
b3('The whole year look back',1,38,'trophy','This is everything you learned in Year 3. Well done for getting here!')
];
COURSE[3].art.days=1;
}
