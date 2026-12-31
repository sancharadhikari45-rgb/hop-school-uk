/* NEPAL CLASS 8 ENGLISH, a whole school year: 32 weeks, five lessons in every week.
   Kinds of texts and language work follow the nineteen units of Nepal's Class 8 English book. The passages here are our own.
   Never move a week: saved progress uses its number. */
{
const {wk,back} = KIT.NP(108,'english'), {R,pick,shuf} = KIT;
const q = (t,a,w,h,pic) => ({q:t,a,w,pic,how:[].concat(h)});
const fill = L => () => { const [t,a,x,y,p] = pick(L); return q(t,a,[x,y],t.includes('___') ? t.replace('___',a) : a,p) };
const match = (L,ask,tell) => () => { const [a,x,y] = shuf(L); return q(ask(a[0]),a[1],[x[1],y[1]],tell(a)) };
/* who, one person or many, was or were */
const who = [['I',0,'was'],['We',0,'were'],['They',0,'were'],['He',1,'was'],['She',1,'was'],['Pemba',1,'was'],['The children',0,'were'],['My uncle',1,'was']];
/* base, with s, past, past participle, ing, the rest */
const V = [['write','writes','wrote','written','writing','a poem'],['build','builds','built','built','building','a bridge'],['catch','catches','caught','caught','catching','a fish'],['teach','teaches','taught','taught','teaching','the class'],['bring','brings','brought','brought','bringing','some tea'],['drive','drives','drove','driven','driving','a jeep'],['wear','wears','wore','worn','wearing','a daura'],['find','finds','found','found','finding','the path'],['grow','grows','grew','grown','growing','cardamom'],['fly','flies','flew','flown','flying','a kite'],['buy','buys','bought','bought','buying','a carpet'],['tell','tells','told','told','telling','a story'],['throw','throws','threw','thrown','throwing','the ball'],['make','makes','made','made','making','sel roti'],['paint','paints','painted','painted','painting','the wall'],['win','wins','won','won','winning','the race']];
const low = w => w.replace(/^(We|They|He|She|My|The)/,x => x.toLowerCase());

const cap = s => s[0].toUpperCase()+s.slice(1);

COURSE[108].english = [
/* ---- first term ---- */
wk('A trip to the zoo: timetables','Timetables use the simple present: The bus leaves at 7.','lion',{f:`
“7:00 leave school, 8:30 reach the zoo, 1:00 lunch, 4:00 return.” When do they eat? |fork-and-knife-with-plate| At one o’clock | At half past eight | At four o’clock
“7:00 leave school, 8:30 reach the zoo.” How long is the journey? |bus| One and a half hours | One hour | Two hours
“The zoo is closed on Mondays.” Which day should you not go? |tiger| Monday | Sunday | Friday
“Tickets: adults Rs. 150, students Rs. 50.” What do two students pay? |admission-tickets| Rs. 100 | Rs. 150 | Rs. 200
“Elephant bath: 11:00 to 11:30.” You arrive at 11:45. What happens? |elephant| You are too late | You are just in time | You are too early
Choose the correct one. |bus| The bus leaves at seven. | The bus leave at seven. | The bus leaving at seven.
Choose the correct one. |lion| Do not feed the animals. | Not feed the animals. | No feeding you the animals.
“Itinerary” means... || a plan of a journey | a wild animal | a bus driver
“Enclosure” at a zoo means... || a fenced place for an animal | a ticket shop | a lunch box
“Endangered” animals are... |rhinoceros| few and at risk | very angry | very common
Choose the right word: We arrive ___ the zoo at 8:30. || at | on | since
Choose the right word: The show starts ___ 11 o’clock. |alarm-clock| at | in | on`,m:[fill([['The gate ___ at ten every day.','opens','open','opening'],['The trains ___ every hour.','leave','leaves','leaving'],['Our class ___ the zoo each winter.','visits','visit','visiting'],['The keepers ___ the tigers at four.','feed','feeds','feeding'],['The show ___ thirty minutes.','lasts','last','lasting'],['When ___ the museum close?','does','do','is']])]}),
wk('A request letter','Say who you are, what you need and why. Then thank them.','envelope',{f:`
Whom do you write to for leave from school? |school| The head teacher | The shopkeeper | The bus driver
Which opening fits a formal letter? |envelope| Dear Sir or Madam, | Hey buddy! | What’s up?
Which closing fits a formal letter? || Yours faithfully, | Lots of kisses, | See ya,
Which request is the most polite? || Could you please grant me two days’ leave? | Give me two days’ leave. | I am not coming.
“Subject: Request for a school tour.” What is the subject line for? || To show the topic at once | To show the price | To hide the topic
Where does the date go? |calendar| Near the top | After your signature | On the envelope only
“I would be grateful if...” is used to... || ask politely | say sorry | give an order
Which sentence gives a reason? || I need leave as my sister is ill. | I need leave. | Yours obediently,
“Grant” in “grant me leave” means... || give | refuse | borrow
What comes at the very end of the letter? |pen| Your name and signature | The subject | The greeting
Which one should not be in a formal letter? || Slang and jokes | A date | A greeting
“I look forward to your reply” means... || I hope to hear from you | I will not wait | I have read it
Choose the correct one. || I am writing to request a tour. | I am write to request a tour. | I writing to request a tour.`}),
wk('A letter of advice from a parent','should, ought to, had better: giving advice.','love-letter',{f:`
“Dear son, spend wisely, choose friends with care and never skip a meal.” What kind of letter is it? |love-letter| A letter of advice | A job letter | A complaint
“Never skip a meal.” Skip means... || miss on purpose | cook | enjoy
“Choose friends with care.” The writer wants the child to... || think before trusting | have no friends | buy friends
“Time once lost never returns.” What is the message? |hourglass-done| Use time well | Buy a clock | Sleep more
You look ill. Choose the best advice. |face-with-thermometer| You should see a doctor. | You should run a race. | You see doctor.
It is raining. Choose the best advice. |umbrella| You had better take an umbrella. | You had better taking an umbrella. | You had better to umbrella.
Exams are near. Choose the best advice. |books| You ought to make a plan. | You ought make a plan. | You ought making a plan.
Choose the correct one. || You shouldn’t waste money. | You don’t should waste money. | You shouldn’t to waste money.
“If I were you, I would apologise.” This is... || advice | a promise | a threat
“Wisely” is an adverb. The adjective is... || wise | wisdom | wising
“Affectionate” means... |heart-with-ribbon| full of love | full of anger | full of food
Which closing fits a letter to your child? || With love, | Yours faithfully, | To whom it may concern,`}),
wk('Announcements and how to wash clothes','First, next, then, after that, finally. Start each step with a verb.','t-shirt',{f:`
“A little girl in a red coat is waiting at the help desk.” Who should come? |megaphone| Her family | The cleaners | The pilot
“The library will close in ten minutes.” What should readers do? |books| Finish and return books | Start a long book | Call the police
What do you do first with a washing machine? |t-shirt| Sort the clothes | Hang the clothes | Iron the clothes
Why do we sort white and coloured clothes? || Colours may run | White is heavier | It looks funny
What do you do last? || Hang the clothes to dry | Add the powder | Read the labels
Which word starts the final step? || Finally | First | Next
Choose the correct step. || Close the lid firmly. | Closing the lid firmly. | You closed lid firm.
“Detergent” is... |soap| something that cleans clothes | a kind of cloth | a part of a shirt
“Rinse” means... |droplet| wash with clean water | burn | fold
Before you touch the plug, your hands must be... |electric-plug| dry | wet | soapy
Order: press start, add powder, load clothes. What is right? || load, add, press | press, load, add | add, press, load
“Attention please, train 4 now leaves from platform 2.” What has changed? |locomotive| The platform | The driver | The year
Put a full stop or a comma: “First, load the clothes___” || . | , | ?`}),
wk('A memoir and a diary','Diaries use I and the past tense. Say what you felt.','notebook-with-decorative-cover',{f:`
“We reached Kagbeni at dusk. The wind nearly blew my cap away.” What was strong? |leaf-fluttering-in-wind| The wind | The sun | The rain
“At dusk” means... |sunset| just after sunset | at noon | before dawn
“I shall never forget the smell of apples in Marpha.” The writer remembers... |red-apple| a smell | a price | a song
A memoir is about... || the writer’s own memories | the future | a made-up animal
A diary entry begins with... |calendar| the date | a price list | a map
Which line belongs in a diary? || Today I felt proud of myself. | Dear Sir or Madam, | Wanted: a cook.
“Breathtaking” views are... |snow-capped-mountain| very beautiful | very low | very boring
Which one is a feeling? || nervous | wooden | square
Who usually reads your diary? || Only you | The whole town | Your bank
Choose the correct one. || We were tired but happy. | We was tired but happy. | We are tired yesterday.`,m:[
 ()=>{const [v,vs,p,pp,g,o]=pick(V);return q(`Choose the past form: Yesterday I ___ ${o}. (${v})`,p,[...new Set([pp===p?vs:pp,v===p?g:v])],`Yesterday tells us it is past: ${p}.`)},
 fill([['While we ___, it began to snow.','were walking','walked us','are walking'],['I was reading when the light ___ out.','went','goes','was go'],['She was sleeping when the phone ___.','rang','rings','ringing'],['They ___ lunch when I arrived.','were having','are having','has']])]}),
wk('The old woman and the lime tree','although, because, so, but: join ideas.','lemon',{f:`
“An old woman shared her limes with everyone. One dry year only her tree gave fruit.” What was special? |lemon| Her tree still gave fruit | Her tree walked | She sold it
“A rich man offered gold for the tree. She shook her head.” What did she mean? |coin| No | Yes | Maybe tomorrow
“She watered it with her washing water in the drought.” What does this show? |droplet| She was careful | She was lazy | She was rich
“Drought” means... |desert| a long time without rain | a flood | a feast
“Generous” people... || give freely | keep everything | speak loudly
What does the tree stand for in such a story? |deciduous-tree| Kindness that comes back | Anger | War
“She sold not one lime that year.” She... || gave them away | sold a single lime | sold them all
The lesson of the story is... || share, and you will have enough | hide your food | cut down trees
Birds in a cage long for... |bird| freedom | a smaller cage | a lock
“Free birds” in a poem often stand for... |dove| people who are free | aeroplanes | food
Which two words rhyme? || sky and fly | wing and nest | free and bird`,m:[fill([['___ she was poor, she was generous.','Although','Because','So'],['The well was dry, ___ they walked to the river.','so','although','or'],['He stayed at home ___ he was ill.','because','although','so'],['She was tired, ___ she kept working.','but','because','or'],['Take a coat, ___ you will be cold.','or','so','because'],['___ it rained, the match went on.','Although','Because','Or']])]}),
wk('Wedding customs of the world','Compare: while, whereas, both, unlike.','ring',{f:`
In a Hindu wedding in Nepal the couple walks round the... |fire| holy fire | swimming pool | post office
A Hindu bride in Nepal often wears... |sari| red | black | grey
What does the groom put in the bride’s parting? || Sindoor | Sugar | Salt
In many countries a Christian couple exchanges... |ring| rings | shoes | books
“In Nepal brides wear red, whereas in many Western countries they wear white.” Whereas shows... || a difference | a reason | a time
A “custom” is... || a usual way of doing things | a kind of tax only | a dress shop
“Bride” is a woman. The man is the... || groom | guest | priest
“Unlike” shows... || difference | sameness | place
Which wedding custom is against the law in Nepal? || Child marriage | Music | Feasts
What is the legal age to marry in Nepal? || 20 years | 16 years | 12 years
Asking the bride’s family for money or goods is called... |money-bag| dowry | dessert | diary
Choose the correct one. || Both families meet before the wedding. | Both family meets before the wedding. | Both of families meets before wedding.`}),
wk('Life-saving inventions: the passive','was or were + past participle: Penicillin was discovered in 1928.','syringe',{m:[
 match([['Penicillin','Alexander Fleming'],['The smallpox vaccine','Edward Jenner'],['The stethoscope','René Laennec'],['X-rays','Wilhelm Röntgen'],['The rabies vaccine','Louis Pasteur']],x=>`Who gave the world this: ${x}?`,a=>`${a[0]}: ${a[1]}`),
 fill([['Penicillin ___ discovered by Fleming.','was','were','is being','pill'],['X-rays ___ discovered in 1895.','were','was','has'],['The first vaccine was ___ in 1796.','given','gave','giving','syringe'],['Many lives have been ___ by seat belts.','saved','save','saving'],['The stethoscope is ___ by doctors every day.','used','use','using','stethoscope'],['Medicines ___ kept away from children.','should be','should','should being','pill'],['A new cure will ___ one day.','be found','found','be find'],['The wound was ___ with clean water.','washed','wash','washing']])],f:`
Change it: Doctors save lives. |stethoscope| Lives are saved by doctors. | Lives save doctors. | Lives is saved by doctors.
Change it: Jenner made the first vaccine. |syringe| The first vaccine was made by Jenner. | The first vaccine made Jenner. | The first vaccine is made by Jenner.
Why do we use the passive? || The thing matters more than who did it | It is always shorter | To ask a question
What does a stethoscope help a doctor to do? |stethoscope| Listen to the heart | See bones | Measure height
What do X-rays show best? |bone| Bones | Dreams | Voices
“Invention” comes from the verb... |light-bulb| invent | invite | invest`}),
wk('The weather forecast','will, may, is likely to: how sure are we?','sun-behind-cloud',{f:`
“Heavy rain is likely in Koshi. Terai will stay hot and humid.” Where should you take an umbrella? |cloud-with-rain| Koshi | Terai | Nowhere
“Light snowfall is expected in the high hills.” Expected means... |snowflake| people think it will come | it is over | it is not allowed
“Maximum 31, minimum 19.” What is the lowest temperature? |thermometer| 19 | 31 | 12
“Maximum 31, minimum 19.” What is the difference? |thermometer| 12 | 50 | 19
“Humid” air is... |droplet| damp | dry | icy
“Partly cloudy” means... |sun-behind-cloud| some cloud and some sun | no cloud | snow
“Thunderstorms with lightning are likely.” What is safest? |cloud-with-lightning| Stay indoors | Stand under a tall tree | Fly a kite
“Visibility is poor because of fog.” Drivers should... |fog| go slowly with lights on | go faster | close their eyes
“It may rain” means... |cloud-with-rain| rain is possible | rain is certain | rain is impossible
“It will certainly rain” means... || the speaker is sure | the speaker doubts it | it is dry
A person who studies weather is a... || meteorologist | musician | mechanic
Choose the correct one. || It is going to rain. Look at those clouds! | It going rain. Look at those clouds! | It is go to rain. Look at those clouds!`}),
wk('Migration: cause and effect','because of + noun, because + sentence. As a result, therefore.','houses',{f:`
“Because of floods, many families moved to the hills.” Why did they move? |water-wave| There were floods | They liked hills | They won a prize
“Young people leave villages to find work.” What pulls them away? |briefcase| Jobs | Rain | Birds
“As a result, fields lie empty.” As a result shows... |sheaf-of-rice| an effect | a cause | a place
Moving from one place to live in another is... |luggage| migration | vacation | education
Moving inside your own country is... || internal migration | foreign trade | tourism
Moving to another country for work is... |airplane| external migration | internal migration | a picnic
Birds that fly to warm places in winter are... |bird| migratory birds | pet birds | toy birds
Which one is a “push” reason? || No water in the village | Good schools in town | Better pay abroad
Which one is a “pull” reason? |cityscape| Good hospitals in the city | A landslide at home | No jobs at home`,m:[fill([['He left ___ of the drought.','because','so','although'],['There was no work. ___, they moved to the city.','Therefore','Although','Because'],['The road was blocked ___ a landslide.','because of','because','so'],['She moved ___ she got a new job.','because','because of','therefore'],['The river dried up. As a ___, crops failed.','result','reason','because'],['Prices rose, ___ people bought less.','so','because','although']])]}),
back('First term look back',1,10,'star'),
/* ---- second term ---- */
wk('Having fun: likes and hobbies','enjoy, like, keen on + -ing. would like + to.','kite',{f:`
“I am keen on trekking.” The speaker... |hiking-boot| likes it a lot | hates it | teaches it
“I can’t stand loud music.” The speaker... |loudspeaker| dislikes it | loves it | plays it
“What do you do in your free time?” Which answer fits? |guitar| I play the guitar. | I am twelve. | At six o’clock.
“Let’s go swimming!” Which answer agrees? |person-swimming| Great idea! | I’d rather not. | Sorry, I can’t.
“Shall we play chess?” Which answer says no politely? |chess-pawn| I’d love to, but I’m busy. | No way, go away. | Yes, let’s.
“A hobby” is... |artist-palette| something you do for fun | your job | a school rule
Which hobby do you do outdoors? |camping| camping | knitting | baking`,m:[fill([['I enjoy ___ kites at Dashain.','flying','to fly','fly','kite'],['Would you like ___ with us?','to play','playing','play'],['She is good at ___ pictures.','drawing','draw','to draw'],['They are interested in ___ stamps.','collecting','collect','to collect'],['I would rather ___ at home.','stay','to stay','staying'],['We want ___ a film tonight.','to watch','watching','watch'],['He is fond of ___ stories.','reading','read','to read'],['I look forward to ___ you.','meeting','meet','met']])]}),
wk('How things were invented','used to: true in the past, not now.','gear',{f:`
“Long ago people wrote with feathers dipped in ink.” What did they use? |feather| Feathers | Keyboards | Chalk
“Before clocks, people told the time by shadows.” What was this called? |sun| A sundial | A calendar | A radio
Which came first? || The wheel | The telephone | The computer
Which came last? |mobile-phone| The mobile phone | The printing press | The wheel
Who is often named as the inventor of the telephone? |telephone| Alexander Graham Bell | Isaac Newton | Araniko
Who flew the first powered aeroplane in 1903? |airplane| The Wright brothers | The Bell brothers | The Newton sisters
A person who makes something new is an... |light-bulb| inventor | investor | invader
“Paper was invented in China about 2000 years ago.” Where was it invented? |page-facing-up| China | Nepal | Brazil`,m:[fill([['People ___ to travel on foot.','used','use','using'],['Did you ___ to live in Pokhara?','use','used','using'],['My grandmother used to ___ water from the well.','carry','carried','carrying'],['We didn’t ___ to have electricity.','use','used','using'],['There used to ___ a pond here.','be','is','was'],['He used to ___ a bicycle to work.','ride','rode','riding','bicycle']])]}),
wk('From high school to college','Compare: more, less, as ... as, not as ... as.','graduation-cap',{f:`
“At school teachers remind you. At college you remind yourself.” What must you learn? |graduation-cap| To manage yourself | To sleep in class | To shout
“A leap” means... || a big jump | a small nap | a kind of leaf
“Independent” students... || work by themselves | copy friends | need a push all day
“Deadline” means... |calendar| the last time to hand something in | the end of a road | a broken line
“To attend” a class means... || to go to it | to paint it | to sell it
Which one helps a new college student most? || A weekly plan | No sleep | Skipping classes
“Scholarship” means... |money-bag| money given for study | a big boat | a school bus`,m:[fill([['College is ___ than school.','harder','more hard','hardest'],['This book is ___ useful than that one.','more','most','many'],['She is as ___ as her brother.','careful','more careful','most careful'],['This is the ___ exam of all.','most difficult','more difficult','difficulter'],['He has ___ free time than before.','less','fewer','least'],['There are ___ students this year than last year.','fewer','less','least'],['The bus is not as ___ as the train.','fast','faster','fastest'],['Her marks are ___ than mine.','better','gooder','best']])]}),
wk('Smartphones in our life','On the one hand, on the other hand. Give both sides.','mobile-phone',{f:`
Which one is an advantage of a smartphone? |mobile-phone| You can call for help fast | It can hurt your sleep | It can waste time
Which one is a disadvantage? |mobile-phone| It can take you away from friends | It shows maps | It has a torch
“On the other hand” is used to... || give the opposite side | begin a story | end a letter
“In my opinion” is used to... || say what you think | tell a fact | ask the way
“Addicted” to a phone means... || you cannot stop using it | you sell it | you repair it
“Notifications” are... |bell| messages that pop up | phone covers | chargers
Which rule is wise? |bed| No phone in bed | Phone while crossing the road | Share your password
Which sentence is a fact? || A phone needs a battery. | Phones are boring. | Red phones are best.
Which sentence is an opinion? || Phones are more fun than books. | A phone can take photos. | A phone needs a battery.
“To sum up” comes in the... || conclusion | title | first word
A good essay has an introduction, a body and a... || conclusion | receipt | cartoon
“Moreover” means... || also | but | never
“However” shows... || a contrast | an addition | an example`}),
wk('A vacancy and an invitation','R.S.V.P. means please reply.','briefcase',{f:`
“Wanted: an English teacher. B.Ed. and two years’ experience needed.” Who can apply? |teacher| A B.Ed. with two years’ experience | A student of Class 8 | A cook
“Apply with a CV by 15 Magh.” What is 15 Magh? |calendar| The last day to apply | The first working day | The pay day
“Salary: negotiable” means... |money-bag| you can discuss the pay | there is no pay | the pay is secret
“Applicant” means... || a person who applies | a person who pays | an apple seller
“Qualification” means... |graduation-cap| the study or skill you have | your height | your address
“R.S.V.P.” on a card asks you to... |envelope| reply | sing | bring rice
“You are cordially invited” is... || formal and warm | rude | a question
What must an invitation tell you? || Event, date, time, place | Price of gold | Your marks
“Dress: traditional.” What could you wear? |sari| Daura suruwal or sari | Swimming trunks | A football kit
Choose the polite “no”. || Thank you, but I have another programme. | I hate parties. | No.
Choose the correct one. || Thank you for inviting me. | Thank you for invite me. | Thank you to inviting me.
“Mr and Mrs Rai request the pleasure of your company.” They want you to... |party-popper| come | go away | buy a company`}),
wk('Sir Isaac Newton','Past perfect: had + past participle. The earlier action.','red-apple',{f:`
“Newton was born in England in 1642 and was a small, weak baby.” Where was he born? |baby| England | France | Nepal
“In 1665 the plague closed his university, so he worked at home.” Why was it closed? || Because of a disease | Because of snow | Because of a holiday
What is Newton famous for? |red-apple| Gravity and laws of motion | Smallpox vaccine | The telephone
He used a glass prism to split white light into... |rainbow| colours | sounds | drops
“If I have seen further, it is by standing on the shoulders of giants.” He meant... || he learnt from people before him | he was tall | he climbed people
“Curious” means... |magnifying-glass-tilted-left| wanting to know | not caring | feeling sleepy
A story of a person’s life written by someone else is a... |open-book| biography | recipe | timetable
A story of your own life is an... || autobiography | atlas | advertisement`,m:[fill([['The train had ___ before we arrived.','left','leave','leaving'],['When I got home, they ___ eaten.','had','have','has'],['She had never ___ the sea before.','seen','saw','see'],['He failed because he ___ not studied.','had','has','have'],['After he had ___ the letter, he posted it.','written','wrote','write']])]}),
wk('Khaptad National Park','the for rivers, ranges and parks. No the for most towns.','national-park',{f:`
In which province is Khaptad National Park? |national-park| Sudurpashchim | Koshi | Madhesh
“Khaptad is a high plateau with rolling grasslands called patan.” A plateau is... || high flat land | a deep lake | a cave
“The park is about 225 square kilometres.” What does 225 tell us? || Its area | Its age | Its height
The park is named after Khaptad... |person-in-lotus-position| Baba | Himal | Rani
“Flora and fauna” means... |potted-plant| plants and animals | rocks and rivers | food and drink
“Pilgrims” are people who travel... |hindu-temple| for religion | for football | for school
Which sentence describes well? || Soft green hills roll to the horizon. | It is a place. | Hills are there.
When would you see most flowers in the hills? |blossom| Spring | Mid winter | At night`,m:[fill([['___ Karnali is a long river.','The','A','An'],['We walked in ___ Himalayas.','the','a','an'],['She is ___ honest guide.','an','a','the'],['It was ___ unique bird.','a','an','some'],['I live in ___ Dhangadhi.','no word','the','a'],['We waited for ___ hour.','an','a','the'],['He is ___ best guide in the park.','the','a','an']])]}),
wk('A man who loved birds','Present perfect: has or have + past participle.','bird',{f:`
“He has walked in every district with a notebook and binoculars.” What was he looking for? |bird| Birds | Gold | Buses
A person who studies birds is an... |bird| ornithologist | optician | orphan
“He has recorded hundreds of species.” Species means... || kinds | songs | prices
“Habitat” means... |empty-nest| the place where an animal lives | a habit | a hat
The national bird of Nepal is the... || Danphe (Himalayan monal) | Peacock | Crow
“Dedicated” people... || work hard for one aim | give up soon | sleep long
A funny excuse for no homework: “My teacher ___ it.” || ate | drove | sang`,m:[
 ()=>{const [v,vs,p,pp,g,o]=pick(V);const x=pp===p?v:p;return q(`Choose the right form: She has ___ ${o}.`,pp,[x,g],`has + past participle: ${pp}.`)},
 fill([['He has lived here ___ 2070.','since','for','from'],['They have worked here ___ ten years.','for','since','ago'],['Have you ___ seen a Danphe?','ever','never been','yet'],['I have ___ finished my homework.','just','yet','ago'],['She hasn’t come ___.','yet','already','since'],['I saw it two days ___.','ago','since','for']])]}),
wk('Tigers doubled in Nepal','Read numbers in the text with care.','tiger',{f:`
“Nepal had 121 wild tigers in 2009. In 2022 it had 355.” What happened? |tiger| The number nearly tripled | It fell | It stayed the same
“Nepal had 121 wild tigers in 2009 and 355 in 2022.” How many more is that? |tiger| 234 | 355 | 121
“In 2010 tiger countries promised to double wild tigers by 2022.” How long did they have? || 12 years | 2 years | 22 years
Which park in Nepal has the most famous tiger home? |tiger| Chitwan | Sagarmatha | Rara
“Poaching” means... || hunting against the law | boiling an egg only | planting
“Camera traps” help people to... |camera| count tigers | catch fish | sell films
“Conservation” means... || protecting nature | talking a lot | selling land
More tigers can mean more... || conflict with villagers | snow | traffic lights
How can villages near parks stay safe? |national-park| Strong fences and cattle sheds | Leave animals out at night | Walk alone at night
Choose the correct one. || The number of tigers has risen. | The number of tigers have risen. | The number of tigers has rise.
Choose the correct one. || Community groups protect the forest. | Community groups protects the forest. | Community groups protecting the forest.
“Prey” is... |deer| an animal that is hunted | a holy word | an animal that hunts`}),
wk('Drama: a mousetrap','Stage directions are in brackets. They tell what to do.','performing-arts',{f:`
“MOUSE: (whispering) Who put this cheese here?” How should the actor speak? |cheese-wedge| Very quietly | Very loudly | In a song
“CAT: (hiding) Dinner is coming.” What does the cat plan? |cat| To eat the mouse | To cook rice | To go home
Words in brackets in a play are... |performing-arts| stage directions | prices | page numbers
What does an actor say aloud? || The dialogue | The brackets | The title page
The people in a play are the... || characters | chapters | chorus only
A short part of a play in one place is a... || scene | seat | sentence
“Props” are... || things actors use on stage | fans in the hall | tickets
“HEN: That trap is not my problem.” What kind of friend is the hen? |chicken| Selfish | Brave | Kind
“When one of us is in danger, all of us are.” What is the lesson? || Help your neighbours | Set more traps | Eat cheese
“Exit” in a play means the character... |door| leaves the stage | comes in | sits down
“Audience” means... || the people who watch | the people who act | the lights
What punctuation follows a speaker’s name in a play? || : | ? | !`}),
back('Second term look back',12,21,'star'),
/* ---- third term ---- */
wk('The magic mirror: if I were','If + past, would + verb: for things that are not real.','mirror',{f:`
“The mirror showed each person not their face, but their heart.” What did people see? |mirror| What they were like inside | Their shoes | Tomorrow’s weather
“The proud merchant covered the mirror at once.” Why? || He did not like what he saw | It was cold | It was his
“A little girl looked and smiled.” Her heart was probably... |girl| kind | cruel | empty
“If I were a superhero, I would stop all wars.” Is the speaker a superhero? |person-superhero| No | Yes | Only on Sundays
“Moral” of a story means... || the lesson | the length | the cover`,m:[fill([['If I ___ a bird, I would fly to you.','were','am','will be','bird'],['If I had wings, I ___ fly.','would','will','am'],['If she ___ rich, she would build a school.','were','is','will be','school'],['What would you do if you ___ a snake?','saw','see','will see','snake'],['If we had a boat, we ___ cross the river.','could','can','will','sailboat'],['I would help you if I ___ time.','had','have','will have'],['If he studied more, he ___ pass.','would','will','is'],['If I were you, I ___ tell the truth.','would','will','am'],['He would come if you ___ him.','invited','invite','will invite']])]}),
wk('Saving the Earth: must, should, may','must: a rule. should: advice. may: allowed.','globe-showing-asia-australia',{f:`
“Reduce, reuse, recycle.” Which comes first? |recycling-symbol| Use less | Buy more | Burn it
Trees help because they... |deciduous-tree| take in carbon dioxide | make plastic | stop the Sun
“Deforestation” means... |wood| cutting down forests | planting forests | a dry leaf
“Renewable” energy is... |sun| energy that does not run out | energy from coal | energy we bought twice
Which one is renewable? |sun| Solar power | Petrol | Coal
Change it: We should save water. |droplet| Water should be saved. | Water should save. | Water should saved.`,m:[fill([['You ___ throw rubbish in the river. It is not allowed.','must not','must','may'],['We ___ plant more trees. It is a good idea.','should','mustn’t','can’t'],['Drivers ___ stop at a red light. It is the law.','must','may','might','horizontal-traffic-light'],['“___ I open the window?” “Yes, of course.”','May','Must','Should'],['It ___ rain later. Nobody is sure.','might','must','mustn’t','cloud-with-rain'],['You ___ bring lunch. The school gives it free.','don’t have to','must','should'],['Fires ___ be lit here. It is dangerous.','must not','should','may','fire']])]}),
wk('An official notice','Clear, short and formal: who, what, when, where.','clipboard',{f:`
“All students are hereby informed that the exam starts on 5 Falgun.” When does the exam start? |calendar| 5 Falgun | 15 Falgun | 5 Chaitra
“Hereby informed” means... || told by this notice | told by phone | not told
“Office will remain closed due to a public holiday.” Why is it closed? || It is a holiday | It is on fire | It moved
“Those interested must submit their names by Friday.” Submit means... || hand in | hide | sing
“By Friday” means... || on or before Friday | after Friday | every Friday
“Fees once paid are not refundable.” Can you get the money back? |money-bag| No | Yes | Half of it
Who signs a school notice? |pen| The head teacher or coordinator | Any passer-by | The bus driver
Which heading fits? || NOTICE: Water Supply Cut | Once upon a time | My dear friend
What should a notice leave out? || Personal stories | The date | The place
“Venue: school hall, time: 11 a.m.” It tells you... || where and when | who won | how much
Which one is formal? || Students are requested to be on time. | Hey guys, don’t be late! | Come fast, okay?
“Concerned teachers” in a notice are... || the teachers it is about | worried teachers | new teachers`}),
wk('An anecdote and the story of peas','An anecdote is a short true story that makes a point.','beans',{f:`
“I shared my lunch with a hen for a week. After that, I could not eat one.” Why did the writer change? |chicken| The hen became a friend | Meat was costly | The writer was ill
A vegan eats... |green-salad| no food from animals | only meat | only milk
A vegetarian may still drink... |glass-of-milk| milk | blood | petrol
“Peas have been grown for thousands of years.” Peas are... |beans| a very old crop | a new invention | a fish
Mendel studied pea plants to learn about... |seedling| how traits pass on | how to cook | how clouds form
“It opened my eyes” means... |eyes| it made me understand | I woke up | I needed glasses
An anecdote is usually... || short | a whole book | a list
Good anecdotes end with... || a point or a smile | a price | a map
“Convinced” means... || made sure in the mind | tied up | counted`,m:[fill([['I have a friend ___ is a vegan.','who','which','where'],['The hen ___ I fed was brown.','that','who','where'],['This is the garden ___ peas grow.','where','which','who'],['The boy ___ bag is red is my cousin.','whose','who','which'],['Peas, ___ are green, are full of protein.','which','who','where'],['The day ___ we met was sunny.','when','which','who']])]}),
wk('Naresh and the stranger: reported speech','She said, “I am tired.” She said that she was tired.','left-speech-bubble',{m:[fill([['“I am lost,” he said. He said that he ___ lost.','was','is','has'],['“I live here,” she said. She said that she ___ there.','lived','lives','living'],['“We will help,” they said. They said that they ___ help.','would','will','can'],['“I can swim,” he said. He said that he ___ swim.','could','can','will'],['“Where do you live?” she asked. She asked me where I ___.','lived','do live','did lived'],['“Are you hungry?” he asked. He asked ___ I was hungry.','if','that','what'],['“Sit down,” she said. She told me ___ down.','to sit','sit','sitting'],['“Don’t run,” he said. He told us ___.','not to run','don’t run','to not running'],['“I saw it yesterday.” He said he had seen it ___.','the day before','yesterday morning','tomorrow']])],f:`
“A stranger offered Naresh a ride. He said no and called his mother.” Was that wise? |automobile| Yes | No | Only at night
A “stranger” is... || a person you do not know | a strong person | an uncle
A stranger asks for your home address. You should... |house| not give it | write it down | show the way
“He found a wallet and gave it back.” This person is... |purse| honest | greedy | careless
After reporting words with “said”, now usually becomes... || then | later on now | never
In reported speech, “here” usually becomes... || there | where | nowhere`}),
wk('From a railway carriage: how poems move','Rhythm, rhyme, simile and personification.','locomotive',{f:`
“Faster than fairies, faster than witches.” The poem moves fast like a... |locomotive| train | snail | boat
Who wrote “From a Railway Carriage”? |open-book| Robert Louis Stevenson | Isaac Newton | Laxmi Prasad Devkota
“Fast as the wind” is a... |leaf-fluttering-in-wind| simile | noun | question
“The river laughed” is an example of... |water-wave| personification | a simile | a price
“Bridges and houses, hedges and ditches.” These are things seen from the... || window | roof | kitchen
Which word rhymes with “train”? |cloud-with-rain| rain | tree | trail
Which word rhymes with “sight”? || night | site map | sing
Two lines that rhyme next to each other make a... || couplet | carpet | chorus
A group of lines in a poem is a... || stanza | station | statue
“Chug, chug, chug” is a word that... |locomotive| sounds like its meaning | asks a question | shows a place
“Peter Piper picked” repeats the same first sound. This is... || alliteration | addition | an advert
The “mood” of a poem is... || the feeling it gives | its price | its shape`}),
wk('Road accidents: giving your view','Give a view, a reason, then an example.','motorcycle',{f:`
“Are poor roads solely to blame?” Solely means... |motorway| only | slowly | sadly
Which one is a cause of accidents? |motorcycle| Driving too fast | Wearing a helmet | Zebra crossings
Which one is not the road’s fault? |mobile-phone| Using a phone while driving | A deep hole | No road signs
“Pedestrian” means... |person-walking| a person on foot | a driver | a police car
Where should you cross? |children-crossing| At a zebra crossing | On a bend | Between buses
Which sentence gives a reason? || At high speed you cannot stop in time. | Speed kills. | Look at that bus.
Which word shows an example? || For instance | However | Finally
“Casualties” are... |ambulance| people hurt or killed | casual clothes | road signs
“Overloaded” bus means... |bus| it carries too many | it is empty | it is new
Who should wear a helmet on a motorcycle? |rescue-workers-helmet| The rider and the passenger | Only the rider | Nobody
“I agree up to a point” means... || I partly agree | I fully agree | I do not listen
“Preventable” accidents are those we... || could stop | could see | could paint`}),
wk('A news report','Headline, then who, what, when, where. The main fact comes first.','newspaper',{f:`
“Pokhara airport was inaugurated on 1 January 2023.” Inaugurated means... |airplane| opened with a ceremony | closed | sold
“Pokhara airport was inaugurated on 1 January 2023.” When did it open? |airplane| At the start of 2023 | At the end of 2022 | In 2032
The short title of a news story is the... |newspaper| headline | deadline | guideline
Which part comes first in a news report? || The main fact | The smallest detail | The writer’s feelings
A person who writes news is a... |newspaper| reporter | repairer | receiver
Which one is a headline? || Flood Washes Away Bridge | I love bridges so much | Dear Bridge,
Which headline is in the usual news style? || PM Opens New Hospital | Yesterday PM he opened hospital | The PM was maybe opening
“According to witnesses” means... |eyes| people who saw it say so | the writer guesses | nobody knows
Which one should a reporter not do? || Make up facts | Check facts | Name sources
“Two birds from one nest grew up apart: one with thieves, one with a sage.” One spoke rudely. Why? |parrot| It copied the thieves | It was older | It was hungry
What does the tale of two birds teach? |parrot| Our company shapes us | Birds are bad | Sages are rich
“You are known by the company you ___.” || keep | sell | lose`}),
wk('Building words and joining in','Prefixes and suffixes: un-, dis-, im-, -ful, -less, -ment.','puzzle-piece',{m:[
 match([['possible','impossible'],['honest','dishonest'],['happy','unhappy'],['regular','irregular'],['legal','illegal'],['correct','incorrect'],['understand','misunderstand']],x=>`What is the opposite or wrong form of “${x}”?`,a=>`${a[0]}, ${a[1]}`),
 match([['develop','development'],['kind','kindness'],['decide','decision'],['able','ability'],['free','freedom'],['educate','education'],['arrive','arrival']],x=>`Make a noun from “${x}”.`,a=>`${a[0]}, ${a[1]}`),
 match([['care','careless'],['hope','hopeless'],['use','useless'],['home','homeless'],['end','endless']],x=>`Which word means without ${x}?`,a=>`${a[1]}: without ${a[0]}`),
 fill([['You are from Dharan, ___?','aren’t you','isn’t it','are you'],['She can swim, ___?','can’t she','isn’t she','can she'],['They didn’t come, ___?','did they','didn’t they','do they'],['He works here, ___?','doesn’t he','isn’t he','does he'],['It is cold, ___?','isn’t it','is it','doesn’t it'],['Let’s go, ___?','shall we','will we','don’t we']])]}),
wk('Year look back: grammar mix','Read the whole sentence before you choose.','sparkles',{m:[
 ()=>{const [v,vs,p,pp,g,o]=pick(V),[s,one]=pick(who.filter(x=>x[0]!=='I'));return q(`Choose the right form: Every week ${low(s)} ___ ${o}.`,one?vs:v,[one?v:vs,g],one?'One person: add s.':'Many people: no s.')},
 ()=>{const [v,vs,p,pp,g,o]=pick(V),[s,,be]=pick(who);return q(`Choose the right form: ${s} ${be} ___ ${o} when I called.`,g,[v,vs],`${be} + ${g}`)},
 fill([['Neither of the boys ___ here.','is','are','were'],['The police ___ looking for him.','are','is','was'],['Ten kilometres ___ a long walk.','is','are','were'],['I got my hair ___.','cut','cutting','to cut'],['She made me ___.','laugh','to laugh','laughing'],['She lives ___ the third floor.','on','in','at'],['We met ___ Friday.','on','in','at'],['He was born ___ 2069.','in','on','at'],['The tea is too hot ___.','to drink','drink','drinking','hot-beverage'],['He is tall ___ to reach it.','enough','too','very']])]})
];
}
