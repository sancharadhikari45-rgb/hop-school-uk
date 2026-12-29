/* YEAR 10 ENGLISH (ages 14 to 15). 39 weeks, five lessons in every week.
   Each week has 8 spelling words. Literature: Macbeth, power and conflict poems, Frankenstein, Blood Brothers, The Sign of Four, Pride and Prejudice, Great Expectations, The Merchant of Venice, unseen poems.
   Language: both kinds of GCSE paper, reading and writing. The word format is explained in course-english.js. Never move a week: saved progress uses its number. */
{
const {wk,back}=KIT.E, {bankOf}=KIT.E5, {semi,syn,clause6,passive}=KIT.E6, {essay,sent7,rhet,poet,goth,roots,hist}=KIT.E7, {macb,craft8,punct8,vocab8,analy}=KIT.E8, {insp,hyde,carol,unseen,view,crea,vocab9,nine}=KIT.E9;
/* ---- books and plays ---- */
const mac10=bankOf(`
What is Macbeth’s fatal flaw?|Ambition|Laziness|Shyness|It is called his hamartia. He says that he has only vaulting ambition.
Which king was on the throne when Macbeth was first played?|James I|Henry VIII|Charles II|He feared plots, and he wrote a book about witches.
What did people think of killing a king?|It was a sin against God|It was a normal sport|It was brave|The divine right of kings said that God had chosen him.
Look like the innocent flower. How does it go on?|But be the serpent under it|And smell as sweet|But never fade|Lady Macbeth tells him to hide what he means.
What does Macbeth see before he kills Duncan?|A dagger in the air|A crown on fire|A black dog|Is this a dagger which I see before me?
What does Lady Macbeth ask the spirits to do?|Unsex her|Make her young|Bring her gold|She wants to lose the softness that people expected of women.
Why does Macbeth have Banquo killed?|The witches said that Banquo’s sons would be kings|Banquo stole his horse|Banquo was a spy|Macbeth fears that he won the crown for another family.
Whose ghost comes to the feast?|Banquo’s|Duncan’s|Lady Macduff’s|Only Macbeth can see it, in his own seat.
What does Lady Macbeth do in her sleep?|She washes her hands again and again|She sings|She counts coins|Out, damned spot! It is her guilt that will not wash off.
What is life, in Macbeth’s last great speech?|A walking shadow|A long summer|A golden crown|A poor player that struts upon the stage, and then is heard no more.
How could Macduff kill Macbeth?|He was from his mother’s womb untimely ripped|He had a magic sword|He was a ghost|The witches’ promise had a trick inside it.
What do blood and water stand for in the play?|Guilt, and washing it away|Love and friendship|War and trade|Will all great Neptune’s ocean wash this blood clean from my hand?
What does fair is foul mean for the whole play?|Nothing is what it seems|The weather is bad|The game is unfair|It is a paradox. The witches say it in the very first scene.
Who becomes king at the end?|Malcolm|Macduff|Fleance|He is Duncan’s son. Order is put back.
Why does Shakespeare give the witches a different beat?|To make them sound strange|He ran out of time|To make them funny|They speak in short rhyming lines, not like the lords.`);
const power=bankOf(`
What is left of Ozymandias?|A broken statue in the sand|A great city|A golden crown|Nothing beside remains. His power did not last.
Who wrote Ozymandias?|Percy Bysshe Shelley|William Blake|Wilfred Owen|He was married to the author of Frankenstein.
What is written under the statue of Ozymandias?|Look on my Works, ye Mighty, and despair!|Here lies a kind man|Please keep off|It is ironic, for the works have gone.
What does Blake hear in every voice in London?|Mind-forged manacles|Happy songs|Church bells only|Manacles are handcuffs. People are trapped in their minds too.
What does Blake repeat in London to show that no one escapes?|Every|Never|Maybe|In every cry of every man...
Who speaks in My Last Duchess?|A proud duke|The duchess|A servant|He is showing her picture to a visitor.
What did the duke not like about his last duchess?|She smiled at everyone|She was too quiet|She painted badly|She had a heart too soon made glad.
What probably happened to the duchess?|The duke had her killed|She ran away to sea|She became queen|I gave commands. Then all smiles stopped together.
What kind of poem is My Last Duchess?|A dramatic monologue|A haiku|A limerick|One speaker shows us more than he means to.
What does the boy steal in The Prelude?|A boat|A horse|An apple|He rows out alone at night, feeling proud.
What scares the boy in The Prelude?|A huge black peak|A wolf|A thunderstorm|Nature is stronger than he is.
Which theme do Ozymandias and The Prelude share?|Nature is greater than man|Love always wins|Work makes you rich|The desert and the mountain both make people small.
What form does Ozymandias use?|A sonnet|A ballad|Free verse|It has 14 lines, but it breaks the usual rules.
Who wrote Checking Out Me History?|John Agard|Simon Armitage|Ted Hughes|He grew up in Guyana, and was taught only British history.
Why does Agard spell words as they sound?|To be proud of his own voice|He could not spell|To save ink|Dem tell me. It pushes back against the rules of others.`);
const conflict=bankOf(`
Who wrote The Charge of the Light Brigade?|Alfred, Lord Tennyson|Wilfred Owen|John Agard|He was the Poet Laureate, writing about the Crimean War.
How many rode into the valley of Death?|Six hundred|One hundred|Two thousand|An order was wrong, and they still went.
What does the beat of The Charge of the Light Brigade sound like?|Horses galloping|Rain falling|A clock|Half a league, half a league, half a league onward.
What is the real enemy in Owen’s Exposure?|The cold|The generals|The rats|Our brains ache, in the merciless iced east winds.
Which line ends many verses in Exposure?|But nothing happens|We shall win|All is well|The waiting never stops.
What is the man in Bayonet Charge like?|Raw and scared|Calm and brave|Old and wise|He is running before he has properly woken up.
What stays with the soldier in Remains?|The memory of a man he shot|A lost photo|A song|He’s here in my head when I close my eyes.
What is the title Remains about?|A body, and memories that stay|Food left over|A museum|The word has two meanings. It is a clever title.
Where does the War Photographer develop his pictures?|In a darkroom like a church|On a beach|In a tank|The red light and the rows make it feel holy.
What do readers of the paper do in War Photographer?|They soon forget|They all go to help|They write to him|Their eyes prick with tears between the bath and lunch.
Who speaks in Poppies?|A mother|A general|A nurse|Her son has gone to war.
What does the mother in Poppies use to show touch and pain?|Words about sewing and cloth|Words about cooking|Words about cars|Bandaged, felt, tucks, darts, pleats.
What does the pilot do in Kamikaze?|He turns back|He wins a medal|He sinks a ship|His family then act as if he no longer exists.
What does The Emigrée remember?|A city full of sunlight|A dark cave|A cold war|Her memory stays bright, whatever the news says.
Which is a good pair to compare on memory?|Remains and War Photographer|Ozymandias and London|Exposure and Ozymandias|In both, a man cannot forget what he saw.`);
const frank=bankOf(`
Who wrote Frankenstein?|Mary Shelley|Jane Austen|Bram Stoker|She began it at 18, on a wet summer holiday by Lake Geneva.
What is the monster’s name?|It has none|Frankenstein|Igor|Frankenstein is the scientist. The creature is never named.
What does Victor Frankenstein do when the creature opens its eyes?|He runs away|He hugs it|He sells it|He wanted beauty, and he saw something he found ugly.
Why does the creature become violent?|Everyone rejects him|He is born evil|He is hungry|I was benevolent and good; misery made me a fiend.
How does the creature learn to speak and read?|By watching a poor family|At school|From Victor|He hides beside the De Lacey home for months.
Who is kind to the creature?|A blind old man|Victor’s brother|A sailor|He cannot see him, so he does not judge.
What does the creature ask Victor to make?|A companion|A house|A weapon|He is so alone. Victor starts, and then destroys it.
Who tells the outer story in his letters?|Robert Walton|Henry Clerval|Elizabeth|He is an explorer in the Arctic. He is hungry for glory too.
What is a story inside a story called?|A frame narrative|A flash fiction|A fable|Walton tells of Victor, who tells of the creature.
Who is Prometheus, in the book’s second title?|A Greek who stole fire from the gods|A Roman emperor|An English king|He gave people power, and he paid for it.
What does the book ask about science?|Just because we can, should we?|Is it boring?|Who invented it?|It still matters for AI and for genes today.
What is the weather like when the creature comes to life?|Dreary and wet|Hot and sunny|Snowy and bright|It was on a dreary night of November.
What do we call it when weather matches the mood?|Pathetic fallacy|Irony|Satire|Gothic writers love it.
Who may be the real monster, some readers say?|Victor|Walton|The blind man|He made a life and then left it alone.`);
const blood=bankOf(`
Who wrote Blood Brothers?|Willy Russell|J. B. Priestley|Arthur Miller|It is a musical play set in Liverpool.
Who are the twins in Blood Brothers?|Mickey and Edward|Sammy and Mickey|Edward and Eric|They are parted at birth.
Why does Mrs Johnstone give one twin away?|She cannot afford both|She dislikes him|She is going to sea|She has seven children already, and no money.
Who takes the other twin?|Mrs Lyons|Linda|The milkman|She is rich, and she has no child of her own.
What is the big idea of Blood Brothers?|Class changes your whole life|Twins are always the same|Money is evil|Same blood, different homes, different lives.
Who tells us at the start how the play will end?|The Narrator|The policeman|Linda|He is like a voice of fate. He keeps coming back.
What does the Narrator keep singing about?|Superstition, and a price to pay|The weather|Football|Shoes upon the table. A spider’s been killed.
How does the policeman treat the two mothers?|He threatens one and is polite to the other|He is rude to both|He is kind to both|He warns Mrs Johnstone, but jokes with Mr Lyons over a drink.
What happens to Mickey’s job?|He is laid off|He becomes the boss|He moves to London|Factories closed in the 1980s.
What does Mickey become addicted to?|Pills|Sweets|Racing|They were given to him for depression in prison.
Who loves both brothers?|Linda|Mrs Lyons|The Narrator|She marries Mickey, but turns to Edward for help.
What does Mickey shout at the end?|I could have been him!|Long live the king!|Where is my shoe?|He sees that chance gave Edward everything.
What is a cyclical structure?|It ends where it began|It has a bike in it|It has no end|We see the two bodies in the first scene.
Who does the play remind us of with her sad life and fame?|Marilyn Monroe|Queen Victoria|Florence Nightingale|Mrs Johnstone sings of her. The dream goes wrong.`);
const sign=bankOf(`
Who wrote The Sign of Four?|Arthur Conan Doyle|Charles Dickens|Agatha Christie|He was a doctor, just like Watson.
Who tells the Sherlock Holmes stories?|Dr Watson|Holmes himself|Mrs Hudson|He is as amazed as we are, so we stay in the dark.
Where does Holmes live?|221B Baker Street|10 Downing Street|Scotland Yard|Mrs Hudson is the landlady.
Who brings the case in The Sign of Four?|Mary Morstan|Irene Adler|Queen Victoria|She has been sent a pearl each year.
What is the treasure called?|The Agra treasure|The Blue Carbuncle|The Moonstone|It was stolen in India in 1857.
What happens to the treasure?|It is thrown in the Thames|Mary spends it|Holmes keeps it|Jonathan Small would rather no one had it.
Why is Watson glad that the treasure is lost?|He can now ask Mary to marry him|He hates gold|He is paid more|He felt that he could not ask a rich woman.
What is deduction?|Working out the truth from clues|Guessing|Taking away|When you have eliminated the impossible, whatever remains must be the truth.
What are the Baker Street Irregulars?|Street children who help Holmes|A football team|Thieves|They can go everywhere and see everything.
Who is Toby?|A dog with a great nose|A policeman|Watson’s son|He follows the smell of creosote across London.
Which image shows London as a mystery?|Thick yellow fog|Bright sun|Snow on hills|The lamps are misty splotches of light.
What does the police officer Jones often do?|Arrest the wrong person|Solve it first|Give up|He makes Holmes look even cleverer.
What is a red herring?|A false clue|A kind of boat|The killer|It leads the reader the wrong way.
How does Holmes feel without a case?|Bored and low|Happy|Sleepy and calm|My mind rebels at stagnation.`);
const pride=bankOf(`
Who wrote Pride and Prejudice?|Jane Austen|Emily Brontë|George Eliot|It came out in 1813, by a Lady. Her name was not given.
How many Bennet sisters are there?|Five|Three|Seven|Jane, Elizabeth, Mary, Kitty and Lydia.
What does Mrs Bennet want most?|Rich husbands for her daughters|A trip to Paris|Peace and quiet|The girls cannot inherit the house.
Who will inherit the Bennets’ house?|Mr Collins|Elizabeth|Mr Darcy|It must go to the nearest man in the family. This was called an entail.
What does Mr Darcy say of Elizabeth at the first ball?|She is only tolerable|She is perfect|She is too tall|She hears it, and she makes a joke of it.
What does Elizabeth do when Darcy first proposes?|She says no|She says yes|She laughs and sleeps|He tells her that he loves her against his will.
What changes Elizabeth’s mind about Darcy?|A letter, and his kindness to her family|His new hat|Her mother|She sees that she was blind and unfair.
What does Wickham turn out to be?|A liar who wants money|A hero|A prince|He runs away with Lydia, aged 15.
Who marries Mr Collins?|Charlotte Lucas|Jane|Kitty|I am not romantic, you know. I ask only a comfortable home.
It is a truth universally acknowledged... What tone is this?|Ironic|Scary|Sad|It is not the rich men who are looking. It is the mothers.
Who tells Elizabeth not to marry Darcy?|Lady Catherine de Bourgh|Mr Bennet|Jane|Elizabeth stands up to her, and it gives Darcy hope.
What could a lady with no money do in 1813?|Marry, or be a governess|Be a lawyer|Join the army|There were very few ways to live.
Who is proud, and who is prejudiced?|Both of them are both|Only Darcy is proud|Only Jane is|Each must change before they can be happy.
What is a novel of manners?|One about how people behave in society|One about table rules|One about ghosts|Austen watches people closely, and makes us laugh.`);
const great=bankOf(`
Who wrote Great Expectations?|Charles Dickens|Jane Austen|Thomas Hardy|It came out in weekly parts in 1860 and 1861.
Who does Pip meet in the graveyard?|A convict|A ghost|A teacher|Magwitch wants a file and some food.
Who brings Pip up by hand?|His sister|His mother|Miss Havisham|She is harsh. Her husband, Joe, is kind.
What does Miss Havisham always wear?|Her old wedding dress|A black suit|A red coat|She was left on her wedding day.
What time have the clocks stopped at in Satis House?|Twenty to nine|Midnight|Noon|It is the minute when she got the bad news.
Who is taught to break hearts?|Estella|Biddy|Pip|Miss Havisham wants revenge on all men.
What does Estella laugh at Pip for?|His rough hands and thick boots|His name|His singing|He becomes ashamed of his home.
Who does Pip think has made him rich?|Miss Havisham|Joe|The king|He is wrong. It was Magwitch.
What does Pip learn at last?|Kindness matters more than class|Money is all|Never help a convict|Joe pays his debts and looks after him.
What is a story of growing up called?|A bildungsroman|A tragedy|A fable|It is a German word. We watch Pip change.
What is Joe’s job?|Blacksmith|Lawyer|Sailor|He works in the forge by the marshes.
Who tells the story of Great Expectations?|Pip, when he is older|Estella|Dickens as himself|He can judge his younger self.
Why did each part end with a cliffhanger?|So that people would buy the next one|To save paper|By chance|It worked. Dickens was a star.`);
const merch=bankOf(`
Who wrote The Merchant of Venice?|William Shakespeare|Christopher Marlowe|Ben Jonson|He wrote it in the 1590s.
Who is the merchant of the title?|Antonio|Shylock|Bassanio|His ships are all at sea.
What does Shylock ask for if the loan is not paid?|A pound of flesh|A ship|Ten bags of gold|He calls it a merry bond.
Why does Shylock hate Antonio?|Antonio spits on him and insults his faith|Antonio is poor|Antonio stole his cat|Jews in Venice were treated cruelly and kept apart.
Hath not a Jew eyes? What is Shylock saying?|We are all human|He needs glasses|He is rich|If you prick us, do we not bleed?
How must men win Portia?|By choosing the right box|By a sword fight|By a race|The boxes are gold, silver and lead.
Which box is the right one?|Lead|Gold|Silver|All that glisters is not gold.
How does Portia go to court?|Dressed as a man, a lawyer|As a queen|Hidden in a box|Women could not be lawyers.
What does Portia say about mercy?|It drops like gentle rain from heaven|It is for the weak|It costs a lot|The quality of mercy is not strained. It means that it cannot be forced.
How does Portia save Antonio?|Shylock may take flesh, but no blood|She pays him|She hides him|She reads the bond very exactly.
What is Shylock forced to do at the end?|Become a Christian|Leave by ship|Marry|Many people today find this the cruellest moment.
Why is it called a problem play?|It is part comedy, part something darker|It has errors|It is too long|It ends with weddings, but we may not feel like laughing.
What does Jessica do?|She runs away from her father|She becomes a judge|She buys the ship|She takes his gold and his ring.`);
/* ---- language papers ---- */
const pap1=bankOf(`
What will you read in a GCSE Language fiction paper?|Part of a story you have not seen|A play you know|A newspaper|No one can revise the story. You practise the skill.
List four things about the house. What should you do?|Find four short facts in the lines given|Write four pages|Give your view|One point each. Keep it quick.
How does the writer use language? What do you need?|Quotations, methods and effects|A summary|Your own story|Say what the words make us feel, and why.
What is structure about?|The order, and where our attention is moved|How long the words are|The spelling|Think of a film camera: wide, close, inside a mind.
Which word best starts a point about structure?|At the beginning, the writer focuses on...|The word cold is...|I liked it|Then: this shifts to...
How far do you agree? What should you do?|Give a view and prove it with the text|Say yes|Tell the story|You can agree in part.
What is a shift?|A change of focus, time or mood|A mistake|A verb|Say what it does to the reader.
Which one is the best quotation?|A few exact words|A whole paragraph|Words you half remember|Short ones fit inside your own sentence.
The fog crept in like a thief. What does the simile suggest?|Something is being taken in secret|It is warm|It is noisy|Pick the exact idea: secret, unwelcome, silent.
Which comment goes deepest?|Crept suggests that the danger is quiet and patient|Crept is a verb|Crept is a good word|Name it, then explain what it does.
What is zooming in?|Looking closely at one word|Reading fast|Making it bigger|Ask why that word, and not another.
How should you share out your time?|By the marks|All on question 1|Whatever is left|A mark a minute is a rough guide.
What does foreboding mean?|A feeling that something bad will come|A happy ending|A long list|It is a useful word for tense openings.
What does the word connotation mean?|What a word makes us think of|The dictionary meaning|A rhyme|Red: danger, love, anger.`);
const pap2=bankOf(`
What will you read in a GCSE Language non-fiction paper?|Two texts from different times|One long novel|Only poems|One is often from the 1800s.
What does infer mean?|Work out what is not said outright|Copy it out|Make it up|Read between the lines.
How do you sum up differences between two texts?|One point about both, with proof from each|All of one, then stop|List the verbs|Whereas, in contrast, on the other hand.
What are you comparing in the last reading question?|What the writers think, and how they show it|Which is longer|Which is older|Their views, their feelings and their methods.
Which words show a writer’s view?|Shameful, glorious, absurd|The, and, of|Tuesday, London, six|They carry a judgement.
A letter from 1850 calls the poor idle. What should you think about?|Views at that time|The ink|How long it is|Many people blamed the poor for being poor.
Which one is a fact?|The bridge opened in 1894|The bridge is lovely|Bridges are boring|A fact can be checked.
What is tone?|The feeling in the writer’s voice|How loud it is|The font|Angry, amused, bitter, tender...
What does scathing mean?|Very harsh and critical|Very kind|Very sleepy|A scathing review hurts.
Which word means the opposite of biased?|Impartial|Partial|One-sided|A judge must be impartial.
A writer uses I and my a lot. What is the effect?|It feels personal and honest|It feels like a rule book|It is a mistake|First person brings us close.
What should you do with old words you do not know?|Use the words around them|Give up|Leave the question|Context will nearly always help.
What does nostalgic mean?|Missing the past with love|Hating the past|Fearing the sea|Old travel writers often are.
Which link shows that two texts agree?|Likewise|However|Whereas|Similarly works as well.`);
const task=bankOf(`
Write a speech for your school. What do you do first?|Think about who, why and what kind|Start with a joke|Count the words|Audience, purpose, form.
Which opening is best for an article?|Imagine a city with no cars|I am going to write about cars|Cars are things|Hook them, and do not announce it.
What do you do in the counter-argument?|Give the other side, and answer it|Say sorry|Change your mind|Some may argue... Yet...
Which description is strongest?|Rain stitched the sky to the sea|It was raining a lot|The rain was very wet|One fresh image beats three tired ones.
What is a motif?|An idea or image that keeps coming back|A loud sound|A title|A ticking clock, a red scarf.
How can you make a story feel tight?|Few people, one place, a short time|Ten people|Fifty years in a page|You only have about 45 minutes.
Which sentence has the most punch?|Then nothing.|Then it was the case that there was not anything.|Nothing was there and so on.|Put a short one after some long ones.
What is a paragraph of just one line for?|To hit hard|To fill space|To be lazy|Use it once or twice.
How should a good ending feel?|Earned, and linked to the start|Like a dream|Cut off by the bell|And then I woke up is worn out.
Which one is a cliché?|As white as snow|As white as an unread page|As white as a held breath|You have heard it a hundred times.
Which verb shows how he walks?|Trudged|Went|Got|Strong verbs do more than adverbs.
What does it mean to vary your sentence openings?|Do not start them all the same way|Use only The|Start with a full stop|Try a verb, a place, a time or an adverb.
What must you leave five minutes for?|Checking|Drawing|A new story|Full stops, capitals and spelling carry marks.
Show, don’t tell: he was nervous.|He read the same line four times|He was very nervous|He felt nervous inside|What does nervous look like?`);
const crit=bankOf(`
What is a tragic hero?|A great person brought down by a flaw|A sad clown|Someone who saves the day|Macbeth is one.
What is catharsis?|Letting out strong feelings by watching a tragedy|A kind of rhyme|A happy ending|Aristotle wrote about pity and fear.
What is hubris?|Too much pride|Deep love|Great fear|It comes before a fall.
What is a foil?|A character who shows up another by contrast|A bad actor|A sword only|Banquo hears the witches too, but he does not act.
What is an antagonist?|The one who stands against the main character|The writer|The narrator|The main character is the protagonist.
What is a soliloquy?|Speaking your thoughts alone on stage|A love song|A chat between two|We hear what no one else can.
What is juxtaposition?|Placing two things side by side to contrast|Repeating a sound|A short line|Rich and poor in the same scene.
What is an oxymoron?|Two opposite words together|A long list|A question|Cruel kindness. Deafening silence. Bittersweet.
What is a semantic field?|A group of words on one topic|A big farm|A verse|Blood, wound and blade make one of violence.
What is hyperbole?|Exaggeration|Understatement|A pause|I have told you a million times.
What is a volta?|A turn in a poem|A loud line|The title|In a sonnet it often comes at line 9.
What is caesura?|A stop in the middle of a line|A stop at the end|A long word|It can feel like a gasp.
What does context mean in an essay?|The world the text came from|The number of pages|The cover|Link it to a word in the text, or it is just history.
What is an omniscient narrator?|One who knows everything|One who lies|One in the story|Omni means all.`);
const vic=bankOf(`
What was a workhouse?|Where the very poor lived and worked|A factory shop|A school for lawyers|It was made harsh on purpose.
What did the word gentleman mean to the Victorians?|A man of high class or good behaviour|Any man|A tall man|Great Expectations asks which of the two it should be.
What was the British Empire at its height?|Rule over about a quarter of the world|A football league|A ship|Look for its wealth hiding in the stories.
What did Darwin’s ideas shake?|Faith in how life was made|The price of tea|The railways|On the Origin of Species came out in 1859.
What was a wife’s money before 1870?|Her husband’s|Her own|The king’s|The law began to change with the Married Women’s Property Act.
What happened in the Industrial Revolution?|People moved to towns to work in factories|Everyone moved to farms|Ships stopped|Towns grew fast, dirty and crowded.
What did the Romantics love?|Nature and strong feelings|Machines|Rules|Wordsworth, Shelley, Blake, Keats, Byron.
What was the Jacobean age?|The time of James I|The time of Victoria|The 1960s|Jacobus is Latin for James.
What was the Great Chain of Being?|The belief that God gave everything a rank|A bridge|A prison|Killing a king broke the chain, and nature went wild.
What was a governess?|A woman who taught children in a rich home|A queen|A nurse in war|Jane Eyre was one.
What was the Gothic Revival?|A new love for old, dark, medieval style|A pop band|A war|It gave us towers, ghosts and ruins.
What was suffrage?|The right to vote|Great pain|A tax|The suffragettes fought for it.
Why did so many Victorian novels come out in parts?|They were printed in magazines each week or month|Writers were slow|Paper was banned|Readers could not wait for the next one.`);
const vocab10=bankOf(`
What does vindictive mean?|Wanting revenge|Very kind|Out of breath|Miss Havisham is vindictive.
What does tyrannical mean?|Ruling in a cruel way|Very small|Full of joy|Macbeth’s rule becomes tyrannical.
What does remorse mean?|Deep regret|Bright light|A long wait|It is stronger than sorry.
What does ephemeral mean?|Lasting a very short time|Lasting for ever|Very loud|Power is ephemeral in Ozymandias.
What does callous mean?|With no care for others|Gentle|Sleepy|Mr Birling can be callous.
What does insidious mean?|Slowly and secretly harmful|Out in the open|Very funny|A rumour can be insidious.
What does stoic mean?|Bearing pain without complaint|Always crying|Very rich|Tennyson’s soldiers are stoic.
What does visceral mean?|Felt deep in the body|Cold and planned|Made of glass|Hughes uses visceral images of war.
What does futile mean?|With no hope of success|Full of hope|Very useful|Owen thinks that the waiting is futile.
What does transgress mean?|Go beyond what is allowed|Follow the rules|Walk slowly|Victor Frankenstein transgresses the laws of nature.
What does poignant mean?|Sad in a touching way|Sharp like a pin|Very spicy|The end of Poppies is poignant.
What does usurp mean?|Take power that is not yours|Drink with noise|Give away|Macbeth usurps the throne.
What does egalitarian mean?|Believing that all are equal|Loving gold|Fond of eggs|The Inspector has egalitarian ideas.
What does ostracise mean?|Shut someone out|Welcome someone|Ride a bird|The creature is ostracised.
What does equivocate mean?|Speak in a way that hides the truth|Speak loudly|Ride a horse|The witches equivocate all the time.`);
const gram10=bankOf(`
Which one is a comma splice?|It was late, we went home.|It was late, so we went home.|It was late. We went home.|A comma cannot join two whole sentences on its own.
Which one is right?|The team’s bus is late|The teams bus is late|The teams bus’ is late|One team owns the bus.
Which one is right?|She and I went|Her and I went|Me and she went|Try each on its own: she went, I went.
Which one uses whom rightly?|To whom did you speak?|Whom is there?|Whom ate it?|Him and whom both end in m: you spoke to him.
Which sentence is in the subjunctive?|If I were you, I would go|If I was late, sorry|I am you|It is for wishes and things that are not real.
Which one is a fragment used for effect?|Silence. Total silence.|It was silent.|The room was silent, and dark.|There is no main verb.
What is wrong here: Running for the bus, my hat fell off?|It says that the hat was running|Nothing|The spelling|It is called a dangling participle.
Which one is right?|Fewer mistakes, less noise|Less mistakes, fewer noise|Fewer noise, less mistakes|Fewer for things you can count.
Which one uses a colon well?|He wanted one thing: revenge.|He wanted: revenge.|He: wanted revenge.|A whole sentence should come before it.
Which one is right?|It’s lost its lid|Its lost it’s lid|It’s lost it’s lid|It has lost the lid that belongs to it.
Which one is right?|I should have gone|I should of gone|I should off gone|It sounds like of, but it is have.
Which word is right: The rain will not ___ my plans?|affect|effect|afect|Affect is the verb nearly every time.
Which word is right: a matter of ___?|principle|principal|princeple|The principal is the head. A principle is a rule you live by.
Which word is right: She is ___ to win?|determined|determind|ditermined|It has determine inside it.`);

COURSE[10].english=[
/* ---- autumn term ---- */
wk('Welcome to GCSE: how to write about books','Say it. Prove it. Explain it.','','crit[ical]/icle/ickal contex[t]/te/st evalu[ation]/asion/aition assess[ment]/mant/mint quot[ation]/asion/aition exten[ded]/did/dead respon[se]/ce/ze literat[ure]/cher/chure','books',crit,essay,analy,vocab10),
wk('Macbeth: a hero falls','What would you do for a crown?','','ambit[ion]/ian/oin treas[on]/en/un proph[ecy]/isy/acy tyra[nny]/ny/nney valian[t]/te/nt trag[edy]/idy/ady hamar[tia]/sha/tea regi[cide]/side/sside','crown',mac10,mac10,macb,crit),
wk('Macbeth: Lady Macbeth','Strong, or breaking?','','ruth[less]/les/liss manip[ulative]/alative/ulitive masculi[nity]/naty/nnity femin[inity]/anity/innity consc[ious]/ous/iouse somnamb[ulist]/ulest/alist guil[t]/lt/tt despa[ir]/re/ire','candle',mac10,mac10,vocab10,gram10),
wk('Macbeth: witches and fate','Did they make him do it?','','supernat[ural]/urel/chural equivo[cate]/kate/cait appari[tions]/sions/cians parad[ox]/ocks/oxe dest[iny]/iney/eny predes[tined]/tind/tinned malev[olent]/olant/alent chao[tic]/tick/ttic','crystal-ball',mac10,macb,crit,vic),
wk('Fiction paper: language','Which word, and why that one?','','connot[ation]/asion/aition figur[ative]/itive/ativ personi[fication]/fikation/ficasion adject[ive]/iv/ave onomat[opoeia]/opia/apoeia simi[le]/ly/lie tech[nique]/neek/nieque effect[ively]/ivly/avely','magnifying-glass-tilted-left',pap1,pap1,analy,crit),
wk('Fiction paper: structure','Where does the camera point?','','sequ[ence]/ance/ense focu[s]/ss/se transi[tion]/sion/cion perspect[ive]/iv/ave cycl[ical]/icle/ickal tens[ion]/tion/ian clima[x]/xe/cks foreshad[owing]/oeing/owwing','movie-camera',pap1,pap1,crea,crit),
wk('Fiction paper: do you agree?','Yes, to an extent. Here is why.','','stat[ement]/emant/ment agre[ement]/emant/amant convinc[ingly]/ingley/ngly suffic[ient]/iant/ent justif[y]/ey/ie evide[nt]/ant/nte substan[tiate]/ciate/tate extr[act]/akt/actt','balance-scale',pap1,essay,analy,vocab10),
wk('Write a story in 45 minutes','Few people, one place, one change.','','descrip[tive]/tiv/tave moti[f]/ff/fe protag[onist]/anist/onest resolut[ion]/oin/ian metaphor[ical]/icle/ickal vivid[ly]/ley/lly pers[ona]/onna/onah atmosph[ere]/eer/ear','fountain-pen',task,task,crea,pap1),
wk('Power: Ozymandias and My Last Duchess','Proud men, and what is left of them.','','arrog[ant]/ent/int coloss[al]/le/el transi[ent]/ant/unt sove[reign]/rein/raign ped[estal]/istal/estle jeal[ous]/uss/us possess[ive]/iv/ave dram[atic]/attic/atick','ringed-planet',power,power,poet,crit),
wk('Power: London and The Prelude','Trapped in a city. Tiny in the hills.','','mana[cles]/kles/cals corr[uption]/uptian/upsion subl[ime]/ihm/yme Roman[ticism]/tisism/ticizm oppress[ive]/iv/ave chart[ered]/erd/erred wild[erness]/erniss/ernes humil[ity]/aty/itty','mountain',power,power,vic,unseen),
wk('Conflict: the Light Brigade and Exposure','Glory, or just the cold?','','cav[alry]/elry/alrey blun[dered]/derd/dared patri[otic]/ottic/atic merci[less]/les/liss brig[ade]/aid/aide honou[r]/re/rr exposu[re]/er/rre propag[andist]/endist/andest','horse-face',conflict,conflict,poet,vocab10),
wk('Conflict: Remains and War Photographer','What they cannot forget.','','trau[ma]/mah/mma desens[itised]/atised/ertised photog[rapher]/rafer/raper colloqu[ial]/iel/al haunt[ing]/in/eing flash[backs]/bax/bakks indif[ferent]/ferant/erent memor[ies]/ys/eys','camera',conflict,conflict,crit,gram10),
wk('Conflict: Poppies and Kamikaze','Those who wait at home.','','sorr[ow]/oe/oh famil[ial]/iel/yal sacri[fice]/fise/fyce shame[ful]/full/fall sens[ory]/ery/ary matern[al]/el/le nostal[gia]/ja/gea griev[ance]/ence/anse','bouquet',conflict,conflict,unseen,poet),
back(10,'Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
wk('Compare poems like an examiner','Both. But one...','','compar[ative]/itive/ativ similar[ities]/itys/aties contras[ting]/teing/tinng themat[ic]/ick/tic junct[ion]/oin/ian correspo[nd]/und/nde diverg[ent]/ant/int interw[oven]/ovan/ovven','link',power,conflict,essay,unseen),
wk('Checking Out Me History and The Emigrée','Who tells the story of who you are?','','colon[ialism]/alism/ializm identi[ties]/tys/teys emig[rant]/rent/rint phon[etic]/ettic/etick defi[ant]/ent/unt heri[tage]/tidge/tige erad[icate]/ikate/acate celeb[rate]/rait/erate','globe-showing-europe-africa',power,conflict,rhet,vocab10),
wk('Frankenstein: playing God','Just because you can, should you?','','scien[tific]/tiffic/cific galvan[ism]/izm/issm obses[sion]/ion/tion crea[ture]/cher/chure transg[ress]/res/rice isola[tion]/sion/cion catas[trophe]/trophy/trofe unnatur[al]/el/le','high-voltage',frank,frank,goth,vic),
wk('Frankenstein: who is the monster?','He was good. Misery made him a fiend.','','benevo[lent]/lant/lunt rejec[tion]/sion/cion mons[trous]/terous/trus abando[ned]/nd/nned compan[ionship]/onship/ianship veng[eance]/ance/ence wretch[ed]/id/edd narra[tive]/tiv/tave','brain',frank,frank,crit,vocab10),
wk('Non-fiction paper: read between the lines','What does it say? What does it mean?','','infer[ence]/ance/rence synthe[sis]/sys/siss implic[ation]/asion/aition summar[ise]/ice/iez statis[tical]/ticle/tickal impar[tial]/cial/shal editor[ial]/iel/yal chronic[le]/ul/el','newspaper',pap2,pap2,view,gram10),
wk('Non-fiction paper: compare two views','Two writers, two centuries, one topic.','','viewp[oint]/oynt/ointe attitu[de]/ed/dde scath[ing]/eing/in centu[ries]/rys/reys outrag[eous]/ious/ous compas[sionate]/ionate/tionate dismis[sive]/ive/siv judge[mental]/mentle/mentel','envelope',pap2,pap2,view,vic),
wk('Write to argue','Some will say no. Answer them.','','persu[asion]/ation/acion counter[argument]/arguement/argumant undeni[able]/ible/abel essen[tial]/cial/shal urg[ency]/ancy/encey hypo[thetical]/theticle/thettical anecd[ote]/oat/otte outr[age]/idge/aige','megaphone',task,rhet,view,pap2),
wk('Blood Brothers: two mothers','One has money. One has children.','','supersti[tious]/cious/tous depri[vation]/vasion/vaition privil[ege]/edge/age ineq[uality]/uallity/uolity adop[tion]/sion/cion catal[ogue]/ouge/oge narrat[or]/ir/ar pover[ty]/tey/ti','baby',blood,blood,insp,crit),
wk('Blood Brothers: the price to pay','Was it fate, or was it class?','','inevit[able]/ible/abel unempl[oyment]/oymant/oiment addic[tion]/sion/cion depress[ion]/tion/ian recess[ion]/tion/ian opport[unity]/unaty/untity environ[ment]/mant/mint friend[ship]/shipp/chip','musical-notes',blood,blood,vocab10,gram10),
wk('Unseen poetry: be brave','Start with what you feel. Then ask how.','','unpred[ictable]/ictible/ictabel tentat[ive]/iv/ave rhyth[mic]/mick/mmic asson[ance]/ence/anse allit[eration]/aration/erasion connota[tions]/sions/cians stan[zas]/zers/sas subtl[ety]/aty/itty','scroll',unseen,unseen,poet,crit),
wk('Grammar for top marks','Every slip costs. Check it.','','subjunc[tive]/tiv/tave partici[ple]/pal/pel auxil[iary]/iery/ary preposit[ion]/oin/ian conjunct[ion]/oin/ian tens[es]/is/ess modif[ier]/yer/iar synta[x]/cks/xe','memo',gram10,gram10,punct8,clause6),
back(10,'Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
wk('The Sign of Four: the detective','You see, but do you observe?','','detect[ive]/iv/ave deduc[tion]/sion/cion observ[ation]/asion/aition mysteri[ous]/us/ouse elimin[ate]/ait/aite forens[ic]/ick/sic ration[al]/le/el methodi[cal]/cle/kal','footprints',sign,sign,hyde,vic),
wk('The Sign of Four: treasure and empire','Whose treasure was it?','','imper[ial]/iel/eal trea[sure]/zure/sher exoti[cism]/sism/cizm greed[ily]/ely/illy steam[boat]/bote/boatt pur[suit]/sute/soot inher[itance]/itence/atance convic[ted]/tid/kted','gem-stone',sign,sign,vic,crit),
wk('Pride and Prejudice: first impressions','Never trust the first ball.','','impress[ions]/ians/tions prejud[iced]/ised/isced eligi[ble]/bel/bal propos[al]/le/el acquain[tance]/tence/tanse civil[ity]/aty/itty propr[iety]/iaty/eity entail[ment]/mant/mint','ring',pride,pride,vocab10,semi),
wk('Pride and Prejudice: minds that change','Till this moment I never knew myself.','','mortif[ied]/yed/ide reputa[ble]/bel/bal iron[y]/ey/ie marr[iage]/age/idge condes[cending]/ending/sending sincer[ity]/aty/itty indep[endent]/endant/andent prud[ent]/ant/int','envelope',pride,pride,crit,vic),
wk('Great Expectations: Pip','A boy, a graveyard and a file.','','expec[tations]/tasions/tetions conv[ict]/ikt/icte blacks[mith]/myth/mithe ungrate[ful]/full/fall asham[ed]/id/eyd marsh[es]/is/as benefac[tor]/ter/tar gentle[man]/mun/mann','headstone',great,great,carol,vic),
wk('Great Expectations: Miss Havisham','The clocks stopped at twenty to nine.','','jilt[ed]/id/tid decay[ed]/id/ied eccen[tric]/trick/ttric bitter[ness]/nes/niss reveng[eful]/ful/efull cobw[ebs]/ebbs/ebz spect[ral]/rel/rle heartb[roken]/roaken/rokin','spider-web',great,great,goth,crit),
wk('The Merchant of Venice: the bond','A pound of flesh. No more, no less.','','merch[ant]/ent/unt usur[y]/ey/ie bankr[upt]/upped/uppt antis[emitism]/emitizm/emetism preju[dicial]/ditial/dishal glist[ers]/urs/ars courtr[oom]/ume/oome collat[eral]/erel/oral','balance-scale',merch,merch,rhet,vocab10),
wk('The Merchant of Venice: mercy','Justice, or kindness?','','merc[iful]/ifull/yful qual[ity]/aty/itty disgui[sed]/zed/ssed hypocr[itical]/iticle/atical forg[iveness]/ivness/iveniss legal[ly]/ley/y tole[rance]/rence/ranse ambiv[alent]/alant/elent','classical-building',merch,merch,crit,vic),
wk('Learn quotations','Short ones. Say them out loud.','','quota[tions]/sions/cians memor[ise]/ice/yse recal[l]/le/ll relev[ant]/ent/unt embed[ded]/did/ed selec[tive]/tiv/tave repea[tedly]/tidly/tedley know[ledge]/lege/ledg','brain',mac10,insp,carol,hyde),
wk('Words for clever essays','Swap shows for reveals. Swap sad for desolate.','','epito[mises]/mices/misis exempl[ifies]/ifys/afies ephem[eral]/erel/iral insid[ious]/ous/eous poign[ant]/ent/iant microc[osm]/ozm/ossm juxt[apose]/apoze/ipose under[mines]/mynes/minds','thinking-face',vocab10,vocab10,vocab9,roots),
wk('Mock exam week','Read the question twice. Underline three words.','','revis[ion]/tion/ian timet[able]/abel/ible nerv[ous]/ouse/us mock[ery]/ary/erry prepar[ation]/asion/eration manag[eable]/ible/abel instruc[tions]/sions/cians highl[ight]/ite/yte','alarm-clock',pap1,pap2,task,gram10),
wk('Ready for Year 11','You are half way to your GCSEs.','','achiev[able]/ible/abel resil[ience]/iance/ence indepen[dence]/dance/dense matur[ity]/aty/itty determ[ination]/anation/inasion intell[ectual]/ectuel/actual aspir[ation]/asion/aition proficien[cy]/sy/cey','graduation-cap',crit,vocab10,vocab8,nine),
back(10,'The whole year look back',1,38,'trophy','This is everything you learned in Year 10. Well done for getting here!')
];

KIT.E10={mac10,power,conflict,frank,blood,sign,pride,great,merch,pap1,pap2,task,crit,vic,vocab10,gram10};
}
