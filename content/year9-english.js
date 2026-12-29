/* YEAR 9 ENGLISH (ages 13 to 14). 39 weeks, five lessons in every week.
   Each week has 8 spelling words. Literature: Animal and human nature, Of Mice and Men, An Inspector Calls, Jekyll and Hyde, Much Ado, Julius Caesar, A Christmas Carol, modern and unseen poems.
   The word format is explained in course-english.js. Never move a week: saved progress uses its number. */
{
const {wk,back}=KIT.E, {bankOf}=KIT.E5, {semi,syn,clause6,passive}=KIT.E6, {essay,sent7,rhet,poet,goth,roots,hist}=KIT.E7, {world,craft8,punct8,vocab8,media,analy}=KIT.E8;
/* ---- books and plays ---- */
const mice=bankOf(`
Who wrote Of Mice and Men?|John Steinbeck|Ernest Hemingway|Mark Twain|He worked on farms himself as a young man.
Where is Of Mice and Men set?|California, in the 1930s|London, in 1912|New York, in 2000|It is near a town called Soledad.
What does soledad mean in Spanish?|Loneliness|Sunshine|Soldier|Nearly everyone in the book is lonely.
Who are the two friends in the story?|George and Lennie|Slim and Carlson|Candy and Crooks|They travel and work together.
What is their dream?|A small farm of their own|To be film stars|To find gold|They want to live off the land.
What does Lennie long to look after?|Rabbits|Horses|Sheep|He loves soft things.
Why do men drift from farm to farm?|It is the Great Depression, and work is scarce|They are on holiday|They are being chased by bears|Millions had no job.
Why does Crooks live alone?|He is Black, and the others shut him out|He likes to sing|He is the boss|Segregation was normal there and then.
What are we never told about Curley’s wife?|Her name|Her dream|Her husband|She is treated like something Curley owns.
What did Curley’s wife dream of?|Being in films|Owning rabbits|Being a nurse|A man once told her she could be.
Why does Candy fear the future?|He is old and has lost a hand|He is too young|He is very rich|He thinks they will throw him out, like his dog.
Where does the title come from?|A poem by Robert Burns|A song by the Beatles|The Bible|The best plans of mice and men often go wrong.
Why does the story end where it began?|To show that nothing has changed|The author ran out of places|By mistake|It is called a circular structure.
What is a novella?|A short novel|A long poem|A new play|Of Mice and Men has only six chapters.`);
const insp=bankOf(`
Who wrote An Inspector Calls?|J. B. Priestley|Shakespeare|Arthur Conan Doyle|He wrote it in 1945.
When is An Inspector Calls set?|1912|1945|1812|That is before both World Wars.
What are the Birlings doing as the play begins?|Celebrating an engagement|Eating breakfast|Moving house|Sheila is going to marry Gerald.
What is the name of the girl who has died?|Eva Smith|Sheila Birling|Edna|Smith is a very common name. She stands for many.
What does Mr Birling say about the Titanic?|That it is unsinkable|That it is too small|That it will sink|The audience knows he is wrong!
What is it called when we know more than the character?|Dramatic irony|A simile|Rhyme|Birling is sure that there will be no war.
What is the Inspector’s message?|We must look after each other|Work hard and get rich|Never open the door|He says that we are members of one body.
Which characters learn the most?|Sheila and Eric|Mr and Mrs Birling|Gerald and Edna|The young ones say sorry and mean it.
Why did Mr Birling sack Eva?|She asked for higher pay|She was late|She stole a hat|She had led a strike for a few shillings more.
What is odd about the name Goole?|It sounds like ghoul, a ghost|It is French|It is too long|Is he real? We never find out.
How does the light change when the Inspector comes?|From pink and soft to bright and hard|From day to night|It goes out|Nothing can be hidden now.
What happens at the very end?|The phone rings: an inspector is on his way|They all go to jail|Eva walks in|It is the start of it all again.
What does the play say about class?|The rich have a duty to others|The rich are always kind|Class does not exist|Priestley wanted a fairer Britain.
How long does the story last?|One evening|A year|Ten years|All of it takes place in one room.`);
const hyde=bankOf(`
Who wrote Jekyll and Hyde?|Robert Louis Stevenson|Charles Dickens|Bram Stoker|He wrote Treasure Island too.
What is the full title about?|A strange case|A strange cat|A long journey|It is told like a mystery.
Who are Jekyll and Hyde?|Two sides of one man|Two brothers|Two detectives|A drink turns one into the other.
Who follows the mystery for us?|Mr Utterson, a lawyer|Sherlock Holmes|A policeman called Pip|He thinks that Hyde is blackmailing Jekyll.
Which city is the story set in?|London|Paris|Rome|Its fog hides what people do.
What does duality mean?|Having two sides|Being very strong|Fighting a duel|Good and evil are in one person.
How do people feel when they see Hyde?|Afraid, but they cannot say why|Happy|Sleepy|They feel something is wrong with him.
What does Hyde do to the little girl at the start?|He tramples over her|He helps her|He sings to her|A crowd makes him pay for it.
Why does Jekyll make the drink?|To split good from bad in himself|To get rich|To cure a cold|He wants to be bad with no shame.
What goes wrong in the end?|He turns into Hyde without the drink|He forgets the door|He loses his hat|Hyde has grown stronger.
Which scientist’s ideas scared Victorian readers?|Charles Darwin|Isaac Newton|Marie Curie|If we came from animals, is there a beast in us?
What does Jekyll’s back door stand for?|His hidden side|His riches|His garden|The front is smart, but the back is dirty.
What did being respectable mean to Victorians?|Looking good to others|Being rich in land|Having many hats|Jekyll fears for his good name.
Which phrase do we use today for a changeable person?|A Jekyll and Hyde|A Romeo|A Scrooge|Kind one minute, and cruel the next.`);
const ado=bankOf(`
What kind of play is Much Ado About Nothing?|A comedy|A tragedy|A history|It ends in a wedding and a dance.
Where is Much Ado About Nothing set?|Messina, in Sicily|Verona|Scotland|The soldiers have just come back from war.
Who fight with words and then fall in love?|Beatrice and Benedick|Hero and Claudio|Romeo and Juliet|It is called a merry war.
How are Beatrice and Benedick tricked?|They overhear that the other loves them|They drink a potion|They swap clothes|Their friends say it loudly on purpose.
Who is the villain of the play?|Don John|Don Pedro|Leonato|He says that he is a plain-dealing villain.
What lie does Don John spread?|That Hero has another man|That Hero is poor|That Claudio is dead|Claudio shames her at the altar.
What does the Friar tell Hero to do?|Pretend to be dead|Run away to sea|Fight|He hopes that Claudio will be sorry.
Which character gets his words wrong?|Dogberry|Benedick|Leonato|He says the wrong word and sounds very sure.
What is it called when you use the wrong word that sounds like the right one?|A malapropism|A metaphor|A sonnet|Mrs Malaprop is in a play from 1775.
What is wit?|Quick and clever humour|A small drum|A sad mood|Beatrice has plenty of it.
What does Beatrice’s anger show?|Women had little power then|She hates her cousin|She wants to be queen|She wishes she were a man, so that she could fight.
What did the word nothing sound like in Shakespeare’s time?|Noting, which means spying|Knitting|Nodding|The play is full of listening in.
How do most Shakespeare comedies end?|With weddings|With a storm|With everyone dead|Tragedies end in deaths.
What is mistaken identity?|Thinking someone is someone else|Losing a passport|A bad drawing|Masks at the ball cause plenty of it.`);
const caesar=bankOf(`
“Beware the ides of ___”|March|May|June|It is 15 March. A soothsayer warns Caesar.
Why do they kill Julius Caesar?|They fear he will become a king|He is cruel to dogs|He loses a war|Rome was a republic.
Who says “Et tu, Brute?”|Caesar|Brutus|Mark Antony|It means: and you, Brutus?
Why is Brutus a hard character to judge?|He is a good man who does a terrible thing|He never speaks|He is a ghost|He says he loved Rome more.
“Friends, Romans, countrymen, lend me your ___”|ears|swords|coats|Mark Antony wants them to listen.
How does Antony turn the crowd?|He says “honourable” until it sounds false|He pays them|He shouts at them|That is irony at work.
What does Antony show the crowd?|Caesar’s torn cloak and his will|A map|A crown of gold|He uses feelings, not just facts.
Who first talks Brutus into the plot?|Cassius|Portia|Octavius|Caesar says he has a lean and hungry look.
What do ordinary people do after Antony’s speech?|They riot|They go to sleep|They vote|They even kill a poet with the wrong name.
What does the play ask us?|Is it ever right to kill a leader?|Who is the richest?|Is Rome a nice city?|There is no easy answer.
What is a republic?|A state with no king or queen|A state with two kings|A market|Rome had one for almost 500 years.
What is rhetoric?|The art of persuading|A kind of sword|A Roman road|Antony is a master of it.
How does Brutus speak at the funeral?|In calm, logical prose|In song|In Latin|Antony then speaks in verse, and wins.
What appears to Brutus before the battle?|Caesar’s ghost|A lion|A witch|It says that they will meet at Philippi.`);
const carol=bankOf(`
Who wrote A Christmas Carol?|Charles Dickens|Jane Austen|Oscar Wilde|It came out in December 1843.
What is Scrooge like at the start?|Mean and cold|Kind and jolly|Shy and young|He says “Bah! Humbug!”
Who was Marley?|Scrooge’s dead business partner|His nephew|His clerk|He comes back in chains.
What are Marley’s chains made of?|Cash-boxes and keys|Flowers|Wood|He made them himself by loving money.
Which ghost comes first?|Christmas Past|Christmas Present|Christmas Yet to Come|It shows him his lonely school days.
What does the last ghost never do?|Speak|Point|Move|It only points a finger.
Who is Bob Cratchit?|Scrooge’s poor clerk|Scrooge’s brother|A judge|He works by the light of one small coal.
“God bless us, every ___!”|one|day|man|Tiny Tim says it.
Who hide under the ghost’s robe?|Ignorance and Want|Tim and Peter|Two dogs|They are two starving children.
What did Dickens want readers to do?|Care for the poor|Buy more toys|Stay at home|He had worked in a factory at 12.
What is redemption?|Being saved from your bad ways|Paying a bill late|A long walk|Scrooge wakes up a new man.
What does Scrooge send to the Cratchits?|A huge turkey|A letter of complaint|A lump of coal|He sends it in secret.
What are the chapters called?|Staves, like in music|Acts|Scenes|The book is a carol, after all.
What did Scrooge ask about the poor at first?|“Are there no prisons?”|“How can I help?”|“Who are they?”|Later the ghost throws his words back at him.`);
const lotf=bankOf(`
Who wrote Lord of the Flies?|William Golding|George Orwell|John Steinbeck|He had taught boys, and he had fought in a war.
Where are the boys stuck?|On an island with no adults|In a school|On a mountain in Wales|Their plane has crashed.
What is the conch used for?|Calling meetings and taking turns|Cooking|Fishing|If you hold it, you may speak.
Who is chosen as the first leader?|Ralph|Jack|Piggy|He wants to keep a fire going.
What does Jack care about most?|Hunting|Rescue|Shelter|His choir become hunters.
What are Piggy’s glasses used for?|Lighting the fire|Seeing ships|Digging|Whoever has them has power.
What is the beast, really?|The fear and evil inside the boys|A big snake|A tiger|Simon sees that it is only them.
What does the conch stand for?|Order and fair rules|Money|Magic|When it breaks, so do the rules.
What does the face paint do?|Hides who they are and frees them from shame|Keeps off the sun|Makes them look older|It is a mask.
What does the title mean?|It is a name for the devil|A king of insects in a zoo|A toy plane|It comes from an old Hebrew name, Beelzebub.
What does a symbol do in a story?|Stands for a big idea|Fills space|Makes it rhyme|The conch is one, and the fire is another.
What question does the book ask?|Are people good without rules?|How do you build a boat?|Do pigs swim?|Golding was not very hopeful.
What is an allegory?|A story with a second meaning|A list of facts|A happy ending|The island is like the whole world at war.
What is civilisation?|Living together by shared rules|A kind of boat|A wild beast|The boys lose it bit by bit.`);
/* ---- poems ---- */
const modp=bankOf(`
What is free verse?|Poetry with no set rhyme or beat|A poem that costs nothing|A song|It can still sound musical.
What is a dramatic monologue?|One character speaks all the poem|Two people argue|A play with no words|Robert Browning’s My Last Duchess is one.
In My Last Duchess, who is speaking?|A proud Duke|The Duchess|A painter|He gives away more than he means to.
What is enjambment?|A line runs on into the next|A line that stops|A rhyme inside a line|There is no pause at the end.
What is a caesura?|A pause in the middle of a line|A Roman king|The last word|A full stop or a dash can make one.
What is the volta?|The turn in a poem|The title|The rhyme|Listen for But or Yet.
What is the speaker of a poem?|The voice we hear, not always the poet|The person who prints it|The reader|A poet can pretend to be a hawk.
Carol Ann Duffy was the first woman to be what?|UK Poet Laureate|Prime Minister|Editor of The Times|She had the job from 2009 to 2019.
What does a poem’s tone tell us?|The feeling in the voice|How long it is|Who printed it|Bitter, tender, mocking, proud.
What is an extended metaphor?|One comparison that goes on and on|A very long word|A list|Love is an onion, all through the poem.
What is sibilance?|Repeated s sounds|A sad ending|A strong beat|It can hiss like a snake or hush like the sea.
What is a plosive sound?|A hard b, d, g, k, p or t|A soft s|A long vowel|It can sound like a punch.
What is an elegy?|A poem for someone who has died|A funny poem|A love song|It mourns and remembers.
What is an ode?|A poem of praise|A poem with one word|A war cry|Keats wrote one to a nightingale.`);
const unseen=bankOf(`
You see a poem for the first time. What do you do first?|Read it all the way through|Count the commas|Write the answer|Get the big picture. Then read it again.
What is a good second step?|Ask who speaks, and to whom|Learn it by heart|Look at the last word only|Then ask how they feel.
What does the title often give you?|A clue to the meaning|The rhyme|The year|Come back to it at the end.
What can short lines do?|Slow us down or feel tense|Make it longer|Nothing at all|White space is silence.
What can a regular beat suggest?|Order, or calm|A mistake|A tired poet|When it breaks, ask why.
You do not know a word. What is best?|Use the lines around it|Give up|Leave the room|You can still say what it feels like.
Which is the strongest point?|The harsh verb “clawed” makes the wind an animal|There is a verb|The poet uses words|Name it, quote it, say what it does.
What must a comparison do?|Talk about both poems|Talk about the best one|Say which is longer|Use whereas, similarly or in contrast.
Which word shows a contrast?|Whereas|Similarly|Likewise|One poem is angry, whereas the other is calm.
Which word shows that two things are alike?|Similarly|However|Although|Likewise works too.
How long should a quotation be?|Just a few words|The whole poem|One verse|Short ones fit inside your sentence.
What does tentative language sound like?|Perhaps this suggests|This proves for ever|I know it all|Might and could leave the door open.
What is wrong with: it makes the reader want to read on?|It could be said of anything|It is too long|It is rude|Say what this poem does.
What does a poet leave out?|Things we must work out|The full stops only|The good bits|Gaps let us think.`);
/* ---- writing and speaking ---- */
const view=bankOf(`
What is viewpoint writing?|Giving your opinion and backing it up|Telling a ghost story|Listing facts|A speech, a letter or an article can do it.
What does an article need?|A headline and a clear angle|Dear Sir|A stage|A strapline under it helps too.
How do you end a letter that begins Dear Mrs Khan?|Yours sincerely|Yours faithfully|Love from|You know the name, so be sincere.
How do you end a letter that begins Dear Sir or Madam?|Yours faithfully|Yours sincerely|See you soon|No name, so be faithful.
What is a counter-argument?|What the other side would say|Your best point|A sum|Bring it up. Then answer it.
Why bring up the other side?|It shows that you have thought about it|To lose on purpose|To fill the page|Some may say so, but here is why not.
Which opening grabs a reader?|Imagine never being warm|I am going to write about homes|My topic is homes|Start with a picture or a shock.
What is a statistic?|A fact with a number|A funny story|A guess|It must be true, and you should say where it is from.
What is an anecdote?|A short story from life|A chart|A cure for poison|It makes a big topic feel human.
What is tone?|The attitude in your writing|The font|The length|Fit it to who is reading.
Which is the most formal?|I would be grateful for your reply|Get back to me|Text me, yeah?|Formal means polite and careful.
What is satire?|Mocking something to show that it is wrong|A long essay|A love poem|Jonathan Swift was famous for it.
What is hyperbole?|Exaggeration for effect|A true number|A quiet voice|My bag weighs a tonne.
What makes a strong ending?|A short line that echoes the start|And that is all|A new topic|Leave one idea ringing.`);
const debate=bankOf(`
What is a motion in a debate?|The idea being argued about|A dance step|The winner|This house believes that school should start at ten.
What does the proposition do?|Argues for the motion|Argues against it|Keeps the time|The opposition is the other side.
What does the opposition do?|Argues against the motion|Argues for it|Claps|They must answer what they hear.
What is a rebuttal?|An answer that knocks down a point|A greeting|A vote|They say it costs too much, but it saves money.
What is a straw man?|Twisting someone’s point to beat it easily|A scarecrow that speaks|A strong fact|Answer what they really said.
What is attacking the person and not the idea called?|Ad hominem|Alibi|Encore|It is Latin for: to the person.
What is a slippery slope argument?|One small step must lead to disaster|A fact about hills|A fair point|If we allow gum, chaos will follow!
What is a false choice?|Pretending there are only two options|A bad lunch|A trick coin|You are with us or against us.
Everyone does it, so it is right. What is wrong?|Many people can be wrong|Nothing|It is too short|It is called the bandwagon.
How do you show that you listen?|Pick up on what was just said|Look at your phone|Talk louder|As Amir said, and I would add…
What should you do with a pause?|Use it to let a point land|Fill it with um|Fear it|Silence can be strong.
What helps most with nerves?|Practise out loud|Do not prepare|Speak very fast|Breathe out slowly before you begin.
What does the chair do?|Runs the debate fairly|Argues for both sides|Counts the seats|They say who speaks next.
What is an open question?|One that needs more than yes or no|One with no answer|A rude one|How did that make you feel?`);
const crea=bankOf(`
What is an unreliable narrator?|One we cannot quite trust|One who is always late|One who is a robot|They may lie, or they may not know.
What does in medias res mean?|Starting in the middle of the action|A happy end|A long description|It is Latin for: into the middle of things.
What is a flashback?|A jump to an earlier time|A bright light|A twist at the end|Make it clear when we go and come back.
What is foreshadowing?|A hint of what will come|A dark room|The last line|Clouds gather long before the storm.
Which one shows and does not tell?|His hands would not keep still|He was nervous|He felt bad|Let us work it out.
What is a motif?|An image that keeps coming back|A motor|A moral|Blood runs all through Macbeth.
What is pathetic fallacy?|Weather that matches the mood|A sad lie|A weak joke|It rains as they say goodbye.
What is an oxymoron?|Two opposite words side by side|A very silly person|A long speech|Deafening silence is one.
Which is a cliché?|It was all a dream|The kettle ticked as it cooled|Her coat smelled of rain|We have read it too many times.
What does a semantic field do?|Uses many words from one topic|Grows wheat|Hides the verb|Sharp, blade, slice and wound suggest violence.
What is a cyclical structure?|It ends where it began|It has wheels|It never ends|The same place feels different now.
Why change your sentence length?|To control the pace|To use up ink|To confuse people|Long ones flow. Short ones hit.
What does second person use?|You|I|They|You open the door. You should not have.
What is the climax of a story?|The point of highest tension|The first line|The title|After it comes the falling action.`);
const script=bankOf(`
What does INT. mean in a film script?|Inside|Interval|International|EXT. means outside.
What does EXT. mean in a film script?|Outside|Extra|Exit|EXT. BEACH – DAY tells us where and when.
What does a scene heading tell you?|Where we are, and day or night|Who wins|The ticket price|INT. KITCHEN – NIGHT
What are stage directions for?|Telling actors what to do|Finding the theatre|Selling tickets|They are often in italics.
What is a soliloquy?|A character alone, thinking out loud|A song for two|A fight|To be, or not to be.
What is an aside?|Words for the audience only|A side door|A small part|The others on stage do not hear.
What is subtext?|What they mean but do not say|Small print|A subtitle|“I’m fine,” she said, and slammed the door.
What is a prop?|A thing an actor uses|A type of stage|A loud voice|It is short for property.
What is a close-up for?|Showing feelings in a face|Showing a city|Showing the crowd|A tear can fill the screen.
What does a long shot show?|A person in their surroundings|One eye|A hand|They may look small and alone.
What does a low camera angle do?|Makes someone look powerful|Makes someone look small|Makes it dark|We are looking up at them.
What is a montage?|Lots of short clips joined together|One long shot|A mountain|It can show months in a minute.
What is dialogue?|What the characters say|What they wear|The lighting|In a script, no speech marks are needed.
What is blocking on stage?|Planning where actors stand and move|Building a wall|Stopping the show|Turning your back can say a lot.`);
const lang9=bankOf(`
What is a noun phrase?|A noun with words that add to it|A verb with an adverb|A full sentence|The old man with a limp is one.
What is an abstract noun?|A feeling or an idea|A thing you can touch|A person’s name|Hope, freedom and jealousy.
What does a modal verb do?|Shows how likely or how necessary|Shows the past|Names a thing|Might, must, should, could.
What is a fronted adverbial?|A when, where or how at the start|A verb at the end|A name|In the dead of night, she left.
What is ellipsis for (…)?|Leaving words out or trailing off|Shouting|Listing|I thought I heard…
What is a minor sentence?|One with no main verb|A sentence for children|A sad one|Silence. Total silence.
What is a comma splice?|Two sentences joined by only a comma|A very long word|A lost capital letter|I ran, I fell. Use a full stop or and.
Which is right?|She and I went|Her and me went|Me and her went|Take one away: I went.
Which is right?|They gave it to Sam and me|They gave it to Sam and I|They gave it to I and Sam|Take Sam away: they gave it to me.
Which is right?|Fewer people came|Less people came|Lesser people came|Use fewer when you can count them.
Which is right?|I could have won|I could of won|I could off won|Could’ve sounds like could of. It is not!
Which is right?|The team’s kit is blue|The teams kit is blue|The teams’s kit is blue|One team owns the kit.
What does the colon do?|Leads into a list or an answer|Ends a question|Shows who owns it|There was one problem: the bridge had gone.
What is a synonym you should pick with care?|One with a different feel|One that is shorter|Any at all|Thrifty is nice. Stingy is not.`);
const vocab9=bankOf(`
What does ambivalent mean?|Having mixed feelings|Very loud|Good with both hands|Ambi means both.
What does benevolent mean?|Kind|Rich|Cruel|Bene means well.
What does malevolent mean?|Wishing harm|Ill in bed|Friendly|Mal means bad.
What does omniscient mean?|All-knowing|All-eating|Half asleep|Some narrators know every thought.
What does resilient mean?|Able to bounce back|Easy to break|Very silent|You fall, and you get up again.
What does candid mean?|Honest and open|Made of sugar|Hidden|A candid photo is not posed.
What does arduous mean?|Hard and tiring|Full of love|Quick|An arduous climb.
What does superficial mean?|Only on the surface|Extra special|Very deep|A superficial cut does not go deep.
What does pragmatic mean?|Practical and sensible|Dreamy|Angry|Do what works.
What does futile mean?|Pointless|In the future|Full of fruit|It cannot work.
What does eloquent mean?|Good with words|Very fast|Out of money|Mark Antony is eloquent.
What does oppress mean?|Treat people cruelly and unfairly|Iron a shirt|Push a button|Curley’s wife is oppressed.
What does inevitable mean?|Sure to happen|Impossible to see|Easily lost|You cannot avoid it.
What does hierarchy mean?|People ranked from top to bottom|A tall ladder|A lost king|Who is above whom?`);
const nine=bankOf(`
What is context?|The time and world a book comes from|The last chapter|The cover|It helps to explain why.
What is a theme?|A big idea that runs through a book|The main character|The first line|Power, guilt, love, class.
What is a thesis statement?|The main argument of an essay|A list of books|A title page|Everything else should prove it.
Which is the best essay opening?|Priestley shows that wealth can blind people|In this essay I will write|This play is good|Answer the question straight away.
What does juxtapose mean?|Put two different things side by side|Spin round|Join with glue|Rich and poor share one page.
What does “connotation” mean?|What a word makes us think of|How to spell it|Its length|Red has hints of love, danger and blood.
What does embed a quotation mean?|Fit it inside your own sentence|Learn it|Put it in a box|Scrooge is “solitary as an oyster”.
What is a protagonist?|The main character|The villain|The author|The antagonist stands in their way.
What is a foil?|A character who shows up another by contrast|A silver wrapper|A fight scene|Quiet beside loud makes loud louder.
What is the writer’s purpose?|Why they wrote it|Where they sat|How much they earned|To warn, to mock, to move or to change us.
What should you do with a big quotation?|Zoom in on one or two words|Copy it all|Leave it out|Why that word and not another?
What does social class mean?|Groups with more or less money and power|A lesson|A party|It matters in Austen, Dickens and Priestley.
What does the reader do in a good essay?|Follow one clear line of thought|Get lost|Guess your view|Link each paragraph to the question.
What does “tragic hero” mean?|A great person brought down by a flaw|A sad clown|A brave dog|Macbeth has ambition.`);
const mixL9=bankOf(`
Which book has a conch?|Lord of the Flies|Jekyll and Hyde|A Christmas Carol|Hold it, and you may speak.
Which book has rabbits and a dream farm?|Of Mice and Men|Lord of the Flies|Much Ado About Nothing|Lennie will tend them.
Which play has a phone call at the end?|An Inspector Calls|Julius Caesar|Much Ado About Nothing|It all starts again.
Which story has three ghosts and Marley?|A Christmas Carol|Jekyll and Hyde|Of Mice and Men|Past, Present and Yet to Come.
Which play has a soothsayer?|Julius Caesar|An Inspector Calls|Much Ado About Nothing|Beware the ides of March.
Which play has a merry war of words?|Much Ado About Nothing|Julius Caesar|An Inspector Calls|Beatrice and Benedick.
Which book has a lawyer and a locked door?|Jekyll and Hyde|Lord of the Flies|A Christmas Carol|Mr Utterson wants to know.
Who is lonely in the stable room?|Crooks|Piggy|Eric|He has books, but nobody to talk to.
Who has glasses that light a fire?|Piggy|Utterson|Candy|They are stolen in the end.
Who says that we are members of one body?|The Inspector|Mr Birling|Scrooge|We are responsible for each other.
Who counts his money and hates Christmas?|Scrooge|Jekyll|Brutus|Bah! Humbug!
Who is a good man in a murder plot?|Brutus|Claudio|Jack|Antony calls him the noblest Roman of them all.
Which writer was a teacher and fought in the navy?|William Golding|Charles Dickens|John Steinbeck|He was there on D-Day.
Which writer named many poor London children?|Charles Dickens|John Steinbeck|J. B. Priestley|Oliver, Pip, Tiny Tim.`);

COURSE[9].english=[
/* ---- autumn term ---- */
wk('Of Mice and Men: two friends','Lonely men and one small dream.','','depr[ession]/eshun/esion itin[erant]/erent/arent comp[anion]/annion/anian migr[ant]/ent/unt lonel[iness]/yness/eness ran[ch]/tch/sh harv[est]/ist/isst drif[ter]/tor/tar','rabbit',mice,mice,nine),
wk('Of Mice and Men: outsiders','Who has power here, and who has none?','','prej[udice]/udise/idice discrim[ination]/anation/inasion segreg[ation]/asion/ashun vuln[erable]/erible/rable isol[ated]/ited/aited pow[erless]/erles/uless aggres[sive]/ive/siv symp[athy]/othy/ithy','horse',mice,vocab9,analy),
wk('Grammar that works hard','Every comma has a job.','',"sente[nce]/nse/nts parenth[esis]/isis/asis punct[uation]/iation/uasion apost[rophe]/rophy/rofe hyph[en]/on/an ellip[sis]/ses/ssis phr[ase]/aze/ais adverb[ial]/al/iel",'input-latin-letters',lang9,punct8,clause6),
wk('An Inspector Calls: a knock at the door','Everyone is guilty of something.','','inspec[tor]/ter/tar respons[ibility]/ability/ibilaty celeb[ration]/rasion/eration engag[ement]/ment/emant capit[alist]/elist/ilist industr[ialist]/alist/ielist arr[ogant]/ogent/agant ghou[lish]/lich/llish','door',insp,insp,nine),
wk('An Inspector Calls: who learns?','Do they change, or do they only pretend?','','consc[ience]/iense/ence gen[eration]/aration/erasion guil[ty]/tey/tty hypoc[risy]/racy/risey social[ism]/izm/issm consequen[tial]/cial/tiel remor[seful]/sefull/cefull obl[igation]/egation/igasion','telephone',insp,vocab9,nine),
wk('Viewpoint: letters and articles','Know your reader. Know your point.','','sinc[erely]/erly/early faith[fully]/fuly/fulley perspec[tive]/tif/tave statist[ics]/icks/ix arg[ument]/uement/umant opin[ion]/ian/eon convin[cing]/sing/ceing head[line]/lign/lyne','envelope',view,view,rhet),
wk('Debate: win with words','Play the idea, not the person.','','rebut[tal]/al/tle prop[osition]/asition/osision oppos[ition]/ision/etion evid[ence]/ance/ense logi[cal]/kal/cle fall[acy]/icy/asy audi[ence]/ance/ense controver[sial]/cial/tial','speech-balloon',debate,debate,view),
wk('Jekyll and Hyde: a strange case','What is behind the door?','','myst[erious]/ereous/irious respec[table]/tible/tabel hid[eous]/ious/eus lab[oratory]/ratory/oratary repu[tation]/tasion/tition viol[ence]/ance/ense transf[ormation]/ormasion/ermation sus[picious]/pitious/picous','test-tube',hyde,hyde,goth),
wk('Jekyll and Hyde: the beast inside','We all have two sides.','','dual[ity]/aty/itty evol[ution]/usion/icion Victor[ian]/ien/ean instinc[tive]/tiv/tave repres[sion]/ion/tion hum[anity]/anaty/annity conceal[ment]/mant/mint primi[tive]/tave/tiv','mirror',hyde,crea,vocab9),
wk('Creative writing: play with time','Start in the middle. Then go back.','','chron[ological]/alogical/ologicle narr[ator]/itor/attor flash[back]/bak/backe foresha[dow]/dowe/ddow susp[ense]/enze/ennse unrel[iable]/yable/iabel climac[tic]/tick/tik mot[if]/iff/ife','hourglass-not-done',crea,crea,craft8),
wk('Modern poems','One voice, one moment.','','monol[ogue]/oge/ogge enjamb[ment]/mant/mint caes[ura]/era/uara laur[eate]/iate/eat met[aphor]/apher/ophor ster[eotype]/iotype/eotipe imag[ery]/ary/erry sibil[ance]/ence/anse','open-book',modp,modp,poet),
wk('A Christmas Carol: a cold heart','Can one night change a man?','','mis[erly]/erley/arly solit[ary]/ery/airy charit[able]/ible/abel appar[ition]/ision/ation gener[osity]/ousity/osaty ignor[ance]/ence/anse redemp[tion]/sion/cion mal[ice]/iss/ise','ghost',carol,carol,hist),
wk('Words with roots','Take a hard word to bits.','','bene[ficial]/fitial/ficiel mal[icious]/itious/icous omni[potent]/potant/pitent circum[ference]/ferance/fference auto[nomous]/nomus/namous anthr[opology]/apology/opolagy philos[ophy]/aphy/ophey chron[icle]/ikle/acle','books',roots,vocab9,vocab8),
back(9,'Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
wk('Much Ado: a merry war','They fight. So they must be in love.','','come[dy]/ddy/dey decep[tion]/sion/cion eaves[drop]/dropp/drope mischie[vous]/vious/ves court[ship]/shipp/chip bach[elor]/eler/ilor wit[ty]/tey/ti repar[tee]/tey/tie','performing-arts',ado,ado,vocab9),
wk('Much Ado: lies and honour','Who listens at the door?','','hon[ourable]/ourible/erable humil[iation]/ation/iasion reconc[ile]/ille/yle slan[der]/dor/dar accus[ation]/asion/ition mascu[line]/lin/leen femin[ine]/in/een vil[lain]/lun/laine','wedding',ado,nine,analy),
wk('Essays: one clear line','Answer the question in your first line.','','interp[retation]/ritation/retasion eval[uate]/uwate/iuate signif[icance]/icence/acance imp[licit]/lisit/licitt expl[icit]/isit/icitt analy[tical]/ticle/tickal perce[ptive]/ptiv/ttive just[ify]/efy/iffy','fountain-pen',essay,nine,analy),
wk('Julius Caesar: the plot','Is it ever right?','','conspir[acy]/isy/icy assas[sinate]/inate/sinnate repub[lic]/lick/lik ambi[tious]/cious/tius tyr[ant]/ent/annt sen[ator]/ater/attor super[stition]/stision/stetion betr[ayal]/ayle/aial','classical-building',caesar,caesar,vocab9),
wk('Julius Caesar: Antony speaks','Listen to how he does it.','','rhetor[ical]/icle/ickal manip[ulate]/alate/ulait elo[quent]/quant/cwent iron[ic]/ick/nic emo[tive]/tiv/tave repet[ition]/ision/etion persua[sive]/cive/siv fun[eral]/ural/erel','megaphone',caesar,rhet,debate),
wk('Unseen poems','Read it twice. Then ask: how does it feel?','','unfam[iliar]/ilier/illiar ambig[uous]/ious/uos comp[arison]/arrison/erison simil[arly]/erly/arley atmos[phere]/fere/pheer struc[ture]/cher/tyre melan[choly]/coly/cholly nost[algia]/algea/algear','magnifying-glass-tilted-left',unseen,unseen,modp),
wk('Compare two poems','Whereas. Similarly. In contrast.','','where[as]/ass/az contr[ast]/arst/asst likew[ise]/ize/yse altern[atively]/itively/ativly conver[sely]/sley/cely parall[el]/al/ell differ[ence]/ance/ense never[theless]/thelesse/thelless','balance-scale',unseen,modp,analy),
wk('Lord of the Flies: no adults','Rules are only as strong as we are.','','civil[isation]/asation/isasion soc[iety]/ioty/iaty sav[agery]/adgery/agary author[ity]/aty/itty inno[cence]/sence/cance dem[ocracy]/ocrasy/ocricy sacr[ifice]/afice/ifise prim[al]/el/ull','desert-island',lotf,lotf,nine),
wk('Lord of the Flies: the beast','What are they really afraid of?','','symb[olism]/alism/olizm alleg[orical]/oricle/arical hyst[eria]/aria/erea evi[l]/le/ll men[acing]/icing/aceing viciou[s]/ss/se scap[egoat]/goat/egote intel[lect]/ect/lekt','fire',lotf,crea,vocab9),
wk('Scripts for stage and screen','Say less. Show more.','','dial[ogue]/oge/ogge sce[nery]/nerry/enery direc[tor]/tur/tar rehe[arsal]/rsal/arsel charac[terise]/terice/tarise solil[oquy]/oqui/iquy audi[tion]/sion/cion mont[age]/arge/adge','clapper-board',script,script,crea),
wk('News: fact, spin and bias','Who says so, and why?','','journ[alist]/elist/ilist propag[anda]/ander/enda sensat[ional]/ionel/onal unbia[sed]/zed/st exagg[erate]/arate/erait misl[eading]/eeding/eding cred[ible]/able/ibel ano[nymous]/nimous/nymus','newspaper',media,debate,view),
back(9,'Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
wk('Voices from many lands','One story is never the whole story.','','ident[ity]/aty/itty herit[age]/idge/ige cult[ural]/eral/ureal dia[lect]/lekt/lec coloni[al]/el/ul bilin[gual]/guel/gwal ances[tors]/ters/tars immig[rant]/rent/runt','globe-showing-europe-africa',world,modp,nine),
wk('Protest and power','Words can move a crowd.','','oppres[sion]/tion/ion equ[ality]/olity/allity lib[erty]/arty/ertey just[ice]/iss/ise camp[aign]/ain/aing solid[arity]/erity/aritty resist[ance]/ence/anse digni[ty]/tey/tty','megaphone',rhet,view,world),
wk('Satire: laugh and think','Mock the thing, and make a point.','','sat[irical]/iricle/erical par[ody]/ady/odey exag[geration]/eration/gerasion iron[ically]/icly/icaly rid[iculous]/iculus/ickulous absur[dity]/daty/ditty car[icature]/acature/icacher mock[ery]/ary/erry','clown-face',view,vocab9,media),
wk('Travel writing','Take us there with five senses.','','itin[erary]/ery/erry pict[uresque]/uresk/eresque exot[ic]/ick/tic desti[nation]/nasion/nition land[scape]/skape/scaipe adven[turous]/turus/cherous atmos[pheric]/feric/pherick souv[enir]/eneer/inir','compass',craft8,crea,syn),
wk('Science fiction and strange worlds','Change one rule of the world.','','dysto[pian]/pien/pean technol[ogy]/ogey/agy art[ificial]/ifitial/eficial surv[eillance]/ellance/eilance intel[ligence]/igence/ligance apoc[alypse]/alips/olypse futur[istic]/istick/estic extra[terrestrial]/terestrial/terrestial','robot',crea,lotf,vocab8),
wk('Short stories: every word counts','Cut a third. Is it better?','','conc[ise]/ice/ize prec[ise]/ice/ize ep[iphany]/iphony/ifany mini[mal]/mel/mle nuan[ce]/se/ts under[stated]/staited/statid vig[nette]/net/nett reso[lution]/lusion/lucion','pencil',crea,craft8,semi),
wk('Language and who we are','Accent, dialect, slang and power.','','acc[ent]/ant/cent collo[quial]/quiel/quail regis[ter]/tor/tar voc[abulary]/abulery/ablary standar[d]/de/dd region[al]/el/le pronun[ciation]/siation/ciasion eti[quette]/quet/kette','speech-balloon',hist,lang9,vocab9),
wk('Speak up','Plan it, practise it, pause.','','confid[ent]/unt/int artic[ulate]/ulait/alate proj[ection]/ecsion/ektion enthus[iasm]/iazm/easm gest[ure]/yre/cher present[ation]/asion/aition flu[ent]/ant/int conclu[sion]/tion/cion','microphone',debate,rhet,sent7),
wk('Gothic to modern horror','Hide the monster as long as you can.','','supern[atural]/achural/aturel sini[ster]/stor/star omi[nous]/nus/nious claustro[phobic]/fobic/phobick mac[abre]/arbe/obre grot[esque]/esk/esqe foreb[oding]/odeing/odding vamp[ire]/yre/ior','bat',goth,hyde,crea),
wk('Write for an exam','Plan for five minutes. Check for five.','','leg[ible]/able/ibel effic[ient]/iant/ent strat[egy]/agy/egey prior[itise]/atise/itice par[agraph]/igraph/agraff profi[cient]/tient/ciant accur[ate]/it/ete exam[ination]/anation/inasion','alarm-clock',nine,view,sent7),
wk('Punctuation for power','A dash, a colon, a stop.','','emph[asis]/isis/asiss semi[colon]/collon/colin brack[ets]/its/etts quo[tation]/tasion/tetion interr[ogative]/ogitive/agative exclam[ation]/asion/ition declar[ative]/itive/ativ rhy[thm]/thum/thim','input-symbols',punct8,lang9,passive),
wk('Ready for Year 10','You can argue, analyse and create.','','amb[ition]/ision/icion persev[erance]/erence/earance lite[rary]/rery/arary curi[osity]/ousity/osaty sophist[icated]/acated/icatid orig[inality]/anality/inallity achi[evement]/evment/vement schola[r]/er/rr','books',mixL9,nine,vocab9),
back(9,'The whole year look back',1,38,'trophy','This is everything you learned in Year 9. Well done for getting here!')
];
KIT.E9={mice,insp,hyde,ado,caesar,carol,lotf,modp,unseen,view,debate,crea,script,vocab9,nine};
}
