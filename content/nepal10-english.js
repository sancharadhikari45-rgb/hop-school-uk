/* NEPAL CLASS 10 ENGLISH, a whole school year: 32 weeks, five lessons in every week.
   Kinds of texts and language work follow the eighteen units of Nepal's Class 10 English book. The passages here are our own.
   Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(110,'english'), {R,pick,shuf} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:[].concat(h)});
const fill = L => () => { const [t,a,x,y,p] = pick(L); return q(t,a,[x,y],t.includes('___') ? t.replace('___',a) : a,p) };
const match = (L,ask,tell) => () => { const [a,x,y] = shuf(L); return q(ask(a[0]),a[1],[x[1],y[1]],tell(a)) };
/* who, one person or many, was or were */
const who = [['I',0,'was'],['We',0,'were'],['They',0,'were'],['He',1,'was'],['She',1,'was'],['Pemba',1,'was'],['The children',0,'were'],['My uncle',1,'was']];
/* base, with s, past, past participle, ing, the rest */
const V = [['write','writes','wrote','written','writing','a poem'],['build','builds','built','built','building','a bridge'],['catch','catches','caught','caught','catching','a fish'],['teach','teaches','taught','taught','teaching','the class'],['bring','brings','brought','brought','bringing','some tea'],['drive','drives','drove','driven','driving','a jeep'],['wear','wears','wore','worn','wearing','a daura'],['find','finds','found','found','finding','the path'],['grow','grows','grew','grown','growing','cardamom'],['fly','flies','flew','flown','flying','a kite'],['buy','buys','bought','bought','buying','a carpet'],['tell','tells','told','told','telling','a story'],['throw','throws','threw','thrown','throwing','the ball'],['make','makes','made','made','making','sel roti'],['paint','paints','painted','painted','painting','the wall'],['win','wins','won','won','winning','the race']];
const low = w => w.replace(/^(We|They|He|She|My|The)/,x => x.toLowerCase());

const cap = s => s[0].toUpperCase()+s.slice(1);

const plural = [['The boys','The boy'],['The farmers','The farmer'],['My friends','My friend'],['The players','The player'],['Two girls','One girl']];
/* passive voice: Pemba wrote a poem. A poem was written by Pemba. */
const passive = (t) => () => { const v = pick(V.filter(x => !['some tea','cardamom','sel roti'].includes(x[5]))), o = cap(v[5]), by = pick(['Pemba','Sita','my uncle','the girl']), B = cap(by);
  const [a,r,w] = t === 'past' ? [`${B} ${v[2]} ${v[5]}.`,`${o} was ${v[3]} by ${by}.`,[`${o} is ${v[3]} by ${by}.`,`${o} was ${v[4]} by ${by}.`]] : t === 'now' ? [`${B} ${v[1]} ${v[5]}.`,`${o} is ${v[3]} by ${by}.`,[`${o} was ${v[3]} by ${by}.`,`${o} is ${v[4]} by ${by}.`]] : [`${B} will ${v[0]} ${v[5]}.`,`${o} will be ${v[3]} by ${by}.`,[`${o} will ${v[3]} by ${by}.`,`${o} was ${v[3]} by ${by}.`]];
  return q(`Make it passive: ${a}`,r,w,`Use a form of “be” + ${v[3]}.`) };
/* question tags */
const tags = () => { const [s,t,x,y] = pick([['You are ready','aren’t you','are you','don’t you'],['She can swim','can’t she','can she','isn’t she'],['They won the match','didn’t they','did they','weren’t they'],['He does not smoke','does he','doesn’t he','is he'],['We should go','shouldn’t we','should we','don’t we'],['Rita has left','hasn’t she','has she','didn’t she'],['Let’s play','shall we','will we','don’t we'],['It is not cold','is it','isn’t it','does it'],['Nobody came','did they','didn’t they','was he'],['Close the door','will you','do you','are you'],['I am late','aren’t I','am I','don’t I'],['He never lies','does he','doesn’t he','is he'],['You have a pen','don’t you','do you','aren’t you'],['The birds flew away','didn’t they','did they','weren’t they']]); return q(`Add the tag: ${s}, ___?`,t,[x,y],['A positive sentence takes a negative tag, and the other way round.',`${s}, ${t}?`]) };
/* three kinds of if */
const cond = k => () => { const v = pick(V), [a,s] = pick([['she','He'],['they','We'],['the girl','She'],['my uncle','They']]);
  if (k === 1) return q(`If it is dry, ${a} ___ ${v[5]}.`,`will ${v[0]}`,[`would ${v[0]}`,`would have ${v[3]}`],'If + present, will + verb.');
  if (k === 2) return q(`If there was time, ${a} ___ ${v[5]}.`,`would ${v[0]}`,[`will ${v[0]}`,`would have ${v[3]}`],'If + past, would + verb.');
  return q(`If there had been time, ${a} ___ ${v[5]}.`,`would have ${v[3]}`,[`will ${v[0]}`,`would ${v[0]}`],'If + had been, would have + past participle.') };
/* get, have and make */
const cause = () => { const v = pick(V), w = pick(['the boy','my friend','Pemba','the worker']);
  return pick([() => q(`I made ${w} ___ ${v[5]}.`,v[0],[`to ${v[0]}`,v[4]],`make + person + verb: made ${w} ${v[0]}`),
    () => q(`I got ${w} ___ ${v[5]}.`,`to ${v[0]}`,[v[0],v[4]],`get + person + to + verb: got ${w} to ${v[0]}`),
    () => q(`I had ${v[5]} ___ by ${w}.`,v[3],[v[0],`to ${v[0]}`],`have + thing + past participle: had it ${v[3]}`)])() };
/* he said that */
const said = kind => () => { const v = pick(V), n = pick(['Maya','Hari','Rita','Asha']), h = pick(['he','she']);
  if (kind === 'ask') return q(`${n} said to me, “Do you ${v[0]} ${v[5]}?”`,`${n} asked me if I ${v[2] === v[0] ? v[0] : v[2]} ${v[5]}.`,[`${n} asked me do I ${v[0]} ${v[5]}.`,`${n} asked me if I will ${v[0]} ${v[5]}.`],'A yes or no question becomes: asked if + past.');
  if (kind === 'tell') return q(`${n} said to him, “${cap(v[0])} ${v[5]}.”`,`${n} told him to ${v[0]} ${v[5]}.`,[`${n} told him ${v[4]} ${v[5]}.`,`${n} told him that ${v[0]} ${v[5]}.`],'An order becomes: told + person + to + verb.');
  return q(`${cap(h)} said, “I am ${v[4]} ${v[5]}.”`,`${cap(h)} said that ${h} was ${v[4]} ${v[5]}.`,[`${cap(h)} said that ${h} is ${v[4]} ${v[5]}.`,`${cap(h)} said that I was ${v[4]} ${v[5]}.`],'“am” becomes “was”, and “I” becomes the speaker.') };
const perfect = () => { const v = pick(V), [s,one] = pick(who.slice(1)); return pick([() => q(`${s} ___ ${v[5]} since morning.`,`${one ? 'has' : 'have'} been ${v[4]}`,[`${one ? 'have' : 'has'} been ${v[4]}`,`${one ? 'is' : 'are'} ${v[4]}`],`since morning needs: ${one ? 'has' : 'have'} been + ing`),
  () => q(`${s} ___ just ___ ${v[5]}.`,`${one ? 'has' : 'have'}, ${v[3]}`,[`${one ? 'have' : 'has'}, ${v[3]}`,`${one ? 'is' : 'are'}, ${v[0]}`],`${one ? 'has' : 'have'} just ${v[3]}`),
  () => q(`Before noon, ${low(s)} ___ ${v[5]} already.`,`had ${v[3]}`,[`has ${v[4]}`,`had ${v[4]}`],`One past thing before another: had ${v[3]}`)])() };
const agree = () => { const v = pick(V), [m,o] = pick(plural); return pick([() => q(`Each of ${low(m)} ___ ${v[5]} every year.`,v[1],[v[0],v[4]],'“Each of” counts as one.'),
  () => q(`Neither the teacher nor ${low(m)} ___ ready.`,'are',['is','was being'],'With “neither … nor”, look at the nearer word.'),
  () => q(`${o}, with some others, ___ ${v[5]} every year.`,v[1],[v[0],v[4]],'“with some others” does not change the subject.')])() };

COURSE[110].english = [
/* ---- first term ---- */
wk('Cars without drivers','Find what the writer thinks will change, and why.','oncoming-automobile',{f:`
“Driverless cars use cameras and sensors to see the road.” How do they see? |camera| With cameras and sensors | With the driver’s eyes | With loud horns
“Most crashes come from human error.” The writer hopes driverless cars will... |police-car-light| cause fewer crashes | crash more | need more drivers
“Parking areas could become parks.” Why? |deciduous-tree| Fewer cars would stand still | Trees need cars | Parks are cheaper
Who might lose a job because of driverless cars? |taxi| Taxi drivers | Doctors | Farmers
Who could travel more easily in a driverless car? |person-in-manual-wheelchair| A blind person | A traffic light | A mechanic
“Autonomous” means... |robot| working by itself | very fast | made of metal
“Commute” means... |bus| travel to work and back | speak to a friend | cook a meal
“Congestion” on a road means... |vertical-traffic-light| too many vehicles | a new bridge | fresh paint
Which is a fact? || The car has six cameras. | The car looks lovely. | The car is the best idea ever.
The writer says cars “will change our world”. The writer is... || predicting | remembering | apologising
“Pedestrian” means a person who is... |person-walking| walking | driving | flying`,m:[passive('will')]}),
wk('An open letter to the United Nations','An open letter is sent to one person but written for all to read.','globe-showing-asia-australia',{f:`
Who can read an open letter? |envelope| Everyone | Only one person | Nobody
António Guterres became the Secretary-General of the... |globe-showing-europe-africa| United Nations | World Cup | Red Cross
Which is the best start for a formal letter? || Dear Sir or Madam, | Hey you! | What’s up?
A letter that begins “Dear Sir” ends with... || Yours faithfully | Lots of love | See you
A letter that begins “Dear Ms Rai” ends with... || Yours sincerely | Bye-bye | Cheers
“We urge you to act now.” “Urge” means... |megaphone| ask strongly | forbid | thank
“Climate justice” asks that the harm be paid for by... |factory| those who caused it | the poorest | nobody
“Refugee” means a person who... |tent| had to flee home | is on holiday | sells houses
Which request is polite and formal? || We would be grateful for your support. | Give us money. | You must help, OK?
In a formal letter we usually write... || do not | don’t | dunno
“Yours sincerly” is spelled wrong. Which is right? || sincerely | sincerley | sinserely
Where does the date go in a letter? |calendar| Near the top | In the middle of a line | On the back`,m:[tags]}),
wk('The Battle of the Oranges','Ask who, where, when and why as you read.','tangerine',{f:`
In Ivrea, Italy, teams throw oranges at each other in a yearly... |tangerine| carnival | exam | market
The orange fight remembers a time when people rose against a... |crown| cruel ruler | kind doctor | football team
People on carts stand for the ruler’s men, and people on foot stand for... || the townspeople | the tourists | the cooks
Visitors wear a red hat to show that they are... |top-hat| not taking part | team leaders | selling fruit
Which Nepali festival also has things thrown for fun? |rainbow| Holi | Teej | Tihar
“Celebrate” becomes a noun as... || celebration | celebrating | celebrated
“Annual” means... |calendar| once a year | once a week | every day
“Bruise” means... |adhesive-bandage| a mark left by a hit | a loud song | a kind of hat
“Rebel” (verb) means... || fight against those in power | obey at once | fall asleep
The battle takes place ___ February. Choose the right word. || in | on | at
The feast is ___ Monday. Choose the right word. || on | in | at
“It dates back to the Middle Ages” means it... |castle| is very old | is new | has no date`,m:[passive('past')]}),
wk('Thanksgiving around the world','Compare: what is the same, and what is different?','maple-leaf',{f:`
In the USA, Thanksgiving is on the fourth Thursday of... |poultry-leg| November | January | April
In Canada, Thanksgiving comes in... |maple-leaf| October | March | July
Thanksgiving began as thanks for the... |sheaf-of-rice| harvest | snow | war
Which bird is the usual Thanksgiving meal in the USA? |turkey| Turkey | Parrot | Owl
“Harvest” means... |ear-of-corn| gathering ripe crops | planting seeds | selling a farm
“Gratitude” means... |folded-hands| being thankful | being angry | being tired
Germany’s harvest festival and Thanksgiving are alike. “Alike” means... || similar | opposite | expensive
“Both countries give thanks, ___ on different dates.” || but | or | so
“Whereas” is used to show... || a difference | a time | a reason
Which one compares correctly? || Dashain is longer than Holi. | Dashain is more long than Holi. | Dashain is longest than Holi.
Which one is right? || the most colourful festival | the colourfulest festival | the more colourful festival of all
In Nepal, people give thanks to the ox during... |ox| Tihar | Lhosar | Christmas`,m:[agree]}),
wk('A letter from a patient','Look for how the writer feels, not only what happened.','hospital',{f:`
“The nurse held my hand until I slept.” The writer feels... |health-worker| grateful | cheated | bored
“I counted the ceiling tiles all night.” This tells us the patient... |bed| could not sleep | likes maths | was painting
“Recover” means... |flexed-biceps| get well again | cover twice | get worse
“Surgery” means... |hospital| an operation | a waiting room | a bill
“You treated me as a person, not a number.” What did the patient value? |red-heart| Kindness | Speed | Money
Which phrase fits: “I am writing to ___ you for your care.” || thank | thanks | thanking to
“I was terrified” means I was... |fearful-face| very afraid | very hungry | very proud
“Discharge from hospital” means... |door| allowed to go home | sent to another bed | given a needle
Choose the correct one. || I have been ill for two weeks. | I am ill since two weeks. | I was ill since two weeks.
“Patient” as an adjective means... || able to wait calmly | sick in bed | in a hurry
The opposite of “patient” is... || impatient | unpatient | dispatient
What should a thank-you letter end with? || A warm closing and your name | A list of complaints | A phone bill`,m:[perfect]}),
wk('A healthy diet for a healthy life','Headings and lists help you find facts quickly.','green-salad',{f:`
“Eat at least five portions of fruit and vegetables a day.” How many portions? |red-apple| Five or more | At most two | None
“Cut down on sugar” means... |candy| eat less sugar | cut sugar with a knife | eat only sugar
“Whole grains keep you full for longer.” Which is a whole grain? |sheaf-of-rice| Brown rice | Butter | Honey
“Processed food often hides salt.” Which food is processed? |french-fries| Packet noodles | A fresh orange | A boiled egg
“Moderation” means... |balance-scale| not too much, not too little | as much as you can | nothing at all
“Balanced diet” means... || the right mix of foods | food on a scale | only fruit
“Dehydrated” means lacking... |droplet| water | salt | sleep
“You ___ drink more water.” Which word gives advice? || should | may have | did
“You ___ not eat food with mould on it.” Which word is the strongest? || must | might | could
“How much ___ do you use?” Choose the right word. |salt| salt | eggs | apples
“How many ___ do you eat?” Choose the right word. |banana| bananas | bread | milk
“Obesity” means... || being very overweight | being very tall | being very wise`,m:[cond(1)]}),
wk('Cabbage White: work and small wonders','A tiny event can show a big feeling.','butterfly',{f:`
A cabbage white is a kind of... |butterfly| butterfly | vegetable soup | paint
Its caterpillars annoy gardeners because they eat... |leafy-green| cabbage leaves | stones | plastic
“The butterfly drifted across the busy office.” “Drifted” means it moved... || slowly and lightly | fast and hard | backwards only
“For one minute nobody typed.” What did the butterfly do to the workers? |laptop| Made them stop and look | Made them angry | Broke the computers
“Leisure” means... |beach-with-umbrella| free time | hard work | bad luck
“Monotonous” work is... |yawning-face| the same all the time | exciting | dangerous
“She works like a bee” means she is... |honeybee| very busy | very small | yellow
A “deadline” is... |alarm-clock| the last time to finish | a broken phone line | a long rope
“All work and no play makes Jack a dull boy.” What does it advise? || Rest as well as work | Never play | Never work
“Take a break” means... |hot-beverage| rest for a while | smash something | run away
Which word is an adverb? || quietly | quiet | quietness
Which word is a noun? || freedom | free | freely`,m:[cause]}),
wk('Leave this chanting: a poem by Tagore','What does the speaker want us to do instead?','lotus',{f:`
“Leave this chanting and singing” comes from Gitanjali by... |lotus| Rabindranath Tagore | William Shakespeare | Robert Frost
In 1913, Tagore won the Nobel Prize for... |trophy| Literature | Chemistry | Peace
The poem says God is found with the farmer and the... |rock| path-maker breaking stones | king on a throne | sleeping priest
The poem asks us to respect... |farmer| hard work | gold | silence only
“Whom dost thou worship?” “Thou” is an old word for... || you | me | them
“Mantle” in the poem is a kind of... |coat| cloak | shelf | mountain
“His garment is covered with dust.” Dust here is a sign of... || honest work | laziness | illness
“Put off thy holy mantle” asks the worshipper to... || come down and work | buy new clothes | sing louder
“Toil” means... |hammer| hard work | a game | a toy
“Deliverance” in the poem means... || freedom of the soul | a parcel | a speech
The tone of the poem is... || serious and urging | silly | frightened
A command such as “Come out!” is called an... || imperative | adjective | article`,m:[said('tell')]}),
wk('Boiling water at room temperature','Follow the steps of an experiment in order.','test-tube',{f:`
Water can boil at room temperature if the air pressure is... |droplet| very low | very high | normal
On Everest water boils at a lower temperature because the air is... |snow-capped-mountain| thinner | thicker | warmer
Which comes first in a lab report? |microscope| The aim | The result | The conclusion
“First, fill the syringe with a little warm water.” What do you do first? |syringe| Fill the syringe | Pull the plunger | Write the result
“Pull the plunger and bubbles appear.” The bubbles show the water is... |bubbles| boiling | freezing | dirty
“Apparatus” means... |alembic| tools for an experiment | an answer | a teacher
“Vacuum” means a space with... || no air | hot air | much water
“Observe” means... |eye| watch carefully | shout | forget
“Water is heated until it boils.” Why is the passive used? || The action matters, not the person | The water did it | It is a question
Which word shows order? || Finally | Although | Perhaps
At sea level, water boils at... |thermometer| 100 °C | 50 °C | 0 °C
“Conclusion” means... || what you found out | what you need | what you guess first`,m:[passive('now')]}),
wk('The Voice of the Rain','In a poem, things can speak like people.','cloud-with-rain',{f:`
Who wrote “The Voice of the Rain”? |cloud-with-rain| Walt Whitman | Laxmi Prasad Devkota | Robert Frost
In the poem, the rain answers the poet’s question. This is... || personification | a simile | a list
The rain calls itself “the Poem of ___”. |globe-showing-americas| Earth | Fire | Night
The rain rises from the land and sea as... |fog| vapour | stone | smoke
The rain comes down to wash the dry earth and wake the... |seedling| seeds | birds | children
The rain gives back life to its own... || origin | umbrella | enemy
How is a song like the rain in this poem? |musical-notes| It goes out and comes back | It is always wet | It is very short
“Impalpable” means something you cannot... || touch or feel | eat | buy
“Eternal” means... |infinity| lasting for ever | very short | very wet
“Drought” means... |cactus| a long time without rain | a flood | a drink
“Soft-falling shower” uses the sense of hearing and... || touch | smell | taste
Two voices speak in the poem: the poet and the... || rain | sun | king`,m:[said('say')]}),
back('First term look back',1,10,'star'),
/* ---- second term ---- */
wk('Strange food from around the world','What is strange to one person is dinner to another.','pot-of-food',{f:`
“What looks strange to you may be a treat elsewhere.” “Treat” here means... |shortcake| something special to enjoy | a medicine | a promise
Snails are eaten in France. They are called... |snail| escargots | croissants | crickets
“Delicacy” means... |oyster| rare and special food | a weak person | burnt food
“Fermented” food, like gundruk, is changed by... |leafy-green| tiny living things | paint | sunlight only
“Insects are full of protein.” The writer thinks eating insects is... |cricket| good for health | a crime | impossible
“Disgusting” is the opposite of... |nauseated-face| delicious | bitter | cheap
“Crunchy” describes how food... |peanuts| feels and sounds | costs | looks at night
“Raw fish” is fish that is... |sushi| not cooked | fried twice | very old
“To make your mouth water” means food looks... |curry-rice| tasty | wet | cold
“I had never tasted it before.” Which tense is it? || Past perfect | Present simple | Future
“It is an acquired taste” means you... || learn to like it slowly | must buy it | love it at once
Which word fits? “Would you like ___ momo?” |dumpling| some | a few of | an`,m:[agree]}),
wk('Inspire by learning, not only teaching','A good speaker shows, and does not only tell.','light-bulb',{f:`
“You inspire others by learning.” What should a leader do? |books| Keep learning in front of others | Stop reading | Only give orders
“Inspire” means... |sparkles| fill someone with the wish to try | tell someone to stop | copy someone
“Practise what you preach” means... || do what you tell others to do | speak very loudly | learn the piano
“Lifelong learner” means a person who... |graduation-cap| never stops learning | learns only at school | lives for ever
“He admitted that he did not know.” This shows he was... || honest | rude | lazy
“Curiosity” means... |thinking-face| wanting to know | being bored | being shy
“Mentor” means... |teacher| a wise guide | a new student | a machine
“Actions speak louder than words” means... || what you do matters more | shouting is good | words are free
“Not only ___ also” Which word is needed? || but | and | or
“The more you read, the ___ you know.” || more | most | much
Which sentence is a paradox? || To teach well, be a student. | The sky is blue today. | Teachers work in schools.
“Humble” means... || not proud | not kind | not tall`,m:[cond(2)]}),
wk('Parents: a story of give and take','Read what people do to learn what they feel.','people-hugging',{f:`
“Mother said she was not hungry and pushed the last roti to me.” What do we learn? |flatbread| She gave up her share out of love | She hates roti | She was full
“Father sold his watch to pay the fee.” This is a... |watch| sacrifice | theft | mistake
“Generation gap” means... || different views of old and young | a hole in the road | a school holiday
“Upbringing” means... || how a child is raised | lifting a box | a birthday
“Obey” means... || do as you are told | refuse | forget
“I wish I ___ listened to them.” || had | have | has
“Look after” means... |red-heart| care for | search for | see from behind
“Take after your mother” means... || be like her | walk behind her | take her bag
“Bring up” a child means... || raise | carry upstairs | wake
“Old age home” is a place for... |house| old people to live | old houses | new babies
Which is the best summary? || Parents give up much for their children. | A boy ate one roti. | Watches cost a lot.
“Blood is thicker than water” means... |droplet| family ties are strong | water is thin | blood is red`,m:[cause]}),
wk('Stay safe on the internet','Never share a password. Stop, think, then click.','locked-with-key',{f:`
Which password is the safest? |locked-with-key| Yak7!river_moon92 | 123456 | your own name
Who should know your password? |key| Only you | Your best friend | Everyone in class
A message says you won a prize and asks for your bank code. It is... |fishing-pole| a trick called phishing | good luck | a school notice
What should you do with a link from a stranger? |link| Do not click it | Click it fast | Send it to friends
Someone is being cruel to you online. What should you do first? |shield| Save it and tell an adult you trust | Reply with insults | Keep it a secret
“Two-step sign in” means you need... |mobile-phone| a password and a code | two computers | two names
“Update your apps” helps to... |shield| close safety holes | use more battery | delete photos
“Privacy settings” let you choose... || who sees your posts | how fast it rains | the phone’s price
“Malware” means... |bug| harmful software | a bad shirt | a slow road
“Tips” in the title “Safety Tips” means... || short useful advice | extra money | pointed ends
“Never” is an adverb of... || frequency | place | manner
“Avoid ___ your address.” Choose the right word. || sharing | to share | share`,m:[tags]}),
wk('Common hobbies','Use -ing after like, enjoy and love.','artist-palette',{f:`
A person who collects stamps is a... |envelope| philatelist | pharmacist | pianist
“I enjoy ___.” Choose the right word. |camera| taking photos | to take photos | take photos
“She is keen ___ painting.” || on | in | at
“He is good ___ chess.” |chess-pawn| at | on | in
“They are interested ___ gardening.” |potted-plant| in | on | at
“Hobby” means something you do... |guitar| for fun in free time | for a salary | because of a law
“I used to collect coins” means... |coin| I did, but not now | I still do | I will do
“Bird-watching needs patience.” What does it need? |bird| Calm waiting | Loud music | Much money
“Indoor hobby” means a hobby done... |chess-pawn| inside | on a hill | in a river
“Pottery” is making things from... |amphora| clay | wool | paper
“To take up a hobby” means... |skateboard| to start it | to lift it | to stop it
“To give up a hobby” means... || to stop it | to share it | to love it`,m:[perfect]}),
wk('Climbing: a poem in a tree','Read it aloud and tap the beat.','deciduous-tree',{f:`
“High up in the apple tree climbing I go.” Where is the speaker? |red-apple| In a tree | On a boat | In a shop
“With the sky above me, the earth below.” The two words that are opposites are... || above and below | sky and me | earth and apple
“Each branch is the step of a wonderful stair.” The tree is compared to a... |ladder| staircase | river | clock
Saying a branch IS a step, without “like”, is a... || metaphor | simile | question
“Go” and “below” ... || rhyme | are opposites | are verbs
The child in a climbing poem feels... |mountain| free and brave | sleepy | cheated
“Bough” means... |evergreen-tree| a large branch | a loud noise | a bend of the body
“Bough” rhymes with... || now | rough | though
“Reach the peak” means... |snow-capped-mountain| get to the top | fall down | start to climb
In poems, “climbing” can also stand for... |chart-increasing| trying to do better | eating fruit | going to sleep
“Slippery” means easy to... |ice| slide on | eat | see
“Climb” has a silent letter. Which one? || b | c | m`,m:[cond(3)]}),
wk('Pratap Malla, the poet king','Dates and order words show how a life unfolds.','crown',{f:`
Pratap Malla was a king of... |crown| Kantipur | Gorkha | Jumla
In which century did Pratap Malla rule? |scroll| The 17th | The 12th | The 20th
He built Rani Pokhari to comfort his... |water-wave| queen | teacher | soldiers
Why was the queen sad? |broken-heart| Their son had died | She lost a crown | The palace fell
He put up a statue at the palace gate of... |monkey| Hanuman | Buddha | a lion
He loved writing and called himself King of... |writing-hand| Poets | Hills | Trade
His stone at Hanuman Dhoka has words in many... |scroll| languages | colours | coins
“Inscription” means words that are... |rock| cut into stone | sung | whispered
“Reign” means... |crown| the time a king rules | water from clouds | a horse’s rope
“Reign” sounds the same as... |cloud-with-rain| rain | ruin | ring
“Heir” means a person who... || will get the throne | cuts hair | sells land
“Biography” is the story of a person’s life written by... |open-book| someone else | that person | nobody`,m:[passive('past')]}),
wk('Flowers in Russian culture','In every culture, small gifts have big meanings.','bouquet',{f:`
In Russia, a bunch with an even number of flowers is for... |bouquet| funerals | birthdays | weddings
How many flowers suit a birthday in Russia? |tulip| Seven | Six | Eight
In Russia, 8 March, a day of many flowers, is... |tulip| International Women’s Day | New Year | Labour Day
“Odd numbers” are... || 1, 3, 5 | 2, 4, 6 | 10, 20, 30
“Custom” means... || what people usually do | a tax | a coat
“Yellow flowers may stand for goodbye.” “Stand for” means... |sunflower| mean | get up | wait
“Florist” means a person who... |rose| sells flowers | paints floors | bakes bread
“Bouquet” is... |bouquet| a bunch of flowers | a kind of boat | a big meal
In Nepal, which flower is used in Tihar garlands? |blossom| Marigold | Tulip | Lotus
“Superstition” means... |black-cat| a belief without proof | a law | a science
Choose the right order. || a lovely big red rose | a red big lovely rose | a big red lovely rose
“It is ___ honour to visit you.” || an | a | the`,m:[agree]}),
wk('The first Olympic Games','Past tense verbs tell the story of a sport.','sports-medal',{f:`
The ancient Olympic Games were held in... |classical-building| Greece | Italy | Egypt
The first ancient Games we know of were in... |scroll| 776 BC | 1896 AD | 1950 AD
The first modern Olympic Games were in 1896 in... |sports-medal| Athens | Tokyo | London
Winners in ancient Olympia received a crown of... |olive| olive leaves | gold | roses
In honour of which god were the ancient Games held? |cloud-with-lightning| Zeus | Shiva | Thor
“The Games were held every four years.” How often? |calendar| Once in four years | Four times a year | Every month
“Truce” during the Games meant... |handshake| wars stopped | wars began | prizes were paid
“Athlete” means... |running-shoe| a sports person | a doctor | a judge
“Spectators” are people who... |eyes| watch | run | cook
“Compete” becomes a noun as... || competition | competing | competed
“Defeat” means... |trophy| beat | join | feed
“He came first” means he... |1st-place-medal| won | arrived late | lost`,m:[said('ask')]}),
wk('Which sport is the most popular?','Say what a chart shows: most, least, more than half.','soccer-ball',{f:`
Which sport has the most fans in the world? |soccer-ball| Football | Golf | Chess
“Football 40, cricket 25, volleyball 15.” Which is the least popular here? |volleyball| Volleyball | Cricket | Football
“Football 40, cricket 25.” How many more chose football? || 15 | 65 | 10
“More than half chose football.” It could be... |bar-chart| 60% | 40% | 25%
“A quarter of the class” means... || 25% | 40% | 4%
“The number of fans rose steadily.” It went up... |chart-increasing| little by little | in one jump | never
“The number dropped sharply.” It went... |chart-decreasing| down fast | up fast | nowhere
What is Nepal’s national sport? |volleyball| Volleyball | Baseball | Golf
“Kabaddi is played ___ two teams.” || between | among | from
“A bar chart” compares things with... |bar-chart| bars of different height | songs | circles only
“Cricket is ___ popular than golf in Nepal.” |cricket-game| more | most | much
“Popularity” is a... || noun | verb | adverb`,m:[tags]}),
back('Second term look back',12,21,'star'),
/* ---- third term ---- */
wk('The wisdom of little girls','A short tale with a lesson at its heart.','bucket',{f:`
In Tolstoy’s tale, two little girls quarrel over a splashed... |bucket| dress | book | cake
The girls’ quarrel grew when the ___ joined in. || grown-ups | dogs | teachers
While the adults fought, the little girls were... |water-wave| playing together again | crying at home | calling the police
The lesson of the tale is that children can be ___ than adults. || wiser | louder | taller
“Quarrel” means... |angry-face| an angry argument | a stone | a race
“Forgive” means... |people-hugging| stop being angry with someone | give money | hit back
“Make up after a fight” means... || become friends again | put on make-up | tell lies
“Moral” of a story means... || the lesson | the first line | the price
“Bear a grudge” means... |bear| stay angry for long | carry a bear | give a gift
Leo Tolstoy was a writer from... |pencil| Russia | India | Brazil
“Wise” becomes a noun as... |owl| wisdom | wiseful | wisely
“She was too young ___ understand.” || to | for | that`,m:[cond(3)]}),
wk('World record: a short play','In a play, the words in brackets tell actors what to do.','performing-arts',{f:`
In a play, words in brackets such as (sadly) are... |performing-arts| stage directions | speeches | rhymes
“RAM: (running in) I have done it!” Who speaks? || Ram | The writer | The door
A play is divided into acts and... |performing-arts| scenes | stanzas | chapters
“Break a record” means... |stopwatch| do better than anyone before | smash a disc | write a list
“Rehearse” means... || practise a play | sell tickets | clap
“Audience” means the people who... |eyes| watch and listen | act | write
“He cheated to win.” Which word describes him? || dishonest | loyal | modest
“Is fame worth a lie?” This question is about... || ethics | sport shoes | weather
“Dialogue” means... |speech-balloon| talk between people | one person’s diary | a map
“Props” are... |umbrella| objects used on stage | extra marks | helpers
A “monologue” is spoken by... || one person | two people | everyone
Which one is written like a play? || SITA: Where is my book? | Sita asked where her book was. | Dear Sita, where is it?`,m:[said('say')]}),
wk('The Kathmandu to Terai fast track','News reports put the main facts first.','motorway',{f:`
The fast track is a new road that joins Kathmandu with... |motorway| the Terai | Tibet | Karnali
About how long is the fast track road? |straight-ruler| 72 km | 720 km | 7 km
Who has the job of building the fast track? |military-helmet| The Nepali Army | The post office | A school
“It will cut the journey to about an hour.” “Cut” here means... |stopwatch| make shorter | slice | stop
“Project of national pride” means the nation... |flag-nepal| is proud of it | is ashamed of it | forgot it
“Tunnel” means a road that goes... |railway-track| through a hill | over a river | into the sky
“Bridge” is to river as tunnel is to... |bridge-at-night| hill | sky | cloud
“The project has been delayed.” It is... |calendar| later than planned | finished early | cheaper
“Expected to be completed” means people... || think it will finish | know it has failed | want it stopped
“Environment” is spelled... |evergreen-tree| environment | enviroment | envirnoment
The headline “Road to open soon” means it... |newspaper| will open soon | has opened | will close
“Landslides may block the road.” “May” shows it is... |mountain| possible | certain | impossible`,m:[passive('will')]}),
wk('Upon Westminster Bridge','A sonnet has fourteen lines.','bridge-at-night',{f:`
Who wrote “Composed upon Westminster Bridge”? |bridge-at-night| William Wordsworth | Walt Whitman | Rudyard Kipling
Westminster Bridge is in the city of... |castle| London | Paris | Rome
Which river flows under Westminster Bridge? |water-wave| The Thames | The Seine | The Bagmati
At what time of day does the poem take place? |sunrise| Early morning | Noon | Midnight
“This City now doth, like a garment, wear the beauty of the morning.” It is a... |coat| simile | question | joke
“Doth” is an old form of... || does | death | dot
“All bright and glittering in the smokeless air.” The air is... |sparkles| clean | dirty | hot
“That mighty heart is lying still.” The heart stands for... |anatomical-heart| the city | the river | a king
How many lines does a sonnet have? || 14 | 10 | 20
The poet feels ___ as he looks at the city. || deep calm | anger | fear
“Majesty” means... |crown| great beauty and power | a small house | a mistake
“The river glideth at his own sweet will.” The river is shown as a... |sailboat| person | stone | road`,m:[cond(2)]}),
wk('World population: reading trends','Say the year, the number and the direction.','chart-increasing',{f:`
In 1950 the world had about how many people? |globe-showing-asia-australia| 2.5 billion | 25 million | 25 billion
In which year did the world reach 8 billion people? || 2022 | 1950 | 2002
“By 2050 it is projected to reach 9.7 billion.” “Projected” means... |chart-increasing| expected | counted | forgotten
One billion is... || 1,000 million | 100 million | 10 million
“Fertility rate” is about the number of... |baby| children women have | farms | deaths
“Life expectancy is rising” means people are... |older-person| living longer | dying younger | moving away
“Population has more than tripled.” It is over ___ as big. || three times | twice | half
“From 1950 ___ 2050” Choose the right word. || to | by | at
“An ageing population” has many... |old-woman| older people | babies | cities
“Decline” means... |chart-decreasing| go down | go up | stay
“Density” of population means people per... |houses| square kilometre | family | car
“Urban” means about... |cityscape| cities | villages | seas`,m:[perfect]}),
wk('What birds teach us about migration','Notice cause and effect words: because, so, as a result.','bird',{f:`
“Migration” of birds means they... |bird| travel far each season | sleep all winter | build nests
Why do many birds fly south in autumn? |snowflake| To find food and warmth | To see friends | To race planes
Demoiselle cranes cross the ___ to reach India. |snow-capped-mountain| Himalayas | Alps | Atlantic
The Arctic tern is famous for flying... |globe-showing-americas| from pole to pole | only at night | backwards
Scientists put small rings on birds to... |ring| follow their journeys | make them pretty | slow them
“Flock” means a group of... |duck| birds | fish | books
Birds often fly in a V shape to... || save energy | look nice | hide
“Navigate” means... |compass| find the way | fly high | sing
“Food runs out, ___ the birds leave.” || so | because | although
“The birds leave ___ food runs out.” || because | so | but
People also migrate for... |briefcase| work and safety | feathers | nests
“Immigrant” means a person who... |luggage| comes to live in a country | is on a bus | never travels`,m:[agree]}),
wk('Expect the unexpected: travel and weather','A good traveller has a plan and a spare plan.','compass',{f:`
“Expect the unexpected” means... |backpack| be ready for surprises | stay at home | fear everyone
“The flight to Lukla was cancelled.” What happened? |airplane| It did not fly | It flew early | It was full
“Stranded” means... || stuck and unable to leave | very rich | well rested
“We ran out of water” means... |droplet| there was none left | we ran in the rain | we drank it slowly
“Expected” and “unexpected”. The prefix “un-” means... || not | again | before
“Adventure” is... |camping| an exciting journey | a sale | a kind of wind
“Souvenir” means... |teddy-bear| a thing to remember a place by | a ticket | a road
“It is raining cats and dogs” means... |umbrella-with-rain-drops| raining hard | pets are falling | it is sunny
“Under the weather” means... |face-with-thermometer| feeling ill | in the rain | on a hill
“Forecast” tells us about weather that is... |sun-behind-rain-cloud| coming | past | in a poem only
“Breeze” is a wind that is... |leaf-fluttering-in-wind| gentle | terrible | hot
“Weather” sounds the same as... || whether | water | wetter`,m:[cond(1)]}),
wk('People and places: Sugarloaf Mountain','Mix facts with feelings when you describe a place.','mountain',{f:`
Sugarloaf Mountain stands in the city of... |mountain-cableway| Rio de Janeiro | London | Kathmandu
Rio de Janeiro is in... |globe-showing-americas| Brazil | Spain | Italy
How do most visitors go up Sugarloaf? |mountain-cableway| By cable car | By train | By boat
How high is Sugarloaf Mountain? |mountain| 396 metres | 8,848 metres | 39 metres
It is called Sugarloaf because of its... || shape | taste | colour
In Nepal, a cable car carries people to... |aerial-tramway| Manakamana | Rara Lake | Tilicho
“Autobiography” is the story of a life written by... |pencil| the person who lived it | a friend | a robot
“At the beginning of my life I lived by the river.” It is told in the... || first person | second person | third person
“Panoramic view” means you can see... |sunrise-over-mountains| wide in all directions | nothing | one tree
“Landmark” means... |statue-of-liberty| a well known place or thing | a school mark | a farm
“Situated” means... || placed | seated | sold
“It is ___ highest hill in the town.” || the | a | an`,m:[tags]}),
wk('Walt Disney, and the poem “If”','Do not give up: read how people face failure.','movie-camera',{f:`
Walt Disney is famous for a cartoon mouse called... |mouse-face| Mickey | Jerry | Stuart
Disney’s first full-length cartoon film was “Snow White”, in... |clapper-board| 1937 | 1837 | 1997
Disney’s first company failed. What did he do? || Tried again | Gave up drawing | Left for the moon
“Bankrupt” means... |money-with-wings| having no money to pay debts | robbing a bank | very rich
Who wrote the poem “If”? |scroll| Rudyard Kipling | Walt Disney | Hilda Conkling
In “If”, a parent speaks to a... || son | king | horse
“If you can keep your head” means... || stay calm | wear a hat | stay in bed
“If” calls Triumph and Disaster “two impostors” to say that... || neither lasts | both are thieves | both are friends
“Triumph” means... |trophy| great success | sadness | a card
“Perseverance” means... |snail| keeping on trying | giving up | being rich
“Failure is the mother of success” means... || we learn from failing | mothers fail | never try
“If” is built from many... || conditions | jokes | dates`,m:[cond(2),cond(3)]}),
wk('Two cities, two mice and a loyal dog','Compare places, tell a fable, review a film.','dog',{f:`
The Eiffel Tower is in... |tokyo-tower| Paris | London | Berlin
Big Ben is in... |mantelpiece-clock| London | Paris | Delhi
“London is bigger, whereas Paris is more crowded.” “Whereas” shows a... || difference | reason | place
In the fable, the city mouse has rich food but also... |mouse| danger | peace | friends only
The country mouse chooses a simple life with... |hut| safety | cats | cake
The moral of the two mice is: better ___ in peace than cake in fear. |bread| bread | gold | war
Hachi waited every day at the station for his... |dog-face| owner | food bowl | train ticket
Hachiko was a real dog in... |bullet-train| Japan | France | Nepal
“Loyal” means... |dog| always faithful | very loud | very small
A film review should give the story and your... |clapper-board| opinion | address | shoe size
“A fake post spread fast.” Before sharing a post you should... |mobile-phone| check if it is true | add more lies | share at once
“Go viral” means a post... |chart-increasing| spreads very fast online | makes you ill | is deleted`,m:[agree]})
];
}
