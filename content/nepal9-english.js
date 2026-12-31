/* NEPAL CLASS 9 ENGLISH, a whole school year: 32 weeks, five lessons in every week.
   Kinds of texts and language work follow the eighteen units of Nepal's Class 9 English book. The passages here are our own.
   Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(109,'english'), {R,pick,shuf} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:[].concat(h)});
const fill = L => () => { const [t,a,x,y,p] = pick(L); return q(t,a,[x,y],t.includes('___') ? t.replace('___',a) : a,p) };
const match = (L,ask,tell) => () => { const [a,x,y] = shuf(L); return q(ask(a[0]),a[1],[x[1],y[1]],tell(a)) };
/* who, one person or many, was or were */
const who = [['I',0,'was'],['We',0,'were'],['They',0,'were'],['He',1,'was'],['She',1,'was'],['Pemba',1,'was'],['The children',0,'were'],['My uncle',1,'was']];
/* base, with s, past, past participle, ing, the rest */
const V = [['write','writes','wrote','written','writing','a poem'],['build','builds','built','built','building','a bridge'],['catch','catches','caught','caught','catching','a fish'],['teach','teaches','taught','taught','teaching','the class'],['bring','brings','brought','brought','bringing','some tea'],['drive','drives','drove','driven','driving','a jeep'],['wear','wears','wore','worn','wearing','a daura'],['find','finds','found','found','finding','the path'],['grow','grows','grew','grown','growing','cardamom'],['fly','flies','flew','flown','flying','a kite'],['buy','buys','bought','bought','buying','a carpet'],['tell','tells','told','told','telling','a story'],['throw','throws','threw','thrown','throwing','the ball'],['make','makes','made','made','making','sel roti'],['paint','paints','painted','painted','painting','the wall'],['win','wins','won','won','winning','the race']];
const low = w => w.replace(/^(We|They|He|She|My|The)/,x => x.toLowerCase());

const cap = s => s[0].toUpperCase()+s.slice(1);

COURSE[109].english = [
/* ---- first term ---- */
wk('A yoga trek: reading a travel page','Scan for facts: days, price, height, what is included.','hiking-boot',{f:`
“5 days, 4 nights. Highest point: Poon Hill, 3,210 m.” How high will you go? |snow-capped-mountain| 3,210 metres | 5 metres | 4,000 metres
“Yoga at sunrise, walking until lunch, free afternoons.” When do walkers rest? |sunrise-over-mountains| In the afternoon | At sunrise | Before lunch
“Price includes meals and a guide, not flights.” What must you pay for extra? |airplane| Flights | Meals | The guide
“Bring warm layers. Nights drop below zero.” What will the nights be like? |thermometer| Freezing | Hot | Rainy
“Suitable for beginners.” Who can join? || People new to trekking | Only experts | Only guides
“Itinerary” means... || a plan of a journey | a mountain top | a yoga mat
“Breathtaking view” means the view is... |mountain| very beautiful | bad for your lungs | hidden
“Ascend” means... || go up | come down | sit still
The opposite of “ascend” is... || descend | attend | pretend
Choose the correct one. || We set off at dawn. | We set of at dawn. | We set off in dawn.
“Accommodation” on a travel page means... |hut| a place to stay | a kind of food | a ticket
Which sentence is an opinion? || It is the best trek in Nepal. | The trek takes five days. | Poon Hill is 3,210 m high.
What is the main aim of a travel page? || To make you want to go | To warn you to stay home | To teach grammar`}),
wk('A poem of snow and woods','A poem can say one thing and mean more. Look for the feeling.','snowflake',{f:`
In Robert Frost’s famous poem a traveller stops to watch the woods fill with... |snowflake| snow | leaves | birds
The traveller’s horse seems puzzled because... |horse| there is no farmhouse near | it is hungry for hay | the road is new
Why can the traveller not stay? || There are promises to keep | The horse has run away | The woods are on fire
The traveller still has far to go before... |sleeping-face| sleep | breakfast | school
“Miles to go” may also stand for... || duties left in life | a sports race | a map
When poets repeat a line, they want to... || make us think about it again | fill the page | hide a mistake
“Promises” in the poem are best understood as... |handshake| duties | presents | songs
Woods that are “lovely, dark and deep” make the traveller feel... |evergreen-tree| drawn to stay | angry | bored
Words that end with the same sound, like snow and though, are... || rhymes | verbs | commas
A group of lines in a poem is a... || stanza | chapter | scene
The person who speaks in a poem is the... || speaker | printer | reader
“The only other sound’s the sweep of easy wind.” The scene is... |leaf-fluttering-in-wind| quiet | noisy | crowded
Which sense does “the sweep of easy wind” use? |ear| Hearing | Taste | Smell`}),
wk('Telehealth: a doctor on the screen','Find the main idea of each paragraph first.','stethoscope',{f:`
“Telehealth lets a patient in Humla talk to a doctor in Kathmandu.” What is telehealth? |laptop| Health care from far away | A TV show | A new pill
“Use of telehealth rose sharply when people had to stay home.” It rose sharply means... |chart-increasing| it grew fast | it fell | it hurt
Which patient is best helped by telehealth? |mobile-phone| One who lives far from a hospital | One who needs an operation now | One with a broken phone
What does telehealth need? |antenna-bars| A phone and the internet | A big hospital bed | An ambulance
One problem with telehealth is that the doctor... || cannot touch the patient | is never trained | speaks too loudly
“Remote” in “remote village” means... |hut| far away | very rich | very new
“Consult a doctor” means... || ask for medical advice | pay for school | become a doctor
“Acceleration” means... || speeding up | slowing down | stopping
Choose the correct one. || Many patients have used it since 2020. | Many patients use it since 2020. | Many patients are used it since 2020.
“Symptoms” of flu are... |face-with-thermometer| fever and cough | pills and drops | doctors and nurses
Which word joins two opposite ideas? || however | and | also
“The service is cheap. ___, it needs good internet.” Choose the best word. || However | Therefore | Because`}),
wk('Health is wealth: writing a paragraph','Topic sentence, then support, then a closing line.','green-salad',{f:`
What does a topic sentence do? || Gives the main idea | Ends the story | Lists the words
Which one is the best topic sentence? |person-running| Exercise keeps us healthy in many ways. | My shoes are blue. | Then I went home.
Which detail supports “Clean hands stop disease”? |soap| Soap washes germs away. | My soap smells of roses. | I have ten fingers.
Which line does not belong in a paragraph on sleep? |bed| Football has eleven players. | Sleep rests the brain. | Teenagers need about nine hours.
Which one closes a paragraph well? || In short, good habits build good health. | First of all, wash your hands. | For example, eat fruit.
“Balanced diet” means... |pot-of-food| the right mix of foods | food on a scale | no food
“Hygiene” means... |toothbrush| keeping clean | being rich | sleeping late
Choose the correct one. || Neither tea nor coffee is a food. | Neither tea nor coffee are a food. | Neither tea or coffee is a food.
Choose the correct one. |glass-of-milk| Too much sugar is harmful. | Too many sugar is harmful. | Too much sugars are harmful.
“Prevention is better than cure” means... || stop it before it starts | medicine is best | doctors are bad
Which joining word gives an example? || for instance | however | at last
Which joining word adds one more point? || moreover | but | although`,m:[fill([['How ___ water do you drink?','much','many','few','droplet'],['How ___ hours do you sleep?','many','much','little','bed'],['There is ___ salt in this soup. Add some.','little','few','many','salt'],['Only a ___ students are absent today.','few','little','much']])]}),
wk('A cat, a mouse and phrasal verbs','A phrasal verb is a verb + a small word: give up, run after.','cat-face',{f:`
“Thomas crept in. Jerry ran off with the cheese.” What did Jerry do? |mouse-face| Escaped with the cheese | Gave back the cheese | Slept on the cheese
“Crept” is the past of... || creep | cry | crash
In a story, the problem between two characters is the... || conflict | title | full stop
“Run after” means... |cat-face| chase | arrive late | escape
“Give up” means... || stop trying | hand out | stand up
“Look after” means... |baby| take care of | search for | see behind
“Look for” means... |magnifying-glass-tilted-left| search | admire | copy
“Put off” means... |calendar| delay | wear | light
“Turn down an offer” means... || refuse it | accept it | write it
“Put up with noise” means... || bear it | make it | record it
“Get over an illness” means... || recover | catch it | hide it
“Break down” about a car means... |automobile| stop working | go faster | be sold
“Bring up a child” means... || raise the child | lift the child | call the child`,m:[fill([['Please ___ after my dog this week.','look','see','watch','dog'],['The match was put ___ because of rain.','off','up','in','soccer-ball'],['Never give ___!','up','off','out'],['The bus broke ___ near Mugling.','down','up','out','bus'],['We ran ___ of milk.','out','off','up','glass-of-milk'],['Turn ___ the lights before you leave.','off','over','into','light-bulb'],['She takes ___ her mother. They look alike.','after','off','over']])]}),
wk('Dance, market and simile','like or as ... as makes a simile. A metaphor says it is.','woman-dancing',{f:`
“She danced like a leaf in the wind.” This is a... |leaf-fluttering-in-wind| simile | metaphor | question
“The market is a beehive.” This is a... |honeybee| metaphor | simile | rhyme
“The market is a beehive” means it is... || busy and noisy | full of honey | small and quiet
“As light as a feather” means... |feather| very light | very old | very soft
“As brave as a...” Choose the best word. |lion| lion | rabbit | pillow
“The drums laughed” is an example of... |drum| personification | a list | a fact
“Bargain” in a market means... |shopping-bags| talk to lower the price | shout for help | run away
“Can you bring the price down a little?” Where would you hear this? || At a market stall | In an exam hall | In a library
“Graceful” about a dancer means... |ballet-shoes| smooth and beautiful | heavy | late
Choose the most polite way to ask a price. || Could you tell me how much this is? | How much? Quick! | You! Price!
“Stroll” means... || walk slowly for pleasure | run a race | fall down
“Vendor” means... || a person who sells | a kind of dance | a big shop
Words that copy a sound, like clap and jingle, are... |clapping-hands| onomatopoeia | adverbs | plurals`}),
wk('Is it real? A thoughtful essay on loss','A writer can be calm about a sad topic. Look for tone.','candle',{f:`
“We lose the person, but not the love.” What stays with us? |red-heart| The love | The body | The anger
The tone of “We lose the person, but not the love” is... || calm and kind | funny | cruel
“Grief” means... |candle| deep sadness after a loss | great joy | a bad dream
A friend has lost a grandparent. What is best to say? |hugging-face| I am so sorry. I am here for you. | Cheer up at once! | It does not matter.
A formal message of sympathy is called... || condolence | congratulation | complaint
“She passed away” is a gentle way to say... || she died | she walked past | she won
A softer way to say something hard is a... || euphemism | rhyme | headline
“Immortal” means... || never dying | very small | not honest
In “immortal” the prefix im- means... || not | again | before
“Fiction” means... || something made up | something proved | something eaten
The writer’s attitude shown by the words is the... || tone | index | margin
“Memories are lamps in a dark room.” Memories are compared to... |diya-lamp| lamps | rooms | walls
Someone who feels low for many weeks should... || talk to a person they trust | hide it | stop eating`}),
wk('Crossing the Bar: a sea poem','A sea journey can stand for life and death.','sailboat',{f:`
“Sunset and evening star, and one clear call for me!” What time of day is it? |sunset| Evening | Noon | Early morning
Tennyson wrote “Crossing the Bar” near the end of his life. The sunset stands for... || the end of life | a holiday | bad weather
“May there be no moaning of the bar.” The speaker does not want... || people to be sad | any food | a big ship
The “bar” in the poem is... |water-wave| a bank of sand | a sweet shop | an iron gate
The speaker hopes to see the “Pilot” face to face. The Pilot stands for... || God | a sailor friend | a bus driver
The speaker’s mood in the poem is... || calm and hopeful | angry | bored
“I put out to sea” means... |sailboat| I set sail | I put out a fire | I drew the sea
“Twilight and evening bell” appeal to sight and... |bell| hearing | taste | touch
A picture that stands for a bigger idea is a... || symbol | comma | noun
“Farewell” means... |waving-hand| goodbye | welcome | thank you
Rhyme pattern of star, me, bar, sea: || abab | aabb | aaaa
An extended metaphor runs... || through the whole poem | in one word only | outside the poem`}),
wk('Why sorry does not always translate','The same word can do different jobs in different cultures.','globe-showing-asia-australia',{f:`
“In some countries, sorry admits a fault. In others, it only shows care.” What can this cause? |thinking-face| Misunderstanding | Better roads | A new alphabet
“I am sorry to hear that your cat is ill.” Here sorry shows... |cat-face| sympathy | a fault | a joke
“I am sorry I broke your cup.” Here sorry shows... || a fault | sympathy | surprise
Which one is a full apology? || Sorry I was late. I will leave earlier. | Whatever. | You are too strict.
“It was my fault” means... || I was to blame | I fell | I was proud
“Apologise” is a verb. The noun is... || apology | apologetic | apologising
Choose the correct one. || She apologised for being late. | She apologised to be late. | She apologised of being late.
Someone says “I’m sorry.” What is a kind answer? || That’s all right. | You should be. | So what?
“Norms” are... || unwritten rules of a group | big numbers | kinds of food
“Sincere” means... || honest and real | fast | secret
“Translate” means... || put into another language | carry a bag | travel a lot
“Although I said sorry, she stayed angry.” Which word joins opposite ideas? || Although | said | angry
To save “face” means to... || keep people’s respect | wash well | wear a mask`}),
wk('A company says sorry: business letters','Say what went wrong, say sorry, then say how you will fix it.','envelope',{f:`
“We are deeply sorry that flights were cancelled this week.” Who might write this? |airplane| An airline | A farmer | A pupil
“We are deeply sorry that flights were cancelled.” To whom? || Customers | Pilots’ mothers | Birds
What should come after the apology? || How it will be put right | A joke | A bill
Which line fixes the problem? |money-with-wings| We will refund your ticket in full. | Weather is weather. | Please stop writing.
“Refund” means... || pay money back | ask for more | lose money
“Compensation” means... || something given to make up for a loss | a race | a punishment for customers
Which opening is right when you know the name? || Dear Ms Rai, | Hi there you, | To the lady,
After “Dear Ms Rai,” a formal letter ends... || Yours sincerely, | Yours faithfully, | Bye bye,
“We regret the inconvenience.” Inconvenience means... || trouble | pleasure | luggage
Choose the correct one. || You deserved better. | You deserve better last week. | You was deserved better.
Choose the correct one. || The delay was caused by snow. | The delay caused by snow. | The delay was cause by snow.
Which word makes “sorry” stronger? || deeply | hardly | slightly
Which line should not be in the letter? || It was probably your fault. | We are truly sorry. | Here is our plan.`}),
back('First term look back',1,10,'star'),
/* ---- second term ---- */
wk('High places: customs we do not share','Respect first. Describe a custom without judging it.','mountain',{f:`
“In parts of the high Himalaya the ground is frozen and wood is scarce.” Why might burial be hard there? |snow-capped-mountain| The ground is frozen | People are lazy | There is no snow
“Scarce” means... || hard to find | very scary | very cheap
“The family sees it as a last gift to other living things.” How do they feel about the custom? || It is generous | It is shameful | It is funny
“A sacred place” is a place that is... || holy | noisy | for sale
Which sentence describes a custom with respect? || They believe the soul moves on. | What a silly idea! | Normal people do not do this.
What should visitors do at a ceremony they do not know? |person-in-lotus-position| Watch quietly and ask first | Take photos up close | Laugh
“Ritual” means... || a set of holy actions | a loud party | a school rule
Choose the correct one. || It has been followed for centuries. | It has followed for centuries. | It is followed since centuries.
“Ancestor” means... || a family member from long ago | a child not yet born | a neighbour
“Taboo” means... || not allowed by custom | very tasty | brand new
“Mourners” at a funeral are people who are... || grieving | singing for money | selling flowers
Which word is neutral, not rude? || different | weird | crazy`}),
wk('Surprising customs: relative clauses','who for people, which for things, where for places, whose for owners.','ring',{f:`
In which place would you take off your shoes? |hindu-temple| A temple | A football field | A bus park
Join: “I met a man. He makes masks.” || I met a man who makes masks. | I met a man which makes masks. | I met a man he makes masks.
Join: “This is the house. I was born there.” |house| This is the house where I was born. | This is the house who I was born. | This is the house which I was born.
Join: “She has a drum. It is very old.” |drum| She has a drum which is very old. | She has a drum who is very old. | She has a drum where is very old.
“Greet” means... |folded-hands| say hello politely | feel sad | cook
“Slurping noodles is polite in Japan.” Slurping is... |steaming-bowl| eating noisily | eating slowly | not eating
“Host” means... || a person who has guests | a person who visits | a hot meal
“Whose” asks about... || the owner | the time | the place
Which sentence needs commas? || My mother who is 40 sings well. | The girl who sang won. | People who smoke cough.
“Custom” means... || a usual way of doing things | a shopping list | a kind of dress only`,m:[fill([['The woman ___ lives next door is a potter.','who','which','where','woman'],['The mask ___ he wore was red.','which','who','whose','performing-arts'],['The town ___ we met has a famous fair.','where','which','who','houses'],['A boy ___ father is a priest led us in.','whose','who','which','boy'],['Tihar is the time ___ we thank dogs.','when','where','who','dog'],['The guests ___ came late missed the feast.','who','which','whose','pot-of-food'],['The bridge ___ joins the villages is new.','which','who','where','bridge-at-night']])]}),
wk('How animals spend the winter','Cause: because, since, as. Result: so, therefore.','bear',{f:`
“Some bears sleep through the winter and live on their body fat.” What do they live on? |bear| Their body fat | Fresh fish | Snow
Sleeping through the winter is called... |hedgehog| hibernation | migration | education
Moving to a warmer place is called... |bird| migration | hibernation | vacation
“Squirrels bury nuts in autumn.” Why? |chipmunk| To eat them in winter | To grow a forest shop | To hide from bears
“Some hares turn white in winter.” How does it help? |rabbit| They are hard to see on snow | They stay cooler | They run faster
Animals that match their background use... || camouflage | electricity | medicine
“Shed” in “snakes shed their skin” means... |snake| lose | grow fat | paint
Choose the best word: Food is hard to find, ___ many birds fly south. || so | because | although
Choose the best word: Bears eat a lot in autumn ___ they need fat for winter. || because | so | but
“Adapt” means... || change to fit a place | adopt a pet | get lost
Choose the correct one. || Geese fly in a V shape. | Gooses fly in a V shape. | Geeses fly in a V shape.
“Survive” means... || stay alive | arrive | die out
The passage gives facts, so it is... || informative | a poem | an advert`}),
wk('Moths that changed: reading science','Follow the steps: what was there, what changed, what came next.','butterfly',{f:`
“Most peppered moths were pale. Soot made the trees black.” Which moths could birds see now? |butterfly| The pale ones | The dark ones | None of them
“Birds ate the pale moths. Dark moths lived and laid eggs.” What happened to the number of dark moths? |chart-increasing| It went up | It went down | It stayed at zero
“After the air was cleaned, pale moths came back.” Why? || Trees became pale again | Birds stopped eating | Moths were painted
“Resistant to a spray” means the spray... || no longer kills it | makes it sing | feeds it
“Soot” is... |factory| black dust from smoke | a kind of tree | white paint
Which order is right? || Smoke, dark trees, more dark moths | Dark moths, then smoke | Clean air, then soot
“Predator” means... || an animal that hunts | an animal that is hunted | a plant
“The numbers fell” means there were... || fewer | more | the same
Choose the correct one. || The moths were eaten by birds. | The moths were ate by birds. | The moths eaten by birds.
“Generation” means... || parents are one, their children the next | an electric light | a race
“Evidence” means... || facts that show something is true | a guess | a law
“Farmers used the same spray for years, so the insects became resistant.” What is the cause? || Using the same spray | Rain | Birds`}),
wk('Sophia the robot: an interview','Questions: question word + helping verb + subject + verb.','robot',{f:`
“Sophia can hold a talk and show faces, but she does not feel as we do.” What can she not do? |robot| Feel as people do | Talk | Show faces
“Humanoid” means... || shaped like a human | afraid of humans | made of wood
In 2017 a country made Sophia a citizen. Which one? || Saudi Arabia | Nepal | Brazil
In an interview, the person who asks is the... |microphone| interviewer | interviewee | internee
Which question gets a long answer? || How were you made? | Are you new? | Is it cold?
Which question gets only yes or no? || Can you dance? | Why do you dance? | How do you dance?
Choose the correct one. || Where were you made? | Where you were made? | Where was you made?
Choose the correct one. || What does Sophia do? | What do Sophia does? | What does Sophia does?
Change to an indirect question: “Where is she?” || Do you know where she is? | Do you know where is she? | Do you know she where is?
“Artificial” means... || made by people | natural | very artistic
“Replace workers” means... || take their place | pay them | train them
Which one is a fear about robots? || People may lose jobs | Robots sleep too long | Robots eat too much`,m:[fill([['You like robots, ___ you?','don’t','aren’t','didn’t','robot'],['She can talk, ___ she?','can’t','doesn’t','isn’t'],['They made it in 2016, ___ they?','didn’t','don’t','weren’t'],['It isn’t alive, ___ it?','is','does','was'],['He has seen her, ___ he?','hasn’t','isn’t','doesn’t'],['We were lucky, ___ we?','weren’t','didn’t','aren’t'],['Let’s ask her, ___ we?','shall','do','are']])]}),
wk('Energy that does not run out','Compare and contrast. Watch: while, unlike, both, as well as.','sun',{f:`
“Sun, wind and rivers can be used again and again.” This energy is... |sun| renewable | finished | secret
Which one is not renewable? |oil-drum| Oil | Wind | Sunlight
“Unlike coal, wind makes no smoke.” Which one is cleaner? |leaf-fluttering-in-wind| Wind | Coal | They are the same
“Biogas is made from cow dung and waste.” Which home could use it best? |cow-face| A farm with cattle | A flat on floor 20 | A boat
“Alternative” means... || another choice | the same | too late
Choose the correct one. || Solar power is cheaper than it was. | Solar power is more cheap than it was. | Solar power is cheapest than it was.
Choose the correct one. || Both wind and water turn turbines. | Both wind or water turn turbines. | Both wind and water turns turbines.
“Fossil fuels” come from... |sauropod| things that lived long ago | fresh air | the Moon
“Solar panels need sunlight, ___ they make less power on dark days.” |cloud| so | but | or
Most of Nepal’s electricity comes from... |water-wave| rivers | coal mines | wind
“Harness the wind” means... || catch and use it | stop it | hear it
“Emit” means... || send out | take in | write down
Which heading fits: “Panels, batteries, sunny roofs”? || Solar power | Deep-sea oil | Old trains`}),
wk('The ant and the grasshopper: a fable','A fable is a short tale with a moral. Animals act like people.','ant',{f:`
“All summer the ant carried grain while the grasshopper sang.” Who was ready for winter? |ant| The ant | The grasshopper | Neither
“When snow came, the grasshopper had nothing to eat.” Why? |cricket| He had not stored food | The ant stole it | Birds took it
What is the moral? || Prepare today for tomorrow | Never sing | Ants are unkind
A tale with animals and a moral is a... || fable | diary | notice
“Idle” means... || doing nothing | busy | clever
“Store” as a verb means... || keep for later | throw away | eat at once
Tell the ending another way: the ant shares food. What is the new moral? || Be kind to those in need | Work is useless | Winter is fun
Choose the correct one. || If he had worked, he would have eaten. | If he has worked, he would have eaten. | If he had worked, he will have eaten.
Choose the correct one. || The ant advised him to save food. | The ant advised him save food. | The ant advised him saving to food.
“Regret” means... || feel sorry about the past | hope for the future | forget
“Hard-working” is the opposite of... || lazy | busy | tired
“While” in “the ant worked while he sang” means... || at the same time | after | because`}),
wk('Leisure: a poem about time','Couplets are pairs of lines that rhyme.','hourglass-done',{f:`
“What is this life if, full of care, we have no time to stand and stare?” What does the poet want? |hourglass-done| Time to enjoy the world | More work | A new watch
W. H. Davies wrote “Leisure”. “Full of care” means... || full of worry | full of kindness | full of food
“No time to stand beneath the boughs.” Boughs are... |deciduous-tree| branches | bridges | clouds
“And stare as long as sheep or cows.” Sheep and cows are... |ewe| in no hurry | always running | full of worry
“Where squirrels hide their nuts in grass.” We miss this if we are... |chipmunk| too busy | too slow | too tall
“Streams full of stars, like skies at night.” What looks like stars? |sparkles| Sunlight on water | Fish | Stones
“Care” and “stare” are... || rhyming words | opposites | nouns only
Two rhyming lines together are a... || couplet | paragraph | chapter
“Beauty’s glance” treats beauty like... || a person | a machine | a stone
What does the poet call a life with no time to stare? || Poor | Rich | Lucky
Which one is a leisure activity? |fishing-pole| Fishing for fun | Sitting an exam | Paying bills
“Leisure” means... || free time | hard work | bad luck
Which modern habit would worry the poet most? |mobile-phone| Always rushing with a phone | Walking in a wood | Watching clouds`}),
wk('A message from another planet','Science fiction: may, might, could for things we are not sure of.','ringed-planet',{f:`
“To Earth: Your seas are warm and your air is thick with smoke. Care for them.” What is the message about? |globe-showing-asia-australia| Looking after Earth | Selling Earth | A race
“Care for them. You have no second home.” The tone is... |ringed-planet| worried and kind | funny | proud
Stories about space and future machines are... |rocket| science fiction | biography | fables
Choose the word for “perhaps”: There ___ be life on other planets. || might | must | has
Choose the word for “I am sure”: It is night, so she ___ be asleep. |sleeping-face| must | might not | can’t
Choose the word for “impossible”: He ___ be in Pokhara. I just saw him here. || can’t | must | might
“Planets orbit the Sun.” Orbit means... |sun| travel around | fall into | look at
“Alien” in a space story means... |alien| a being from another planet | a kind of rocket | a star
“Telescope” helps us... |telescope| see far things | hear far things | write letters
Which planet is nearest the Sun? || Mercury | Saturn | Earth
“Astronaut” means... |astronaut| a person who travels in space | a sea sailor | a star
“Signal” in the story means... || a message sent by waves | a road light only | a song
Choose the correct one. || The Earth goes round the Sun. | The Earth is go round the Sun. | Earth go round the Sun.`}),
wk('Up-Hill: questions and answers in a poem','A poem can be a talk between two voices.','mountain',{f:`
“Does the road wind up-hill all the way? Yes, to the very end.” How many voices speak? |mountain| Two | One | Five
Christina Rossetti wrote “Up-Hill”. The road stands for... || life | a race track | a river
“But is there for the night a resting-place?” The traveller asks about... |hut| a place to rest | a price | the weather
“Up-hill all the way” means life can be... || hard | flat | short and easy
The second voice sounds... || sure and comforting | angry | lost
“Shall I meet other wayfarers at night?” Wayfarers are... || travellers | farmers | soldiers
“Those who have gone before” are people who... || died earlier | walk behind | sell maps
The inn at the end stands for... || rest after life | a hotel advert | a school
“Will the day’s journey take the whole long day? From morn to night, my friend.” Morn means... |sunrise| morning | mourning | month
Poem lines: way, day, end, friend. Which one rhymes with “way”? || day | end | friend
Which word best sums up the poem? || Hope | Greed | Speed
“Weary” means... || very tired | very wet | very young
Someone says “It’s uphill work.” They mean it is... || difficult | downhill | finished`}),
back('Second term look back',12,21,'star'),
/* ---- third term ---- */
wk('Save your smartphone: instructions','Do this. Do not do that. If ..., then ...','mobile-phone',{f:`
“If your phone falls in water, switch it off at once.” What do you do first? |mobile-phone| Switch it off | Charge it | Call a friend
“Do not charge a wet phone.” Why? |electric-plug| It may give a shock or break | It wastes water | It is rude
“Keep the battery between 20 and 80 percent.” What is good for the battery? |battery| Not too empty, not too full | Always at zero | Always hot
“Back up your photos.” Back up means... || save a copy | delete | walk backwards
Which sentence is an instruction? || Wipe the screen gently. | The screen is wide. | I like screens.
Choose the correct one. || If it gets hot, turn it off. | If it will get hot, turn it off. | If it getting hot, turn it off.
“Unless you lock it, others can read it.” This means... |locked| lock it to keep it private | never lock it | others lock it
“Update” means... || make it newer | sell it | drop it
“Install an app” means... || put it on the phone | take it off | pay for it
Which place is worst for a phone? |sun| In a hot car | In a dry bag | On a desk
“Gadget” means... || a small useful machine | a large animal | a gate
“Screen time” means... || hours spent looking at a screen | a clock app | a film ticket`,m:[fill([['Do not use it ___ you are riding.','while','unless','until','motorcycle'],['You can’t open it ___ you know the code.','unless','if','because','locked'],['Charge it ___ it is full.','until','unless','although','battery'],['___ you drop it, the glass may crack.','If','Unless','Until'],['It won’t work ___ you plug it in.','unless','if','so','electric-plug']])]}),
wk('Weather instruments: describing things','It is used for + -ing. It is used to + verb.','thermometer',{f:`
What is a thermometer used for? |thermometer| Measuring temperature | Measuring wind | Measuring rain
What does a rain gauge measure? |cloud-with-rain| How much rain falls | How fast wind blows | How hot it is
What does an anemometer measure? |leaf-fluttering-in-wind| Wind speed | Rain | Time
What does a barometer measure? || Air pressure | Weight of birds | Sound
What does a wind vane show? || Wind direction | Wind colour | Rain depth
Choose the correct one. || It is used for measuring rain. | It is used for measure rain. | It is used to measuring rain.
Choose the correct one. || It is used to measure rain. | It is use to measure rain. | It is used to measuring rain.
“It has three cups that spin.” Which instrument is it? || An anemometer | A thermometer | A barometer
“Forecast” means... |sun-behind-cloud| say what weather will come | tell a story | throw far
“Humid” air has... |droplet| a lot of water in it | no water | sand
“Accurate” means... || exactly right | nearly wrong | very big
“The instrument was invented in 1643 by Torricelli.” This sentence is in the... || passive voice | future tense | active voice`,m:[match([['A thermometer','measures temperature'],['A compass','shows north'],['A clock','shows the time'],['A telescope','makes far things look near'],['A microscope','makes tiny things look big'],['A scale','measures weight'],['A ruler','measures length']],a=>`${a}...`,a=>`${a[0]} ${a[1]}.`)]}),
wk('Paulo Coelho: a writer’s life','Put events in order: at first, later, in the end.','books',{f:`
“Paulo Coelho was born in Rio de Janeiro in 1947.” Which country is he from? || Brazil | Nepal | France
“His parents wanted him to be an engineer, but he dreamed of writing.” What was his dream? |writing-hand| To write | To build roads | To fly
“The Alchemist sold very few copies at first. Later it sold millions.” What does this teach us? |books| Do not give up early | Never write | Copy others
“The Alchemist” is about Santiago, who looks for... |money-bag| treasure | a lost dog | a school
Santiago was a... |ewe| shepherd | king | doctor
A true story of a person’s life by someone else is a... || biography | fable | novel
A person’s life written by that person is an... || autobiography | atlas | advert
Choose the correct one. || He has written many books. | He has wrote many books. | He have written many books.
Choose the correct one. || Although it failed, he kept going. | Although it failed, but he kept going. | It failed, although but he went.
“Bestseller” means... || a book bought by very many people | a good shop | a cheap book
“Novel” as a noun means... || a long made-up story | a new idea | a poem
“Translated into 80 languages” means people can... || read it in many languages | hear it in one | not read it`}),
wk('Doña and the maid: reported speech','said to + question → asked if. said to + order → told ... to.','left-speech-bubble',{f:`
“Clean the room,” she said to me. She told me... |broom| to clean the room | clean the room | that I clean the room
“Don’t shout,” he said to us. He told us... || not to shout | don’t shout | to not shouting
“Do you live here?” he asked. He asked if I... |house| lived there | live here | was live there
“Where do you live?” she asked. She asked me where... || I lived | did I live | do I live
“I have lost my key,” he said. He said that he... |key| had lost his key | has lost my key | lost my key
“I will come tomorrow,” she said. She said she would come... |calendar| the next day | tomorrow | yesterday
“We saw it yesterday,” they said. They said they had seen it... || the day before | tomorrow | next day
“I can swim,” he said. He said that he... |person-swimming| could swim | can swam | can to swim
In reported speech “here” becomes... || there | where | then
In reported speech “now” becomes... || then | today | here
In reported speech “this” becomes... || that | these | here
“Please help me,” she said. She... || asked me to help her | said me to help | told that help me
A rich “madam” treats a worker badly. The writer wants us to feel... || the unfairness | hungry | proud`}),
wk('A profile of ADBI and a letter of congratulation','Profile: who, where, what they do. Letter: what for, why it matters, a wish.','party-popper',{f:`
“ADBI opened in Tokyo in 1997. It studies how Asian countries can grow.” Where is it? |office-building| Tokyo | Kathmandu | Paris
“It studies how Asian countries can grow.” What is its main work? || Research | Selling cars | Making films
A profile of an organisation tells... || who they are and what they do | a sad love story | tomorrow’s weather
ADB stands for Asian Development... |bank| Bank | Book | Bridge
“Headquarters” means... |office-building| the main office | a hat | a small branch
“Founded in 1966” means... || started | lost and found | closed
Which one is a fact for a profile? || It has 68 members. | It is lovely. | I like it.
“Funds a road” means... |motorway| gives money for it | closes it | walks on it
Choose the correct one. || Congratulations on your success! | Congratulations for you success! | Congratulation on your success!
Which opening is warm? || I was thrilled to hear your news. | I need two days’ leave. | It is with regret that...
“Thrilled” means... || very happy | very cold | worried
Which line praises hard work? || You truly earned this. | You were lucky, that’s all. | I could do better.
Which ending fits a friend? || Wishing you even more success, | Yours faithfully, | To whom it may concern,
“Achievement” means... |sports-medal| something done well by effort | an accident | a payment
“I am proud ___ you.” || of | on | for
“She came first ___ the exam.” |hundred-points| in | on | of`,m:[fill([['She is good ___ painting.','at','in','on','artist-palette'],['He is afraid ___ spiders.','of','from','by','spider'],['I am interested ___ history.','in','on','at','books'],['We depend ___ the river.','on','in','of','water-wave'],['They are famous ___ their honey.','for','of','with','honey-pot'],['She is tired ___ waiting.','of','for','at'],['He is married ___ a nurse.','to','with','by','ring']])]}),
wk('The Maya and the history of money','a or an: any one. the: this one. No article: in general.','coin',{f:`
“The Maya built stone cities in Central America and studied the stars.” What did they study? |star| The stars | Trains | Snow
“The Maya used cacao beans to pay.” What are cacao beans used for now? |chocolate-bar| Making chocolate | Making paper | Making glass
Before coins, people swapped goods. This is called... |handshake| barter | banking | borrowing
One problem with barter is that... || both must want what the other has | coins are heavy | it is too fast
Early people used shells as money. Why were shells good? |spiral-shell| Small, hard and easy to count | Tasty | Alive
Paper money was first used in... || China | Peru | Nepal
“Civilization” means... || a people with cities, laws and arts | a wild forest | a kind of coin
“Decline of an empire” means... || it grew weak | it grew rich | it began
“Ancient” means... || very old | very big | very near
Put in order. || Barter, coins, paper money, phone pay | Phone pay, coins, barter, paper | Coins, phone pay, barter, paper
“Currency of Nepal” is the... || rupee | dollar | yen
“Ruins” are... |classical-building| what is left of old buildings | new flats | long rivers`,m:[fill([['He found ___ old coin.','an','a','the','coin'],['She is ___ honest trader.','an','a','the'],['___ Sun was a god to them.','The','A','An','sun'],['It was ___ useful invention.','a','an','the'],['I saw a boat. ___ boat was full of salt.','The','A','An','canoe'],['He is ___ university student.','a','an','the','graduation-cap'],['We waited ___ hour at the bank.','an','a','the','bank']])]}),
wk('A diary in hiding and life in the forest','A real diary shows history through one person’s eyes.','notebook-with-decorative-cover',{f:`
Anne Frank hid from the Nazis with her family. Where? || In a secret flat in Amsterdam | On a farm in Nepal | On a ship
Anne called her diary... |notebook-with-decorative-cover| Kitty | Peter | Margot
Anne got the diary for her thirteenth... |birthday-cake| birthday | exam | journey
“The Diary of a Young Girl” helps us understand... || war through a child’s eyes | how to cook | ocean life
Why is a diary a strong source of history? || It was written at that time | It is always short | It has pictures
The Rautes of Nepal live by... |deciduous-tree| moving through forests | sailing seas | mining gold
People who move from place to place are... || nomads | citizens | tourists
The Rautes are known for making... |wood| wooden bowls and boxes | glass cups | cars
Many Rautes do not want to settle. Settle means... || live in one place | travel | sing
“Vanishing way of life” means it is... || disappearing | growing | famous
“Endure” means... || go through something hard | enjoy | end quickly
Choose the correct one. || They had been hiding for two years. | They had been hide for two years. | They have been hid since two years.
How should we write about the Rautes? || With respect, in fair words | With jokes about them | As if they were animals`}),
wk('Wimbledon and the world of sport','Everyone, each and nobody take a singular verb.','tennis',{f:`
Wimbledon is a famous event in... |tennis| tennis | cricket | swimming
Wimbledon is played on... |herb| grass | sand | ice
Wimbledon is in... || London | New York | Delhi
“It began in 1877, which makes it the oldest tennis tournament.” What is special about it? |trophy| It is the oldest | It is the newest | It is the shortest
What do people love to eat at Wimbledon? |strawberry| Strawberries and cream | Momo | Pizza
“Tournament” means... || a set of games with one winner | a tour bus | a tennis shoe
“Spectators” are people who... || watch | play | clean
“Defeat” as a verb means... || beat | lose | draw
“Fair play” means... || following the rules honestly | playing at a fair | playing in the sun
A word for “a tie”, when no one wins: || a draw | a goal | a serve
“Referee” means... || the person who controls the game | the best player | the prize
Nepal’s national sport is... |volleyball| volleyball | tennis | golf`,m:[fill([['Everyone ___ to win.','wants','want','wanting','trophy'],['Each of the players ___ a towel.','has','have','having'],['Neither of them ___ tired.','is','are','were being'],['The news about the match ___ good.','is','are','were','newspaper'],['Ten kilometres ___ a long run.','is','are','were','person-running'],['Nobody ___ the score.','knows','know','knowing'],['A pair of shoes ___ under the bench.','is','are','were','running-shoe'],['The players and the coach ___ here.','are','is','was']])]}),
wk('A warmer world: from Chasing Ice to a noisy party','Give a problem, its cause, and what we can do.','ice',{f:`
“For years, cameras took photos of glaciers. The ice shrank a little in each one.” What do the photos show? |camera| Glaciers are melting | Glaciers are growing | Cameras are slow
“Chasing Ice” is a film that shows... |ice| changing glaciers | a cooking contest | an ice cream shop
The main cause of today’s global warming is... |factory| gases from burning fuel | too many trees | cold nights
What can follow when Himalayan ice melts fast? |water-wave| Floods from glacial lakes | More snow leopards | Colder summers
Which action helps most? |deciduous-tree| Burn less fuel, plant trees | Leave lights on | Burn plastic
“Emissions” are... || gases sent into the air | letters | photos
In a story, the animals hold a noisy meeting to complain about people. Why? |parrot| Their homes are being destroyed | They like music | They want tickets
“Drought” means... |desert| a long time with no rain | a flood | a cold wind
Choose the correct one. || If we act now, we can slow it. | If we will act now, we can slow it. | If we acted now, we can slow it.
Choose the correct one. || Had we acted, it would be cooler now. | Had we act, it is cooler now. | Have we acted, it was cooler now.
“Threat” means... || a danger | a thread | a treat
“Reduce” means... |recycling-symbol| make less | use again | make more
Which slogan is short and strong? || Cool the Earth, save our home | The Earth has many things on it | Please maybe think about it`}),
wk('Wings and wheels','What does the writer admire? Look for praise words.','airplane',{f:`
“In 1903 Orville Wright flew for 12 seconds.” How long was the flight? |airplane| 12 seconds | 12 hours | 1903 metres
The Wright brothers first earned money with... |bicycle| bicycles | ships | radios
Where did they fly in 1903? || Kitty Hawk, USA | Lukla, Nepal | London, UK
“They failed again and again, but they kept notes and tried again.” What helped them? |notebook| Learning from mistakes | Good luck only | A rich king
“The rickshaw rocked like a boat.” This is a... || simile | metaphor | order
“He pulled us up the hill, sweat on his brow, for fifty rupees.” How does the writer feel for him? |auto-rickshaw| Sorry for him | Jealous | Bored
“Brow” means... || forehead | elbow | shoe
Put in order. || Horse cart, train, aeroplane | Aeroplane, horse cart, train | Train, aeroplane, horse cart
“Commute” means... || travel to work each day | send a letter | stay home
“Fare” means... |bus| money for a ride | a big market | a fair game
Choose the correct one. || He had us wait outside. | He had us waited outside. | He had us to waiting outside.
Choose the correct one. |bicycle| I had my cycle repaired. | I had my cycle repair. | I had repaired by my cycle.
Which one means “someone made me do it”? || She made me carry the bags. | She made me to carry the bags. | She made me carried the bags.`,m:[()=>{const v=pick(V);return q(`Choose the passive: They ${v[2]} ${v[5]}.`,`${cap(v[5])} was ${v[3]}.`,[`${cap(v[5])} was ${v[1]}.`,`${cap(v[5])} is ${v[4]}.`],`was + ${v[3]}`)}]}),
];
}
