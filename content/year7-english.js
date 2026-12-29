/* YEAR 7 ENGLISH (ages 11 to 12), THE FIRST YEAR OF SECONDARY SCHOOL. 39 weeks, five lessons in every week.
   Each week has 8 spelling words. The focus moves from grammar to literature: myths, Dickens, Shakespeare, poems, Gothic tales, speeches and essays.
   The word format is explained in course-english.js. Never move a week: saved progress uses its number. */
{
const {wk,back}=KIT.E, {bankOf,root,tense,lit}=KIT.E5, {passive,semi,syn,clause6,subj,news,speak}=KIT.E6;
/* ---- how to write and read at secondary school ---- */
const essay=bankOf(`
What does the P in PEE stand for?|Point|Poem|Page|Point, evidence, explain.
What is evidence in an English essay?|Words from the text|Your friend’s view|The cover picture|Short quotations are best.
Which one is a clear point?|The writer makes Scrooge seem cold.|I like this book.|This quote is good.|It says what the writer does.
Which one explains and does not just repeat?|“Clutching” suggests he is greedy.|“Clutching” is in the text.|He is clutching.|Say what the word makes us think.
Which verb is best in an essay? The writer ___ that war is cruel.|suggests|says stuff|goes|Implies, shows and reveals work too.
How long should a quotation be, most of the time?|A few words|A page|Two paragraphs|Pick the words that do the work.
Which one embeds the quotation well?|He is a “squeezing” miser.|“Squeezing”. This is a quotation.|Squeezing he is miser.|It fits into your own sentence.
What goes in the introduction?|Your main answer to the question|The ending of the book|A list of all your quotes|Tell the reader where you are going.
What goes in the conclusion?|Your answer, summed up|A new idea|A drawing|Do not start a new point there.
Which phrase shows you are unsure in a good way?|This could suggest|This proves for ever|Everyone knows|Good readers see more than one meaning.
What does the word connotation mean?|What a word makes you think of|How to spell it|How long it is|Red can suggest danger or love.
What does it mean to zoom in?|Look closely at one word|Use a camera|Read faster|Why did the writer pick crept and not walked?
Which tense do you use to write about a book?|The present: Scrooge changes|The past perfect|The future|The story is always happening on the page.
Which link word adds a point?|Furthermore|However|In contrast|Moreover works as well.
Which link word turns to a different view?|However|Furthermore|Likewise|On the other hand works as well.`);
const sent7=bankOf(`
Which one is a comma splice?|It was dark, we ran.|It was dark, so we ran.|It was dark; we ran.|A comma alone cannot join two sentences.
Which one is a fragment?|Because the bus was late.|The bus was late.|I walked because the bus was late.|It leaves you waiting for more.
Which one is a run-on?|I ate it was nice.|I ate it. It was nice.|I ate it and it was nice.|Two sentences crash into each other.
Which sentence is best for a shock?|He was gone.|He was, as far as anyone could tell, gone.|He may have gone, I think.|Short sentences hit hard.
Which one uses a list of three?|She was cold, tired and alone.|She was cold.|She was cold and tired.|Three feels complete.
Which one starts with an adverbial?|Without a sound, the door opened.|The door opened.|The door was opened by Raj.|It sets the scene first.
Which one starts with a verb?|Grinning, he took the map.|He grinned and took the map.|He took the map.|An -ing opener shows two things at once.
Which one is right?|Your sister and I went.|Your sister and me went.|Me and your sister went.|Take sister away: I went.
Which one is right?|There are fewer cars today.|There are less cars today.|There is fewer cars today.|Fewer is for things you can count.
Which one is right?|I should have gone.|I should of gone.|I should off gone.|Should’ve sounds like should of, but it is short for should have.
Which one is right?|It’s lost its tail.|Its lost it’s tail.|Its lost its tail.|It’s means it is or it has.
Which one is right?|The boys’ coats are wet.|The boy’s coats’ are wet.|The boys coat’s are wet.|More than one boy: put the apostrophe after the s.
Which one is right?|Whose bag is this?|Who’s bag is this?|Whos bag is this?|Who’s means who is.
What is a dangling opener? Running for the bus, my hat fell off.|It sounds as if the hat was running|It has no verb|It is too short|Say: As I ran for the bus, my hat fell off.
Which paragraph rule is right?|New place, time, topic or person: new paragraph|Start one every ten lines|Use just one in a story|Think TiPToP.`);
const rhet=bankOf(`
What is ethos?|Trust me: I know about this|Feel this with me|Look at these facts|As a doctor of twenty years...
What is pathos?|It makes you feel something|It uses numbers|It is a joke|Imagine a child with no bed tonight.
What is logos?|It uses reasons and facts|It uses tears|It is a badge|Nine out of ten schools agree.
Who first wrote about ethos, pathos and logos?|Aristotle|Shakespeare|Dickens|He lived in Greece over 2,300 years ago.
“We shall fight on the beaches, we shall fight...” What is this?|Anaphora|Onomatopoeia|A simile|The same words start each part.
Which one uses direct address?|You can change this.|People can change things.|Things can be changed.|It talks straight to you.
Which one is a rhetorical question?|How would you feel?|What is the time?|Where is the bus?|It makes you think, not answer.
“It was the best of times, it was the worst of times.” What is this?|Contrast|Alliteration|Onomatopoeia|Two opposites sit side by side.
What does hyperbole mean?|Saying far too much on purpose|Saying too little|Saying it twice|I have told you a million times!
What does a call to action do?|Tells you what to do next|Rings you up|Ends a film|Sign today. Walk to school.
Which one is an emotive word?|slaughter|kill|process|It makes you feel horror.
What is a counter-argument?|What the other side would say|Your best point|A number|Say it, then show why it is wrong.
“Not to be ignored” means it is important. What is this called?|Understatement|Rhyme|A pun|It says less than it means.
Who said “I have a dream”?|Martin Luther King|Churchill|Malala|He said it again and again in 1963.
What makes a good opening to a speech?|A story, a fact or a question|Sorry, I am nervous|My speech is about|Grab them in ten seconds.`);
/* ---- literature ---- */
const myth=bankOf(`
Who had snakes for hair?|Medusa|Athena|Penelope|One look turned you to stone.
How did Perseus look at Medusa in safety?|In his shiny shield|Through his fingers|From far away|He saw only her reflection.
Who was in the maze on Crete?|The Minotaur|The Cyclops|Pegasus|Half man, half bull.
Why did Icarus fall?|He flew too near the Sun|He had no wings|A bird hit him|The wax melted. Pride comes before a fall.
What does hubris mean?|Too much pride|Too much food|Great fear|In Greek myths it always ends badly.
What did Pandora let out?|All the troubles of the world|A cat|The wind|Only hope stayed in the jar.
How long did it take Odysseus to get home from Troy?|Ten years|Ten days|A hundred years|The war took ten years as well.
How did Odysseus trick the Cyclops?|He said his name was Nobody|He hid in a tree|He gave him gold|“Nobody is hurting me!”
Why were the sailors’ ears filled with wax?|So they could not hear the Sirens|To keep warm|For a game|The song drew ships on to rocks.
What is an epic?|A long poem about a hero|A short joke|A sad song|The Odyssey is one.
What is a quest?|A hard journey to find something|A question|A feast|The hero comes back changed.
What does Achilles’ heel mean today?|Your one weak spot|A fast shoe|A brave act|His mother held him by the heel.
What does a Herculean task mean?|A very hard one|A small one|A silly one|Hercules had twelve of them.
Who is Anansi?|A clever spider from West African tales|A Norse god|A Greek king|He wins with his wits.
Why did people first tell myths?|To explain the world and teach|To sell books|To pass exams|Why is there winter? Ask Persephone.`);
const dick=bankOf(`
Who wrote Oliver Twist?|Charles Dickens|Roald Dahl|Jane Austen|He wrote A Christmas Carol too.
What did Oliver ask for?|More food|A new coat|A dog|“Please, sir, I want some more.”
What was a workhouse?|A place for the very poor|A factory for toys|A school for cooks|Families were split up there.
What is the Artful Dodger good at?|Picking pockets|Cooking|Singing|He works for Fagin.
Who was Ebenezer Scrooge?|A mean rich man|A ghost|A poor clerk|He learns to be kind.
What does Scrooge say about Christmas?|Bah! Humbug!|Hooray!|God bless us!|Humbug means a trick or a lie.
How many spirits visit Scrooge, besides Marley?|Three|One|Seven|Past, present and yet to come.
What is Marley’s chain made of?|Cash boxes, keys and purses|Gold rings|Paper|He made it link by link in his life.
Who says “God bless us, every one!”?|Tiny Tim|Marley|Fagin|He is Bob Cratchit’s son.
What job did Dickens do when he was 12?|Stuck labels in a blacking factory|Sailed a ship|Taught maths|His father was in prison for debt.
How did most people first read his stories?|In parts, week by week or month by month|On a phone|In one big book|Each part ended on a cliffhanger.
“Hard and sharp as flint.” What is this?|A simile|A metaphor|Personification|It uses as.
“A squeezing, wrenching, grasping old sinner!” What does the list do?|Piles up how greedy he is|Tells us his job|Makes him kind|Each word is about taking.
Why did Dickens write about poor children?|To make rich readers care|He hated them|He ran out of ideas|Some laws did change.
What does Victorian mean?|From the time of Queen Victoria|From the time of the Romans|About winning|1837 to 1901.`);
const dream=bankOf(`
Which play has Puck, a cheeky spirit?|A Midsummer Night’s Dream|Macbeth|Hamlet|He likes to trick people.
What happens to Bottom?|He gets the head of a donkey|He becomes king|He falls down a well|Puck does it for a joke.
Who falls in love with Bottom?|Titania, the fairy queen|Helena|Puck|A magic flower tricks her eyes.
What does the flower juice do?|Makes you love the next one you see|Makes you sleep for ever|Makes you fly|It causes a muddle.
What is a comedy in Shakespeare’s time?|A play that ends happily, often with a wedding|A play full of clowns|Any short play|There may be tears on the way.
“The course of true love never did run ___.”|smooth|fast|home|Lysander says it to Hermia.
What does Puck say about people?|Lord, what fools these mortals be!|I love them all|They are tall|Mortals are people who will die one day.
Where do the lovers run to?|A wood near Athens|A ship|Rome|The rules of the city do not count there.
Who are Oberon and Titania?|The king and queen of the fairies|Two cooks|Twins|Their quarrel upsets the weather.
What is an aside?|A line only the audience hears|A side door|A fight|It lets us in on a secret.
What does the scene in the wood stand for?|Freedom, dreams and muddle|Law and order|War|The city stands for rules.
How do the fairies often speak?|In rhyme with a quick beat|In slang|In French|It sets them apart.
What is a play within a play?|The workers act out Pyramus and Thisbe|A long scene|A dream|It is meant to be bad, and it is very funny.
What do stage directions tell you?|How to move or speak|The price of a ticket|The time of day outside|Exit, pursued by a bear.`);
const temp=bankOf(`
How does The Tempest begin?|With a storm at sea|With a feast|With a battle|Tempest means storm.
Who is Prospero?|A duke with magic books|A sailor|A fish|His brother stole his place.
Who is Miranda?|Prospero’s daughter|A witch|A queen|She has seen no other people but him.
Who is Ariel?|A spirit who serves Prospero|A king|A cook|He wants to be free.
Who was on the island before Prospero?|Caliban|Romeo|Oberon|“This island’s mine.”
“O brave new world, that has such ___ in it!”|people|ships|fish|Miranda says it when she meets the men.
What does Prospero do at the end?|Forgives and gives up magic|Kills them all|Flies away|He breaks his staff.
Why do some feel sorry for Caliban?|His land was taken from him|He is rich|He is in love|Think about explorers and empire.
“We are such stuff as ___ are made on.”|dreams|stars|clouds|Life is short, like a dream.
What is dramatic irony?|We know something that a character does not|A joke about iron|A loud storm|It makes us want to shout at the stage.
What is a stage prop for magic in this play?|A staff and a cloak|A gun|A phone|Prospero lays them down.
What is power in this play?|Something people take, use and give up|A kind of light|Only a crown|Who has it changes from scene to scene.`);
const poet=bankOf(`
What does tone mean in a poem?|The feeling in the voice|How long it is|The colour of the page|Bitter, playful, tender...
What is a caesura?|A pause inside a line|A Roman king|The last line|I came. I saw.
What is a volta?|The turn in a sonnet|A dance step only|The first word|The idea changes there.
What is a couplet?|Two lines that rhyme together|Two poems|Two poets|A Shakespeare sonnet ends with one.
What is a ballad?|A poem that tells a story, like a song|A 17-syllable poem|A list|It often has a chorus.
How many syllables are in a haiku?|17|10|14|5, 7, 5.
What is assonance?|The same vowel sound close together|The same first letter|A full rhyme|The low moan of the boat.
What is sibilance?|Lots of s sounds|Lots of p sounds|Silence|It can hiss or soothe.
What does the speaker of a poem mean?|The voice in it, not always the poet|A loudspeaker|The reader|A man can write as a tree.
Why might a line be just one word?|To make us stop on it|To save ink|By mistake|White space is a tool too.
What does imagery do?|Paints a picture with words|Adds photos|Sets the beat|It can use all five senses.
In The Highwayman, “The moon was a ghostly galleon.” What is this?|A metaphor|A simile|Alliteration only|The moon is a ship on cloudy seas.
What is an oxymoron?|Two opposites together|A clumsy ox|A rhyme|Deafening silence.
Who wrote “Hope is the thing with feathers”?|Emily Dickinson|Wilfred Owen|Shakespeare|Hope is like a small bird.
What does it mean to compare two poems?|Say how they are alike and not alike|Pick the shorter|Add them up|Use both, whereas and likewise.`);
const goth=bankOf(`
Which one is a Gothic setting?|A ruined castle at night|A sunny beach|A busy shop|Dark, old and lonely.
Who wrote Frankenstein?|Mary Shelley|Bram Stoker|Agatha Christie|She was 18 when she began it.
In the book, who is Frankenstein?|The scientist|The monster|The dog|The creature has no name.
Who wrote Dracula?|Bram Stoker|Mary Shelley|Edgar Allan Poe|It is told in letters and diaries.
Who wrote The Raven and The Tell-Tale Heart?|Edgar Allan Poe|Charles Dickens|Homer|He was a master of fear.
What is pathetic fallacy?|Weather that matches the mood|A sad mistake|A weak monster|Thunder rolls as the murderer nears.
What is foreshadowing?|A hint of what will come|A dark shape|A flashback|The knife was left on the table...
How do you build suspense?|Hold back what we want to know|Tell all at once|Use only long words|Let us hear it before we see it.
What does supernatural mean?|Beyond the laws of nature|Very natural|Very strong|Ghosts, curses and vampires.
Which word has the most Gothic feel?|crypt|kitchen|garden|It is a room for the dead under a church.
“The house watched me.” What is this?|Personification|A simile|A fact|It makes the house seem alive.
Why are Gothic heroes often alone?|Nobody can help them|They are shy|To save money|Being cut off makes us afraid.
What is the villain in a Gothic tale often like?|Powerful and full of secrets|Kind and open|Very small|He may be charming too.
Which opening is best for a ghost story?|The clock had stopped at the same time each night.|I like ghosts.|It was a normal day and I had toast.|Something is wrong, and we want to know why.`);
const plot=bankOf(`
What is exposition?|The start, where we learn who and where|The big fight|The last page|It sets things up.
What is the climax?|The most exciting moment|The first line|A calm day|Everything has led to this.
What is the resolution?|Where the problem is sorted out|Where it starts|The title|Loose ends are tied up.
What is a protagonist?|The main character|The bad guy|The writer|Pro means for.
What is an antagonist?|The one who stands in the way|The best friend|The reader|It can be a person, a storm or a fear.
What does in medias res mean?|Starting in the middle of the action|Starting with a dream|Ending sadly|It is Latin for in the middle of things.
What is a theme?|A big idea in the story|A tune|The setting|Friendship, power, growing up.
What is a subplot?|A smaller story inside the big one|A bad plot|A secret room|It often mirrors the main one.
What is an omniscient narrator?|One who knows what all of them think|One who is in the story|One who lies|Omni means all.
What does characterisation mean?|How a writer builds a person|Spelling names|Drawing faces|Look at speech, looks, acts and thoughts.
What is a motif?|A thing that keeps coming back|A motive|A car|Blood in Macbeth, for one.
What does dystopia mean?|A bad world of the future|A perfect world|An old town|The Hunger Games is one.
What does genre mean?|The kind of story|The length|The age of the writer|Horror, crime, romance, sci-fi.
What is symbolism?|A thing stands for an idea|A list of signs|A loud sound|A dove can stand for peace.
What is a coming-of-age story?|One about growing up|One about old men|One about a birthday|The hero learns who they are.`);
/* ---- words and where they come from ---- */
const roots=bankOf(`
What does bene mean in benefit?|good|bad|two|A benevolent king is a kind one.
What does mal mean in malicious?|bad|good|many|Malfunction: it works badly.
What does chron mean in chronological?|time|colour|place|A chronicle tells events in order.
What does phil mean in philosophy?|love|fear|word|A philosopher loves wisdom.
What does poly mean in polygon?|many|one|flat|Many angles.
What does scrib mean in inscribe?|write|read|speak|A scribe wrote things down.
What does dict mean in predict?|say|write|see|You say it before it happens.
What does spect mean in inspect?|look|touch|hear|A spectator looks on.
What does cred mean in incredible?|believe|cry|run|You can hardly believe it.
What does omni mean in omnivore?|all|meat|half|It eats all kinds of food.
What does pseudo mean in pseudonym?|false|old|short|A made-up name.
What does -ology mean?|the study of|the fear of|the love of|Biology is the study of life.
What does -phobia mean?|the fear of|the study of|the size of|Arachnophobia is the fear of spiders.
What does hyper mean in hyperactive?|too much|too little|under|Hypo means under.
What does ante mean in antechamber?|before|against|after|Anti means against.
What does contra mean in contradict?|against|with|again|You speak against it.
What does ject mean in reject?|throw|join|hold|You throw it back.
What does port mean in transport?|carry|door|sea|You carry it across.`);
const hist=bankOf(`
Which language gave us beef, pork and mutton?|French|Viking Norse|Greek|The Normans ate it. The Saxons farmed cow, pig and sheep.
Which language gave us sky, egg and knife?|Old Norse|Latin|Hindi|The Vikings brought them.
Which language gave us bungalow and pyjamas?|Hindi and Urdu|Italian|Welsh|They came by trade and empire.
What is Old English?|What the Anglo-Saxons spoke|What Shakespeare spoke|English with old slang|You would need to study to read it.
Which old poem is about a hero who fights Grendel?|Beowulf|The Raven|The Odyssey|It is in Old English.
Who wrote The Canterbury Tales?|Geoffrey Chaucer|Shakespeare|Tennyson|In Middle English, about 1390.
What did Dr Johnson make in 1755?|A dictionary|A telephone|A play|It took him over eight years.
What is dialect?|Words and grammar from one area|The way you sound|A phone call|Bairn, bap, barm and cob.
What is accent?|The way you say words|The words you pick|A kind of comma|Dialect is about words. Accent is about sounds.
What is slang?|Very informal words of a group|Old Latin|Technical words|It changes fast.
What is jargon?|Special words for one job|Rude words|A kind of poem|Doctors say hypertension for high blood pressure.
What is a loan word?|One taken from another language|One you must give back|A short word|Café, robot, karaoke.
Which word is the newest?|selfie|telephone|wagon|It was word of the year in 2013.
What is register?|How formal your words are|A list of kings|A cash box|You do not text a judge.
What does etymology study?|Where words come from|Insects|Stars|Entomology is insects!`);
const vocab=bankOf(`
“Her benevolent smile put us at ease.” What does benevolent mean?|kind|cruel|false|Bene means good.
“He was too arrogant to say sorry.” What does arrogant mean?|He thought he was better than others|He was shy|He was ill|Too proud to say sorry.
“The crowd was hostile.” What does hostile mean?|unfriendly|sleepy|cheerful|Like an enemy.
“She gave an ambiguous answer.” What does ambiguous mean?|It could mean two things|It was loud|It was honest|You are not sure what she meant.
“They lived in poverty.” What does poverty mean?|being very poor|being very happy|a small town|There was not enough to live on.
“He was reluctant to jump.” What does reluctant mean?|not keen|very keen|too heavy|He held back.
“The tyrant ruled by fear.” What is a tyrant?|a cruel ruler|a kind of dinosaur|a judge|Power with no mercy.
“Her account was vivid.” What does vivid mean?|bright and clear|dull|false|You can picture it.
“The mood was ominous.” What does ominous mean?|as if something bad will happen|full of fun|calm|Dark clouds can look ominous.
“He is naive to trust them.” What does naive mean?|too trusting|very clever|rude|He has not seen much of the world.
“The villain is ruthless.” What does ruthless mean?|with no pity|with no friends|with no plan|Ruth is an old word for pity.
“She was isolated in the tower.” What does isolated mean?|alone and cut off|warm|very high up|Like an island.
“His motives were unclear.” What are motives?|reasons for acting|cars|songs|Why did he do it?
“They were astonished.” What does astonished mean?|very surprised|very tired|made of stone|It first meant struck by thunder.
“It was a futile attempt.” What does futile mean?|no use at all|brave|quick|It was never going to work.`);
/* ---- reading and writing the real world ---- */
const real=bankOf(`
“The hotel was cosy.” In a travel advert, what might cosy hide?|It is small|It is cold|It is new|Read between the lines.
Which one is a primary source for a biography?|Her own letters|A film about her|A quiz|It was made by the person at the time.
What is bias?|Leaning to one side|A slanted font|A spelling mistake|Ask what has been left out.
What does a caption do?|Explains a picture|Ends a letter|Sells a book|It sits under the photo.
Which headline is a pun?|Otter chaos at the zoo|Two hurt in crash|Rain on Monday|Utter and otter sound alike.
What is the purpose of a travel blog?|To entertain and inform|To pass a law|To give a sum|You feel as if you are there.
What does GAP stand for before you write?|Genre, audience, purpose|Get a pen|Grammar and punctuation|What is it, who is it for, and why?
Which opening suits a formal letter?|Dear Sir or Madam|Hiya|Yo|End it with Yours faithfully.
You wrote Dear Mrs Khan. How do you end?|Yours sincerely|Yours faithfully|Lots of love|You know the name, so sincerely.
What does skim mean?|Read fast for the main idea|Look for one fact|Read each word|To look for one fact is to scan.
What does infer mean?|Work out what is not said|Copy it|Ask a friend|The clues are in the text.
Which statistic should you doubt?|100% of people love it|52% said yes|1 in 3 cycles|Who did they ask?
Which one is an opinion?|Dogs make the best pets.|Dogs have four legs.|Some dogs are guide dogs.|You cannot prove it.
What does layout mean in a leaflet?|Headings, boxes and pictures|Lying down|The price|It guides the eye.`);
const mixL=()=>[myth,dick,dream,temp,poet,goth,plot][KIT.R(0,6)](), mixW=()=>[essay,sent7,rhet,real,vocab,roots,hist][KIT.R(0,6)]();

KIT.E7={essay,sent7,rhet,poet,goth,plot,roots,hist,vocab,real};

COURSE[7].english=[
/* ---- autumn term: myths, Dickens and the first essay ---- */
wk('New school, new skills','Read closely, write clearly, say why.','','timet[able]/ible/abel lib[rary]/ary/rery sepa[rate]/rete/rait beg[inning]/ining/enning pref[erred]/ered/ferred dif[ferent]/ferant/erent int[eresting]/resting/risting poss[ession]/esion/ition','school',sent7,vocab,essay),
wk('Sentences that work','A comma alone cannot join two sentences.','','defin[itely]/ately/etly reall[y]/ey/yy unt[il]/ill/el sur[prise]/pries/pryse whe[ther]/rther/thir th[orough]/urough/orrow alth[ough]/ow/oh thr[ough]/oo/ooh','pencil',sent7,sent7,clause6),
wk('Myths and heroes','Every myth is a story with a job to do.','','myth[ology]/ologie/alogy her[oes]/ose/ows jour[ney]/ny/nie lab[yrinth]/arinth/rynth mon[ster]/stir/stor cour[age]/ige/adge des[tiny]/teny/tinie tem[ple]/pel/pil','dragon',myth,myth,vocab),
wk('The Odyssey','Ten years to get home.','','ody[ssey]/sey/ssy cyc[lops]/klops/lopps sir[ens]/ans/uns shi[pwreck]/prwreck/preck temp[tation]/tashun/tasion war[rior]/ior/riour lo[yalty]/yelty/yallty ven[geance]/gance/jance','sailboat',myth,plot,vocab),
wk('How stories are built','Problem, rising trouble, climax, calm.','','prot[agonist]/aganist/oganist ant[agonist]/aganist/ogonist con[flict]/flikt/flick cli[max]/macks/maks res[olution]/alution/olusion nar[rator]/ator/ratur set[ting]/ing/tin char[acter]/actor/icter','open-book',plot,plot,lit),
wk('Point, evidence, explain','Say it, show it, say why it matters.','','ev[idence]/idance/edence ex[plain]/plane/plian quot[ation]/asion/ashun para[graph]/graf/grapth sug[gests]/ests/jests imp[lies]/lys/lyes emph[asise]/isise/asice ana[lyse]/lise/lize','memo',essay,essay,vocab),
wk('Charles Dickens and his world','Rich and poor, side by side.','','pov[erty]/arty/ety orph[anage]/enage/inage work[house]/howse/hous beg[gar]/ger/er crim[inal]/anal/inel char[ity]/aty/itty wea[lthy]/lthey/llthy mis[erable]/rable/erible','top-hat',dick,dick,essay),
wk('A Christmas Carol','Can a mean man change?','','mis[er]/or/ar gen[erosity]/arosity/erocity gho[stly]/stley/stely spir[its]/ets/itts red[emption]/emtion/empsion sel[fishness]/fishnes/fisness cov[etous]/etus/itous sol[itary]/etary/itery','christmas-tree',dick,dick,goth),
wk('Words from Greek and Latin','Learn one root and you unlock ten words.','','ben[evolent]/avolent/evelent mal[icious]/itious/ishus chron[ological]/alogical/ologicle phil[osophy]/osofy/asophy pseud[onym]/anym/onim bio[logy]/ligy/logie mani[pulate]/pulait/ppulate spec[tator]/tater/tatar','books',roots,roots,vocab),
wk('Apostrophes, commas and capitals','Tiny marks, big changes.','','its[elf]/elve/ellf wou[ldn’t]/dn’t/ldnt’ who[se]/ze/ese th[eir]/ier/eyr y[ou’re]/uo’re/ou’r nin[ety]/ty/etey gov[ernment]/erment/ernmant env[ironment]/iroment/ironmant','speech-balloon',sent7,semi,sent7),
wk('Persuade me','Ethos, pathos, logos.','','pers[uade]/uaid/uayde arg[ument]/uement/ewment con[vince]/vinse/vinc rhet[oric]/orick/eric op[inion]/pinion/inon aud[ience]/iance/iense exag[gerate]/erate/garate pow[erful]/erfull/ureful','megaphone',rhet,rhet,essay),
wk('Write and give a speech','Look up. Slow down. Mean it.','','conf[idence]/idance/edence pau[ses]/zes/sses em[otive]/motive/otiv stat[istic]/istick/estic anec[dote]/doat/doet repe[tition]/tision/ttition sp[eech]/each/eeche app[lause]/lawse/lorse','microphone',rhet,speak,real),
wk('Ghost stories for winter','Let us hear it before we see it.','','sus[pense]/penss/pennse myst[erious]/erius/ereous sh[adow]/addow/adoe sil[ence]/ance/ense wh[isper]/ispa/issper nerv[ous]/us/ious fri[ghtened]/tened/ghtend dis[appear]/sappear/apear','candle',goth,goth,plot),
back(7,'Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: Shakespeare and poetry ---- */
wk('Shakespeare’s world','No lights, no girls on stage, lots of noise.','','theat[re]/ure/hre aud[itorium]/atorium/itoreum trag[edy]/ady/edie com[edy]/ady/mody Eliz[abethan]/ibethan/abethen play[wright]/write/wrihgt scen[ery]/erry/erey cost[ume]/ewm/oom','performing-arts',dream,temp,hist),
wk('A Midsummer Night’s Dream: the plot','Four lovers, one wood, one naughty spirit.','','mis[chief]/chef/cheif enc[hantment]/hantmant/hantmint fa[iries]/irys/reies jeal[ousy]/osy/ousey con[fusion]/fushion/fution l[overs]/uvers/overrs qua[rrel]/rel/rrell mo[rtals]/rtles/rtels','sparkles',dream,dream,vocab),
wk('A Midsummer Night’s Dream: language','Who speaks in rhyme, and why?','','im[agery]/igery/agary rh[yme]/yhme/yym pro[se]/ze/sse sol[iloquy]/iloquey/iliquy as[ide]/side/yde me[taphor]/tafor/taphore rhy[thm]/them/thym ver[se]/ce/ss','full-moon',dream,poet,essay),
wk('The Tempest: storm and magic','Who should rule the island?','','tem[pest]/ppest/pist isl[and]/end/annd ma[gician]/jician/gishun serv[ant]/ent/int reb[ellion]/elion/elian for[giveness]/givness/givenes auth[ority]/orety/oraty bet[rayal]/rayel/raial','water-wave',temp,temp,dream),
wk('The Tempest: power and people','“This island’s mine.”','','pow[er]/ur/erre col[ony]/oney/anny sla[very]/vary/verey just[ice]/ise/iss mon[strous]/sterous/strus sym[pathy]/pathey/pethy obe[dient]/diant/deint king[dom]/dum/domm','crown',temp,temp,essay),
wk('Drama: read it off the page','A script is only half the play.','','dia[logue]/louge/loug mon[ologue]/alogue/olouge dir[ection]/ecsion/ektion reh[earsal]/ersal/earsel per[formance]/formence/fromance ges[ture]/chur/tcher exp[ression]/retion/resion act[ress]/riss/res','performing-arts',plot,dream,speak),
wk('How a poem works','Read it aloud. Then read it again.','','po[etry]/itry/etrey stan[za]/zer/sa syl[lable]/able/labul all[iteration]/itaration/eteration ass[onance]/onence/anance onom[atopoeia]/atopeia/otopoeia enj[ambment]/ambmant/anbment wis[dom]/dum/domb','feather',poet,poet,vocab),
wk('Poems of nature and place','Look so hard that it looks back.','','lands[cape]/caip/kape hor[izon]/izen/rizon wil[derness]/dernes/derniss seas[onal]/onel/inal tr[anquil]/ankwil/anquile mag[ical]/icle/ickal glis[tening]/ening/tning bl[ossom]/osom/ossum','deciduous-tree',poet,poet,essay),
wk('Ballads and story poems','The road was a ribbon of moonlight.','','bal[lad]/ad/lud hi[ghwayman]/wayman/ghwaiman gal[leon]/eon/lian tra[gic]/jic/gick sac[rifice]/rafice/rifise ch[orus]/oris/orrus trad[itional]/itionel/isional ref[rain]/rane/rein','horse-face',poet,plot,vocab),
wk('Compare two texts','Both... but one... whereas the other...','','comp[arison]/arrison/erison sim[ilar]/iler/illar dif[ference]/ferance/erence whe[reas]/ras/reass con[trast]/trarst/trasst like[wise]/wize/wyse how[ever]/evver/evar altern[ative]/itive/ateve','balance-scale',essay,poet,real),
wk('The story of English','Saxons, Vikings, Normans, Shakespeare, you.','','lang[uage]/auge/wage dial[ect]/eckt/ekt acc[ent]/ant/sent dict[ionary]/ionery/onary anc[estor]/ester/istor inv[asion]/ation/ashun in[fluence]/fluance/fluense his[torical]/toricle/terical','scroll',hist,hist,roots),
back(7,'Spring look back',15,25,'tulip'),
/* ---- summer term: Gothic, real-life writing and stories of your own ---- */
wk('Gothic: fear and dark places','A door that should be shut is open.','','goth[ic]/ick/ik cem[etery]/etary/itery dun[geon]/gon/jeon crea[ture]/cher/tur sup[ernatural]/anatural/ernaturel haun[ted]/tid/tted grot[esque]/esk/eske ter[rifying]/ifying/rifing','derelict-house',goth,goth,vocab),
wk('Frankenstein and other monsters','Who is the real monster?','','sci[entist]/antist/entest ex[periment]/perimant/pirement amb[ition]/ision/itian res[ponsible]/ponsable/ponsibel laborat[ory]/ary/orey aban[doned]/donned/dend hid[eous]/ious/ous l[onely]/onley/oanly','test-tube',goth,plot,essay),
wk('Dystopia: worlds gone wrong','What if there were no books?','','dys[topia]/tropia/topea soc[iety]/iaty/ietey gov[ern]/urn/eren pro[paganda]/poganda/pagander ty[rant]/rent/rrant sur[veillance]/vailance/veilance ob[edience]/ediance/eedience tech[nology]/nolagy/nologey','robot',plot,plot,lit),
wk('Narrators and points of view','Who tells it? Can we trust them?','','per[spective]/spectif/specktive omni[scient]/cient/shent unrel[iable]/yable/iabel nar[rative]/ative/retive vi[ewpoint]/wepoint/ewpont hon[est]/ist/ast suspi[cious]/tious/shus dec[eive]/ieve/eeve','eyes',plot,vocab,essay),
wk('Write a short story','One place, one problem, one change.','','des[cription]/ciption/criptian vocab[ulary]/ulery/ulury at[mosphere]/mosphear/mesphere imag[ination]/anation/inasion or[iginal]/iginel/riginal re[alistic]/listic/alistick det[ail]/ale/aile re[vise]/vize/vyse','pen',plot,goth,sent7),
wk('News, bias and truth','Who wrote it, and what did they leave out?','','bi[ased]/esed/ast ob[jective]/jectif/gective rep[orter]/orta/ourter sour[ces]/sses/cis ed[itorial]/itoreal/atorial fac[tual]/tuel/tchual mis[leading]/leeding/lleading head[line]/lign/lyne','newspaper',news,real,rhet),
wk('Travel writing and real lives','Take me there.','','aut[obiography]/abiography/obiografy mem[oir]/wah/wore ad[venture]/vencher/venchure ex[perience]/pierience/periance cul[ture]/cher/chure des[tination]/tanation/tinasion me[morable]/morible/moreable dis[covery]/covary/cuvery','world-map',real,real,vocab),
wk('Letters, emails and register','Match your words to your reader.','','sin[cerely]/cerley/serely fai[thfully]/thfuly/thfuley f[ormal]/ormel/ormle corres[pondence]/pondance/pondense add[ress]/res/riss comp[laint]/lant/laynt re[quest]/kwest/queste oblig[ed]/ged/ded','envelope',real,sent7,passive),
wk('Words with shades of meaning','Angry, livid, cross: which one?','','as[tonished]/tonnished/tonishd arr[ogant]/ogent/agant na[ive]/yve/ieve ruth[less]/les/liss am[biguous]/bigous/biguos fut[ile]/yle/ial host[ile]/yle/ial viv[id]/ed/idd','thinking-face',vocab,syn,roots),
wk('Debate club','Listen, then answer the point they made.','','op[ponent]/onent/ponant reb[uttal]/uttle/utal log[ic]/ick/ik ev[ident]/idant/edent res[pectful]/pectfull/pecktful cou[nter]/ntre/nta sta[tement]/tment/temant prop[osal]/osle/osel','megaphone',speak,rhet,essay),
wk('Grammar for grown-up writing','Break rules only when you know them.','','gram[mar]/mer/ar punc[tuation]/tuasion/uation claus[es]/is/ess subj[unctive]/untive/unctif pass[ive]/iv/ieve part[iciple]/isiple/icipal conj[unction]/untion/uncsion prep[osition]/isition/osision','input-latin-letters',subj,tense,passive),
wk('My reading life','The more you read, the more you are.','','fav[ourite]/ourit/erite rec[ommend]/omend/comend enj[oyable]/oiable/oyible gen[re]/er/ra chap[ter]/tor/tar auth[or]/er/ar pub[lisher]/lishor/lischer fic[tion]/sion/tian','books',mixL,mixW,plot),
back(7,'The whole year look back',1,38,'trophy','This is everything you learned in Year 7. Well done for getting here!')
];
}
