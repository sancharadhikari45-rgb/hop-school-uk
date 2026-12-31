/* NEPAL CLASS 12 ENGLISH, a whole school year: 32 weeks, five lessons in every week.
   Kinds of texts and language work follow the language units and literature of Nepal's Class 12 English book. The passages here are our own.
   Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(112,'english'), {R,pick,shuf} = KIT;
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

/* a word with its job in the sentence */
const jobs = () => { const [s,w,j] = pick([['Rita sings sweetly.','sweetly','adverb'],['The old bridge fell.','old','adjective'],['The old bridge fell.','fell','verb'],['Knowledge is power.','Knowledge','noun'],['She sat beside me.','beside','preposition'],['He ran, but he missed the bus.','but','conjunction'],['They gave it to us.','They','pronoun'],['Wow! It is snowing.','Wow','interjection'],['We walked slowly home.','slowly','adverb'],['A brave girl spoke.','brave','adjective'],['Honesty wins trust.','Honesty','noun'],['Stay here until noon.','until','preposition']]);
  return q(`${s} What is “${w}” here?`,j,shuf(['noun','verb','adjective','adverb','pronoun','preposition','conjunction'].filter(x => x !== j)).slice(0,2),`“${w}” is the ${j} in this sentence.`) };
/* the verb after another verb: to go or going */
const after = () => { const v = pick(V), [a,ing] = pick([['We enjoy',1],['They avoided',1],['She finished',1],['He kept on',1],['I decided',0],['They hope',0],['We agreed',0],['She refused',0],['He is good at',1],['I look forward to',1]]);
  return q(`${a} ___ ${v[5]}.`,ing ? v[4] : `to ${v[0]}`,ing ? [`to ${v[0]}`,v[2]] : [v[4],v[2]],ing ? `After “${a.split(' ').slice(1).join(' ')}”, use the -ing form.` : `After “${a.split(' ').slice(1).join(' ')}”, use to + verb.`) };
/* who, which, whose, where */
const rel = () => { const [t,a,h] = pick([['The woman ___ teaches us is from Jumla.','who','who is for people'],['The boy ___ bag was lost is here.','whose','whose shows belonging'],['The town ___ I was born is small.','where','where is for places'],['The book ___ I bought is torn.','which','which is for things'],['The day ___ we met was cold.','when','when is for times'],['The man ___ won the prize is my uncle.','who','who is for people'],['The girl ___ mother is a pilot sat here.','whose','whose shows belonging'],['The hotel ___ we stayed was clean.','where','where is for places'],['The bus ___ goes to Ilam is full.','which','which is for things'],['The year ___ the bridge fell was wet.','when','when is for times']]);
  return q(t,a,shuf(['who','whose','where','which','when'].filter(x => x !== a)).slice(0,2),`${h}: ${t.replace('___',a)}`) };
const word = L => match(L,w => `What does “${w}” mean?`,a => `“${a[0]}” means ${a[1]}.`);

COURSE[112].english = [
/* ---- first term ---- */
wk('Critical thinking','Ask: Is it true? How do we know? Is there another side?','thinking-face',{s:`
Which one is a fact? | Water boils at 100 °C at sea level, Nepal has seven provinces, A week has seven days | It can be checked.
Which one is an opinion? | Rain is boring, Momo is the best food, History is harder than maths | People can disagree about it.`,f:`
“Everyone does it, so it must be right.” What is wrong here? |busts-in-silhouette| Many people can be wrong | It is too long | It has a comma
“Know thyself” tells you to... |mirror| understand your own mind | know every teacher | learn many names
“He failed once, so he always fails.” This is a... |warning| hasty idea from one case | proven fact | kind joke
Before you share a news story, you should... |newspaper| check where it came from | add more pictures | change the date
A person who thinks critically... |magnifying-glass-tilted-left| asks for reasons | believes all posters | never asks`,m:[jobs,word([['bias','leaning to one side'],['evidence','what shows a thing is true'],['assume','believe with no proof'],['conclude','decide after thinking'],['reflect','think back carefully'],['claim','something said to be true']])]}),
wk('Story: Neighbours','Tim Winton shows how strangers become a kind of family.','houses',{f:`
Who wrote Neighbours? |books| Tim Winton | Kate Chopin | H. G. Wells
Who has just moved into the street? |house| A young married couple | An old king | A school class
What family lives on their left? |houses| A Macedonian family | A royal family | A family of actors
Who lives on their right? |house| A Polish widower | A film star | A judge
How do the couple feel at first? |thinking-face| Uneasy with the noise and new ways | Rich and proud | Sick of the sea
What is the young man writing at home? |memo| A thesis about the novel | A cookbook | A song
Where does the young woman work? |hospital| In a hospital | In a bank | On a ship
What do the neighbours help the couple with? |seedling| Their garden | Their taxes | Their piano
What does the Polish man build for them? |chicken| A house for hens | A boat | A school
How do the neighbours know about the baby? || They notice the signs and smile | They read a letter | They hear the radio
What do the neighbours do when the baby is born? |baby| They cheer over the fence | They move away | They call the police
Why does the young man weep at the end? |loudly-crying-face| He is touched by their care | He has lost his money | He is angry with them
What does the story teach us? |handshake| Kindness needs no common language | Fences should be higher | Cities are always silent
What had the novels he studied not taught him? |open-book| How warm real people can be | How to spell | How to drive`}),
wk('Family and sports','Use have been + ing for things that began before and still go on.','soccer-ball',{m:[perfect,tags,word([['sibling','a brother or sister'],['ancestor','a family member of long ago'],['nuclear family','parents and their children only'],['spectator','a person who watches a match'],['opponent','the one you play against'],['referee','the one who judges a match']])],f:`
Grandparents, parents, uncles and children in one home make... |houses| a joint family | a nuclear family | a crowd
The match ended 2–2. It was a... |soccer-ball| draw | win | loss
“They lost, but shook hands and smiled.” They showed... |handshake| good sportsmanship | bad manners | fear
“Euro 2020 was played in 2021.” Why? |calendar| The pandemic pushed it back | The ball was lost | Nobody liked 2020
Which report opening is best? |newspaper| Nepal beat Bhutan 3–1 on Friday. | I like football a lot. | Once there was a ball.`}),
wk('Story: A Respectable Woman','Kate Chopin tells us what Mrs Baroda feels, not only what she says.','deciduous-tree',{f:`
Who wrote A Respectable Woman? |books| Kate Chopin | Anita Desai | Emily Dickinson
Who is the main character? || Mrs Baroda | Mrs Yang | Elisenda
What is the name of her husband? || Gaston | Rakesh | Pelayo
Who comes to stay on the plantation? |house-with-garden| Gouvernail, her husband’s friend | Her school teacher | A lost child
What is Gouvernail’s work? |newspaper| He is a journalist | He is a sailor | He is a farmer
What had she expected him to be like? || A man she would not like | A king | A small boy
What puzzles her about Gouvernail? |thinking-face| He is quiet and hard to know | He sings all day | He eats nothing
Where does she sit when he comes to talk at night? |deciduous-tree| On a bench under a tree | On the roof | In a boat
What does she do the next morning? |locomotive| She leaves for the city | She buys a horse | She sleeps till noon
Why does she not tell her husband? || She feels some fights must be fought alone | She has lost her voice | He is deaf
At the end, what does she ask her husband to do? || Invite Gouvernail again | Sell the house | Learn to paint
What does she say at last? || That she has overcome everything | That she hates trees | That she is leaving for ever
A “plantation” is... |house-with-garden| a big farm | a flower pot | a kind of ship
The struggle in this story is mostly... || inside her mind | on a battlefield | in a court`}),
wk('Poems: A Day; Every Morning When I Wake','A poem can say one thing and mean two.','sunrise',{f:`
Who wrote A Day? |books| Emily Dickinson | Dylan Thomas | Ben Okri
In A Day, how does the sun rise? |sunrise| A ribbon at a time | With a loud bang | All at once
In A Day, what does the speaker say about the sunset? |sunset| That she does not know how it set | That it was green | That it never came
Who climb the purple stile in A Day? |boy| Little yellow boys and girls | Old soldiers | Birds with hats
What may the sunset in the poem stand for? |new-moon| Death | Breakfast | A football match
What may the sunrise stand for? |sunrise| The start of life | The end of a war | A cold winter
A “stile” is a... |ladder| step to climb over a fence | way of dressing | kind of bird
Who wrote Every Morning When I Wake? |books| Dylan Thomas | Emily Dickinson | Abhi Subedi
What kind of poem is Every Morning When I Wake? |folded-hands| A prayer | A recipe | A battle song
In the prayer, whom does the speaker ask God to bless? |houses| All the people of the town | Only the king | Only his horse
How does the speaker want us to see people? || By their best side, not their worst | By their money | By their clothes
“Lamb” and “calm” end alike, so they... || nearly rhyme | mean the same | are verbs`,m:[match([['The sun smiled at us.','personification'],['Life is a long road.','metaphor'],['Her voice was like honey.','simile'],['Silly Sita sold six sacks.','alliteration'],['The bees went buzz.','onomatopoeia'],['I have told you a million times.','hyperbole']],w=>`“${w}” What is this?`,a=>`“${a[0]}” is ${a[1]}.`)]}),
wk('Technology and education','After enjoy, avoid, finish: -ing. After hope, decide, refuse: to.','high-speed-train',{m:[after,after,word([['prototype','a first model for testing'],['efficient','working well with little waste'],['pollution','harm to air, water or soil'],['scholarship','money given for study'],['discipline','training in good habits'],['remote','far away, or done from far']])],f:`
A hyperloop would move people in pods inside... |high-speed-train| a tube with very little air | a river | a volcano
Why does thin air in the tube help? |dashing-away| There is less drag | It smells nice | It is warmer
“The train is faster than the bus.” The word “faster” is... || comparative | superlative | a noun
Which is the best topic sentence about online classes? |laptop| Online classes have good and bad sides. | I have a blue laptop. | Click here.
“My teacher lit a lamp in my mind.” The writer means the teacher... |diya-lamp| helped them to learn | sold lamps | burnt a book`}),
wk('Story: A Devoted Son','Anita Desai asks: can too much care hurt?','stethoscope',{f:`
Who wrote A Devoted Son? |books| Anita Desai | Tim Winton | Lu Xun
What is the son’s name? || Rakesh | Runtu | Evans
What does he do when he comes first in the exam? |graduation-cap| He touches his father’s feet | He runs away | He sells his books
What does Rakesh become? |stethoscope| A famous doctor | A pilot | A farmer
Where does he go for more study? |airplane| The United States | Japan | Egypt
Whom does he marry? |ring| A girl his mother picked | A film star | Nobody
What is his father’s name? || Varma | Gaston | Pelayo
What happens after the mother dies? |old-man| The father falls ill | The house is sold | Rakesh becomes a singer
What does Rakesh stop his father from eating? |cooking| Sweet and oily food | All water | Only salt
How does the father feel about the diet and the pills? |face-with-steam-from-nose| Angry and trapped | Proud | Sleepy
What does the father say he wants at the end? || To be left to die in peace | A new car | More medicine
What does the story ask us to think about? || Respecting what old people want | Winning a race | Growing rice
“Devoted” means... |red-heart| full of love and care | full of water | very lazy
The gap between old and young ways is the... || generation gap | mountain pass | time zone`}),
wk('Essay: On Libraries','Oliver Sacks found his real school among bookshelves.','books',{f:`
Who wrote On Libraries? |books| Oliver Sacks | Bertrand Russell | Yuval Noah Harari
How did the writer feel about sitting in class as a child? |school| He did not like it | He loved it | He slept
Where did he like to learn best? |books| In libraries, on his own | In a noisy hall | In the kitchen
Whose library at home was a favourite room? |house| His father’s | The king’s | His dentist’s
In a library he was free to... |open-book| follow his own path | shout loudly | sell books
Even alone with a book, readers in a library feel... |busts-in-silhouette| part of a quiet group | lost at sea | in danger
What change made him sad in later years? |laptop| Many printed books were taken away | The lights turned blue | Books became free
What did the printed books give way to? |laptop| Digital copies | Paintings | Old maps
Why does he miss old books? |scroll| You can find a surprise on the shelf | They are heavier | They have no words
“Browsing” in a library means... |eyes| looking through without a plan | paying a fine | fixing shelves
An “autodidact” learns... |light-bulb| by themselves | from a robot | only at night
“Priceless” means... |gem-stone| too precious to price | very cheap | without a cover`,m:[jobs]}),
wk('Money, economy and humour','A joke surprises you. Money needs a plan.','money-bag',{m:[()=>{const p=R(2,9)*100,d=pick([10,20,50]);return q(`A Rs ${p} shirt has ${d}% off. What do you pay?`,`Rs ${p-p*d/100}`,[`Rs ${d===50?p+7:p*d/100}`,`Rs ${p+d}`],`${d}% of ${p} is ${p*d/100}. Take it away.`,'t-shirt')},word([['income','money you earn'],['expense','money you spend'],['budget','a plan for money'],['loan','money you borrow'],['profit','money left after costs'],['debt','money you owe']]),agree],f:`
A QR code is read by... |mobile-phone| a phone camera | your ear | a spoon
“Scan and pay” helps because you need no... |coin| cash in your pocket | food | friends
A stranger sends you a QR code “to receive money”. You... |warning| do not scan it, ask an adult | scan it fast | send it to friends
People sometimes laugh when they are nervous. This laugh is... |grinning-face-with-sweat| a way to let out stress | always rude | an illness
“I am reading a book about glue. I can’t put it down.” It is funny because of... |open-book| two meanings | a long word | a sad end
Laughing with someone is kind. Laughing at someone can... |broken-heart| hurt | heal | rhyme`}),
wk('Story: The Treasure in the Forest','H. G. Wells hides a trap in plain sight. Look for the clues.','world-map',{f:`
Who wrote The Treasure in the Forest? |books| H. G. Wells | Tim Winton | Kate Chopin
Who are the two treasure hunters? |canoe| Evans and Hooker | Gaston and Gouvernail | Gore and Laxman
How do they travel to the island? |canoe| By canoe | By train | By balloon
How did they get the map? |world-map| They killed Chang-hi for it | They bought it | They drew it
What is the treasure? |coin| Bars of gold | Pearls | Old books
What do they find beside the hole? |skull| A dead man | A sleeping dog | A flag
What does Evans take off to carry the gold? |coat| His coat | His shoes | His hat
What pricks Evans? |cactus| Thin thorns | A bee | A pin from his shirt
What was on the thorns? |warning| Poison | Honey | Paint
What did Chang-hi’s smile in the dream hint at? || A secret trap | A birthday | A good harvest
What happens to both men? || The poison kills them | They get rich | They become kings
What is the lesson of the story? |balance-scale| Greed can destroy you | Maps are always wrong | Gold is light
When clues tell you what is coming, it is... |footprints| foreshadowing | rhyming | spelling
The two men are punished by... || the thing they stole | a judge | a storm`}),
back('Practice stop 1',1,10,'star'),
/* ---- second term ---- */
wk('Human culture and ecology','Passive: the thing comes first. A tree was planted.','globe-showing-asia-australia',{m:[passive('past'),passive('now'),word([['custom','a usual way of doing things'],['heritage','what comes down from the past'],['ecosystem','living things and their home'],['endangered','at risk of dying out'],['drought','a long time with no rain'],['diverse','of many kinds']])],s:`
Which one harms the environment? | Cutting forests, Burning plastic, Dumping waste in rivers | It hurts air, land or water.
Which one helps the environment? | Planting trees, Using a cloth bag, Saving water | It protects life around us.`,f:`
“In our town we greet with joined hands.” This tells us about... |folded-hands| culture | weather | sport
A visitor finds local habits strange and feels lost. This is... |globe-showing-asia-australia| culture shock | an electric shock | a cold
“If all bees vanished, many crops would fail.” This shows that living things... |honeybee| depend on each other | hate each other | all fly`}),
wk('Story: My Old Home','Lu Xun looks at friendship, class and hope.','house',{f:`
Who wrote My Old Home? |books| Lu Xun | Anita Desai | Oliver Sacks
Why does the narrator go back? |house| To sell the house and move his family | To win a race | To open a shop
After how long does he return? |calendar| More than twenty years | Two days | One week
Who was his childhood friend? |boy| Runtu | Rakesh | Antonio
In his memory, where does Runtu stand? |watermelon| In a field of watermelons by the sea | On a snowy peak | In a palace
What does Runtu call him when they meet again? || “Master!” | “Brother!” | “Thief!”
Why does that word hurt him? |broken-heart| It shows a wall between them | It is too loud | It is his real name
What has made Runtu so tired and poor? |coin| Many children, taxes and bad harvests | Too much sleep | Long holidays
Who is known as the Beancurd Beauty? || Mrs Yang | Mrs Baroda | Elisenda
Which two children become friends? |boy| Hung-erh and Shui-sheng | Evans and Hooker | Adele and Annette
What does the narrator hope for the children? || A new and better life | A bigger house | A gold bar
To what does he compare hope? |footprints| A road made when many people walk | A locked box | A broken cup
“Nostalgia” is... || longing for the past | fear of water | love of food
What broke the friendship? || Class and custom | A lost ball | A storm`}),
wk('Career opportunities','A good CV is short, true and neat.','briefcase',{s:`
Which one belongs in a CV? | Your schooling, Your skills, Your phone number, Your work so far | It helps an employer to choose.
Which one does not belong in a CV? | Your favourite cartoon, Your neighbour’s name, A joke | It does not help an employer.
Which one is good in an interview? | Come on time, Speak clearly, Ask a wise question | It shows that you care about the job.
Which one is bad in an interview? | Chew gum, Play on your phone, Tell lies | It shows that you do not care.`,m:[word([['vacancy','an empty job post'],['applicant','a person who asks for a job'],['salary','pay for work each month'],['reference','a person who can speak for you'],['experience','what you have done before'],['deadline','the last day to send it']]),said('ask'),()=>{const L=['Your address and the date','Dear Sir or Madam','I am writing to apply for…','My skills and training are…','Yours faithfully, and your name'],i=shuf([0,1,2,3,4]).slice(0,3).sort();return q('In a job letter, which part comes first?',L[i[0]],[L[i[1]],L[i[2]]],i.map(j=>L[j]).join(' → '),'envelope')}],f:`
A letter that starts “Dear Sir or Madam” ends with... |envelope| Yours faithfully | Lots of love | See you
A letter that starts “Dear Mr Rai” ends with... |envelope| Yours sincerely | Yours faithfully | Bye bye`}),
wk('Poems: I Was My Own Route; The Awakening Age','One is about a woman’s freedom, one is about a united people.','woman-walking',{f:`
Who wrote I Was My Own Route? |books| Julia de Burgos | Emily Dickinson | Kate Chopin
Whom had the speaker tried to please at first? || Men, who told her how to be | Her teachers | Her cat
What does she choose at last? |footprints| Her own path | An old map | A new hat
What do the “old” voices behind her want? || To pull her back | To push her on | To give her food
Where do her feet refuse to go? |left-arrow| Backwards | Up | Home
The “route” in the title stands for... |footprints| her life | a bus line | a river
What is the main idea of I Was My Own Route? || A woman’s freedom to be herself | The joy of travel | The beauty of snow
Who wrote The Awakening Age? |books| Ben Okri | Dylan Thomas | Abhi Subedi
Which land’s people does Ben Okri think of? |globe-showing-europe-africa| Nigeria and Africa | Iceland | Peru
What binds the people in The Awakening Age? || Shared poverty and shared hope | A rope | A football team
What does the poet want people to do? |handshake| Join together and rise | Stay asleep | Move to the Moon
How does The Awakening Age feel? |sunrise| Hopeful | Bored | Frightened
“Awakening” here means... |sunrise| starting to see and act | going to bed | making coffee`,m:[rel]}),
wk('Essays: Marriage; Knowledge and Wisdom','Knowledge tells you how. Wisdom asks whether you should.','open-book',{f:`
Who wrote Knowledge and Wisdom? |books| Bertrand Russell | Stephen L. Nock | H. G. Wells
What does Russell say has grown faster than wisdom? |light-bulb| Knowledge | Forests | Kindness
Which is part of wisdom, says Russell? |balance-scale| A sense of proportion | A fast car | A loud voice
A person who hates others too much... || is not wise | is very wise | is a poet
What does Russell say about teaching wisdom? |school| It can and should be taught | It is a waste | Only kings need it
What can happen with much knowledge and no wisdom? |warning| Great harm | Nothing | More sleep
Being free from “here and now” means... |globe-with-meridians| seeing beyond your own place and time | having no clock | living on the Moon
Who wrote Marriage as a Social Institution? |books| Stephen L. Nock | Oliver Sacks | Tim Winton
A “social institution” is... |busts-in-silhouette| a set of shared rules people live by | a tall building | a bus service
According to Nock, marriage is more than two people. It is also about... |ring| the rules of society | the weather | a cake
“Norms” are... || what society expects | loud noises | wild plants
In Nepal, the law says marriage must be... |ring| by free choice of both, at legal age | by force | at age ten`,m:[jobs,word([['wisdom','good judgement'],['proportion','seeing what matters more'],['consent','saying yes freely'],['impartial','fair to all sides']])]}),
wk('Hobbies and the animal world','who for people, which for things, whose for belonging.','snail',{m:[rel,rel,word([['stroll','a slow, happy walk'],['predator','an animal that hunts'],['prey','an animal that is hunted'],['habitat','the natural home of an animal'],['nocturnal','active at night'],['mammal','an animal that feeds its young milk']])],f:`
Which one is a good reason to walk? |footprints| It clears the mind and helps the heart | It makes you late | It tears your shoes
“A walk with no goal is still worth it.” The writer enjoys... |footprints| the walk itself | winning | shopping
A sea slug and a jellyfish live fixed to each other. This is... |jellyfish| two lives that need each other | a football game | a shopping trip
“Medusa” is a name for a... |jellyfish| jellyfish | horse | bee
A living thing that feeds on another and harms it is a... |mosquito| parasite | parachute | partner
“One of us or both of us” in nature shows it is hard to say... |coral| where one self ends | what time it is | how to swim`}),
wk('Story: The Half-closed Eyes of the Buddha','Two people speak, but do they hear each other?','eyes',{f:`
Who wrote The Half-closed Eyes of the Buddha and the Slowly Sinking Sun? |books| Shankar Lamichhane | Abhi Subedi | Bhimnidhi Tiwari
Who are the two speakers? |busts-in-silhouette| A tourist and a guide | A king and a cow | Two doctors
In which valley is the story set? |flag-nepal| Kathmandu | Pokhara | Dang
What does the tourist admire? |place-of-worship| The art and old culture of Nepal | The big shops | The airport
How has the tourist learnt about Nepal? |books| From books | From a dream | From a cook
Whose eyes watch over the valley from the stupa? |eyes| The Buddha’s | The guide’s | A tiger’s
What does the guide want to show? |house| The real, hard life of the people | A new cinema | His car
Whom does the guide take the visitor to see? |child| A child who cannot move or speak | A rich trader | A singer
What is alive in the sick child? |eyes| The eyes | The hands | The legs
What did the parents feel when the baby sister was born and moved? |baby| Joy at small things a healthy child does | Anger | Nothing
What does the setting sun do in the child’s eyes? |sunset| It sinks slowly in them | It breaks | It turns green
The story is told through... || long talks to the other person | letters | songs
What does the story tell visitors? || Look at people, not only at temples | Buy more postcards | Stay in the hotel
“Stupa” is a... |place-of-worship| dome-shaped Buddhist shrine | kind of soup | slow bus`}),
wk('History and human rights','Tell the past in order: first, then, after that, at last.','scroll',{m:[perfect,said('say'),word([['ancient','very old'],['invade','enter a land by force'],['equality','the same rights for all'],['justice','fair treatment'],['slavery','owning people as things'],['abolish','end by law']])],s:`
Which one is a human right? | To go to school, To speak freely, To be safe | Every person has it from birth.
Which one breaks human rights? | Child labour, Caste discrimination, Forced marriage | It takes away a person’s dignity.`,f:`
In which year was the Universal Declaration of Human Rights made? |globe-with-meridians| 1948 | 1848 | 2008
When is Human Rights Day? |calendar| 10 December | 1 January | 14 April
Who told India to resist with truth and peace? |dove| Mahatma Gandhi | Napoleon | Julius Caesar
A letter written long ago is a... source |scroll| primary | second-hand | silly
A history book written today is a... source |open-book| secondary | primary | secret`}),
wk('Play: A Matter of Husbands','Molnár lets the actress act, even off the stage.','performing-arts',{f:`
Who wrote A Matter of Husbands? |books| Ferenc Molnár | August Strindberg | Oscar Wilde
Who comes to see the Famous Actress? || An Earnest Young Woman | A policeman | A dressmaker
What does the young woman think? |broken-heart| Her husband loves the actress | Her house is on fire | She is late for work
What proof does the young woman bring? |envelope| Things such as a letter and flowers | A gold bar | A photo of a cow
What does the actress say about the husband? || He is pretending, to make his wife jealous | He is a spy | He is her brother
Why, says the actress, do men do this? || To win back a wife who has grown cold | To get a job | To learn to act
How does the young woman leave? |smiling-face| Happy and sure of her husband | In tears | In a police car
Who comes out at the end? |door| The husband, who was hiding | A cat | The king
So the actress was really... |performing-arts| lying very well | telling the truth | sleeping
The end of the play is a... |exclamation-question-mark| surprise twist | long poem | football match
We know the truth but the young woman does not. This is... || dramatic irony | a simile | a rhyme
“Earnest” means... || serious and sincere | funny | early
The actress is best described as... || clever and sly | shy and honest | old and ill`}),
wk('Leisure and fantasy','If I had wings, I would fly. (It is not real.)','unicorn',{m:[cond(1),cond(2),cond(3)],s:`
Which one belongs in a fantasy? | A talking dragon, A door to another world, A flying carpet | It cannot happen in real life.
Which one belongs in a true report? | A bus timetable, A weather record, An interview | It really happened or can be checked.`,f:`
“Leisure” is... |beach-with-umbrella| free time | hard work | a sickness
A film review should give... |clapper-board| your view and your reasons | only the price | the whole ending
A “spoiler” is something that... |cinema| gives away the ending | makes popcorn | sells tickets
Alice falls down a rabbit hole. What kind of tale is that? |rabbit| Fantasy | A news report | A recipe`}),
back('Practice stop 2',12,21,'star'),
/* ---- third term ---- */
wk('Story: A Very Old Man with Enormous Wings','García Márquez puts a wonder in a muddy yard.','feather',{f:`
Who wrote A Very Old Man with Enormous Wings? |books| Gabriel García Márquez | H. G. Wells | Lu Xun
Who finds the old man? |cloud-with-rain| Pelayo | Runtu | Varma
Where is he found? |cloud-with-rain| Face down in the mud of the yard | On a throne | In a school
What had Pelayo been throwing into the sea? |crab| Crabs | Coins | Books
Who is Pelayo’s wife? || Elisenda | Mrs Yang | Annette
Where do they keep the old man? |chicken| In the chicken coop | In the church | In a hotel
Who comes to examine him? |church| Father Gonzaga | Oliver Sacks | A dentist
How do Pelayo and Elisenda earn money? |coin| They charge people to see him | They sell his feathers | They sell fish
How much do they charge? |coin| Five cents | A hundred pounds | Nothing
Which new wonder takes the crowd away? |spider| A girl changed into a spider | A talking fish | A golden calf
What do the couple build with the money? |house-with-garden| A fine new house | A ship | A school
What happens in the end? |bird| He grows new feathers and flies away | He becomes a priest | He marries
How does Elisenda feel as he flies away? |face-exhaling| Relieved | Furious | Jealous
Magic told as if it were normal life is... |sparkles| magical realism | a timetable | a sonnet`}),
wk('War and peace','She made him go. She got him to go. She had it done.','dove',{m:[cause,cause,said('tell'),word([['truce','a stop in the fighting'],['refugee','one who flees from danger'],['ally','a friend in war'],['treaty','a written agreement of states'],['victim','a person who is harmed'],['resolve','find an end to a problem']])],f:`
In which year did the Comprehensive Peace Accord end Nepal’s armed conflict? |dove| 2006 | 1990 | 2015
Which bird is a sign of peace? |dove| A dove | A crow | A hawk
“War does not decide who is right, only who is left.” “Left” here means... |headstone| still alive | not right-handed | gone to the left
How does the United Nations help after a war? |globe-with-meridians| It sends peacekeepers | It sells arms | It hides
Two friends quarrel. The best first step is... |handshake| listen to each other | shout louder | tell lies`}),
wk('Essay: Humility','Harari smiles at people who think the world turns around them.','globe-showing-europe-africa',{f:`
Who wrote Humility? |books| Yuval Noah Harari | Bertrand Russell | Samuel Moyn
What do most people believe about their own culture? |bullseye| That it is the centre of the world | That it is the newest | That it has no food
What does Harari say about such claims? || They are not true history | They are all true | They are laws
How old are morality, art and creativity, says Harari? |rock| As old as our Stone Age roots | One year | A hundred years
Where did these abilities begin? |globe-showing-europe-africa| In Africa, long ago | On the Moon | In one modern city
Which of these existed before the great religions? |handshake| Rules about right and wrong | Computers | Passports
Whose false pride does the writer joke about first? |mirror| That of his own people | That of the fish | That of the bees
Which animals also show moral behaviour? |wolf| Wolves, dolphins and monkeys | Stones | No animal
“Humility” means... |folded-hands| not thinking too highly of yourself | being wet | being rich
The opposite of humble is... |crown| arrogant | hungry | quiet
Which sentence shows humility? || I may be wrong. Please tell me more. | I know everything. | Only we are clever.
The tone of the essay is... || witty and critical | sleepy | sad and slow`,m:[jobs]}),
wk('Play: Facing Death','Strindberg shows a father who gives his life for his daughters.','candle',{f:`
Who wrote Facing Death? |books| August Strindberg | Ferenc Molnár | Bhimnidhi Tiwari
Who is the father? || Monsieur Durand | Father Gonzaga | Gaston
What was his work before? |locomotive| He worked on the railway | He was a doctor | He was a king
What does the family run now? |bed| A lodging house | A bank | A farm
In which country is the play set? |snow-capped-mountain| Switzerland | Nepal | Brazil
How many daughters has he? |girl| Three | One | Seven
What are the daughters’ names? || Adele, Annette and Therese | Asha, Bina and Mina | Mary, Jane and Ann
How do the daughters treat him at first? |broken-heart| Coldly, even denying him food | Like a prince | They do not know him
What is the family short of? |bread| Money and bread | Water | Music
How does he plan to give them money? |house| From the fire insurance | By selling a painting | By fishing
What does he drink? |warning| Poison | Milk | Coffee with sugar
How do we feel about him at the end? |loudly-crying-face| Sorry, and full of respect | Amused | Bored
What would have been a better way? |handshake| Talking and asking for help | Keeping silent | Lying more
Which word fits the father’s act? || Sacrifice | Laziness | Greed`}),
wk('Music and creation','since + a point in time. for + a length of time.','musical-notes',{m:[perfect,passive('will'),()=>{const [t,a]=pick([['1995','since'],['ten years','for'],['Monday','since'],['two hours','for'],['morning','since'],['a long time','for'],['last Dashain','since'],['six weeks','for'],['noon','since'],['ages','for']]);const v=pick(V);return q(`She has been ${v[4]} ${v[5]} ___ ${t}.`,a,[a==='since'?'for':'since','from'],a==='since'?`“${t}” is a point in time, so use since.`:`“${t}” is a length of time, so use for.`)},word([['compose','make new music'],['melody','a line of notes, a tune'],['lyrics','the words of a song'],['rhythm','the beat of the music'],['inspire','fill with a wish to make'],['genius','a person of very great gift']])],f:`
Beethoven went on making music after he lost his... |ear| hearing | hat | piano
Which one is a string instrument? |violin| Sarangi | Madal | Bansuri
Which one do you blow? |flute| Bansuri | Tabla | Sitar
“Music washes the dust off the soul.” Music is like... |droplet| water that cleans | a broom | a stone`}),
wk('Poem: Soft Storm','Abhi Subedi puts two opposite words side by side.','cyclone',{f:`
Who wrote Soft Storm? |books| Abhi Subedi | Ben Okri | Dylan Thomas
“Soft storm” joins two opposites. This is an... |cyclone| oxymoron | adverb | essay
What does the poet feel when he sees suffering? |cyclone| A storm that is soft inside him | Joy | Hunger
Which poor child does the poet see in the streets? |child| One with no home | One with a crown | One with a kite
What kind of times does the poem describe? || Restless and unfair | Perfect | Ancient
What does the crescent moon do in the poem? |crescent-moon| Seems to share human sadness | Falls into a pot | Sells milk
Which city’s streets does the poem walk through? |flag-nepal| Kathmandu | Paris | Cairo
What does the poet ask us to be? |red-heart| Gentle but not silent | Cruel | Asleep
The poem has no fixed rhyme. It is... || free verse | a limerick | a timetable
“Tumult” means... |loudspeaker| noise and confusion | a type of tulip | silence`,m:[match([['bitter sweet','oxymoron'],['as brave as a lion','simile'],['Time is a thief.','metaphor'],['The wind whispered.','personification'],['Peter picked pink plums.','alliteration']],w=>`“${w}” What is this?`,a=>`“${a[0]}” is ${a[1]}.`),word([['serene','calm and quiet'],['gale','a very strong wind'],['crescent','a thin curved shape'],['homeless','with no place to live']])]}),
wk('Essay: Human Rights and the Age of Inequality','A floor keeps people from falling. A ceiling limits the very rich.','balance-scale',{f:`
Who wrote Human Rights and the Age of Inequality? |books| Samuel Moyn | Oliver Sacks | Stephen L. Nock
Which rich king does the writer imagine? |crown| Croesus | Arthur | Ashoka
What is the main worry of the essay? |balance-scale| The gap between rich and poor | The price of books | Bad weather
What do human rights promise, says the writer? |house| A basic minimum for everyone | Equal riches | Free cars
What do human rights not set, says the writer? |crown| A limit on how rich a few can be | Any rule at all | A flag
In which year was the Universal Declaration made? |globe-with-meridians| 1948 | 1748 | 2018
After which war was it made? || The Second World War | The Anglo-Nepal War | The Trojan War
“A floor but no ceiling” means... |building-construction| help the poorest, never limit the richest | a broken house | a cheap flat
“Inequality” means... |balance-scale| not equal | very equal | a kind of right
What does the writer ask for? || Fairer sharing too | Fewer schools | More kings
A right to work, food and health is a... right |bread| social and economic | road | musical`,m:[agree,word([['inequality','not being equal'],['minimum','the smallest amount allowed'],['welfare','health and happiness of people'],['wealth','a large amount of money'],['declaration','a formal public statement']])]}),
wk('Migration, power and politics','Reported speech steps one tense back.','ballot-box-with-ballot',{m:[said('say'),said('ask'),said('tell'),word([['migrant','one who moves to live or work'],['diaspora','people living away from their homeland'],['remittance','money sent home from abroad'],['democracy','rule by the people'],['corruption','using power for private gain'],['candidate','a person who asks for votes']])],s:`
Which one can push people to leave home? | War, No jobs, Floods | It drives them away.
Which one can pull people to a new place? | Better pay, Good schools, Safety | It draws them in.`,f:`
Nepali people who settled in Bhutan, Burma and Darjeeling are part of the... |globe-showing-asia-australia| Nepali diaspora | Nepali cricket team | Nepali alphabet
“Power tends to corrupt.” The writer warns that leaders... |balance-scale| need to be watched | need more gold | must be tall
A good citizen... |ballot-box-with-ballot| votes and asks questions | sells the vote | stays silent`}),
wk('Play: The Bull','Bhimnidhi Tiwari laughs at fear of the powerful.','ox',{f:`
Who wrote The Bull? |books| Bhimnidhi Tiwari | Ferenc Molnár | Abhi Subedi
Whose bull is it? |crown| The king’s | The doctor’s | A tourist’s
Which king is in the play? |crown| Rana Bahadur Shah | Tribhuvan | Jaya Prakash Malla
What has happened to the bull? |ox| It has died | It has won a race | It has run to the hills
Why are the cowherds so afraid? |fearful-face| The king may punish the one who tells him | The bull may bite | It is dark
Who are the two bull keepers? || Laxman Adhikari and Gore | Evans and Hooker | Pelayo and Gonzaga
How do they give the news? |speech-balloon| They say the bull is not eating or moving | They sing it | They write it on a wall
Who says at last that the bull is dead? |crown| The king himself | The doctor | Gore
What do the keepers do to please the king? |loudly-crying-face| They pretend great grief | They dance | They buy a new bull
What does the play make fun of? |performing-arts| Flattery and blind fear of power | Farming | Doctors’ handwriting
“Satire” is writing that... |performing-arts| laughs at faults to show them | teaches sums | lists prices
The keepers are poor, but they are also... || clever | rich | rude to the king
What does the play tell us about old Nepal? |scroll| Common people feared their rulers | Everyone was equal | There were no animals`}),
wk('Ready for the exam','Plan, write, check. Keep one idea in each paragraph.','trophy',{m:[jobs,agree,tags,cond(3),passive('past'),after,()=>{const L=['Plan your ideas','Write the introduction','Write the body','Write the conclusion','Check your spelling'],i=shuf([0,1,2,3,4]).slice(0,3).sort();return q('Writing an essay: what comes first?',L[i[0]],[L[i[1]],L[i[2]]],i.map(j=>L[j]).join(' → '),'memo')}],f:`
Which word shows contrast? || however | because | also
Which word shows a result? || therefore | although | before
Which word adds another point? || moreover | but | unless
A summary should be... |memo| short and in your own words | longer than the text | full of examples
The last paragraph of an essay should... || bring the ideas together | start a new topic | say sorry
“To what extent do you agree?” You must... || give your view with reasons | write only yes | copy the question`})
];
}
