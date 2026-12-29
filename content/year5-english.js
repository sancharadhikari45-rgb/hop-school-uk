/* YEAR 5 ENGLISH (ages 9 to 10), A WHOLE SCHOOL YEAR. 39 weeks, five lessons in every week.
   Each week has 8 spelling words and a grammar or reading focus. The word format is explained in course-english.js.
   Never move a week: saved progress uses its number. */
{
const {R,pick}=KIT, {wk,c,rows,back}=KIT.E;
const bankOf=s=>{const L=rows(s);return()=>{const [q,a,x,y,h]=pick(L);return c(q,a,[x,y],h)}};
/* ---- grammar ---- */
const rel=bankOf(`
The boy ___ won the race is my cousin.|who|which|whose|Use who for people.
The bike ___ I ride is red.|that|who|whose|Use that or which for things.
The girl ___ dog ran away was sad.|whose|who|which|The dog belongs to her, so use whose.
That is the park ___ we met.|where|who|whose|Use where for a place.
I remember the day ___ it snowed.|when|where|who|Use when for a time.
The cake, ___ was huge, fell over.|which|who|whose|Use which for a thing.
Mr Khan, ___ teaches us, plays the drums.|who|which|whose|Use who for people.
The man, who was late, ran. Which part is the relative clause?|who was late|The man|ran|It starts with who and adds to the man.
The book that I lost is here. Which part is the relative clause?|that I lost|is here|The book|It starts with that and tells you which book.
What does a relative clause do?|Adds to a noun|Ends a sentence|Asks a question|It starts with who, which, that, whose, where or when.
Which one has a relative clause?|The cat, which was black, hissed.|The black cat hissed.|The cat hissed and ran.|Which was black adds to the cat.
Which one has a relative clause?|My aunt, who lives in York, is a vet.|My aunt is a vet in York.|My aunt lives in York and is a vet.|Who lives in York adds to my aunt.
Join them: I have a friend. She can juggle.|I have a friend who can juggle.|I have a friend which can juggle.|I have a friend whose can juggle.|Use who for a person.
Join them: This is the house. I was born here.|This is the house where I was born.|This is the house who I was born.|This is the house when I was born.|Use where for a place.
The film I saw was sad. Which word has been left out?|that|who|whose|You can leave out that: the film that I saw.
Which one is wrong?|The dog who’s tail wags|The dog whose tail wags|The dog that wags its tail|Who’s means who is. Whose shows it belongs.`);
const modal=bankOf(`
Which word is a modal verb? You must go.|must|go|You|It comes before the main verb.
Which word is a modal verb? It might rain.|might|rain|It|It tells you how likely rain is.
Which word is a modal verb? We should help.|should|help|We|It says it is a good idea.
Which one is most certain?|It will rain.|It might rain.|It could rain.|Will leaves no doubt.
Which one is least certain?|She may come.|She will come.|She must come.|May means we are not sure.
Which one gives an order?|You must stop.|You could stop.|You might stop.|Must tells you to do it.
Which one gives advice?|You should rest.|You will rest.|You can rest.|Should says it is a good idea.
Which one asks if you are allowed?|May I go?|Will I go?|Did I go?|May asks for permission.
Which one says you are able to?|I can swim.|I must swim.|I might swim.|Can means able to.
I have lost my key. It ___ be at school.|might|must not|will|You are not sure.
You ___ touch the hot pan!|must not|might|could|It is a strong warning.
What comes after a modal verb?|The plain verb: I can sing|The verb with s: I can sings|The verb with to: I can to sing|No s, no ing, no to.
Which list has only modal verbs?|can, may, should|run, may, sit|can, eat, will|They all come before a main verb.`);
const perhaps=bankOf(`
Which adverb shows you are sure?|definitely|perhaps|maybe|Definitely means there is no doubt.
Which adverb shows you are not sure?|possibly|certainly|surely|Possibly means it could be true.
Which one is most likely?|It will certainly work.|Perhaps it will work.|It will possibly work.|Certainly means you are sure.
___ we will win, but the other team is good.|Perhaps|Certainly|Definitely|The but shows some doubt.
The door is locked, so they are ___ out.|probably|never|hardly|A locked door is a good clue.
What does probably mean?|It is likely|It is not possible|It is quick|You are nearly sure.
Which adverb means the same as maybe?|perhaps|clearly|always|Both show doubt.
Which adverb fits? It is ___ the best cake ever!|surely|maybe not|hardly|The speaker feels sure.`);
const paren=bankOf(`
Which one is right?|My dog (a poodle) barks a lot.|My dog (a poodle barks a lot.|My dog a poodle) barks a lot.|Brackets always come in twos.
Which one is right?|Ben, my best friend, is ill.|Ben, my best friend is, ill.|Ben my best friend, is ill.|Put a comma on both sides of the extra words.
Which one is right?|The hall – cold and dark – was empty.|The hall – cold and dark was empty.|The hall cold – and dark – was empty.|Put a dash on both sides.
What is parenthesis?|Extra words you could take out|A kind of verb|The end of a story|The sentence still makes sense without them.
Which marks can go round extra words?|Commas, dashes or brackets|Full stops|Question marks|They come in pairs.
Ella (aged ten) won. What is the extra part?|aged ten|Ella|won|Ella won still makes sense.
Mr Shah, our teacher, sang. What is the extra part?|our teacher|Mr Shah|sang|Mr Shah sang still makes sense.
Mount Everest (8,849 m) is the highest. What do the brackets add?|A fact|A joke|A question|It tells you how high it is.
Which one has extra words in dashes?|The cake – my favourite – was gone.|The cake was my favourite.|The well-known cake was gone.|A dash is longer than a hyphen.
Take out the extra words: The fox, thin and hungry, hid.|The fox hid.|Thin and hungry hid.|The fox, thin.|The main sentence is left.`);
const clear=bankOf(`
Which one says that Gran will not be eaten?|Let’s eat, Gran.|Let’s eat Gran.|Let’s, eat Gran.|A comma shows you are speaking to Gran.
Which one means Tom is being told?|Stop hitting, Tom.|Stop hitting Tom.|Stop, hitting Tom.|A comma comes before the name.
Which one is about three pets?|I love my dog, Sam and Kit.|I love my dog Sam and Kit.|I love, my dog Sam and Kit.|Now it is a list: my dog, Sam and Kit.
Where does the comma go?|After we ate, the dog slept.|After we ate the dog, slept.|After, we ate the dog slept.|We did not eat the dog!
Where does the comma go?|When it is hot, bread goes stale.|When it is hot bread, goes stale.|When it, is hot bread goes stale.|Pause after hot.
Where does the comma go?|If you can, come at six.|If you, can come at six.|If you can come, at six.|The comma ends the first part.
Which one is right?|Although I was tired, I ran.|Although, I was tired I ran.|Although I was tired I, ran.|The comma goes after the first clause.
Which one is right?|I ran, although I was tired and cold.|I, ran although I was tired and cold.|I ran although, I was tired and cold.|Never split I from ran.
Why do we use commas?|To make the meaning clear|To end a sentence|To show who owns it|They tell you where the parts are.`);
const link=bankOf(`
Which word adds more?|Furthermore|However|Instead|It means and another thing.
Which word shows the opposite is coming?|However|Moreover|Therefore|It means but.
Which word shows a result?|Therefore|Meanwhile|Nearby|It means so.
Which phrase shows time passing?|Two days later|In the corner|For example|It tells you when.
Which phrase shows a new place?|Across the valley|Moments later|As a result|It tells you where.
Which phrase gives an example?|For instance|In contrast|At last|It means for example.
It was raining. ___, we went out.|Nevertheless|Therefore|Firstly|It means in spite of that.
I forgot my coat. ___, I got wet.|As a result|However|In contrast|Getting wet was the result.
Dogs are loud. ___, cats are quiet.|In contrast|As a result|Finally|It shows a difference.
Which word starts the last step?|Finally|Firstly|Next|It means at the end.
Which words order a list of points?|Firstly, secondly, finally|Because, so, but|Here, there, near|They tell you which point comes when.
How do you link two paragraphs?|Pick up an idea from the one before|Use the same first word|Leave out full stops|Then the reader can follow you.`);
const tense=bankOf(`
Which one is past perfect?|She had eaten.|She has eaten.|She ate.|Had and a past form.
Which one is present perfect?|I have finished.|I had finished.|I finish.|Has or have and a past form.
Which one is past progressive?|They were singing.|They sang.|They had sung.|Was or were and -ing.
When I got there, the bus ___.|had left|has left|leaves|The bus went first, so use had.
She was sad because she ___ her cat.|had lost|has lost|loses|She lost it before she was sad.
I ___ here since May.|have lived|had lived|am living|It started then and is still true.
Which happened first? The film had started when we sat down.|The film started|We sat down|Both at once|Had started shows it came first.
Which one keeps the same tense?|He ran in and shut the door.|He ran in and shuts the door.|He runs in and shut the door.|Ran and shut are both past.
While I ___, the phone rang.|was reading|had read|have read|It was still going on when it rang.
Which one is in the future?|We are going to win.|We won.|We have won.|Going to tells you what comes next.`);
const hyph=bankOf(`
Which one is a shark that eats people?|a man-eating shark|a man eating shark|a man, eating shark|The hyphen joins man and eating.
Which one is right?|a well-known author|a well known-author|a wellknown author|The hyphen joins the two words that work together.
Which one is right?|a ten-year-old boy|a ten year-old boy|a tenyear old boy|All three words work as one.
Why is there a hyphen in re-enter?|It splits up two e’s|It means not|It is a name|It makes it easier to read.
Which one means to cover again?|re-cover|recover|cover|Recover means get better.
What does a hyphen do?|Joins words|Ends a sentence|Shows a pause|A dash is longer and shows a pause.
Which one is right?|twenty-seven|twenty seven-|twentyseven|Numbers from 21 to 99 have a hyphen.
Which one is right?|a bad-tempered goose|a bad tempered-goose|a badtempered goose|Bad and tempered describe the goose together.
Why is there a hyphen in co-operate?|It splits up two o’s|It means alone|It is a number|It helps you say co, then operate.`);
const fix=bankOf(`
Add a start to correct so that it means wrong.|incorrect|miscorrect|decorrect|In- means not.
Which start means wrongly? ___understand|mis|dis|over|Misunderstand means understand wrongly.
Which start means too much? ___cook|over|mis|de|Overcook means cook too long.
Which start means take away? ___frost|de|re|over|Defrost means take away the frost.
Which start means again? ___write|re|dis|de|Rewrite means write again.
Which start makes the opposite? ___appear|dis|mis|over|Disappear means go out of sight.
Which ending turns simple into a verb?|simplify|simpleness|simply|-ify makes a verb.
Which ending turns apology into a verb?|apologise|apologetic|apologies|-ise makes a verb.
Which ending turns active into a verb?|activate|activity|actively|-ate makes a verb.
What does misbehave mean?|Behave badly|Behave again|Behave well|Mis- means wrongly.
What does deactivate mean?|Turn off|Turn on|Turn round|De- undoes it.
What does overjoyed mean?|Full of joy|Not happy|Tired|Over- means very much here.
Which word is a verb?|classify|classic|class|To classify is to put into groups.
Which word is a verb?|terrify|terrible|terror|To terrify is to scare a lot.`);
const act=bankOf(`
Which one is formal?|I am writing to thank you.|Hiya, cheers for that!|Ta very much, mate.|You would use it in a letter to a stranger.
Which one is chatty?|See you later!|Yours faithfully|I look forward to your reply.|You would say it to a friend.
Which word is more formal than ask?|request|beg|poke|I request a refund.
Which word is more formal than get?|obtain|grab|nab|You obtain a passport.
Which word is more formal than kids?|children|kiddies|mates|Use children in a report.
You write to Dear Sir or Madam. How do you end?|Yours faithfully|Love from|See ya|Use Yours sincerely if you know the name.
Which one has no short form?|I do not agree.|I don’t agree.|I can’t agree.|Formal writing avoids don’t and can’t.
Where would you use slang?|In a text to a friend|In a letter to the mayor|In a science report|Think about your reader.
Which one is an opinion?|Dogs are the best pets.|Dogs have four legs.|A puppy is a young dog.|You cannot prove it.
Which one is a fact?|The Thames flows through London.|London is too busy.|The Thames is lovely.|You can check it.
Which question wants you to agree?|Surely we all want clean air?|What time is it?|Who is that?|It is called a rhetorical question.`);
/* ---- reading and words ---- */
const T=[['Nadia folded the letter, put it back in the drawer and locked it. “Nothing,” she said, a little too quickly.',['What is Nadia doing?','Hiding something','Writing a letter','Looking for a key','She locks it away and answers too quickly.'],['What does too quickly tell you?','She may not be telling the truth','She is in a race','She talks fast every day','The writer drops a hint.']],
['The house had not been lived in for years. Ivy gripped the walls, and one shutter tapped, tapped, tapped.',['What mood does the writer build?','Creepy','Cheerful','Funny','An empty house, ivy and a tapping sound.'],['Why does the writer say tapped three times?','So you hear it go on and on','It is a mistake','To fill the page','Repeating makes you hear it.']],
['Grandad wound the clock every night at nine. Tonight the key stayed on its hook.',['What does this hint at?','Something has changed for Grandad','The clock is new','It is eight o’clock','He always did it, and tonight he did not.'],['What is the hook for?','Holding the key','Catching fish','A coat','The key stayed on its hook.']],
['The octopus has three hearts and blue blood. If it is in danger, it squirts ink and slips away.',['Why does it squirt ink?','To hide as it escapes','To write','To catch food','It does it when it is in danger.'],['Which is a fact from the text?','It has three hearts','It is the best sea animal','It is very friendly','You can check a fact.']],
['Zak stared at the goal. The crowd had gone quiet. Only one kick stood between his team and the cup.',['How does the writer make it tense?','With the quiet crowd and one last kick','With a joke','With a long list','Everything waits for one moment.'],['What will happen next, most likely?','Zak will take the kick','Zak will eat','The cup will melt','One kick is left.']],
['The city never slept. It hummed, it flashed, it swallowed people whole.',['What is the city compared to?','A living thing','A toy','A song','It hums and swallows.'],['What does swallowed people whole mean?','It was easy to get lost in the crowds','It ate them','It was small','This is not meant word for word.']],
['Some people say zoos save rare animals. Others argue that no cage is ever big enough.',['What does this text do?','Gives both sides','Tells a story','Gives a recipe','Some say one thing and others another.'],['What does rare mean?','Few are left','Very big','Not cooked','Zoos try to save them.']],
['Eve’s smile did not reach her eyes. “What a lovely present,” she said, and slid the socks back into the bag.',['What does Eve really think?','She does not like the present','She loves the socks','She is asleep','Her smile is not real.'],['What was the present?','Socks','A bag','A book','She slid the socks back.']],
['In 1912 the Titanic hit an iceberg and sank. There were lifeboats for only about half the people on board.',['Why did so many people die?','There were too few lifeboats','It was a warm night','Nobody could row','There was room for only half.'],['What kind of text is this?','Non-fiction','A poem','A myth','It gives dates and facts.']],
['The wolf lowered its head. “I only want to talk,” it said, licking its teeth.',['Should you trust the wolf?','No, it is licking its teeth','Yes, it is polite','Yes, it is small','What it does does not match what it says.'],['What kind of story is this?','A tale with talking animals','A news report','A set of rules','Real wolves cannot talk.']],
['Rain hammered on the tin roof. Kofi counted the drips falling into the bucket and wished for morning.',['Which word shows the rain was hard?','hammered','counted','wished','A hammer hits hard.'],['What is wrong with the roof?','It leaks','It is new','It is on fire','Drips fall into a bucket.']]];
const read=()=>{const [t,...q]=pick(T),[a,b,x,y,h]=pick(q);return c(`${t} ${a}`,b,[x,y],h)};
const lit=bankOf(`
The moon was a silver coin. What is this?|A metaphor|A simile|A fact|It says one thing is another.
The moon was like a silver coin. What is this?|A simile|A metaphor|A verb|It uses like.
The trees waved their arms. What is this?|Personification|A simile|A list|Trees do what a person does.
I have told you a million times! What is this?|Hyperbole|A simile|A fact|It is far more than the truth.
Sizzle, plop and crackle are all...|onomatopoeia|metaphors|rhymes|The word sounds like the noise.
Peter Piper picked a peck. What is this?|Alliteration|A simile|A question|Many words start with p.
What is a stanza?|A verse in a poem|A stage|The last word|It is a group of lines.
What is a narrator?|The one who tells the story|The villain|The title|It can be a person in the story or not.
Which one is first person?|I crept inside.|She crept inside.|They crept inside.|I or we means the teller is in the story.
Which one is third person?|He crept inside.|I crept inside.|We crept inside.|He, she and they are third person.
What is a flashback?|A jump back in time|A bright light|The ending|It shows something that happened before.
What is a cliffhanger?|An ending that makes you want more|A climber|A happy ending|You need the next chapter.
What do stage directions tell an actor?|What to do and how|What to pay|Where to sit|They are often in brackets.
What do we call one part of a play?|A scene|A verse|A chapter|Several scenes make an act.
What is a rhyming couplet?|Two lines that rhyme|Two poems|Four verses|A couple is two.
Who wrote Macbeth and A Midsummer Night’s Dream?|William Shakespeare|Roald Dahl|Charles Dickens|He lived over 400 years ago.`);
const mean=bankOf(`
What does hostile mean?|Unfriendly|Hot|Polite|A hostile crowd boos.
What does abundant mean?|More than enough|Hardly any|Broken|There is plenty.
What does fragile mean?|Easy to break|Very strong|Smelly|Handle it with care.
What does conceal mean?|Hide|Show|Cook|You conceal a secret.
What does frequent mean?|Happening often|Happening once|Sweet smelling|It happens many times.
What does hesitate mean?|Wait before you act|Run at once|Hate|You are not sure.
What does colossal mean?|Huge|Tiny|Cold|Think of a giant statue.
What does eager mean?|Keen|Bored|Late|You cannot wait.
What does weary mean?|Tired|Clothed|Worried|You need a rest.
What does obstinate mean?|Stubborn|Helpful|Clean|You will not change your mind.
What does bewildered mean?|Very confused|Very cold|Wild|You do not know what is going on.
What does swift mean?|Fast|Heavy|Sweet|A swift is also a fast bird.
Which word is weaker than furious?|annoyed|enraged|livid|Annoyed is only a bit angry.
Which word is stronger than cold?|freezing|cool|chilly|Freezing is very cold.
Which word means the opposite of expand?|shrink|grow|swell|To expand is to get bigger.
Which word means the opposite of victory?|defeat|win|prize|One side wins and the other loses.
Which word means the opposite of generous?|selfish|kind|giving|A selfish person will not share.
Which word is closest to brave?|courageous|cowardly|clever|They share the idea of courage.`);
const root=bankOf(`
What does bio mean? biology, biography|Life|Water|Two|A biography is the story of a life.
What does graph mean? autograph, photograph|Write or draw|Far|Light|An autograph is your own writing.
What does scope mean? telescope, microscope|Look|Small|Hear|You look through them.
What does port mean? transport, export|Carry|Ship|Door|To export is to carry out of a country.
What does dict mean? dictate, dictionary|Say|Book|Rule|To dictate is to say words aloud.
What does spect mean? inspect, spectator|Look|Glass|Break|A spectator looks on.
What does rupt mean? erupt, interrupt|Break|Fire|Loud|To interrupt is to break in.
What does trans mean? transport, transfer|Across|Train|Under|To transfer is to move across.
What does geo mean? geography, geology|Earth|Shape|Old|Geology is the study of rocks.
What does micro mean? microscope, microbe|Tiny|Big|Sound|A microbe is a tiny living thing.
What does tri mean? triangle, tripod|Three|Two|Try|A tripod has three legs.
What does audi mean? audience, audio|Hear|See|Car|An audience hears a show.
What does aero mean? aeroplane, aerobics|Air|Earth|Arrow|An aeroplane flies through the air.
What does chron mean? chronological, synchronise|Time|Metal|Sick|Chronological means in order of time.`);
const hom=bankOf(`
We walked down the ___ of the church.|aisle|isle|I’ll|An isle is a small island.
You must not talk ___ in the library.|aloud|allowed|a loud|Allowed means you may.
Are we ___ to go in?|allowed|aloud|a loud|Allowed means you may.
The priest stood at the ___.|altar|alter|alta|Alter means change.
Do not ___ the plan.|alter|altar|alto|Alter means change.
I eat ___ for breakfast.|cereal|serial|surreal|A serial is a story in parts.
Please draw ___ round the picture.|lines|lions|liens|Read the whole sentence.
She gave me good ___.|advice|advise|adverse|Advice is the noun. It has ice in it.
I ___ you to wait.|advise|advice|adverse|Advise is the verb.
You need lots of ___ to play well.|practice|practise|practical|Practice is the noun. Ice is a noun too.
I ___ the piano every day.|practise|practice|practical|Practise is the verb.
You need a driving ___.|licence|license|lichen|Licence is the noun.
The ship hit a ___ at the harbour wall.|buoy|boy|bouy|A buoy floats and marks the way.
He ___ the ball over the wall.|threw|through|though|Threw is the past of throw.
The ___ of the wedding was blushing.|bride|bridal|bridle|Bridal means to do with a wedding.
Put the ___ on the horse’s head.|bridle|bridal|bride|It holds the reins.
The army marched ___ the castle.|past|passed|pasted|Passed is a verb: she passed me.
She ___ me the salt.|passed|past|pasta|Passed is the verb.
The desert is hot, but the ___ was cold.|dessert|desert|deserts|Dessert has two s’s: you want seconds.
We will ___ the hill at noon.|descend|decent|descent|Descend is the verb: go down.
I could only ___ who it was.|guess|guest|gust|A guest is a visitor.
We had a ___ to stay.|guest|guessed|gust|Guessed is the past of guess.
I ___ the answer.|guessed|guest|gust|It is the past of guess.
The ___ of the river was slow.|current|currant|courant|A currant is dried fruit.
A bun with a ___ in it.|currant|current|courant|It is a small dried grape.
Father and son were ___ in business.|partners|parterres|patterns|Read the whole sentence.
The head teacher is the ___.|principal|principle|principally|A principle is a rule you live by.
The ___ of water in the bath was low.|level|leaven|leveller|Read the whole sentence.
A bottle of milk on the ___ goes sour.|sill|still|cell|Read the whole sentence.
The walls stand on wheels, so it is ___.|stationary|stationery|station|Stationery is paper: e for envelope.
I bought pens at the ___ shop.|stationery|stationary|station|E for envelope.`);
const dictn=bankOf(`
Which word comes first in a dictionary?|conscience|conscious|consider|The fifth letter is c, c, i. Then look at e and o.
Which word comes last in a dictionary?|programme|profession|privilege|The third letters are o, o, i. Then g comes after f.
Which word comes first in a dictionary?|secretary|shoulder|signature|Look at the second letter: e, h, i.
Where can you find a stronger word for said?|In a thesaurus|In an atlas|In the index|It lists words with a similar meaning.
In a dictionary, what does adj. stand for?|adjective|adjust|adverb|Adv. stands for adverb.
What does a glossary do?|Explains hard words in a book|Lists the pages|Shows maps|It is often at the back.
You want to know where to find rivers in a book. Where do you look?|The index|The cover|The glossary|It lists topics from A to Z.
What is skimming?|Reading fast to get the main idea|Reading each word|Skipping the end|Look at headings and first lines.
What is scanning?|Looking for one word or fact|Reading aloud|Drawing|Your eyes hunt for a date or a name.
How do you sum up a text?|Give the main points in a few words|Copy it all|Write a new ending|Leave out small details.`);
const quote=bankOf(`
Which one is right?|“If you wait,” said Ali, “I will help.”|“If you wait,” said Ali. “I will help.”|“If you wait” said Ali, “I will help.”|The speech is one sentence, so use commas each side.
Which one is right?|“Stop!” yelled Meg. “It’s hot!”|“Stop!” yelled Meg, “it’s hot!”|“Stop!” Yelled Meg. “It’s hot!”|Two sentences are spoken, so put a full stop after Meg.
Change to reported speech: “I am cold,” said Jo.|Jo said that she was cold.|Jo said that “I am cold”.|Jo said I am cold.|No speech marks, and am turns into was.
Change to reported speech: “We won!” said the boys.|The boys said that they had won.|The boys said we won.|The boys said that “we won”.|We turns into they, and won into had won.
Which one is direct speech?|“Hurry up,” said Dad.|Dad told us to hurry up.|Dad said that we were late.|It gives the exact words.
Which one is reported speech?|Mia said that it was late.|“It is late,” said Mia.|Mia said, “It is late.”|There are no speech marks.
How do you show who is speaking without said?|Add what they do: Max grinned. “I know.”|Leave out the speech marks|Use a new page|The action tells you who it is.`);

/* Year 6 uses these too */
KIT.E5={bankOf,rel,modal,perhaps,paren,clear,link,tense,mean,dictn,fix,read,lit,hyph,hom,root,act,quote};
COURSE[5].english=[
/* ---- autumn term ---- */
wk('Words ending in -cious and -tious','If the root word ends in ce, use -cious: space, spacious.','','vi[cious]/tious/shus pre[cious]/tious/shus con[scious]/tious/shious deli[cious]/tious/shus mali[cious]/tious/shus ambi[tious]/cious/shus infec[tious]/cious/shus nutri[tious]/cious/shus','birthday-cake',mean,tense),
wk('Words ending in -cial and -tial','After a vowel use -cial. After a consonant use -tial.','','offi[cial]/tial/shal spe[cial]/tial/shal artifi[cial]/tial/shal so[cial]/tial/shal par[tial]/cial/shal confiden[tial]/cial/shal essen[tial]/cial/shal ini[tial]/cial/shal','robot',mean,tense),
wk('Words ending in -ant, -ance and -ancy','Use -ant if there is a word in -ation: observation, observant.','','observ[ant]/ent/unt observ[ance]/ence/unce expect[ant]/ent/unt hesit[ant]/ent/unt hesit[ancy]/ency/ansy toler[ant]/ent/unt toler[ance]/ence/ense subst[ance]/ence/anse','detective',rel,mean),
wk('Words ending in -ent, -ence and -ency','Use -ent after soft c, soft g and qu.','','innoc[ent]/ant/unt innoc[ence]/ance/ense dec[ent]/int/unt dec[ency]/ancy/ensy frequ[ent]/ant/unt frequ[ency]/ancy/ensy confid[ence]/ance/ense obedi[ent]/ant/unt','person-raising-hand',rel,dictn),
wk('Relative clauses','who for people, which for things, whose for belonging.','','a[cco]mmodate/co/kko ac[compan]y/cumpan/compen acc[ording]/oarding/ordding a[chie]ve/chei/tchie a[ggre]ssive/gre/ggra am[ateur]/ature/eteur anc[ient]/eint/iant app[arent]/arant/erent','dog-face',rel,rel,mean),
wk('Words ending in -able and -ible','-able is more common, and often follows a whole word: enjoy, enjoyable.','','ador[able]/ible/abel enjoy[able]/ible/abel reason[able]/ible/abel change[able]/ible/abel poss[ible]/able/ibel horr[ible]/able/ibel vis[ible]/able/ibel incred[ible]/able/ibel','sparkles',fix,read),
wk('Words ending in -ably and -ibly','Change the e at the end to y.','','ador[ably]/ibly/abely consider[ably]/ibly/abley comfort[ably]/ibly/abely reli[ably]/ibly/abley poss[ibly]/ably/ibley horr[ibly]/ably/ibley vis[ibly]/ably/ibley sens[ibly]/ably/ibley','thumbs-up',perhaps,read),
wk('Modal verbs','can, could, may, might, must, shall, should, will, would.','','a[ppre]ciate/pre/ppra att[ached]/atched/ashed av[ailable]/alible/ailible av[erage]/arage/rage awk[ward]/word/wood barg[ain]/an/in bru[ise]/ize/ies cat[egory]/agory/igory','raised-hand',modal,modal,perhaps),
wk('How sure are you?','Adverbs such as perhaps and surely show how likely it is.','','cem[etery]/etary/atery comm[ittee]/itee/ity comm[unicate]/unecate/inicate comm[unity]/unety/ewnity comp[etition]/atition/itition consc[ience]/iance/ense contr[oversy]/aversy/ersy conv[enience]/iniance/eniance','thinking-face',perhaps,modal,read),
wk('Adding endings to words with -fer','Double the r if you still say fer strongly: refer, referring.','','ref[erring]/ering/uring ref[erred]/ered/ured pref[erred]/ered/ured transf[erred]/ered/ured transf[erring]/ering/uring ref[erence]/errence/arence pref[erence]/errence/arence diff[ered]/erred/ured','envelope',fix,tense),
wk('Words with ei after c','i before e, except after c, when it says ee.','cei cie see','de[cei]ve con[cei]ve re[cei]ve per[cei]ve [cei]ling re[cei]pt de[cei]t con[cei]ted','receipt',clear,mean),
wk('Commas that make the meaning clear','Read it aloud. Where do the parts split?','','c[orr]espond/or/our crit[icise]/isise/icese cur[iosity]/iousity/iossity def[inite]/inate/anite desp[erate]/arate/rate det[ermined]/irmined/ermind dev[elop]/ellop/alop dict[ionary]/ionery/ianary','books',clear,clear,lit),
wk('Hyphens','A hyphen joins words so that they work as one.','- ’ ,','co[-]operate co[-]ordinate re[-]enter co[-]own re[-]elect re[-]examine co[-]author re[-]educate','link',hyph,hyph,hom),
back(5,'Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
wk('The ough words','The same four letters can say uff, off, oh, or, oo and ow.','','th[ough]t/orgh/augh b[ough]t/orgh/augh br[ough]t/orgh/augh thr[ough]/uogh/ugh alth[ough]/ogh/uogh pl[ough]/ogh/uogh thor[ough]/ogh/uogh en[ough]/ugh/uogh','bread',hom,read),
wk('Silent letters','You write them but do not say them.','','dou[bt]/t/ut ex[haust]/ausst/orst thi[stle]/ssel/sall whi[stle]/ssel/sall s[ol]emn/oll/ul s[ubtle]/uttle/utle is[land]/slend/lande [psy]chology/sy/pcy','locked',hom,root),
wk('Brackets, dashes and commas','Extra words need a mark on both sides.','','dis[astrous]/asterous/astrus emb[arrass]/arass/arras env[ironment]/iroment/irnment equ[ipped]/iped/ipt equ[ipment]/iptment/ippment esp[ecially]/ecialy/eshally exa[ggerate]/gerate/ggarate exc[ellent]/elent/ellant','speech-balloon',paren,paren,rel),
wk('Homophones 1','Say the same, spelt a different way.','','adv[ice]/ize/iece dev[ice]/iss/ize pract[ice]/iss/is lic[ence]/ance/ens proph[ecy]/icy/acy a[isle]/ile/iesle al[oud]/owd/oude [ce]real/se/ci','ring',hom,hom,mean),
wk('Verb prefixes','dis-, de-, mis-, over- and re- change what a verb means.','','[dis]connect/diss/dys [de]code/dee/di [mis]lead/miss/mys [over]heat/ova/ovver [re]place/ree/ri [mis]spell/mi/mys [dis]agree/diss/dys [over]take/ova/ovver','electric-plug',fix,fix,mean),
wk('Making verbs with -ate, -ise and -ify','pollen, pollinate. critic, criticise. solid, solidify.','','poll[inate]/unate/anate medic[ate]/eat/ait real[ise]/yse/ies advert[ise]/yse/ies apolog[ise]/yse/ice class[ify]/efy/ifie not[ify]/efy/ifie pur[ify]/efy/ifie','honeybee',fix,act),
wk('Link your paragraphs','However, therefore, later that day: help your reader along.','','exist[ence]/ance/ense expl[anation]/ination/aination famil[iar]/ier/iur f[orei]gn/orie/ore f[or]ty/our/aur gov[ern]ment/er/en guar[antee]/entee/antey har[ass]/rass/ase','memo',link,link,read),
wk('Tenses: had, has and was','had done comes before another thing in the past.','','h[ind]rance/end/int ident[ity]/ety/itty imm[ediate]/idiate/ediat indiv[idual]/idule/idul interf[ere]/ear/eer int[errupt]/erupt/errup lang[uage]/age/auge lei[sure]/zure/shure','hourglass-done',tense,tense,link),
wk('Pictures in words','Metaphor, simile, personification, hyperbole.','','light[ning]/nin/ining marv[ellous]/ellus/ulous misch[ievous]/evious/ievious musc[le]/el/al nec[essary]/cessary/esary neigh[bour]/ber/bur nuis[ance]/ence/anse occ[upy]/upie/apy','cloud-with-lightning',lit,lit,mean),
wk('Formal and chatty','Who will read it? Pick words that fit.','','occ[ur]/er/urr opp[ortunity]/ertunity/ortunety parl[iament]/ament/iment pers[uade]/waid/uaid phys[ical]/ichal/icle prej[udice]/udise/idice priv[ilege]/iledge/elege prof[ession]/ettion/estion','envelope',act,act,modal),
wk('Direct and reported speech','“I am ill,” said Tom. Tom said that he was ill.','','prog[ramme]/ramm/rame pron[unciation]/ounciation/unsiation qu[eue]/ue/eu rec[ognise]/onise/ognyse recom[mend]/end/mand rel[evant]/event/avent rest[aurant]/arant/erant rh[yme]/ime/iym','speech-balloon',quote,quote,act),
back(5,'Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
wk('Year 5 and 6 words 1','Look, say, cover, write, check.','','rh[ythm]/ythem/ithm sac[rifice]/rafice/rifise sec[retary]/retery/ratary sh[oulder]/older/oulda sig[nature]/niture/nachure sinc[ere]/eer/ear sinc[erely]/erly/early sold[ier]/eir/iar','drum',root,dictn),
wk('Year 5 and 6 words 2','Look, say, cover, write, check.','','stom[ach]/ack/uch suff[icient]/iciant/itient sugg[est]/esst/ist sym[bol]/bul/ble syst[em]/im/um temp[erature]/rature/arature twel[fth]/th/vth var[iety]/iaty/ierty','thermometer',root,tense),
wk('Reading between the lines','What does the writer hint at but not say?','','veg[etable]/table/atable veh[icle]/ical/icel y[acht]/atch/ot aw[ful]/full/fel hon[est]/ist/ast secr[et]/it/at myst[ery]/ary/rey susp[ense]/ence/ance','sailboat',read,read,mean),
wk('Myths, legends and old tales','They were told aloud for hundreds of years.','','mon[ster]/stir/sta lab[yrinth]/irinth/yrith heroi[c]/ck/k imm[ortal]/ortle/otal pr[ophet]/offet/ofet war[rior]/ior/riour cr[eature]/eacher/eeture s[acred]/aicred/acrud','dragon',read,lit,quote),
wk('Homophones 2','Think of the meaning before you write.','','station[ary]/arry/airy dess[ert]/urt/irt compl[iment]/emint/iement desc[ent]/int/unt curr[ant]/unt/aunt prin[cipal]/sipal/cippal st[eal]/eil/iel gu[est]/esst/este','cupcake',hom,hom,rel),
wk('Poems aloud','Pause, pace, volume and feeling.','','vers[es]/iz/ez ball[ad]/ard/id metaph[or]/er/ore rhy[ming]/meing/mming perform[ance]/ence/anse express[ion]/tion/ian whis[per]/pur/par em[otion]/oshun/osion','microphone',lit,read,link),
wk('Words from Greek and Latin','Learn one root and you can read many words.','','bio[graphy]/graphie/grafy tele[scope]/skope/scoap micro[phone]/fone/phoan auto[graph]/graf/graff geo[logy]/ligy/loggy aero[plane]/plain/plaine tri[angle]/angul/angal trans[port]/porte/pourt','telescope',root,root,fix),
wk('Plays and playscripts','Name, colon, words. No speech marks.','','thea[tre]/ta/tur sc[ene]/ean/eene ch[orus]/oris/orous act[or]/er/ar au[dience]/diance/diense trag[edy]/ady/idy com[edy]/ady/idy cost[ume]/oom/umn','performing-arts',lit,act,quote),
wk('Facts, opinions and persuading','Say what you think and back it up.','','arg[ument]/uement/ewment opin[ion]/ian/yon ev[idence]/idance/edence st[atistic]/atistik/ertistic conv[ince]/inse/ins reas[on]/en/un more[over]/ova/ovar certain[ly]/ley/lie','megaphone',act,link,modal),
wk('Writing a report','Headings, facts, and one idea in each paragraph.','','intr[oduction]/aduction/oducshun concl[usion]/ution/ushun sp[ecies]/eceis/eshies habit[at]/att/ut surv[ive]/iv/yve pred[ator]/ater/itor carni[vore]/vor/voor diag[ram]/ramme/ramm','lion',dictn,link,clear),
wk('Stories: hook your reader','Start with a question, a sound or a secret.','','su[ddenly]/denly/ddenley des[pair]/pare/payr cur[ious]/ius/eous fier[ce]/se/s gl[immer]/imer/immur c[autious]/orshus/ausious sil[ence]/ance/ense esc[ape]/aip/appe','door',read,paren,lit),
wk('Edit and improve','Can you cut a word, swap a word or move a word?','','p[unct]uation/unk/unkt gra[mmar]/mar/mmer para[graph]/graf/graff sen[tence]/tance/tense ap[ostrophe]/ostrophy/astrophe b[racket]/rackit/raket com[ma]/mor/mar spel[ling]/ing/ilng','pencil',clear,paren,tense,quote),
back(5,'The whole year look back',1,38,'trophy','This is everything you learned in Year 5. Well done for getting here!')
];
}
