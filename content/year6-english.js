/* YEAR 6 ENGLISH (ages 10 to 11), A WHOLE SCHOOL YEAR. 39 weeks, five lessons in every week.
   Each week has 8 spelling words and a grammar or reading focus, with all the grammar for the national tests in May.
   The word format is explained in course-english.js. Never move a week: saved progress uses its number. */
{
const {wk,back}=KIT.E, {bankOf,rel,modal,paren,link,tense,fix,lit,hyph,hom,root,act,quote}=KIT.E5;
/* ---- grammar ---- */
const passive=bankOf(`
Which one is passive?|The window was broken by Sam.|Sam broke the window.|Sam is breaking the window.|The window has something done to it.
Which one is active?|The dog chased the cat.|The cat was chased by the dog.|The cat was being chased.|The dog, the subject, does the action.
Which one is passive?|The cake was eaten.|We ate the cake.|The cake looks good.|It does not say who ate it.
Which one is passive?|The letters are delivered at nine.|The postman delivers letters at nine.|The letters come at nine.|Are delivered is a form of be and a past form.
Turn it passive: Mia painted the fence.|The fence was painted by Mia.|Mia was painted by the fence.|The fence painted Mia.|The thing painted comes first.
Turn it active: The goal was scored by Kit.|Kit scored the goal.|The goal scored Kit.|Kit was scored.|The person who did it comes first.
Which word often shows who did it in the passive?|by|to|of|The song was sung by the choir.
Why might you use the passive?|You do not know who did it|To make it a question|To add a joke|My bike has been stolen!
Where do you see the passive a lot?|Science reports and news|Text messages|Shopping lists|The water was heated for five minutes.
What is the passive made of?|A form of be and a past participle|A modal and a noun|An adverb and a verb|For example: was taken, is made.
The thief was caught. Who caught the thief?|It does not say|The thief|The bank|That is the point of the passive.
Finish it: The bridge ___ in 1890.|was built|built|was build|Built is the past participle.
Which one hides who is to blame?|The vase was broken.|I broke the vase.|Ali broke the vase.|A sneaky use of the passive!`);
const subobj=bankOf(`
The girl kicked the ball. What is the subject?|The girl|kicked|the ball|She does the kicking.
The girl kicked the ball. What is the object?|the ball|The girl|kicked|It is what gets kicked.
My brother loves pizza. What is the object?|pizza|My brother|loves|Ask: loves what?
On Monday, the bus was late. What is the subject?|the bus|On Monday|late|The subject is not always first.
Which one has an object?|She read a book.|She slept.|She smiled.|Read what? A book.
Pick the right word: ___ went to the park.|Tom and I|Tom and me|Me and Tom|Take Tom away: I went to the park.
Pick the right word: Gran gave it to ___.|Tom and me|Tom and I|I and Tom|Take Tom away: Gran gave it to me.
Which pronoun can be an object?|him|he|they|I saw him.
Which pronoun can be a subject?|they|them|us|They saw me.
We were chased by a goose. What is the subject?|We|a goose|chased|In the passive, the subject has it done to them.
Each of the boys ___ a hat.|has|have|are having|Each means one at a time.
The pack of wolves ___ hungry.|was|were being|have|There is just one pack.
Does the verb match? The books on the shelf ___ old.|are|is|was|The books are old, not the shelf.`);
const subj=bankOf(`
Which one is the subjunctive?|If I were king, I would sing.|If I was hungry, I ate.|When I am king, I sing.|Were shows it is not real.
Finish it: If I ___ you, I would say sorry.|were|was|am|This is the formal way.
Finish it: The rules demand that he ___ on time.|be|is|was|After demand that, use the plain verb.
Finish it: I ask that she ___ quiet.|stay|stays|stayed|No s in the subjunctive.
Which one is most formal?|I request that he leave.|I want him to go.|He should get lost.|He leave, not he leaves.
When do we use were in place of was?|For things that are not true|For things last week|For questions|If I were a bird...
Where might you read the subjunctive?|In a formal letter or a law|In a text to a friend|On a crisp packet|It sounds grand.
Finish it: If she ___ taller, she could reach.|were|is|be|She is not taller, so it is not real.
Finish it: It is vital that everyone ___ here.|be|is|are being|After it is vital that, use be.
I wish I ___ at the beach.|were|am|be|I am not there: it is a wish.`);
const semi=bankOf(`
Which one is right?|It was late; we went home.|It was late; and home.|It was; late we went home.|Each side could be a sentence by itself.
What does a semicolon join?|Two linked sentences|A noun and a verb|Two letters|It is softer than a full stop.
Which one is right?|I love tea; my sister hates it.|I love; tea my sister hates it.|I love tea my; sister hates it.|Both sides make sense alone.
Which one is right?|Bring this: a hat, a coat and boots.|Bring: this a hat, a coat and boots.|Bring this a hat: a coat and boots.|The colon comes before the list.
Which one is right?|He had one fear: spiders.|He had: one fear spiders.|He: had one fear spiders.|The colon says: here it is.
What can a colon do?|Bring in a list or explain|End a question|Show who owns it|Think of it as an open door.
Which mark? We visited Rome, Italy___ Paris, France___ and Bonn, Germany.|;|:|!|Use semicolons when the items have commas in them.
Which mark? She was sure of one thing___ he was lying.|:|;|,|The second part explains the first.
Which mark? The sun set___ the bats woke up.|;|,|?|A comma is not strong enough to join two sentences.
What is wrong with: I ran, I fell.|The comma should be a semicolon|I should be small|It needs a colon first|It is called a comma splice.
Which mark can show a sudden break?|A dash|An apostrophe|A bracket on its own|He opened the box – it was empty!
Which one is right?|The door creaked – then silence.|The door – creaked then silence.|The – door creaked then silence.|The dash makes you wait.
What does an ellipsis (...) show?|Something is left out or hanging|A shout|A list|He opened the door and saw...
Which one uses an ellipsis well?|I wonder if...|I wonder... if.|I... wonder if|The thought trails off.
Which one is right for bullet points?|All start in the same way|Each has a different font|All end in !|Keep them in one style.`);
const syn=bankOf(`
Which word means nearly the same as huge?|vast|tiny|narrow|They are synonyms.
Which word is the opposite of ancient?|modern|old|historic|They are antonyms.
Which word means nearly the same as brave?|courageous|timid|curious|Timid is the opposite.
Which word is the opposite of generous?|selfish|kind|giving|A selfish person does not share.
Which word means nearly the same as furious?|livid|content|weary|Both mean very angry.
Which word is the opposite of transparent?|opaque|clear|glassy|You cannot see through it.
Which word is the opposite of expand?|contract|grow|stretch|To contract is to get smaller.
Which word means nearly the same as reluctant?|unwilling|eager|ready|You do not want to do it.
Which word means nearly the same as essential?|vital|spare|useless|You cannot do without it.
Which word is the opposite of victory?|defeat|triumph|success|One team wins, one loses.
Which word is stronger than cold?|freezing|cool|mild|Pick the shade of meaning you need.
Which word is stronger than happy?|ecstatic|pleased|glad|It means full of joy.
Which word is the opposite of arrive?|depart|reach|land|Look for it on station boards.
Which word means nearly the same as peculiar?|odd|normal|usual|Both mean strange.
What do we call words with nearly the same meaning?|Synonyms|Antonyms|Homophones|Syn means the same.
What do we call words with opposite meanings?|Antonyms|Synonyms|Pronouns|Anti means against.`);
const kinds6=bankOf(`
The old dog slept quietly. Which word is an adverb?|quietly|old|slept|It tells you how the dog slept.
The old dog slept quietly. Which word is an adjective?|old|quietly|dog|It tells you about the dog.
She put it under the bed. Which word is a preposition?|under|put|bed|It tells you where.
I ran because I was late. Which word is a conjunction?|because|ran|late|It joins the two parts.
That cake is mine. Which word is a possessive pronoun?|mine|That|cake|It shows who owns it.
Six ducks swam by. Which word is a determiner?|Six|ducks|swam|It comes before a noun and tells you which or how many.
Is light a noun, a verb or an adjective here? Light the fire.|a verb|a noun|an adjective|It is something you do.
Is light a noun, a verb or an adjective here? The bag is light.|an adjective|a verb|a noun|It describes the bag.
Is light a noun, a verb or an adjective here? Turn on the light.|a noun|a verb|an adjective|The light is a thing.
Which one is an abstract noun?|courage|table|river|You cannot touch it.
Which one is a collective noun?|a flock|a sheep|a farmer|It names a group.
Which one is a noun phrase?|the tall, dusty tower|ran up the hill|very quickly|The main word is a noun: tower.
Which one is an adverbial? We met after lunch.|after lunch|We|met|It tells you when.
Which one is a fronted adverbial?|In the dark, he waited.|He waited in the dark.|He was dark.|It comes first and has a comma.
Which one is a command?|Shut the door.|The door is shut.|Is the door shut?|It starts with a verb.
Which one is an exclamation?|What a mess it is!|It is a mess.|Clean it up!|It starts with what or how and has a verb.
Which one is a statement?|You are late.|Are you late?|How late you are!|It tells you something.
I wonder who took it. Does it need a question mark?|No|Yes|Only in a letter|It tells you what I wonder. It does not ask.`);
const clause6=bankOf(`
Which one is a main clause?|the bell rang|when the bell rang|after the bell|It makes sense by itself.
Which one is a subordinate clause?|because it was cold|it was cold|it was a cold day|It needs a main clause.
Although it rained, we played. What is the main clause?|we played|Although it rained|it rained we|It can stand alone.
I will wait until you come. What is the subordinate clause?|until you come|I will wait|wait until|It starts with a conjunction.
Which word is a coordinating conjunction?|but|because|although|It joins two equal parts: for, and, nor, but, or, yet, so.
Which word is a subordinating conjunction?|unless|and|or|It starts a clause that cannot stand alone.
Which one is a phrase, not a clause?|under the old bridge|the troll slept|the bridge fell|A phrase has no verb.
Which one is a compound sentence?|I sang and she danced.|I sang loudly.|When I sang, she danced.|It has two main clauses.
Which one is a complex sentence?|If it snows, we will sledge.|It snowed.|It snowed and we sledged.|It has a subordinate clause.
Where does the comma go? When the clock struck twelve___ she ran.|After twelve|After clock|After she|Put a comma after a subordinate clause that comes first.
Start with the verb: ___, she opened the box.|Smiling|She smiled|A smile|An -ing opener shows two things at once.`);
/* ---- reading ---- */
const read6=bankOf(`
“Leo’s hands shook as he unfolded the letter.” How does Leo feel?|Nervous|Bored|Sleepy|Shaking hands are a clue.
“The last leaf let go and drifted down.” What time of year is it?|Autumn|Spring|Summer|Leaves fall in autumn.
“She slammed the book shut and glared.” How does she feel?|Angry|Calm|Shy|Slammed and glared are strong words.
“The house had not heard laughter in years.” What does this suggest?|It was empty or sad|It was new|It was noisy|A house cannot hear. The writer makes it seem alive.
“Mr Finch counted his coins again, then locked the box.” What is he like?|Careful with money|Generous|Forgetful|Again and locked are the clues.
“By the third hill, his water was gone.” What may happen next?|He will be thirsty|He will swim|He will be cold|Use the clue to predict.
“The sea licked the rocks.” What does this tell you about the sea?|It was gentle|It was stormy|It was frozen|Licked is soft. A storm would pound.
A question says: Find and copy one word. What do you write?|One word from the text|A sentence of your own|A drawing|More than one word may lose the mark.
A question says: Give two reasons and use the text. What do you do?|Give two points, each with proof|Give one long point|Copy the title|Proof means words from the text.
What does summarise mean?|Say the main points in a few words|Copy it all|Say what you like|Leave out the small details.
“The crowd swallowed him up.” What happened?|He was lost among the people|He was eaten|He was cheered|It is a metaphor.
What is the best way to find a fact fast?|Scan for the key word|Read each word aloud|Start at the end|Look for names, numbers and capitals.
“It was a so-called holiday,” said Dad. What does he think of it?|It was not much of a holiday|It was great|It was too short|So-called shows doubt.
The word bank in “the river’s muddy bank” means...|the side of the river|a place for money|a pile|Read the words around it.
“He was as useful as a chocolate teapot.” What does it mean?|He was no help|He was sweet|He was very useful|It would melt!
What does the narrator do?|Tells the story|Draws the pictures|Prints the book|It may be I, or someone outside the story.`);
const craft=bankOf(`
Which one shows, and does not just tell, that Ana is cold?|Ana’s teeth chattered.|Ana was cold.|It was a cold day for Ana.|You can see and hear it.
Which one builds the most tension?|A step. Then another. Closer.|He heard some steps coming.|There were steps near him.|Short sentences speed up the heart.
What is a flashback?|A jump back to an earlier time|A bright light|The ending|It can explain why someone acts that way.
What does first person mean?|The story uses I|The story uses he and she|The story uses you|I ran, I hid, I waited.
Which one is an unreliable narrator?|One you cannot fully trust|One who is late|One who is old|They may lie or not know it all.
Which ending leaves you hanging?|The lock clicked. She was not alone.|They all went home for tea.|And so it was over.|It is called a cliffhanger.
How can you make a villain more real?|Give them a reason for what they do|Give them a hat|Make them shout|Nobody is all bad.
Which verb is best for a sly walk?|crept|walked|went|It paints a picture.
Which phrase sets a gloomy scene?|Mist clung to the bent trees.|The sun beamed on the lawn.|Balloons bobbed.|Clung and bent make you uneasy.
What does dialogue do in a story?|Shows what people are like and moves it on|Fills the page|Tells the date|Do not use it for each small thing.
What is a cohesive device?|A word or phrase that links ideas|A spelling rule|A kind of pen|It, this, however, later that night.
What do you do in a second draft?|Improve words and order|Only fix spelling|Copy it neatly|Proofreading comes last.`);
const news=bankOf(`
What goes at the top of a news story?|A headline|A moral|A cast list|It is short and grabs you.
What do the first lines of a news story tell you?|Who, what, where, when and why|How it ends in ten years|A joke|These are called the five Ws.
Which one is a fact?|The match ended 2–1.|It was the best match ever.|Fans deserved more.|You can check it.
Which one is biased?|The greedy council shut our park.|The council shut the park on Monday.|The park shut at noon.|Greedy tells you what to think.
In a balanced argument, what do you do?|Give both sides|Give just your side|Tell a story|Then say what you think at the end.
Which phrase starts the other side?|On the other hand|In addition|For this reason|It shows a change of view.
Which one is a rhetorical question?|Do we want dirty rivers?|What time is it?|Where is my pen?|You are not meant to answer.
Which one uses three for effect?|Clean, safe and free.|Clean and safe.|It is clean.|The rule of three sticks in the mind.
Who is the audience?|The people you write for|The writer|The printer|Think of what they know and need.
Which tone fits a letter to an MP?|Formal and polite|Full of slang|Angry capitals|You want to be taken seriously.
How do you show the exact words of a person?|Put them in speech marks|Put them in brackets|Write them in red|This is a quotation.
What does a biography tell?|The life of someone else|Your own life|A made-up life|An autobiography is your own.`);
const shake=bankOf(`
What did Shakespeare write?|Plays and poems|Newspapers|Maps|He wrote about 37 plays.
What does thou mean?|you|they|here|Thou art means you are.
What does “Wherefore art thou Romeo?” ask?|Why are you Romeo?|Where are you, Romeo?|Who is Romeo?|Wherefore means why.
Which saying comes from Shakespeare?|Wild goose chase|Out of the blue|Piece of cake|It is in Romeo and Juliet.
What is a sonnet?|A poem of 14 lines|A play in 5 acts|A short song|He wrote 154 of them.
What is a soliloquy?|A speech when a character is alone|A fight|A song for two|We hear their thoughts.
In Macbeth, who tells Macbeth he will be king?|Three witches|A ghost|His father|Double, double, toil and trouble.
What is a tragedy?|A play that ends sadly|A play full of jokes|A play about kings only|Hamlet and Macbeth are tragedies.
What is iambic pentameter?|A line with five soft-strong beats|A line of five words|Five lines that rhyme|da-DUM da-DUM da-DUM da-DUM da-DUM
Where were many of his plays first shown?|The Globe in London|The Moon|A school in York|You can visit a copy of it today.`);
const poems=bankOf(`
What is blank verse?|A regular beat but no rhyme|An empty page|A poem with no beat|Shakespeare used it a lot.
What is free verse?|No fixed rhyme or beat|A poem you do not pay for|A poem in rhyme|The poet picks where lines break.
“The wind whispered.” What is this?|Personification|A simile|Alliteration|The wind acts like a person.
“Peter Piper picked a peck” has a lot of...|alliteration|metaphor|rhyme|The same sound starts each word.
What is a stanza?|A group of lines in a poem|One line|The title|It is like a paragraph.
What is a kenning?|Two words that rename a thing, such as whale-road|A rhyme|A Viking hat|Whale-road means the sea.
Lines that end cat, mat, dog, log have which pattern?|AABB|ABAB|ABBA|Cat and mat, then dog and log.
What does enjambment mean?|A line runs on to the next with no stop|A line that rhymes|A jam poem|It makes you read on.
“Boom! Crash! Hiss!” What are these?|Onomatopoeia|Similes|Kennings|They sound like the noise.
What is an extended metaphor?|One that goes on through the poem|A very short one|One with like|The whole poem may say life is a road.`);
const speak=bankOf(`
How do you win a debate?|Good reasons and proof|Shout the loudest|Laugh at them|Listen, then answer their point.
How do you disagree politely?|I see your point, but...|You are wrong!|Whatever.|It keeps people listening.
What helps a speech?|Pauses and eye contact|Reading very fast|Looking at the floor|Let your words sink in.
What does Standard English mean?|The form used in formal writing|English with a posh voice|English from London|We were, not we was.
Which one is Standard English?|I did it.|I done it.|I have did it.|Done needs have: I have done it.
Which one is Standard English?|Those shoes are mine.|Them shoes are mine.|Them there shoes is mine.|Use those before a noun.
Which one is Standard English?|We were late.|We was late.|We is late.|We goes with were.
Which one is Standard English?|I don’t want anything.|I don’t want nothing.|I want nothing no more.|Two negatives cancel out.
What do good listeners do?|Ask a question about it|Plan their lunch|Look away|Then you both learn.`);
const mixG=()=>[passive,subj,semi,syn,kinds6,clause6,subobj,tense,modal,rel,paren][KIT.R(0,10)](), mixR=()=>[read6,craft,news,lit][KIT.R(0,3)]();

KIT.E6={passive,subobj,subj,semi,syn,kinds6,clause6,read6,craft,news,speak,poems};

COURSE[6].english=[
/* ---- autumn term ---- */
wk('Word families and word classes','Know what job each word does.','','compan[ion]/yon/ian mount[ainous]/anious/enous vill[ainous]/anus/anious indu[strial]/striel/stryal hist[orical]/oricle/erical mag[ician]/ition/ishan elect[rician]/rition/rishan poli[tician]/tition/tishan','magnifying-glass-tilted-left',kinds6,kinds6,read6),
wk('Subject and object','Who does it? What is it done to?','','super[vise]/vize/vyse exer[cise]/size/cize sur[prise]/pries/pryze dis[guise]/gise/guize adver[tise]/tice/tyse tel[evise]/ivise/evize impr[ovise]/avise/oviez comprom[ise]/ize/yse','soccer-ball',subobj,subobj,kinds6),
wk('Synonyms and antonyms','Find the word that fits best.','','cour[ageous]/agous/ageus outr[ageous]/agous/ajous advan[tageous]/tagous/tagious gor[geous]/gous/jous hid[eous]/ious/ous spont[aneous]/anious/aneus simult[aneous]/anious/aneus misc[ellaneous]/ellanious/elaneous','books',syn,syn,read6),
wk('The active and the passive','Is the subject doing it, or having it done?','','gen[erous]/arous/rous vig[orous]/erous/rous hum[orous]/ourous/erous glam[orous]/arous/erous mon[otonous]/otinous/atonous ridic[ulous]/ulus/ilous tremen[dous]/dus/duous enorm[ous]/us/ious','hammer',passive,passive,subobj),
wk('More on the passive','Useful when you do not know who did it.','','sep[arate]/erate/orate des[perate]/parate/prate consid[erate]/arate/orate fort[unate]/unet/inate delic[ate]/et/ert priv[ate]/ete/it clim[ate]/et/it immac[ulate]/ulet/ilate','detective',passive,syn,craft),
wk('Clauses, big and small','A main clause can stand by itself.','','lib[rary]/ary/rery Febr[uary]/uery/ury contr[ary]/ery/arry ordin[ary]/ery/arry volunt[ary]/ery/arry milit[ary]/ery/arry tempor[ary]/ery/arry necess[arily]/erily/arely','link',clause6,clause6,semi),
wk('Semicolons','Join two sentences that belong together.','','sciss[ors]/ers/ours sc[enery]/eenery/enury fas[cinate]/inate/sinate des[cend]/send/ssend as[cent]/ssent/cennt cres[cent]/sent/ssent mus[cle]/ul/cel dis[ciple]/iple/siple','full-moon',semi,semi,clause6),
wk('Colons and dashes','A colon opens the door to what comes next.','','sol[dier]/jer/dyer mach[inery]/inary/enery deb[ris]/ree/rie bou[quet]/kay/quay sil[houette]/ouette/houet ball[et]/ay/ei cro[quet]/kay/quey cam[ouflage]/aflage/ouflarge','door',semi,semi,news),
wk('Formal words','Ask becomes request. Find out becomes discover.','','inv[estigate]/estegate/istigate dem[onstrate]/anstrate/onstrait part[icipate]/isipate/icepate ant[icipate]/isipate/icepate coll[aborate]/abarate/aberate exagg[erate]/arate/orate accum[ulate]/alate/ulait app[reciate]/reshiate/resiate','envelope',act,news,syn),
wk('The subjunctive','If I were you...','','coll[eague]/eeg/eauge f[atigue]/ateeg/ategue int[rigue]/reeg/regue syn[agogue]/agoge/ogogue cat[alogue]/ologue/alouge pl[ague]/aigue/auge v[ague]/aigue/auge dia[logue]/louge/loge','crown',subj,subj,modal),
wk('Ellipsis and hanging back','Leave a gap and let the reader wonder...','','sus[picious]/pitious/pishus fero[cious]/tious/shus cons[cientious]/ientious/cientous super[stitious]/sticious/stishus pre[tentious]/tencious/tenshus sus[pension]/pention/penshion ap[prehension]/prehention/rehension pre[caution]/cautian/cortion','door',semi,craft,read6),
wk('Stories from the past','Look at how people spoke and lived.','','Victor[ian]/ion/ien orph[an]/en/on chim[ney]/ny/nie workh[ouse]/owse/uose carr[iage]/age/ige gov[erness]/enness/ernes telegr[aph]/aff/arf photogr[apher]/afer/arpher','top-hat',craft,read6,quote),
wk('Tenses and helpers','had been, will have, is being','','comm[emorate]/emmorate/emerate rem[embrance]/emberance/embrence sac[rifice]/rafice/rifise cere[mony]/mery/moany arm[istice]/istise/estice sold[iers]/eirs/jers hon[our]/ure/oar peac[eful]/efull/ful','military-medal',tense,tense,modal),
back(6,'Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
wk('Revise the ough and ei words','Say the odd bits out loud to help you.','','dr[ough]t/ouh/ow d[ough]nut/oa/owe r[ough]ly/uph/ugh b[orough]/urrough/orugh n[eigh]bour/ay/eih w[eight]/aight/ieght h[eight]/ieght/yte for[eign]/iegn/ein','doughnut',hom,root,read6),
wk('Relative clauses and brackets','Drop in extra facts with the right marks.','','amb[ulance]/ulence/alance bal[ance]/ence/anse resist[ance]/ence/anse assist[ance]/ence/anse intellig[ence]/ance/ense persist[ence]/ance/ense evid[ent]/ant/unt relev[ance]/ence/anse','ambulance',rel,paren,clause6),
wk('Read like a detective','Point, proof, explain.','','reb[ellious]/elious/ellous rel[uctant]/uctent/ucktant resent[ful]/full/fal triumph[ant]/ent/unt anx[ious]/ous/cious curi[ously]/usly/ousley furi[ously]/usly/ousley myst[eriously]/ereously/eriusly','magnifying-glass-tilted-left',read6,read6,craft),
wk('Prefixes and roots','Break the word up to find its meaning.','','anti[septic]/ceptic/septik auto[biography]/biografy/bigraphy circum[ference]/ferance/frence inter[national]/nasional/nationel sub[marine]/marrine/mareen trans[parent]/parant/perent un[necessary]/ecessary/necesary ir[responsible]/esponsible/responsable','globe-with-meridians',root,fix,hyph),
wk('Homophones you must know','affect or effect? passed or past?','','aff[ect]/ekt/eckt eff[ect]/ekt/eckt adv[ise]/ize/yse prac[tise]/tize/tyse li[cense]/sense/csense proph[esy]/esey/ecey prin[ciple]/sipal/cippel comp[lement]/lemment/lemant','thinking-face',hom,hom,syn),
wk('Link it all together','It, this, those, later, in spite of that.','','never[theless]/thless/thelese further[more]/moor/mor more[over]/ova/ovar alt[ernatively]/ernativly/ernitively conseq[uently]/uentley/wently ultim[ately]/atly/ateley prev[iously]/iousley/eously eventu[ally]/aly/elly','link',link,craft,clause6),
wk('Newspaper reports','The five Ws, a quote and a headline.','','journ[alist]/ilist/erlist head[line]/lign/lyne col[umn]/um/unm int[erview]/avue/erveiw pub[lication]/lacation/licasion ed[itor]/iter/ittor lib[el]/le/al witn[ess]/is/iss','newspaper',news,news,passive),
wk('Balanced arguments','For, against, and what you think.','','cont[roversial]/raversial/roversal ben[eficial]/ificial/eficiel det[rimental]/remental/rimentel infl[uence]/uance/uense signif[icant]/icent/ecant sub[stantial]/stancial/stantiel infl[uential]/uencial/uentiel cred[ible]/able/ibel','balance-scale',news,link,modal),
wk('Poems that last','Rhythm, image and sound.','','allit[eration]/aration/erasion pers[onification]/onafication/onificasion sim[ile]/iley/illie stan[za]/zer/sa son[net]/et/nit onomat[opoeia]/opeia/apoeia rep[etition]/atition/itition im[agery]/igery/agary','feather',poems,poems,lit),
wk('Shakespeare: Macbeth','Something wicked this way comes.','','tr[eason]/eeson/easen ambi[tion]/sion/cion dag[ger]/er/gar proph[ecies]/acies/ecys cauld[ron]/ren/run gh[ost]/oast/orst sl[aughter]/orter/aughtar cons[pire]/pyre/piar','crown',shake,shake,craft),
wk('Grammar: check it all','Read the question twice.','','cons[cious]/ious/cous exis[tence]/tance/tense twel[fth]/vth/fh guar[antee]/entee/antie har[ass]/rass/as hind[rance]/rince/rence lei[sure]/zure/shure nui[sance]/sence/sanse','stopwatch',mixG,mixG),
back(6,'Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
wk('Ready for the tests: spelling','Picture the word, then write it.','','acc[ommodate]/omodate/ommadate comm[ittee]/itee/ity emb[arrass]/arass/arras rec[ommend]/omend/comend opp[ortunity]/ertunity/ortunaty poss[ess]/ez/iss prof[essor]/esser/fessor succ[eed]/ead/ede','pencil',mixG,syn),
wk('Ready for the tests: reading','Look back at the text each time.','','prej[udice]/udise/idice priv[ilege]/iledge/elege pron[unciation]/ounciation/uncation rest[aurant]/araunt/erant rhy[thm]/them/thym sec[retary]/ratary/retery sin[cerely]/cerly/cerley vic[ious]/ous/eous','open-book',read6,mixR),
wk('Ready for the tests: punctuation','Every mark has a job.','','apos[trophe]/trophy/trofe semi[colon]/collon/coalon quot[ation]/asion/ashion exclam[ation]/asion/ashion inv[erted]/urted/ertid paren[thesis]/thisis/thesus ques[tion]/chun/tian ellip[sis]/sus/siss','speech-balloon',semi,paren,quote),
wk('Characters you can believe','Show it in what they do.','','arr[ogant]/ogent/agant opt[imistic]/amistic/imistick pes[simistic]/imistic/samistic conf[ident]/idunt/edent ecc[entric]/entrick/intric stub[born]/bourn/bern symp[athetic]/athetick/ithetic vuln[erable]/arable/erible','performing-arts',craft,craft,syn),
wk('Setting and mood','Pick details that make us feel.','','des[olate]/olit/alate tr[anquil]/anquill/ankwil om[inous]/inus/enous atm[osphere]/osphear/asphere shad[owy]/ouy/owey glo[omy]/omey/umy ab[andoned]/andonned/andened mag[nificent]/nificant/nifisent','derelict-house',craft,lit,read6),
wk('Leaflets, letters and speeches','Match your words to your reader.','','recom[mendation]/endation/mendasion sinc[erity]/arity/erety resp[ectfully]/ectfuly/ectfuley enc[ourage]/urage/ourege app[eal]/eel/eil pet[ition]/ishon/ittion camp[aign]/ain/aigne sol[ution]/usion/ushon','megaphone',news,speak,act),
wk('Biographies and diaries','A real life, told with care.','','achie[vement]/vment/vemant det[ermination]/ermanation/urmination leg[acy]/asy/ecy pi[oneer]/onear/aneer in[spiration]/speration/spirasion resil[ience]/iance/iense insp[ired]/ierd/yred rep[utation]/atation/utasion','memo',news,tense,read6),
wk('Science words','Many come from Greek and Latin.','','evol[ution]/usion/ushon class[ification]/afication/ificasion verteb[rate]/rait/ret micro[organism]/organizm/orgenism circ[ulation]/alation/ulasion ref[lection]/lecsion/lektion inher[itance]/itence/atance adap[tation]/tasion/tition','test-tube',root,link,passive),
wk('Debate it','Listen first. Then answer.','','arg[ument]/uement/ewment persua[sive]/cive/sieve rhet[orical]/oricle/erical opp[onent]/onant/anent conv[incing]/insing/enceing log[ical]/icle/ickal ev[idence]/idance/edence stat[istics]/istiks/estics','speech-balloon',speak,news,link),
wk('Fantasy and other worlds','Make rules for your world and keep to them.','','imag[inary]/inery/enary fant[astical]/asticle/astikal al[ien]/ian/ein dim[ension]/ention/enshion inv[isible]/isable/ibisible ench[anted]/arnted/antid gal[axy]/axie/exy dys[topia]/tropia/topea','milky-way',craft,poems,read6),
wk('Tricky words for Year 7','You will meet these at your new school.','','tim[etable]/etabel/atable def[initely]/inately/initly bus[iness]/nis/iniss alg[ebra]/abra/ibra geog[raphy]/raffy/erphy hum[anities]/annities/enities lab[oratory]/ratory/oratry equ[ation]/asion/ashon','backpack',mixG,speak,hom),
wk('A letter to my new teacher','Say who you are and what you hope for.','','int[roduce]/roduse/erduce hob[bies]/ys/bys intr[oduction]/aduction/oducsion stre[ngths]/nths/ngthes excit[ement]/ment/emant frie[ndship]/ndchip/nship memo[ries]/rys/reis gra[duate]/juate/dueate','envelope',act,mixR,kinds6),
back(6,'The whole year look back',1,38,'trophy','This is everything you learned in Year 6. Well done for getting here!')
];
}
