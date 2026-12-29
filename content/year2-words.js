/* YEAR 2, every subject except maths. A question line is:
   question | picture | right answer | wrong | wrong | !how to work it out
   A picture is a name from pics.js, or empty. New levels go at the END of a subject, so saved progress stays right. */
{
const {bank,pairs,textPairs,S,I} = KIT;
const sw=(...c)=>S(c.length*52,48,c.map((x,i)=>`<circle cx="${26+i*52}" cy="24" r="21" fill="${x}" stroke="${I}" stroke-width="2"/>`).join(''));
const mix2=(q,a,b,r,w1,w2,h)=>({q,pic:sw(a,b),a:r,w:[w1,w2],how:[h]});

const english=[
 {t:'Tricky words',game:'pop',tip:'Some words do not sound the way they look. Learn them by heart.',pic:'pencil',q:bank(`
Which spelling is right? || because | becos | becuse |!Remember: Big Elephants Can Always Understand Small Elephants.
Which spelling is right? || people | peeple | poeple |!Say it in your head as pe-o-ple.
Which spelling is right? |house| door | dor | doar |!Door has oo in the middle, like floor.
Which spelling is right? || beautiful | butiful | beutifull |!Start with b-e-a-u, then ti, then ful with one l.
Which spelling is right? || every | evry | evrey |!Say it slowly: ev-er-y.
Which spelling is right? |droplet| water | warter | wotter |!Water has a after w, but it sounds like or.
Which spelling is right? || could | cud | coud |!Could, would and should all end in o-u-l-d.
Which spelling is right? |christmas-tree| Christmas | Crismas | Chrismas |!Christmas has the word Christ at the start.
Which spelling is right? || friend | frend | freind |!The end of friend is end: fri-end.
Which spelling is right? |candy| sugar | shugar | suger |!Sugar starts with s, even though it sounds like sh.
Which spelling is right? || half | harf | haff |!There is a quiet l in half, like in calf.
Which spelling is right? || again | agen | agane |!Look for the word gain inside a-gain.`)},
 {t:'One and more than one',game:'run',tip:'Add -s for most words. Add -es after s, x, ch and sh.',pic:'cat',q:bank(`
One cat, two... |cat| cats | cates | cat |!Most words just add -s.
One fox, two... |fox| foxes | foxs | foxies |!After x, add -es: foxes.
One brush, two... |paintbrush| brushes | brushs | brush |!After sh, add -es: brushes.
One baby, two... |baby| babies | babys | babyes |!Change the y to i, then add -es: babies.
One child, two... || children | childs | childes |!Child is special. More than one is children.
One mouse, two... |mouse| mice | mouses | mices |!Mouse is special. More than one is mice.
One church, two... |church| churches | churchs | churchies |!After ch, add -es: churches.
One key, two... |key| keys | keies | keyes |!There is a vowel before the y, so just add -s: keys.
One foot, two... |foot| feet | foots | feets |!Foot is special. More than one is feet.
One berry, two... |strawberry| berries | berrys | berryes |!Change the y to i, then add -es: berries.
One bus, two... |bus| buses | buss | busies |!After s, add -es: buses.
One tooth, two... |tooth| teeth | tooths | teeths |!Tooth is special. More than one is teeth.`)},
 {t:'Word endings',game:'river',tip:'-ful means full of. -less means without.',pic:'books',q:bank(`
Full of care is... || careful | careless | carely |!-ful means full of. Care + ful = careful.
Without hope is... || hopeless | hopeful | hopely |!-less means without. Hope + less = hopeless.
In a quick way is... |rabbit| quickly | quickness | quickful |!-ly tells us how. Quick + ly = quickly.
Being kind is called... || kindness | kindly | kindful |!-ness makes a naming word. Kind + ness = kindness.
A person who teaches is a... |school| teacher | teaching | teachness |!-er can mean a person who does it. Teach + er = teacher.
Being happy is called... || happiness | happyness | happily |!Change the y to i first: happi + ness.
Full of colour is... |rainbow| colourful | colourless | colourly |!-ful means full of. Colour + ful = colourful.
Without fear is... |lion| fearless | fearful | fearly |!-less means without. Fear + less = fearless.
In a slow way is... |snail| slowly | slowness | slowful |!-ly tells us how. Slow + ly = slowly.
Something that helps is... || helpful | helpless | helply |!Full of help. Help + ful = helpful.
Being sad is called... || sadness | sadly | sadful |!-ness makes a naming word. Sad + ness = sadness.`)},
 {t:'Big, bigger, biggest',game:'pop',tip:'Use -er for two things and -est for the most.',pic:'elephant',q:bank(`
A horse is ___ than a dog. |horse| bigger | biggest | big |!Two things use -er: bigger.
The elephant is the ___ of them all. |elephant| biggest | bigger | big |!For the most of all, use -est: biggest.
I am ___ than my brother. |boy| taller | tallest | tall |!I am one, my brother is the other. Two use -er.
This is the ___ day of the week. |sun| hottest | hotter | hot |!Out of all the days, so use -est. Double the t.
A snail is ___ than a cat. |snail| slower | slowest | slow |!Two things use -er: slower.
She is the ___ girl in the class. || kindest | kinder | kind |!Out of the whole class, so use -est.
My bag is ___ than yours. |backpack| heavier | heavyer | heaviest |!Change the y to i, then add -er: heavier.
That is the ___ joke ever. || funniest | funnyest | funnier |!Change the y to i, then add -est: funniest.
Today is ___ than yesterday. |cloud| colder | coldest | cold |!Two days use -er: colder.
Which is the ___ star in the sky? |star| brightest | brighter | bright |!Out of all the stars, so use -est.
Ice is ___ than water. || colder | coldest | cold |!Two things use -er: colder.`)},
 {t:'Yesterday words',game:'run',tip:'Many verbs add -ed when it has already happened.',pic:'soccer-ball',q:bank(`
Yesterday I ___ football. |soccer-ball| played | play | plays |!Yesterday is past, so add -ed: played.
Last night we ___ home. || walked | walk | walking |!Last night is past, so add -ed: walked.
He ___ the ball and it flew. || hit | hitted | hits |!Hit is special. It stays hit in the past.
Yesterday she ___ to the shop. |shopping-bags| went | goed | go |!Go is special. In the past it is went.
Last week I ___ a tiger at the zoo. |tiger| saw | seed | see |!See is special. In the past it is saw.
The baby ___ all night. |baby| cried | cryed | cry |!Change the y to i, then add -ed: cried.
We ___ our lunch an hour ago. |sandwich| ate | eated | eat |!Eat is special. In the past it is ate.
The rabbit ___ over the log. |rabbit| hopped | hoped | hop |!Double the p, then add -ed: hopped.
I ___ my hands before lunch. |soap| washed | wash | washs |!It has already happened, so add -ed.
They ___ a sandcastle last summer. |beach-with-umbrella| made | maked | make |!Make is special. In the past it is made.
She ___ in the race yesterday. |person-running| ran | runned | run |!Run is special. In the past it is ran.`)},
 {t:'It is happening now',game:'river',tip:'Use am, is or are with -ing: She is drumming.',pic:'drum',q:bank(`
She ___ drumming. |drum| is | are | am |!She goes with is: she is drumming.
They ___ playing outside. |kite| are | is | am |!They goes with are: they are playing.
I ___ reading a book. |books| am | is | are |!I goes with am: I am reading.
The dog is ___ at the postman. |dog| barking | barked | bark |!It is happening now, so use -ing.
We are ___ a cake. |birthday-cake| making | makeing | make |!Drop the e, then add -ing: making.
He was ___ when it began to rain. |cloud-with-rain| running | runing | ran |!Double the n, then add -ing: running.
The birds ___ singing. |bird| are | is | am |!More than one bird, so use are.
My mum ___ cooking dinner. |cooking| is | are | am |!Mum is one person, so use is.
You ___ sitting on my hat. || are | is | am |!You goes with are.
Yesterday they ___ swimming. |person-swimming| were | are | was |!Yesterday is past and they is more than one: were.
The sun ___ shining yesterday. |sun| was | is | were |!Yesterday is past and the sun is one thing: was.`)},
 {t:'Joining words',game:'run',tip:'Use and, but, or, when, if, that and because to join ideas.',pic:'umbrella',q:bank(`
I took an umbrella ___ it was raining. |umbrella| because | but | or |!The rain is the reason. Because gives a reason.
I like apples ___ I do not like pears. |red-apple| but | because | if |!The two ideas are different. But shows that.
Would you like milk ___ water? |glass-of-milk| or | and | but |!You have to choose one. Or gives a choice.
I have a cat ___ a dog. |cat| and | or | because |!You have both. And adds them together.
We can play outside ___ it stops raining. || if | or | but |!It may or may not stop. If shows a maybe.
I brush my teeth ___ I get up. |toothbrush| when | but | or |!When tells us the time it happens.
She put on a coat ___ she was cold. || because | or | if |!Being cold is the reason. Because gives a reason.
He ran fast ___ he missed the bus. |bus| but | because | or |!Missing it is a surprise after running fast: but.
I know ___ you are kind. || that | or | but |!That joins I know to the thing I know.
We went to the shop ___ bought bread. |bread| and | or | if |!Two things were done, one after the other: and.
You will get wet ___ you jump in the puddle. || if | but | or |!It only happens if you jump.`)},
 {t:'What kind of word?',game:'pop',tip:'A noun names. A verb does. An adjective describes. An adverb tells how.',pic:'closed-book',q:bank(`
Which word is a noun? || table | jump | happy |!A noun names a thing. You can touch a table.
Which word is a verb? || swim | chair | blue |!A verb is something you do. You can swim.
Which word is an adjective? || soft | run | spoon |!An adjective describes. A soft pillow.
Which word is an adverb? || loudly | loud | shout |!Many adverbs end in -ly and tell us how.
The red kite flew away. Which word is the adjective? |kite| red | kite | flew |!Red describes the kite.
The frog jumped. Which word is the verb? |frog| jumped | frog | the |!Jumped is what the frog did.
Ben ate slowly. Which word is the adverb? || slowly | Ben | ate |!Slowly tells us how Ben ate.
The hungry bear slept. Which word is the noun? |bear| bear | hungry | slept |!Bear names the animal.
Which one is a noun phrase? || the blue butterfly | flew away | very quickly |!It names a thing and tells more about it.
Which word best describes ice? || cold | loud | hairy |!Think how ice feels. It is cold.
Which word is a verb? || climb | ladder | tall |!You can do it: I climb.`)},
 {t:'Four kinds of sentence',game:'river',tip:'Statements tell, questions ask, commands order, exclamations show surprise.',pic:'speech-balloon',q:bank(`
Where is my shoe? This is a... |running-shoe| question | statement | command |!It asks something and ends with a question mark.
Close the door. This is a... || command | question | exclamation |!It tells someone to do something.
The sky is blue. This is a... |cloud| statement | question | command |!It tells you a fact.
What a big cake that is! This is an... |birthday-cake| exclamation | command | question |!It starts with What and shows surprise.
How cold it is! This is an... |snowflake| exclamation | question | command |!It starts with How and shows strong feeling.
Put your coat on. This is a... || command | statement | question |!It starts with a verb and tells you to do it.
Do you like cheese? This is a... |cheese-wedge| question | statement | exclamation |!It asks and needs an answer.
Dogs have four legs. This is a... |dog| statement | command | question |!It tells you a fact.
Which one is a question? || Can you swim? | I can swim. | Swim to me. |!Look for the question mark at the end.
Which one is a command? || Stir the soup. | The soup is hot. | Is it soup? |!A command tells you what to do.
Which one is a statement? || It is Monday. | Is it Monday? | Come on Monday. |!A statement tells you something.`)},
 {t:'Capitals and punctuation',game:'pop',tip:'Start with a capital. End with . ? or !',pic:'crayon',q:bank(`
Which one is right? || My name is Ella. | my name is Ella. | My name is ella. |!Sentences and names both start with a capital.
What goes at the end of a question? || ? | . | , |!A question ends with a question mark.
Which word needs a capital letter? || london | table | apple |!London is the name of a place.
Which day is written right? || Tuesday | tuesday | tuesDay |!Days of the week start with a capital.
Which list is right? || eggs, milk and bread | eggs milk, and bread | eggs milk and, bread |!Put a comma between things in a list, but not before the last and.
What ends a statement? || . | ? | , |!A statement ends with a full stop.
Which one is right? || Sam and I ran. | Sam and i ran. | sam and I ran. |!I is always a capital when it means me.
Which month is written right? || July | july | juLy |!Months start with a capital.
Which one is right? || Where are you? | Where are you. | where are you? |!Capital at the start and a question mark at the end.
Which list is right? || red, blue and green | red blue, and green | red, blue, and, green |!Commas go between the items. Use and before the last one.
What goes at the end of What a mess? || ! | , | . |!It shows strong feeling, so use an exclamation mark.`)},
 {t:'Short words with apostrophes',game:'pairs',tip:'The apostrophe shows where letters are missing: do not, don’t.',pic:'scissors',pairs:textPairs(`do not:don’t,I am:I’m,it is:it’s,can not:can’t,we will:we’ll,she is:she’s,did not:didn’t,they are:they’re,I have:I’ve,you are:you’re,was not:wasn’t,he will:he’ll`),q:bank(`
What is the short way to write do not? || don’t | do’nt | dont |!The o in not is missing, so the apostrophe goes there.
What is the short way to write it is? || it’s | its | i’ts |!The i in is has gone. The apostrophe takes its place.
What does can’t mean? || can not | can it | could |!The letters n and o are missing.
Which one shows the hat belongs to Dad? || Dad’s hat | Dads hat | Dads’s hat |!Add an apostrophe and s to show it belongs to him.
Which one shows the tail belongs to the cat? |cat| the cat’s tail | the cats tail | the cat tail’s |!Add ’s to the owner. The owner is the cat.
What does we’ll mean? || we will | we are | we fell |!The letters w and i are missing from will.`)},
 {t:'Same sound, different word',game:'pairs',tip:'Homophones sound the same but have different meanings.',pic:'ear',pairs:textPairs(`sea:see,bee:be,blue:blew,sun:son,night:knight,bear:bare,one:won,hear:here,there:their,to:two,quite:quiet,new:knew`.replace('quite:quiet,','eight:ate,')),q:bank(`
I can ___ a ship. || see | sea | she |!See is what you do with your eyes.
We went ___ the park. || to | two | too |!To tells us where. Two is the number 2.
They lost ___ bags. |backpack| their | there | they’re |!Their means it belongs to them.
Come over ___. || here | hear | hair |!Here is a place. You hear with your ear.
The wind ___ my hat off. || blew | blue | blow |!Blew is what the wind did. Blue is a colour.
I ___ the race! |trophy| won | one | want |!Won means came first. One is the number 1.`)},
 {t:'Two words make one',game:'pairs',tip:'A compound word is two words joined: foot + ball = football.',pic:'snowflake',pairs:textPairs(`rain:bow,foot:ball,tooth:brush,sun:flower,butter:fly,snow:man,cup:cake,bed:room,star:fish,play:ground`),q:bank(`
rain + bow makes... |rainbow| rainbow | rainfall | bowrain |!Join the two words with no gap.
Which one is a compound word? || football | running | purple |!Foot and ball are both words.
snow + man makes... || snowman | snowing | mansnow |!Join the two words with no gap.
Which two words make bedroom? || bed + room | be + droom | bedr + oom |!Look for two whole words inside it.
tooth + brush makes... |toothbrush| toothbrush | toothache | brushtooth |!Join the two words with no gap.
Which one is a compound word? || sunflower | happily | bigger |!Sun and flower are both words.`)},
 {t:'Read and think',game:'run',tip:'Read it slowly, then look back for clues.',pic:'open-book',q:bank(`
Tess put on her gloves, hat and scarf. What was the weather like? |scarf| Cold | Hot | Windy and warm |!We wear gloves, hats and scarves to keep warm.
Max’s tummy rumbled. He looked at the clock. What did Max want? || Lunch | A bath | A book |!A rumbling tummy means you are hungry.
The puppy hid under the bed when it heard thunder. How did it feel? |dog| Scared | Proud | Sleepy |!Hiding from a loud noise is a clue. It was scared.
Ava blew out seven candles. How old is Ava? |birthday-cake| 7 | 6 | 8 |!There is one candle for each year.
Jack dropped his ice cream and his lip shook. How did he feel? |soft-ice-cream| Sad | Excited | Sleepy |!A shaking lip means he was about to cry.
Everyone whispered and looked at the books. Where were they? |books| In a library | At a match | At a pool |!People whisper in a library, and it has books.
Gran planted a seed. She gave it water. A shoot grew. What came first? |seedling| Planting the seed | The shoot | The water |!Read in order. The first sentence tells you.
The fox had a long, bushy tail. What was bushy? |fox| Its tail | Its nose | Its paws |!Look back for the word bushy. It is next to tail.
Lily packed a towel and a bucket and spade. Where was she going? |beach-with-umbrella| The beach | The snow | The bank |!You use a bucket and spade in sand.
The lights went out. Dad found a torch. Why? |flashlight| It was dark | It was wet | It was lunch time |!With no lights it is dark, and a torch helps you see.
Omar ran, but the bus drove away. What happened? |bus| He missed the bus | He drove the bus | He got on the bus |!The bus left before he got there.`)}
];
const science=[
 {t:'Living, dead or never alive',game:'run',tip:'Living things move, grow, feed and breathe.',pic:'seedling',q:bank(`
Which one is living? || A daisy | A stone | A cup |!A daisy grows and needs water, so it is living.
Which one was never alive? || A plastic spoon | A fallen leaf | A worm |!Plastic never grew, fed or breathed.
Which one is dead but was once alive? |wood| A wooden log | A metal key | A glass window |!Wood comes from a tree, and the tree was alive.
What do all living things do? || Grow | Fly | Read |!Every living thing grows. Not all can fly.
Is a sleeping cat alive? |cat| Yes | No | Only when it wakes |!It is still breathing, so it is alive.
Which one is never alive? |rock| A rock | A tree | A snail |!A rock does not feed, breathe or have babies.
Is a tree alive? |deciduous-tree| Yes | No | Only in summer |!It grows, drinks water and makes seeds.
Which one is living? || A mushroom | A teddy bear | A car |!A mushroom grows. A car moves, but it is not alive.
A dry brown leaf on the ground is... |fallen-leaf| dead | living | never alive |!It was part of a living tree, but not any more.
Which one breathes? |fish| A fish | A boat | A cloud |!Fish are animals. They breathe with gills.
Which one was never alive? |coin| A coin | A bone | A feather |!A bone and a feather came from animals. Metal did not.`)},
 {t:'Homes for animals',game:'pop',tip:'A habitat is the place where a plant or animal lives.',pic:'bird',q:bank(`
Where does a polar bear live? |snowflake| The icy Arctic | A hot desert | A garden pond |!It has thick fur for the cold.
Where does a camel live? |camel| Desert | Ocean | Woodland |!A camel can go a long time without water.
Where does an octopus live? |octopus| Ocean | Desert | Woodland |!An octopus breathes under water.
Where does a squirrel live? || Woodland | Ocean | Desert |!It finds nuts and nests in trees.
Where does a frog lay its eggs? |frog| In a pond | In a tree | In sand |!Frogspawn needs water.
What does a habitat give an animal? || Food, water and shelter | Toys | Money |!An animal needs these three to stay alive.
Which animal lives in the rainforest? |parrot| Parrot | Polar bear | Penguin |!Parrots live in warm forests with tall trees.
Why does a penguin have thick feathers? |penguin| To keep warm | To fly far | To hide in trees |!Many penguins live in very cold places.
Where do seahorses live? || In the sea | On a farm | In a cave |!The name is a clue: sea horse.
Which plant lives in the desert? |cactus| Cactus | Seaweed | Water lily |!A cactus stores water in its stem.
What would happen to a fish out of water? |fish| It could not breathe | It would fly | It would be warmer |!A fish breathes with gills, which need water.`)},
 {t:'Tiny habitats',game:'river',tip:'A microhabitat is a very small home, such as under a log.',pic:'snail',q:bank(`
Where would you find a woodlouse? |wood| Under a damp log | On a sunny wall | In the sea |!Woodlice like dark, damp places.
Where do worms live? |worm| In soil | In the sky | In a shell |!Worms make tunnels in damp soil.
Where does a spider wait for food? |spider| In its web | In a nest | In a burrow |!Flies get stuck in the sticky web.
Where would you look for a bee? |honeybee| On a flower | Under water | Inside a rock |!Bees visit flowers for nectar.
What is a microhabitat? || A very small home | A big forest | A kind of food |!Micro means very small.
Why do snails like damp places? |snail| They dry out in the sun | They like to swim | They are afraid of grass |!A snail’s soft body must stay wet.
How many legs does an insect have? |ant| 6 | 8 | 4 |!All insects have six legs.
How many legs does a spider have? |spider| 8 | 6 | 10 |!A spider has eight legs, so it is not an insect.
Where do ants live together? |ant| In a nest | In a web | In a pond |!Many ants share one nest.
You lift a log to look under it. What should you do next? || Put it back gently | Throw it | Take it home |!It is a home, so leave it as you found it.`)},
 {t:'Food chains',game:'run',tip:'Grass, then rabbit, then fox. The arrow means is eaten by.',pic:'fox',q:bank(`
Grass → rabbit → fox. What does the rabbit eat? |rabbit| Grass | Fox | Nothing |!The arrow points from the food to the eater.
Grass → rabbit → fox. What eats the rabbit? |rabbit| The fox | The grass | The sun |!Follow the arrow after the rabbit.
What do most food chains start with? |herb| A plant | A lion | A person |!Plants make their own food, so they come first.
What is an animal that only eats plants called? |cow| Herbivore | Carnivore | Omnivore |!Herb is a kind of plant. That helps you remember.
What is an animal that only eats meat called? |lion| Carnivore | Herbivore | Omnivore |!Lions and sharks are carnivores.
What is an animal that eats plants and meat called? |bear| Omnivore | Carnivore | Herbivore |!Omni means all. Bears and people eat both.
Leaf → caterpillar → bird. What eats the caterpillar? |bird| The bird | The leaf | The tree |!Follow the arrow after the caterpillar.
Which one is a herbivore? || Sheep | Tiger | Shark |!Sheep eat grass.
Which one is a carnivore? || Lion | Cow | Rabbit |!Lions hunt other animals for food.
Seaweed → fish → seal. What comes first? |fish| Seaweed | Fish | Seal |!The first link is the plant-like one that makes its own food.
If all the grass died, rabbits would... |rabbit| be hungry | grow bigger | turn green |!Rabbits eat grass, so they would lose their food.`)},
 {t:'Babies and grown-ups',game:'pairs',tip:'Animals have babies that grow into adults.',pic:'hatching-chick',pairs:textPairs(`dog:puppy,cat:kitten,cow:calf,sheep:lamb,horse:foal,duck:duckling,frog:tadpole,butterfly:caterpillar,goat:kid,lion:cub,pig:piglet,hen:chick`),q:bank(`
What does a tadpole grow into? |frog| A frog | A fish | A snail |!A tadpole grows legs and becomes a frog.
What does a caterpillar turn into? |butterfly| A butterfly | A bee | A worm |!It makes a chrysalis first, then comes out with wings.
What is a baby sheep called? || Lamb | Calf | Foal |!Sheep have lambs. Cows have calves.
What comes out of a hen’s egg? |egg| A chick | A lamb | A kitten |!Hens lay eggs, and chicks hatch from them.
Which is the right order? |baby| Baby, child, adult | Adult, baby, child | Child, baby, adult |!We start as babies and grow up.
What is a baby horse called? |horse| Foal | Cub | Kid |!Horses have foals. Lions have cubs.`)},
 {t:'What animals need',game:'pop',tip:'All animals need water, food and air to stay alive.',pic:'droplet',q:bank(`
What three things do all animals need? |droplet| Water, food and air | Toys, books and beds | Hats, coats and boots |!Without these three an animal cannot live.
Which one do we need to breathe? || Air | Sand | Milk |!We breathe air into our lungs.
Which one does a pet dog need every day? |dog| Fresh water | A new collar | Chocolate |!All animals need water. Chocolate can hurt dogs.
Which can we live without? |teddy-bear| Toys | Water | Food |!Toys are fun, but we do not need them to live.
What do fish use to get air from water? |fish| Gills | Ears | Tails |!Gills take the air out of the water.
Why do animals need food? || For energy to move and grow | To look pretty | To sleep more |!Food gives a body energy.
What do baby mammals drink first? |baby-bottle| Milk | Tea | Juice |!Mothers make milk for their babies.
You feel thirsty. What does your body need? |glass-of-milk| Water | Sleep | Shoes |!Feeling thirsty is your body asking for water.
What does a hamster need to stay well? |hamster| Food, water and a clean cage | Only sweets | Only a wheel |!Pets need the same basic things as we do.
A whale lives in the sea. Why does it come up? |whale| To breathe air | To see birds | To get dry |!A whale is a mammal, so it breathes air.`)},
 {t:'Keeping healthy',game:'river',tip:'Eat well, move your body, keep clean and sleep.',pic:'person-running',q:bank(`
What makes your heart stronger? |person-running| Exercise | Sweets | Watching TV |!Moving makes your heart beat faster and get stronger.
Why do we wash our hands? |soap| To remove germs | To make them bigger | To warm the soap |!Germs can make us ill. Soap washes them away.
Which snack is the healthiest? || Apple | Lollipop | Crisps |!Fruit has vitamins and less salt and added sugar.
How often should you brush your teeth? |toothbrush| Twice a day | Once a week | Once a month |!Brush in the morning and before bed.
When should you wash your hands? |soap| Before you eat | Only on Sundays | Only in winter |!Clean hands keep germs away from your food.
What helps your body rest and grow? |bed| Sleep | Shouting | Running all night |!Children need about 9 to 12 hours of sleep.
What should we eat a lot of? |green-salad| Fruit and vegetables | Sweets | Butter |!They help every part of the body.
What should you do when you sneeze? |sneezing-face| Use a tissue and bin it | Sneeze on a friend | Wipe it on a chair |!Catch it, bin it, kill it: wash your hands too.
Which drink is best for teeth? |droplet| Water | Cola | Orange squash |!Sugar in drinks can hurt teeth.
Which one is exercise? || Skipping | Reading | Sitting |!Exercise makes your body move and your heart beat faster.`)},
 {t:'Growing plants',game:'run',tip:'Plants need water, light and the right temperature.',pic:'potted-plant',q:bank(`
What does a seed need to start growing? |seedling| Water and warmth | A blanket | Music |!Water wakes the seed up. It does not need light yet.
What happens to a plant with no light? |potted-plant| It turns pale and weak | It grows flowers | It turns blue |!Plants use light to make food.
What happens to a plant with no water? |wilted-flower| It wilts | It floats | It sings |!Without water the stem and leaves go floppy.
A daffodil grows from a... || bulb | stone | leaf |!A bulb is like a fat bud full of food.
What comes out of a seed first? |seedling| A root | A flower | A fruit |!The root goes down to find water.
A sunflower grows from a... |sunflower| seed | bulb | twig |!You can see the seeds in the middle of the flower.
Which one is the right order? |tulip| Seed, shoot, plant | Plant, shoot, seed pot | Shoot, seed, plant |!It begins as a seed, then a shoot, then a big plant.
Where will a plant grow best? |sun| On a sunny window sill | In a dark cupboard | In the freezer |!It needs light and warmth.
How can we test if plants need light? || Put one in the dark and one in the light | Paint one | Talk to one |!Change just one thing and compare.
Too much ice and cold will... |snowflake| harm most plants | help all plants | make seeds fly |!Most plants need a mild temperature.`)},
 {t:'Choosing materials',game:'pop',tip:'Pick a material that suits the job.',pic:'hammer',q:bank(`
Which material is best for a window? |window| Glass | Wood | Brick |!Glass lets light in, so you can see through it.
Which material is best for an umbrella? |umbrella| Waterproof fabric | Paper | Card |!It has to keep the rain out.
Which material is best for a saucepan? |cooking| Metal | Paper | Wax |!Metal is strong and does not burn on the cooker.
Why are walls made from brick? |brick| It is strong | It is soft | It bends |!Walls must hold up the roof.
What does transparent mean? |window| You can see through it | It is heavy | It is warm |!Glass and clear plastic are transparent.
Which material is best for a towel? || Soft cotton | Metal | Glass |!Cotton soaks up water.
Why is a rubber tyre good? |wheel| It grips and bends | It melts in rain | It is see-through |!Rubber is stretchy and grips the road.
Which one would not make a good teapot? || Chocolate | China | Metal |!Hot tea would melt the chocolate.
Which material comes from trees? |wood| Wood | Glass | Metal |!Paper and card come from trees too.
Which would be a poor boat? |sailboat| Paper | Wood | Plastic |!Paper goes soggy in water.
What is waterproof? |droplet| Keeps water out | Soaks up water | Made of water |!Think of a raincoat.`)},
 {t:'Squash, bend, twist, stretch',game:'river',tip:'Some solid things change shape when you push or pull them.',pic:'bread',q:bank(`
What can you do to a sponge? |sponge| Squash it | Smash it | Pour it |!A sponge is soft, and it springs back.
What can you do to an elastic band? || Stretch it | Pour it | Snap it like glass |!Pull both ends and it gets longer.
Which one bends easily? || A drinking straw | A brick | A plate |!Try it: a straw bends, a brick does not.
Wringing out a wet cloth is a... || twist | stretch | squash |!Your two hands turn opposite ways.
Which one will not change shape when squashed by hand? |rock| A rock | Dough | Clay |!A rock is hard and stiff.
Pulling dough to make it longer is... |bread| stretching | bending | cutting |!Pulling both ends is a stretch.
Pushing clay flat with your hand is... || squashing | twisting | pouring |!Pushing down is a squash.
Which one goes back to its shape when you let go? || A rubber band | Clay | Paper |!Elastic things spring back.
Which one can you fold? |scroll| Paper | A stone | A spoon |!Paper is thin and bends flat.
Folding your arm at the elbow is a... |flexed-biceps| bend | stretch | squash |!A straight thing becomes curved or angled.`)}
];
const history=[
 {t:'Long ago and now',game:'pop',tip:'Ask older people what life was like when they were small.',pic:'old-woman',q:bank(`
What did people use before electric lights? |candle| Candles | Torches with batteries | Phone lights |!Candles and oil lamps gave light before electricity.
How did most people travel 200 years ago? |horse| By horse or on foot | By car | By plane |!Cars and planes were not invented yet.
Which toy is the newest? |video-game| Games console | Wooden top | Rag doll |!Consoles need computers, which are quite new.
Which phone is the oldest kind? |telephone| One with a dial | A smartphone | A flip phone |!Dial phones came first. You turned the wheel.
How did families wash clothes long ago? || By hand in a tub | In a washing machine | At the bank |!There were no machines, so it took all day.
Who can tell you about life 50 years ago? |old-man| A grandparent | A baby | A puppy |!They remember it, because they were there.
What does the past mean? || Time that has gone | Time to come | Right now |!Yesterday and long ago are both the past.
What does modern mean? || New, from our time | Very old | Broken |!Modern things belong to today.
Where can we see very old objects? |classical-building| A museum | A car park | A sweet shop |!Museums keep old things safe for us to look at.
How did people send news far away long ago? |e-mail| By letter | By text | By video call |!A letter could take days or weeks.`)},
 {t:'The Great Fire of London',game:'run',tip:'The Great Fire of London began on 2 September 1666.',pic:'fire',q:bank(`
In which year was the Great Fire of London? |fire| 1666 | 1966 | 1066 |!Remember one, then three sixes: 1-6-6-6.
Where did the fire start? |bread| In a bakery | In a school | In a church |!Thomas Farriner’s bakery was in Pudding Lane.
What was the street called? || Pudding Lane | Baker Street | Cake Road |!Think of a baker making puddings.
Why did the fire spread so fast? |wood| Houses were wood and close together | It was snowing | Nobody was awake for a year |!Dry wood burns fast, and flames could jump across.
Who wrote about the fire in a diary? |notebook| Samuel Pepys | Guy Fawkes | Queen Victoria |!Pepys saw it and wrote down what happened.
What did Pepys bury to keep safe? |cheese-wedge| Cheese | Gold teeth | A cat |!He buried his Parmesan cheese in a garden.
What did people use to fight the fire? |bucket| Leather buckets of water | Fire engines with sirens | Helicopters |!There was no fire brigade like ours.
How long did the fire last? || About 4 days | 1 hour | 1 year |!It burned from Sunday until Wednesday or Thursday.
Which famous church burned down? |church| St Paul’s Cathedral | Westminster Abbey | York Minster |!Christopher Wren later built the new St Paul’s.
What were new houses made from after the fire? |brick| Brick and stone | Straw | Paper |!Brick and stone do not catch fire easily.`)},
 {t:'First flights and the Moon',game:'river',tip:'The Wright brothers flew in 1903. People walked on the Moon in 1969.',pic:'airplane',q:bank(`
Who flew the first aeroplane? |airplane| The Wright brothers | The Smith sisters | Neil Armstrong |!Orville and Wilbur Wright flew in 1903.
How long was the very first flight? || 12 seconds | 12 hours | 12 days |!It was very short, but it changed the world.
Who was the first person to walk on the Moon? |rocket| Neil Armstrong | Tim Peake | Wilbur Wright |!He stepped onto the Moon in July 1969.
In which year did people first walk on the Moon? |full-moon| 1969 | 1669 | 2019 |!It was more than 50 years ago, not hundreds.
What was the spacecraft mission called? |rocket| Apollo 11 | Titanic | Flyer 1 |!The Wright brothers’ plane was called the Flyer.
Which came first? || First aeroplane | Moon landing | The internet |!1903 is before 1969.
Who was the first woman to fly alone from England to Australia? |airplane| Amy Johnson | Florence Nightingale | Rosa Parks |!Amy Johnson flew there in 1930.
Which British astronaut went to the space station in 2015? |astronaut| Tim Peake | Neil Armstrong | Buzz Aldrin |!Armstrong and Aldrin were American.
Why do astronauts wear special suits? |astronaut| There is no air in space | It is windy | To look smart |!The suit gives them air and keeps them safe.
What did Armstrong call his small step? || One giant leap for mankind | One tiny hop | The end |!He meant it was huge for all people.`)},
 {t:'Famous nurses',game:'pop',tip:'Florence Nightingale and Mary Seacole both cared for soldiers.',pic:'health-worker',q:bank(`
What was Florence Nightingale called? || The Lady with the Lamp | The Iron Lady | The Snow Queen |!She walked round at night with a lamp.
What did Florence make better in hospitals? |soap| Cleanliness | Music | The gardens |!Clean wards stopped people getting ill.
Where was Mary Seacole born? |desert-island| Jamaica | Scotland | France |!Jamaica is an island in the Caribbean.
What did Mary Seacole open near the war? || The British Hotel | A zoo | A toy shop |!Soldiers could rest there and get food and care.
In which war did they help? || The Crimean War | World War Two | The Roman invasion |!It was in the 1850s.
What was Edith Cavell’s job? |health-worker| Nurse | Pilot | Baker |!She was a nurse in World War One.
Who did Edith Cavell help? || Soldiers from both sides | Only kings | Only children |!She said she must help everyone.
What do nurses do? |health-worker| Care for ill people | Put out fires | Fly planes |!They help people get better.
Did Mary Seacole give up when she was told no? || No, she paid her own way | Yes | She forgot |!She travelled to the war with her own money.
How do we know about people from long ago? |scroll| Letters, books and pictures | We guess | Magic |!Clues from the past are called sources.`)},
 {t:'People who made things fairer',game:'run',tip:'Some people in history were very brave and changed the rules.',pic:'raised-fist',q:bank(`
What did Rosa Parks refuse to do? |bus| Give up her bus seat | Eat lunch | Ride a bike |!In 1955 an unfair rule said she had to move because she was Black.
Where did Rosa Parks live? || America | England | Egypt |!She lived in Montgomery, Alabama.
What did Emily Davison want for women? |ballot-box-with-ballot| The right to vote | Bigger houses | Free cake |!She was a suffragette.
What were women who fought for the vote called? || Suffragettes | Astronauts | Pharaohs |!Suffrage means the right to vote.
What does fair mean? || Everyone is treated properly | Only winners matter | The tallest goes first |!Fair rules treat people with respect.
What did Rosa Parks’ action start? |bus| A bus boycott | A war | A race |!People stopped using the buses until the rule changed.
What is voting? |ballot-box-with-ballot| Choosing by counting everyone’s choice | Shouting | Running |!Each person gets a say.
Who gave the famous speech I have a dream? || Martin Luther King | Samuel Pepys | Walter Tull |!He wanted Black and white people treated the same.
What should you do if a rule seems unfair? || Talk about it calmly | Hit someone | Break things |!Rosa Parks was calm and strong.
Why do we remember brave people? || To learn from them | To forget them | To copy their hats |!Their stories help us be brave and kind.`)},
 {t:'Queens and inventors',game:'river',tip:'Elizabeth I and Victoria were both queens, about 300 years apart.',pic:'crown',q:bank(`
Which queen came first? |crown| Elizabeth I | Victoria | Elizabeth II |!Elizabeth I ruled more than 400 years ago.
Which queen ruled when the first trains spread across Britain? |locomotive| Victoria | Elizabeth I | Boudica |!Steam railways grew fast in Victoria’s time.
Who invented the World Wide Web? |globe-with-meridians| Tim Berners-Lee | William Caxton | Neil Armstrong |!He invented it in 1989.
What did William Caxton bring to England? |books| The printing press | The telephone | The car |!After that, books could be made quickly.
Before printing, how were books made? |pencil| Written by hand | On computers | By machines |!It could take months to copy one book.
Who is king of the United Kingdom since 2022? |crown| Charles III | Henry VIII | George V |!He became king after Queen Elizabeth II.
What does a monarch wear on special days? |crown| A crown | A helmet | A swimming cap |!A monarch is a king or a queen.
Who made the first phone call? |telephone| Alexander Graham Bell | Samuel Pepys | Tim Peake |!His name was Bell, like a phone bell.
Which one was invented last? || Smartphone | Printing press | Steam train |!Smartphones are very new.
How many years are in a century? || 100 | 10 | 50 |!A century is one hundred years.`)}
];
const geography=[
 {t:'Our United Kingdom',game:'run',tip:'The UK is England, Scotland, Wales and Northern Ireland.',pic:'castle',q:bank(`
How many countries make the UK? || 4 | 3 | 7 |!England, Scotland, Wales and Northern Ireland: that is 4.
What is the capital of England? || London | Cardiff | Belfast |!Cardiff is in Wales and Belfast is in Northern Ireland.
What is the capital of Scotland? |castle| Edinburgh | London | Cardiff |!Edinburgh has a big castle on a hill.
What is the capital of Wales? |dragon-face| Cardiff | Edinburgh | Belfast |!Cardiff is in Wales. The Welsh flag has a dragon.
What is the capital of Northern Ireland? || Belfast | London | Edinburgh |!Belfast is where the Titanic was built.
Which one is not in the UK? || France | Wales | Scotland |!France is across the English Channel.
Which country is at the top of the UK map? |world-map| Scotland | England | Wales |!Scotland is the furthest north.
What surrounds most of the UK? |water-wave| Sea | Desert | Ice |!The UK is on islands, so the sea is all around.
Which sea is between England and France? || English Channel | Irish Sea | North Pole |!Channel is also the name of the tunnel there.
Which sea is between Britain and Ireland? || Irish Sea | North Sea | Red Sea |!The name gives you a clue.
What is a capital city? |office-building| The main city of a country | The smallest town | A big letter |!The government is usually there.`)},
 {t:'Seven continents',game:'pop',tip:'Africa, Antarctica, Asia, Europe, North America, Oceania and South America.',pic:'globe-showing-europe-africa',q:bank(`
How many continents are there? |globe-showing-americas| 7 | 5 | 10 |!Count them: Africa, Antarctica, Asia, Europe, North America, Oceania, South America.
Which continent is the UK in? || Europe | Asia | Africa |!France, Spain and the UK are all in Europe.
Which is the biggest continent? |globe-showing-asia-australia| Asia | Europe | Oceania |!China and India are both in Asia.
Which continent is the coldest? |penguin| Antarctica | Africa | Asia |!It is at the South Pole and covered in ice.
Which continent has lions and the Sahara desert? |lion| Africa | Europe | Antarctica |!The Sahara is in the north of Africa.
Which continent is Australia in? |kangaroo| Oceania | Asia | Europe |!Some maps call it Australia or Australasia.
Which continent is Brazil in? |parrot| South America | Africa | Europe |!Brazil has the Amazon rainforest.
Which continent is Canada in? || North America | South America | Asia |!Canada and the USA are neighbours.
Which continent is China in? |panda| Asia | Africa | Oceania |!China is in the east of Asia.
Which animal lives in Antarctica? || Penguin | Polar bear | Lion |!Polar bears live at the other end, in the Arctic.`)},
 {t:'Five oceans',game:'river',tip:'Atlantic, Pacific, Indian, Arctic and Southern.',pic:'water-wave',q:bank(`
How many oceans are there? |water-wave| 5 | 7 | 3 |!There are 7 continents and 5 oceans.
Which is the biggest ocean? |whale| Pacific | Arctic | Indian |!The Pacific covers almost a third of the world.
Which ocean is between the UK and America? |sailboat| Atlantic | Indian | Southern |!Planes cross the Atlantic to get to New York.
Which ocean is the coldest and smallest? |snowflake| Arctic | Pacific | Atlantic |!It is at the North Pole.
Which ocean goes round Antarctica? |penguin| Southern | Arctic | Indian |!Antarctica is in the far south.
Which ocean is next to India? || Indian | Atlantic | Arctic |!The name gives you a clue.
What does ocean water taste of? || Salt | Sugar | Nothing |!Rivers carry salt from rocks into the sea.
Which is bigger? || An ocean | A pond | A lake |!Oceans are the largest areas of water.
What is on a globe in blue? |globe-showing-americas| Water | Grass | Snow |!Land is often green or brown.
Which one is an ocean? || Pacific | Europe | London |!Europe is a continent and London is a city.`)},
 {t:'Hot places and cold places',game:'pop',tip:'It is hot near the Equator and cold near the Poles.',pic:'sun',q:bank(`
What is the Equator? |globe-showing-europe-africa| A line round the middle of the Earth | A very tall hill | A kind of boat |!It is a pretend line that we draw on maps.
What is the weather like near the Equator? |sun| Hot | Freezing | Snowy |!The Sun is strongest there.
What is the weather like at the North Pole? |snowflake| Very cold | Very hot | Warm |!The Sun’s rays are weak at the Poles.
What would you pack for the Arctic? |gloves| Warm gloves | Flip-flops | A sun hat |!Think of ice and snow.
What would you pack for a hot desert? |desert| Sun hat and water | A sledge | Wool gloves |!It is hot and very dry.
Which animal is good at living in a hot place? || Camel | Polar bear | Walrus |!Polar bears and walruses have thick fat for the cold.
Where is the South Pole? |penguin| In Antarctica | In Africa | In England |!Antarctica is at the bottom of the globe.
Kenya is on the Equator. What is it like? |lion| Warm most of the year | Icy all year | Dark all year |!Places on the Equator stay warm.
What covers the ground at the Poles? || Ice and snow | Sand | Grass |!It is too cold for it to melt.
How is Kenya different from the UK? || It has lions in the wild | It has no people | It has no sky |!Compare the animals, weather and homes.`)},
 {t:'Seasons and weather',game:'run',tip:'Spring, summer, autumn, winter.',pic:'cloud-with-rain',q:bank(`
How many seasons are there in the UK? || 4 | 2 | 12 |!Spring, summer, autumn and winter.
Which season comes after winter? |tulip| Spring | Summer | Autumn |!Say them in order: winter, spring.
When do leaves fall from many trees? |fallen-leaf| Autumn | Spring | Summer |!Americans call autumn the fall.
Which season is the hottest in the UK? |sun| Summer | Winter | Spring |!June, July and August.
In which season are lambs often born? |ewe| Spring | Autumn | Winter |!Grass starts to grow again for them to eat.
Which month is in winter? |snowflake| January | July | May |!Winter is December, January and February.
What do we use to measure temperature? |thermometer| Thermometer | Ruler | Clock |!Thermo means heat.
When are the days longest in the UK? |sun| Summer | Winter | Autumn |!It stays light late in June.
A person who tells us the weather uses a... |world-map| weather map | menu | diary |!The little pictures show sun, cloud and rain.
Which weather makes puddles? || Rain | Sun | Wind |!Rain falls and collects on the ground.
What do we call a very strong wind with rain? || Storm | Breeze | Rainbow |!A breeze is a gentle wind.`)},
 {t:'Maps, hills and towns',game:'river',tip:'North is at the top of most maps.',pic:'compass',q:bank(`
Which direction is at the top of most maps? |compass| North | South | East |!Never Eat Shredded Wheat goes round from the top.
Which direction is opposite north? |compass| South | East | West |!North is up and south is down.
Which direction is opposite east? |compass| West | North | South |!East is on the right and west is on the left.
What does a map key do? |key| Explains the symbols | Opens a door | Starts a car |!Look at the key to see what each picture means.
Which one is made by people? || A bridge | A river | A mountain |!People build bridges. Rivers and mountains are natural.
Which one is natural? || A forest | A shop | A road |!Natural things were not built by people.
What is a very tall, steep piece of land? |mountain| Mountain | Valley | Beach |!A valley is the low land in between.
Where does land meet the sea? |beach-with-umbrella| At the coast | At the farm | At the station |!Beaches and cliffs are on the coast.
Where do ships load and unload? |ship| At a port | At an airport | In a forest |!Planes use airports. Ships use ports.
A place smaller than a town is a... |house| village | city | country |!City, town, village: from big to small.
What does a map from above look like? |world-map| What a bird sees | What a worm sees | What a fish sees |!It is called a bird’s-eye view.`)}
];
const computing=[
 {t:'Clear instructions',game:'run',tip:'An algorithm is a set of clear steps to do a job.',pic:'robot',q:bank(`
What is an algorithm? |robot| A set of steps | A kind of screen | A loud noise |!A recipe is an algorithm: do this, then this.
Forward 2, forward 1. How far did the robot go? |robot| 3 | 2 | 1 |!Add the steps: 2 + 1 = 3.
What do we call instructions a computer follows? |laptop| A program | A poem | A picture |!Computers follow a program exactly.
Which comes first when you wash your hands? |soap| Turn on the tap | Dry your hands | Rinse |!Think it through in order.
Which instruction is the clearest? |robot| Move forward 3 steps | Go over there | Move a bit |!A robot needs to know exactly how far.
Robot faces up and turns right. Now it faces... |robot| right | left | down |!Point your finger up and turn it to the right.
Forward 3, back 1. How far from the start? |robot| 2 | 4 | 3 |!3 − 1 = 2.
Does a computer guess what you mean? |laptop| No, it does what you say | Yes, always | Only at night |!It follows the steps, even if they are wrong.
Which one is an algorithm? || A recipe | A cloud | A spoon |!It has steps in order.
Left turn, left turn. Which way do you face now? || Backwards | The same way | Up |!Two quarter turns make a half turn.`)},
 {t:'Find the bug',game:'river',tip:'A bug is a mistake in a program. Fixing it is called debugging.',pic:'bug',q:bank(`
What is a bug in a program? |bug| A mistake | A ladybird | A prize |!It makes the program do the wrong thing.
What is fixing a program called? |bug| Debugging | Dancing | Printing |!You take the bug out, so it is de-bugging.
Put on shoes, put on socks. What is wrong? |socks| The order | The colour | The number |!Socks go on before shoes.
Program: jump, jump, clap. What happens last? |rabbit| Clap | Jump | Stop |!Read the steps from left to right.
Program: say hello 3 times. How many hellos? |speech-balloon| 3 | 1 | 4 |!Repeat it once for each number: 1, 2, 3.
The robot must go 4 steps, but the program says 3. Fix it. |robot| Add 1 step | Take away 1 | Turn round |!3 + 1 = 4.
What should you do after you write a program? |laptop| Test it | Hide it | Delete it |!Testing shows you if there is a bug.
Red, blue, red, blue. What comes next? || Red | Blue | Green |!It repeats: red, then blue.
The cat on screen should go right but goes left. What do you change? |cat| The direction | The sound | The colour |!Find the step that is wrong and change only that.
Guessing what a program will do is called... || predicting | printing | painting |!You read the steps and work it out first.`)},
 {t:'Computers all around us',game:'pop',tip:'Lots of everyday things have a computer inside.',pic:'laptop',q:bank(`
Which one has a computer inside? || A washing machine | A wooden chair | A teacup |!It follows a program to wash and spin.
What do we use to type? |keyboard| Keyboard | Speaker | Printer |!It has a button for each letter.
What puts words onto paper? |printer| Printer | Mouse | Screen |!A printer prints.
What do we use to point and click? |computer-mouse| Mouse | Speaker | Lamp |!It moves the arrow on the screen.
Where do you keep work so you can open it later? |file-folder| In a saved file | On the floor | In the bin |!Save it and give it a name.
Which one takes photos? |camera| Camera | Speaker | Keyboard |!Phones and tablets have cameras too.
What does a shop scanner read? |shopping-cart| The barcode | The smell | The price tag colour |!The black lines tell the till what it is.
How do traffic lights know when to change? |vertical-traffic-light| A computer controls them | A bird tells them | They guess |!They follow a program.
What should you name a file about frogs? |frog| Frogs | File 1 | Asdf |!A clear name helps you find it again.
Where does sound come out? |speaker-high-volume| Speaker | Keyboard | Mouse |!Speakers play sound.`)},
 {t:'Safe and kind online',game:'run',tip:'Keep private things private. Tell a grown-up if you are worried.',pic:'locked',q:bank(`
Which one is private? |locked| Your address | Your favourite colour | A joke |!It tells people where you live, so keep it safe.
Someone you do not know sends a message. What do you do? || Tell a grown-up | Meet them | Send your photo |!You do not know who they really are.
You see something scary online. What do you do? || Stop and tell a grown-up | Keep it secret | Show your friends |!It is not your fault, and they can help.
Who can help you online? || A parent or teacher | A stranger | Nobody |!Pick a grown-up you trust.
What should you be online? || Kind | Mean | Rude |!Real people read your words.
Who should know your password? |key| You and your parent or carer | Your friends | Everyone |!A password is like a key to your house.
A game asks for your full name. What do you do? |video-game| Ask a grown-up first | Type it in | Add your address |!Your full name is private.
Is everyone online who they say they are? || No | Yes | Only at weekends |!People can pretend.
A friend does not want their photo shared. You... |camera| do not share it | share it anyway | share it twice |!Always ask, and listen to the answer.
You have been on the tablet a long time. What is a good idea? || Take a break and move | Keep going all night | Sit closer |!Eyes and bodies need a rest.`)}
];
const art=[
 {t:'Colours',game:'pop',tip:'Mix two primary colours to make a new one.',pic:'artist-palette',q:[mix2('What do these two make?','#f5d312','#2b62d9','Green','Purple','Orange','Yellow and blue make green, like leaves.'),mix2('What do these two make?','#e0252f','#f5d312','Orange','Green','Purple','Red and yellow make orange.'),mix2('What do these two make?','#e0252f','#2b62d9','Purple','Green','Orange','Red and blue make purple.'),mix2('What do these two make?','#e0252f','#ffffff','Pink','Brown','Grey','White makes a colour lighter. Light red is pink.'),mix2('What do these two make?','#1d1a22','#ffffff','Grey','Pink','Green','Black and white make grey.'),...bank(`
Which three are the primary colours? |artist-palette| Red, yellow and blue | Green, pink and grey | Black, white and brown |!You cannot mix these from other paints.
Which one is a warm colour? |fire| Red | Blue | Green |!Think of fire and the Sun.
Which one is a cool colour? |ice| Blue | Orange | Red |!Think of ice and water.
How do you make blue lighter? |artist-palette| Add white | Add black | Add red |!White makes a tint, which is lighter.
How do you make red darker? |artist-palette| Add a little black | Add white | Add water |!Black makes a shade, which is darker.`)]},
 {t:'Draw, paint, make',game:'river',tip:'Try different lines, shapes and textures.',pic:'paintbrush',q:bank(`
What do we call how something feels? || Texture | Tempo | Total |!Rough, smooth and bumpy are textures.
Which line goes up and down in points? || Zigzag | Straight | Wavy |!It looks like the letter Z again and again.
Sticking paper and fabric to make a picture is... |scissors| collage | sketching | carving |!Collage comes from a word for glue.
Making a shape from clay is... || sculpture | printing | drawing |!You can look at it from every side.
Dipping a potato in paint and pressing it down is... |potato| printing | weaving | carving |!It leaves the same shape every time.
What gives a soft, smudgy black line? || Charcoal | Felt pen | Crayon |!Charcoal is burnt wood.
Something that repeats is a... || pattern | portrait | puddle |!Spots, stripes, spots, stripes.
A picture of yourself is a... |mirror| self-portrait | landscape | map |!Portrait means a picture of a person.
What should you do with brushes after painting? |paintbrush| Wash them | Leave them | Hide them |!Dry paint makes them hard.
Which one feels rough? || Tree bark | A mirror | Silk |!Imagine running your finger over it.`)},
 {t:'Looking at artists',game:'run',tip:'Say what you see, then say what you like about it.',pic:'framed-picture',q:bank(`
Who painted The Starry Night? |star| Vincent van Gogh | L. S. Lowry | Henry Moore |!He used thick, swirly paint.
What is L. S. Lowry famous for? |factory| Busy streets with matchstick people | Sunflowers | Water lilies |!He painted factories and crowds in the north of England.
Andy Goldsworthy makes art from... |fallen-leaf| leaves, stones and ice | old cars | plastic toys |!He works outdoors with natural things.
Yayoi Kusama is famous for... || spots | horses | castles |!She covers everything in dots.
What is a gallery? |framed-picture| A place to see art | A place to swim | A kind of paint |!Many galleries are free to visit.
Someone who makes pots is a... |amphora| potter | plumber | pilot |!Pots and potter begin the same way.
Piet Mondrian painted with... || straight lines and squares of colour | only green dots | tiny animals |!Red, yellow and blue boxes with black lines.
What does an illustrator do? |open-book| Draws pictures for books | Drives a bus | Sells shoes |!The pictures in a book are illustrations.
Your friend likes a picture and you do not. Is that all right? || Yes | No | Only on Fridays |!People can like different art.
What is a good way to talk about art? || Say what you notice and why you like it | Laugh at it | Say nothing |!Use colour, shape and feeling words.`)}
];
const dt=[
 {t:'Plan it and make it',game:'run',tip:'Think, draw, make, then check.',pic:'hammer-and-wrench',q:bank(`
What do you do before you start making? |pencil| Plan and draw your idea | Tidy up | Sell it |!A plan helps you know what you need.
What joins two pieces of paper? || Glue | Water | A ruler |!Glue is sticky when it dries.
What tool cuts paper? |scissors| Scissors | Spoon | Brush |!Hold them with the points away from you.
What joins two pieces of fabric? |sewing-needle| Needle and thread | Paint | A hammer |!Sewing uses stitches.
What is a template? || A shape to draw round | A loud sound | A kind of glue |!It helps you make pieces the same size.
You finish your puppet. What do you do next? || Check if it works well | Throw it away | Start eating |!Ask what is good and what could be better.
Who is a birthday card for? |birthday-cake| The person having a birthday | The postman | A cat |!Think about who will use what you make.
How should you carry scissors? |scissors| Closed, blades in your hand | Open and running | In your mouth |!Hold the closed blades so nobody gets hurt.
What does design mean? |pencil| Plan how something will look and work | Break it | Buy it |!Designers think before they make.
Which one would you use to measure wood? |straight-ruler| Ruler | Spoon | Glue |!Measure first, then cut.`)},
 {t:'Strong structures',game:'pop',tip:'A wide base helps a tower stand up.',pic:'brick',q:bank(`
Which tower is hardest to knock over? || One with a wide base | One with a tiny base | One on a ball |!A wide base keeps it steady.
How can you make paper stronger? |scroll| Fold it or roll it | Wet it | Rip it |!A folded paper bridge can hold more.
Which pig’s house was strongest? |brick| Bricks | Straw | Sticks |!The wolf could not blow the brick house down.
What does stable mean? || It does not fall over | It is very tall | It is painted |!A stable chair does not wobble.
Which shape is used to make bridges strong? |bridge-at-night| Triangle | Heart | Star |!Triangles do not squash out of shape easily.
What holds up a table? || Legs | A cloth | Plates |!Take one leg away and it may tip.
How are bricks laid in a wall? |brick| So the joins do not line up | In one tall stack | Any way |!Overlapping bricks lock together.
Which is stiffer? || Thick card | Tissue paper | String |!Stiff things do not bend easily.
What could make a wobbly tower better? || Heavier blocks at the bottom | Heavier blocks on top | More wind |!Keep the weight low.
Which one is a structure? || A bridge | A song | A smell |!Structures are things that are built.`)},
 {t:'Wheels, levers and sliders',game:'river',tip:'A wheel turns on an axle.',pic:'wheel',q:bank(`
What rod joins two wheels? |wheel| An axle | A lever | A lid |!The wheels turn on the axle.
What shape must a wheel be? |wheel| A circle | A square | A triangle |!A circle rolls smoothly.
A see-saw is a... || lever | wheel | slider |!It tips up and down on a middle point.
What does a slider do in a pop-up book? |open-book| Moves in and out or side to side | Spins round | Makes a noise |!You pull the strip to slide it.
Which one has wheels and axles? |bicycle| A bike | A boat | A kite |!Look for things that roll.
Which one is a lever? |scissors| Scissors | A plate | A sock |!They turn on the pin in the middle.
Your toy car will not roll. What do you check? |automobile| The wheels can turn | The colour | The name |!If the axle is stuck, the wheels cannot turn.
What does a winding handle do on a well? |bucket| Pulls the bucket up | Fills the sky | Opens a door |!The rope wraps round as you turn.
How many wheels does a tricycle have? || 3 | 2 | 4 |!Tri means three, like in triangle.
Which one moves by rolling? || A skateboard | A sledge | A boat |!A sledge slides. It has no wheels.`)},
 {t:'Food and where it comes from',game:'run',tip:'All our food comes from plants or animals.',pic:'carrot',q:bank(`
Where do carrots grow? |carrot| Under the ground | On trees | In the sea |!We eat the root of the carrot plant.
Where do apples grow? |red-apple| On trees | Under the ground | On a vine in water |!You pick apples in an orchard.
Which food comes from an animal? || Egg | Potato | Rice |!Hens lay eggs. Potato and rice are plants.
What is cheese made from? |cheese-wedge| Milk | Flour | Apples |!Most cheese starts as cow’s milk.
Which food comes from a plant? || Peas | Fish | Ham |!Peas grow in pods.
What do you do before you cook? |soap| Wash your hands | Lick the spoon | Put on gloves for snow |!Clean hands keep germs out of food.
Which one is a healthy lunch? |sandwich| Sandwich, fruit and water | Three doughnuts | A bag of sweets |!It has different kinds of food.
Who grows our food? |tractor| Farmers | Dentists | Pilots |!Farmers grow crops and look after animals.
What should an adult help you with? |kitchen-knife| Sharp knives and hot ovens | Washing a pear | Stirring cold milk |!They can cut or burn you.
How many portions of fruit and vegetables a day? |green-salad| At least 5 | Only 1 | None |!Remember 5 A Day.`)}
];
const music=[
 {t:'Instruments',game:'pairs',tip:'Match the picture to the name.',pic:'drum',pairs:pairs(`drum:drum,guitar:guitar,trumpet:trumpet,violin:violin,flute:flute,maracas:maracas,bell:bell,musical-keyboard:keyboard,accordion:accordion,banjo:banjo`),q:bank(`
Which one do you hit? |drum| Drum | Flute | Violin |!You blow a flute and bow a violin.
Which one do you blow? |trumpet| Trumpet | Guitar | Drum |!Air makes the sound in a trumpet.
Which one has strings? |guitar| Guitar | Drum | Bell |!You pluck or strum the strings.
Which one do you shake? |maracas| Maracas | Violin | Trumpet |!There are little beads or seeds inside.
Which one is tuned and can play a melody? || Xylophone | Drum | Shaker |!Each bar plays a different note.`)},
 {t:'High, low, loud, quiet',game:'river',tip:'Pitch is high or low. Tempo is fast or slow.',pic:'musical-notes',q:bank(`
Which animal makes a high sound? || Bird | Lion | Cow |!Small animals often make high sounds.
Which one makes a low sound? || A big drum | A whistle | A tiny bell |!Big things often make low sounds.
What does tempo mean? |musical-notes| How fast or slow | How loud | How old |!Clap fast, then clap slow. That is tempo.
What does pitch mean? |musical-notes| How high or low | How fast | How long |!A mouse has a high voice, a bear has a low one.
Music for sleeping should be... |bed| quiet and slow | loud and fast | very bumpy |!A lullaby is calm.
Music for marching should be... || steady | sleepy | silent |!Left, right, left, right needs a steady beat.
What is the steady tick you can clap to? |drum| The beat | The title | The end |!It is like your heartbeat.
When there is no sound in music it is a... || rest | jump | shout |!A rest is a short silence.
Getting louder and louder is like... |lion| a lion coming closer | a mouse asleep | snow falling |!Sounds are louder when they are near.
Which one is the loudest? || Thunder | A whisper | A ticking watch |!Think how far away you can hear it.`)},
 {t:'Singing and listening',game:'pop',tip:'Sit up tall, breathe, and listen to the others.',pic:'microphone',q:bank(`
What helps you sing well? |microphone| Standing tall and breathing | Holding your nose | Lying on your tummy |!Your lungs need space for air.
The part of a song that comes again and again is the... |musical-notes| chorus | verse | title |!The verse words change. The chorus stays the same.
Many people playing instruments together is an... |violin| orchestra | orange | audience |!An audience listens.
People singing together is a... |microphone| choir | team | queue |!A choir sings.
Who shows an orchestra when to play? |violin| The conductor | The driver | The chef |!A conductor waves a baton.
Clap, clap, stamp. Clap, clap... what comes next? || Stamp | Clap | Sing |!Say the pattern: clap, clap, stamp.
What should you do when others perform? || Listen quietly | Shout | Walk about |!Then clap at the end.
A short poem you can sing or chant is a... || rhyme | recipe | receipt |!Twinkle, twinkle, little star.
Which song is for birthdays? |birthday-cake| Happy Birthday to You | Jingle Bells | Baa Baa Black Sheep |!We sing it when the candles are lit.
The Carnival of the Animals is music about... |elephant| animals | cars | cakes |!A double bass plays the elephant.`)}
];
const pe=[
 {t:'Run, jump, throw, catch',game:'run',tip:'Keep your eyes on the ball.',pic:'basketball',q:bank(`
How do you catch a ball? |basketball| Watch it with hands ready | Close your eyes | Turn round |!Your eyes tell your hands where to go.
How do you land safely from a jump? || Bend your knees | Keep legs stiff | Land on your head |!Bent knees are like springs.
What should your arms do when you run? |person-running| Swing | Stay still | Hold your ears |!Swinging arms help you go faster.
Why do we warm up? |person-running| To get our bodies ready | To get wet | To go to sleep |!Warm muscles are less likely to hurt.
What does your heart do when you run? |person-running| Beats faster | Stops | Beats slower |!It sends more blood to your muscles.
You throw to a friend. Where do you aim? || At their hands | At their face | At the sky |!Make it easy for them to catch.
Hopping is jumping on... || one foot | two feet | your hands |!Try it: one foot up, one foot hops.
How do you run in a busy hall? || Look for spaces | Look at your shoes | Close your eyes |!Then you will not bump into people.
What should you drink after PE? |droplet| Water | Gravy | Cola |!You lose water when you sweat.
What do you wear on your feet for running? |running-shoe| Trainers | Slippers | Wellies |!Trainers grip the ground.`)},
 {t:'Playing as a team',game:'pop',tip:'Take turns, pass, and be kind.',pic:'soccer-ball',q:bank(`
Your friend is near the goal. What can you do? |soccer-ball| Pass to them | Hide the ball | Go home |!A team works together.
Trying to score is... |goal-net| attacking | defending | resting |!The team with the ball attacks.
Stopping the other team is... || defending | attacking | clapping |!You defend your own goal.
You lose a game. What do you say? || Well played | Not fair | Go away |!Being a good sport means being kind when you lose.
What should you do with the rules? || Follow them | Change them alone | Ignore them |!Rules keep the game safe and fair.
A friend falls over. What do you do? |adhesive-bandage| Stop and help | Laugh | Run past |!Tell a grown-up if they are hurt.
Someone has no partner. What do you do? || Ask them to join you | Look away | Point at them |!Everyone should have fun.
Which game uses a racket? |tennis| Tennis | Football | Tag |!You hit the ball with the strings.
Which game uses a bat? |cricket-game| Cricket | Netball | Swimming |!The batter tries to hit the ball and run.
In tag, what do you do when chased? || Dodge and change direction | Stand still | Sit down |!Quick turns make you hard to catch.`)},
 {t:'Balance and dance',game:'river',tip:'Hold still, be strong, and move to the beat.',pic:'person-cartwheeling',q:bank(`
What helps you balance on one foot? || Look at one spot | Spin round | Close your eyes |!A still thing to look at keeps you steady.
Which part of you is strong in a balance? || Your tummy muscles | Your hair | Your ears |!A tight tummy keeps you still.
Making your body long and thin is a... || stretch | curl | hop |!Reach up tall like a pencil.
Making your body small and round is a... || tuck | star | stretch |!Hug your knees.
Several moves in order make a... |person-cartwheeling| sequence | sandwich | score |!Balance, roll, jump, finish.
How should you finish a gymnastics move? || Still and tall | Fall over | Run off |!Hold it and count to three.
What do dancers listen to? |musical-notes| The beat | The clock | The door |!Move your feet on each beat.
How would you dance like a snowflake? |snowflake| Lightly and slowly | Stamping hard | Lying still |!Snowflakes float down gently.
How would you dance like an elephant? |elephant| Slow, heavy steps | Tiny, quick hops | Spinning fast |!Elephants are big and heavy.
Who puts out heavy PE mats? || Several people with a teacher | One child alone | Nobody |!Lift together and bend your knees.`)}
];
const re=[
 {t:'Special places',game:'pairs',tip:'People from different faiths have special places to pray.',pic:'church',pairs:pairs(`church:Church,mosque:Mosque,synagogue:Synagogue,hindu-temple:Mandir,candle:Candle,open-book:Holy book,folded-hands:Prayer`),q:bank(`
Where do Christians go to worship? |church| Church | Mosque | Synagogue |!A church often has a cross.
Where do Muslims go to worship? |mosque| Mosque | Church | Mandir |!Many mosques have a dome and a tall tower.
Where do Jewish people go to worship? |synagogue| Synagogue | Mosque | Church |!The Torah scrolls are kept there.
Where do Hindus go to worship? |hindu-temple| Mandir | Synagogue | Church |!Mandir is another word for a Hindu temple.
Where do Sikhs go to worship? || Gurdwara | Mosque | Church |!Everyone can share a free meal there.`)},
 {t:'Special days',game:'run',tip:'Festivals help people remember important stories.',pic:'diya-lamp',q:bank(`
What do Christians remember at Christmas? |christmas-tree| The birth of Jesus | The first aeroplane | The New Year |!Nativity plays tell this story.
What do Christians remember at Easter? |hatching-chick| Jesus rising from the dead | Noah’s boat | The Great Fire |!Eggs are a sign of new life.
Which festival has lamps called divas? |diya-lamp| Diwali | Easter | Eid |!Diwali is called the festival of lights.
What do many Muslims do in Ramadan? |crescent-moon| Fast in the daytime | Fly kites | Paint eggs |!Fast means not eating or drinking from dawn to sunset.
Which festival comes after Ramadan? |crescent-moon| Eid al-Fitr | Diwali | Christmas |!Families share food and gifts.
What is the Jewish day of rest called? |candle| Shabbat | Monday | Vaisakhi |!It starts on Friday evening with candles.
How many days does Hanukkah last? |menorah| 8 | 2 | 12 |!One more candle is lit each night.
Which story is told at Diwali? |diya-lamp| Rama and Sita | Jonah and the whale | The three pigs |!Lamps welcomed Rama and Sita home.
What do people often do at festivals? |wrapped-gift| Share food with family | Go to bed at noon | Stay silent all year |!Sharing is part of many festivals.
What do you say to a friend at their festival? || Something kind, like Happy Eid | Nothing | That is silly |!Being interested shows respect.`)},
 {t:'Stories with a message',game:'river',tip:'Many faith stories teach us how to treat others.',pic:'open-book',q:bank(`
In the Good Samaritan, what did the Samaritan do? || Helped a hurt stranger | Walked past | Took his bag |!The story teaches us to help anyone who needs it.
Who built a big boat for animals? |sailboat| Noah | David | Moses |!Two of each animal went on the ark.
What did David use against Goliath? |rock| A sling and a stone | A sword | A dragon |!David was small but brave.
What does the lost sheep story show? |ewe| Everyone matters | Sheep are silly | Hills are high |!The shepherd looked for just one sheep.
Who was put in a basket on the river as a baby? |baby| Moses | Noah | Jonah |!His sister watched to keep him safe.
What is a Christian holy book called? |open-book| Bible | Qur’an | Torah |!It has the Old and New Testaments.
What is the Muslim holy book called? |open-book| Qur’an | Bible | Atlas |!Muslims treat it with great care.
What is the Jewish holy scroll called? |scroll| Torah | Bible | Diary |!It is written by hand in Hebrew.
In the Buddhist story, what does the kind prince do for the hurt swan? || Looks after it | Chases it | Sells it |!Siddhartha saved the swan and set it free.
What is a moral? || The lesson in a story | A kind of cake | The front cover |!Ask: what does this story teach me?`)},
 {t:'Being kind together',game:'pop',tip:'Treat other people as you want to be treated.',pic:'handshake',q:bank(`
What is the Golden Rule? || Treat others as you want to be treated | Always win | Keep all the gold |!Many religions teach it.
A new child is alone at playtime. What do you do? || Ask them to play | Stare | Run away |!Think how you would feel.
You broke a friend’s toy. What do you do? |teddy-bear| Say sorry and try to fix it | Hide it | Blame the dog |!Telling the truth helps put things right.
Your friend prays before eating. You... |folded-hands| wait quietly | laugh | eat their lunch |!Being patient shows respect.
What can we do with toys we do not need? |teddy-bear| Give them to others | Break them | Throw them in a river |!Many faiths teach people to share.
What does respect mean? || Showing you care about others | Shouting loudest | Being first |!Listen, be polite and be fair.
A friend wears a turban. What could you say? || Tell me about it, please | Take it off | That is odd |!Ask kindly. Many Sikhs wear one as part of their faith.
Do all people believe the same things? || No, and that is all right | Yes | Only grown-ups |!We can be different and still be friends.
How do you behave in someone’s place of worship? || Quietly and politely | Noisily | Any way you like |!You may need to take off your shoes or cover your head.
Which one is a promise? |handshake| I will help you tomorrow | I like jam | It is raining |!A promise is something you say you will do.`)}
];
Object.assign(GRADE_LEVELS[2],{english,science,history,geography,computing,art,dt,music,pe,re});
}
