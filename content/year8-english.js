/* YEAR 8 ENGLISH (ages 12 to 13). 39 weeks, five lessons in every week.
   Each week has 8 spelling words. Literature: detectives, Romeo and Juliet, Animal Farm, war poems, Romantic poets, Macbeth, voices from many lands.
   The word format is explained in course-english.js. Never move a week: saved progress uses its number. */
{
const {wk,back}=KIT.E, {bankOf}=KIT.E5, {semi,syn,clause6,passive}=KIT.E6, {essay,sent7,rhet,poet,goth,plot,roots,hist,real,vocab}=KIT.E7;
/* ---- books and plays ---- */
const detect=bankOf(`
Who wrote the Sherlock Holmes stories?|Sir Arthur Conan Doyle|Agatha Christie|Charles Dickens|He was a doctor too.
Who tells most of the Holmes stories?|Dr Watson|Holmes|Moriarty|He is amazed, and so are we.
Where does Sherlock Holmes live?|221B Baker Street|10 Downing Street|Scotland Yard|Fans still write to that address.
Who made up Hercule Poirot and Miss Marple?|Agatha Christie|Conan Doyle|Mary Shelley|She sold about two billion books.
What is a red herring?|A false clue|A dead body|A smoked fish in court|It leads you the wrong way.
What is an alibi?|Proof you were somewhere else|A weapon|A false name|It is Latin for elsewhere.
What does deduce mean?|Work it out from clues|Take a guess|Take away|Mud on his boots, so he came by the lane.
What is a motive?|The reason for a crime|The getaway car|The weapon|Money, love or revenge.
What is a locked-room mystery?|A crime where no one could get in or out|A story about keys|A prison tale|How did they do it?
Why have a sidekick like Watson?|He asks what we want to ask|To carry bags|To be the villain|The detective can then explain.
What is the denouement?|The part where all is explained|The first clue|The crime|It is French for untying a knot.
Who is Moriarty?|Holmes’s great enemy|His brother|His doctor|Holmes calls him the Napoleon of crime.
What does a cliffhanger make you do?|Read on|Stop|Skip back|It ends just as danger strikes.
Which one is a clue and not an opinion?|The dog did not bark|He looks mean|I do not trust her|So the dog knew the person!`);
const romeo=bankOf(`
Which two families are enemies?|Montague and Capulet|Holmes and Watson|Lancaster and York|Romeo is a Montague.
Where is Romeo and Juliet set?|Verona, in Italy|Athens|London|Then Romeo is sent away to Mantua.
“Two households, both alike in ___”|dignity|danger|darkness|It is the first line. It is a sonnet too.
What does star-crossed mean?|Fate is against them|They love the stars|They are famous|We know the end from the start.
“Wherefore art thou Romeo?” What does she ask?|Why are you called Romeo?|Where are you?|Who is there?|Wherefore means why.
Who marries them in secret?|Friar Laurence|The Nurse|Prince Escalus|He hopes it will end the feud.
Who kills Mercutio?|Tybalt|Romeo|Paris|“A plague o’ both your houses!”
Why is Romeo sent away?|He killed Tybalt|He stole a horse|He sang too loudly|The Prince lets him live, but not in Verona.
Who do Juliet’s parents want her to marry?|Paris|Mercutio|Benvolio|She has no say in it.
What goes wrong with the letter?|It never gets to Romeo|It is in Latin|Juliet burns it|So he thinks she is dead.
“But soft, what light through yonder window breaks? It is the east, and Juliet is the ___.”|sun|moon|star|It is a metaphor: she is his light.
What kind of play is it?|A tragedy|A comedy|A history|It ends in death, and it could have been stopped.
What ends the feud?|The deaths of both children|A battle|A wedding feast|Both fathers shake hands, too late.
What is a foil?|A character who shows up another by contrast|A kind of sword only|A wrapper|Calm Benvolio makes Tybalt look wilder.`);
const macb=bankOf(`
Who does Macbeth meet on the heath?|Three witches|Three kings|Three knights|“When shall we three meet again?”
What do the witches say he will be?|King|A ghost|A beggar|He begins to want it.
“Fair is foul, and foul is ___.”|fair|fog|fear|Nothing is what it seems.
Who pushes Macbeth to kill?|Lady Macbeth|Banquo|Macduff|She says he is not a man if he does not.
Who is killed in his bed?|King Duncan|Banquo|Macduff|He was their guest.
What does Macbeth see in the air?|A dagger|A crown|A bird|“Is this a dagger which I see before me?”
What does Lady Macbeth try to wash off?|Blood that is not there|Ink|Mud|“Out, damned spot!”
Whose ghost comes to dinner?|Banquo’s|Duncan’s|Hamlet’s|Only Macbeth can see it.
What moves to Dunsinane?|Birnam Wood|The sea|A mountain|Soldiers carry branches.
Who kills Macbeth?|Macduff|Malcolm|Banquo|He was not born in the usual way.
What is Macbeth’s fatal flaw?|Ambition|Kindness|Laziness|It drives him on and pulls him down.
Which king liked plays about witches and Scotland?|James I|Henry VIII|Charles II|He was king when it was written, about 1606.
Which motif comes back again and again?|Blood|Gold|Roses|Sleep and darkness do too.
What is a soliloquy for?|To hear what a character really thinks|To rest the actors|To change the set|No one else on stage can hear.`);
const farm=bankOf(`
Who wrote Animal Farm?|George Orwell|H. G. Wells|Roald Dahl|It came out in 1945.
Who runs Manor Farm at the start?|Mr Jones|Napoleon|Boxer|He drinks and forgets to feed them.
Which animals take charge?|The pigs|The horses|The sheep|They are the cleverest.
Whose dream starts it all?|Old Major’s|Snowball’s|Squealer’s|He is an old prize boar.
Who chases Snowball away?|Napoleon’s dogs|The men|Boxer|He had raised them in secret.
What does Boxer always say?|I will work harder|I will rest|I am king|He trusts too much.
What happens to Boxer in the end?|He is sold to be killed|He gets a field|He is made leader|The pigs buy drink with the money.
What is Squealer good at?|Twisting the truth|Digging|Singing|He can turn black into white.
“All animals are equal, but some animals are more ___ than others.”|equal|hungry|clever|It makes no sense, and that is the point.
What is an allegory?|A story that stands for something else|A sad poem|A list|The farm stands for Russia after 1917.
Who does Napoleon stand for?|Stalin|Churchill|Lincoln|Snowball is like Trotsky.
What do the rules on the barn wall do?|Change bit by bit|Stay the same|Fall off|Few of the animals can read well enough to be sure.
What is satire?|Making fun to show what is wrong|A kind of horse|A war film|It makes you laugh, then think.
What can the animals not see at the end?|Any difference between pigs and men|The farm|The food|They look from pig to man, and man to pig.
What is propaganda?|One-sided messages to control what people think|News you can check|A play|The sheep repeat it.`);
/* ---- poems ---- */
const war=bankOf(`
Who wrote Dulce et Decorum Est?|Wilfred Owen|Rupert Brooke|John Keats|He died a week before the war ended.
What does the title Dulce et Decorum Est come from?|A Latin line that says it is sweet and right to die for your country|A French song|A map|Owen calls it the old Lie.
Who wrote “If I should die, think only this of me”?|Rupert Brooke|Wilfred Owen|Siegfried Sassoon|It is The Soldier, from 1914.
“Bent double, like old beggars under sacks.” What does it do?|Shows young men worn out|Makes them heroes|Makes us laugh|It is a simile, and it is not what we expect.
Where did Owen meet Sassoon?|In a hospital for shell shock|At school|In Paris|It was Craiglockhart, in Edinburgh.
Who wrote In Flanders Fields?|John McCrae|Ted Hughes|Tennyson|He was a doctor from Canada.
Which flower does that poem make famous?|The poppy|The rose|The lily|It grew where the ground was torn up.
Who wrote The Charge of the Light Brigade?|Tennyson|Owen|Wordsworth|“Into the valley of Death rode the six hundred.”
What is the beat of “Half a league, half a league” like?|Horses galloping|A clock|A lullaby|Say it out loud.
How do poems from 1914 and 1917 differ?|Early ones are proud and later ones are bitter|They do not|Later ones are funny|They had seen the trenches.
“The monstrous anger of the guns.” What is this?|Personification|A simile|A pun|Guns are given a feeling.
Why might a poet use half rhyme, such as eyes and bless?|To make us uneasy|By mistake|To make it jolly|It never quite settles.
Whose war poems tell of those left at home, too?|Jessie Pope and Vera Brittain|Homer|Shakespeare|They saw war in opposite ways.
Which word is a euphemism for died?|fell|bled|shot|It makes it sound softer.`);
const romant=bankOf(`
Who wandered “lonely as a cloud”?|William Wordsworth|William Blake|Lord Byron|He saw a crowd of golden daffodils.
Who wrote The Tyger?|William Blake|John Keats|Tennyson|“Tyger Tyger, burning bright.”
Who wrote Ozymandias?|Percy Bysshe Shelley|Keats|Owen|He was married to Mary Shelley.
What is left of Ozymandias?|A broken statue in the sand|A palace|A city|“Look on my Works, ye Mighty, and despair!”
What is ironic about Ozymandias?|He said his work would last, and it is gone|He was poor|He was a poet|Power does not last.
What did the Romantic poets love?|Nature, feeling and freedom|Factories and rules|Cars and jokes|They wrote about 1790 to 1830.
Who wrote “Season of mists and mellow fruitfulness”?|John Keats|Blake|Shelley|It is To Autumn.
What did the Ancient Mariner shoot?|An albatross|A whale|A seal|Coleridge wrote it.
“Water, water, every where, nor any drop to ___.”|drink|sink|swim|Sea water makes you thirstier.
What does Blake’s London show?|Poor and sad people|A sunny park|A royal wedding|“Marks of weakness, marks of woe.”
Which word means so grand it scares you a little?|sublime|subtle|simple|Think of mountains and storms.
What is an ode?|A poem that praises something|A joke|A play|Ode to a Nightingale is one.
What is the beat of a line with five da-DUMs called?|Iambic pentameter|Free verse|A haiku|Shall I compare thee to a summer’s day?
What is enjambment?|A line runs on to the next with no stop|A full stop|A rhyme|It can feel like falling or flowing.
What is an extended metaphor?|One that goes on through the poem|A long word|A simile with as|Life is a journey, all the way down.`);
const world=bankOf(`
Who wrote “Still I Rise”?|Maya Angelou|Malala|Mary Shelley|“You may trod me in the very dirt, but still, like dust, I’ll rise.”
Who wrote Things Fall Apart?|Chinua Achebe|Ngozi Adichie|Nelson Mandela|It is about an Igbo village when the British came.
Who wrote “Half-Caste”, about words that hurt?|John Agard|Benjamin Zephaniah|Keats|He was born in Guyana.
Which poet from Birmingham wrote Talking Turkeys?|Benjamin Zephaniah|Wilfred Owen|Simon Armitage|He performed with a reggae beat.
Who was the first Asian to win the Nobel Prize for Literature?|Rabindranath Tagore|Salman Rushdie|Confucius|He won it in 1913.
Who wrote The Diary of a Young Girl?|Anne Frank|Malala|Jane Austen|She hid in Amsterdam for two years.
What does dual heritage mean?|Having roots in two cultures|Having two houses|Being a twin|Many great writers have it.
Why might a poet write in dialect?|To be proud of their own voice|They cannot spell|To be hard|Words carry who you are.
What is a translation?|The same text in another language|A summary|A film|Some things are lost, and some are found.
What is a ghazal?|A poem of couplets from Arabic and Persian|A soup|A play|The poet’s name is often in the last lines.
Which old Indian epic tells of a great family war?|The Mahabharata|The Odyssey|Beowulf|It is the longest poem in the world.
Who wrote A Hundred Years of Solitude, about a village where magic is normal?|Gabriel García Márquez|Paulo Freire|Dante|It is called magic realism.
What does “the danger of a single story” warn about?|Knowing only one side of a people|Reading twice|Short books|Chimamanda Ngozi Adichie said it.
Which form came from Malaysia and repeats whole lines?|The pantoum|The sonnet|The limerick|Lines 2 and 4 come back as lines 1 and 3.`);
/* ---- writing craft ---- */
const craft8=bankOf(`
Which opening is in medias res?|The rope snapped.|My name is Sam.|Once there was a town.|We land in the middle.
Which one shows fear and does not tell?|Her key scraped round the lock.|She was afraid.|She felt very scared.|Show it with what the body does.
Which verb is strongest?|He staggered home.|He went home.|He walked home badly.|One exact verb beats two weak words.
“I never told her the truth about the well.” What does this do?|Makes us ask questions|Ends the story|Explains it all|Secrets pull us in.
What is a flashback?|A scene from earlier|A bright light|The last scene|Use a smell or a sound to start it.
What is an unreliable narrator?|One we cannot fully trust|One who is late|One who is kind|They may lie, or not understand.
Which one uses the weather to show mood?|The fog pressed its face to the glass.|It was foggy.|Fog is cloud on the ground.|It feels like someone is there.
What does free indirect style do?|Slips a character’s thoughts into the narration|Uses only speech|Has no verbs|How dare he? She slammed the door.
Which one varies the sentence length for effect?|We searched the woods, the river, the old barn by the road. Nothing.|We searched. We looked. We went.|We searched and searched and searched and then we stopped.|A long one, then one word.
What is a semantic field?|A group of words about one thing|A place to play|A rule|Grave, cold and bone all speak of death.
What is juxtaposition?|Two opposites side by side|A joint in the body|A rhyme|A wedding dress in a scrapyard.
What does it mean to edit?|Make it better: cut, move, change|Check only the spelling|Write it again the same|Read it out loud first.
Which detail tells us most about a man?|He wore odd socks and a perfect tie.|He had hair.|He was a man.|Pick what makes us wonder.
What is a cyclical ending?|It comes back to the start|It rides a bike|It has no end|The same door, but she has changed.
How do you punctuate a new speaker?|Start a new line|Use a dash|Do nothing|New speaker, new line.`);
const punct8=bankOf(`
Which one is right?|I have three aims: to eat, to read and to sleep.|I have: three aims to eat, to read and to sleep.|I have three aims; to eat, to read and to sleep.|A colon comes after a full sentence.
Which one uses a semicolon well?|Tom likes tea; Ana likes coffee.|Tom; likes tea and coffee.|Tom likes; tea.|Both sides could be sentences.
Which one is right?|The team, who were soaked, went on.|The team who, were soaked went on.|The team, who were soaked went on.|Put a comma on both sides.
“The children who were late missed the bus.” Who missed it?|Only the late ones|All the children|Nobody|With no commas, it tells you which ones.
What does an ellipsis do?|Trails off or builds suspense|Ends a list|Shouts|Three dots, no more.
Which one is right?|a man-eating shark|a man eating shark, for a fish that eats people|a-man eating shark|The hyphen joins the two words.
What do brackets do?|Add something extra|Show who is speaking|Join words|You could take it out.
Which one is right?|James’s bag|Jame’s bag|Jamess’ bag|Add ’s, even after an s.
Which one is right?|The data shows a clear rise, which is good news.|The data shows a clear rise which, is good news.|The data, shows a clear rise which is good news.|The comma goes before which.
What does a dash do?|Adds a sharp break|Makes a word plural|Ends a question|He opened the box – empty.
Which one is right?|“Stop,” she said, “or I will scream.”|“Stop,” she said, “Or I will scream.”|“Stop”, she said, or I will scream.”|It is one sentence, so no new capital.
Which list needs semicolons?|Leeds, in Yorkshire; Bath, in Somerset; and Ely.|eggs, milk and tea|red, blue and green|The items have commas inside them.
Which one is a full sentence?|Although it rained, we played.|Although it rained.|Playing in the rain.|The first one has a main clause.
Which one is right?|Neither of the boys was there.|Neither of the boys were there, in formal writing.|Neither of the boys be there.|Neither means not one, so was.
Which one avoids a double negative?|I did not see anyone.|I did not see no one.|I never saw nobody.|Two nots make a yes.`);
const vocab8=bankOf(`
“He was a tyrannical leader.” What does tyrannical mean?|cruel and unfair|small and shy|very popular|Like a tyrant.
“She was melancholy all autumn.” What does melancholy mean?|sad for a long time|full of joy|very busy|It comes from Greek for black bile.
“The witch was malevolent.” What does malevolent mean?|wishing harm|wishing well|very old|Mal is bad.
“A tale of remorse.” What does remorse mean?|deep regret|great wealth|a race|You wish you had not done it.
“His hubris led to his fall.” What does hubris mean?|too much pride|bad luck|a loose stone|He thought he was above the gods.
“The feud was futile.” What does futile mean?|pointless|exciting|old|It got them nowhere.
“She gave a candid reply.” What does candid mean?|honest and open|sweet|secret|No hiding.
“They were oppressed for years.” What does oppressed mean?|kept down by cruel power|helped|paid|Press is in the middle.
“An impulsive boy.” What does impulsive mean?|acts with no thinking first|very strong|always late|Romeo is like this.
“The town was desolate.” What does desolate mean?|empty and sad|crowded|clean|No one was left.
“He was complicit in the crime.” What does complicit mean?|helped with it or let it happen|a victim of it|not there|He knew and said nothing.
“Her resilience amazed us.” What does resilience mean?|the power to recover|good looks|a loud voice|She got up again.
“An obscure poet.” What does obscure mean?|not well known|very famous|rude|It can also mean hard to see.
“They plotted a rebellion.” What does rebellion mean?|a fight against rulers|a party|a law|The animals had one.
“The speech was provocative.” What does provocative mean?|meant to cause a reaction|very dull|too quiet|It provokes you.`);
const media=bankOf(`
What does AIDA stand for in adverts?|Attention, interest, desire, action|Art, ink, design, audience|All in, do ask|It is the path from look to buy.
“Nine out of ten cats prefer it.” What is this?|A statistic|A pun|A metaphor|Ask: which ten cats?
What is clickbait?|A headline made to get clicks|A fishing trip|A mouse|You won’t believe what happened next!
Which newspaper style has short words and big photos?|A tabloid|A broadsheet|A novel|Broadsheets are longer and more formal.
What is an influencer paid to do?|Make followers want things|Write laws|Read the news|They must say when it is an advert.
What does it mean to crop a photo?|Cut some of it out|Add colour|Print it|What was left out?
What is an editorial?|An article that gives the paper’s view|A list of jobs|A weather map|It is opinion, not news.
Whose view was left out of a report on schools with no pupils in it?|The pupils’|The head’s|The writer’s|Ask who was not asked.
“Crowd” or “mob”: which one makes you afraid?|mob|crowd|both the same|One word can take sides.
What is a byline?|The writer’s name|The last line|A road|It says who to trust or blame.
How do you check a story?|See if other good sources say the same|Count the likes|Ask who shared it|Look for the first source.
What is a target audience?|The people it is made for|The people who hate it|Everyone alive|Look at the words, the colours and where it is.
What is satire on the news?|Jokes that show what is wrong|Fake news to trick you|Sport|You are meant to know it is a joke.
What does tone tell you in an article?|How the writer feels about it|How long it is|Who printed it|Angry, amused, worried...`);
const analy=bankOf(`
Which word means shows without saying?|implies|states|repeats|The reader has to infer.
Which sentence is the best analysis?|The verb “crawled” makes the time feel endless.|“Crawled” is a verb.|The writer uses a word.|Name it, then say what it does.
What does ambiguity do for a reader?|Lets it mean more than one thing|Makes it wrong|Makes it short|We have to choose, or hold both.
What do you do with a long quotation?|Cut it down with ...|Copy it all|Leave it out|Keep only the words you will talk about.
Which word begins a comparison?|Similarly|Firstly|Because|Whereas begins a contrast.
What is context?|What was going on when it was written|The blurb|The font|It changes what we see in it.
Which phrase links to the writer’s purpose?|This is to make the reader question...|This is on page 4|I enjoyed this|Why did they do it?
Which one is a thesis?|Shakespeare shows that haste is deadly.|I will write about Romeo.|Romeo is a boy.|It is one clear argument for the whole essay.
What should each paragraph have?|One main idea|Ten quotations|A joke|Link it to your thesis.
Which one is more precise than “shows”?|criticises|says|does|Warns, mocks, praises and questions work too.
What is a tentative phrase?|Perhaps this hints at...|This is a fact|Obviously|It shows you are thinking.
What does structure mean in a text?|The order and shape of it|The spelling|The paper|What comes first? What is held back?
“On the one hand... on the other...” What do you add next?|Which side is stronger, and why|A third hand|The end|Judge it.
How do you write the title of a play by hand?|Underline it|In red|In a box|In type, use italics.`);
const mixL8=()=>[detect,romeo,macb,farm,war,romant,world][KIT.R(0,6)](), mixW8=()=>[craft8,punct8,vocab8,media,analy][KIT.R(0,4)]();
KIT.E8={detect,romeo,macb,farm,war,romant,world,craft8,punct8,vocab8,media,analy};

COURSE[8].english=[
/* ---- autumn term: detectives, Romeo and Juliet ---- */
wk('Sentence power','Long to build. Short to hit.','','par[ticularly]/ticulerly/ticulary acc[ommodate]/omodate/ommadate emb[arrass]/arass/arras nec[essary]/essery/cessary occ[asion]/assion/ation rec[eipt]/iept/eit con[science]/cience/sience rhy[thmic]/thimic/themic','pencil',craft8,sent7,punct8),
wk('Detectives: clues and lies','Look at what everyone else has missed.','','det[ective]/ectiv/ektive evid[ent]/ant/int inn[ocent]/ocant/ossent susp[icion]/ition/ission wit[ness]/niss/nes ali[bi]/by/bye inves[tigate]/tagate/tigait rev[eal]/eel/iel','magnifying-glass-tilted-left',detect,detect,vocab8),
wk('Sherlock Holmes','“You see, but you do not observe.”','','obs[ervant]/ervent/urvant ded[uction]/uktion/uxion bril[liant]/liunt/iant pec[uliar]/ulier/uliur cur[ious]/ius/eous crim[inals]/inels/anals vio[lin]/lyn/linn log[ical]/icle/icel','top-hat',detect,craft8,analy),
wk('Commas, colons and dashes','Marks are stage directions for the reader.','','sep[arately]/erately/aratly col[umn]/umm/um ellip[sis]/sus/sys apos[trophe]/trophy/trophie semi[colon]/colan/collon brac[kets]/ketts/kits quest[ionable]/ionible/ionabel excl[amation]/aimation/imation','input-symbols',punct8,punct8,semi),
wk('Write your own mystery','Plant the clue where no one will look.','','clu[eless]/less/eles prem[ises]/isis/issis for[ensic]/ensick/ansic saf[ety]/ty/etie mur[derer]/derrer/derur vic[tim]/tem/tum acc[omplice]/omplise/omplis conf[ession]/eshun/etion','police-car-light',craft8,detect,plot),
wk('Shakespeare’s tragedies','We know it will end badly. We watch anyway.','','trag[ically]/icly/icaly fa[tal]/tle/tel des[tined]/tend/tinned inev[itable]/itible/etable cat[astrophe]/astrofe/astraphe her[oine]/oyne/owine her[editary]/idetary/editery aud[iences]/iances/iensis','performing-arts',romeo,macb,analy),
wk('Romeo and Juliet: the feud','“Two households, both alike in dignity.”','','riv[alry]/elry/alrie host[ility]/illity/ilaty feu[dal]/del/dle viol[ence]/ance/ense anc[ient]/ent/iant mut[iny]/any/iney pas[sionate]/sionat/tionate enem[ies]/ys/eis','crossed-swords',romeo,romeo,vocab8),
wk('Romeo and Juliet: love and fate','It all happens in less than a week.','','des[pair]/pare/pear pas[sion]/tion/shun impul[sive]/siv/cive imp[atient]/ashent/aitient rec[kless]/less/kles bal[cony]/coney/konny adol[escent]/esent/ecent fun[eral]/arel/erel','red-heart',romeo,romeo,analy),
wk('Write a strong essay','One argument, all the way through.','','hypo[thesis]/thisis/thesiss ar[gue]/gew/ghue ass[ertion]/ersion/urtion crit[icise]/isise/icice jus[tify]/tafy/tifie sum[marise]/arise/merise con[clusion]/clution/klusion rel[evant]/ivant/event','memo',analy,analy,essay),
wk('Word families and roots','Know the root and guess the rest.','','circum[ference]/ferance/frence sub[merge]/murge/merj inter[national]/nashunal/nasional anti[biotic]/biotick/byotic auto[matic]/matick/mattic tele[communication]/comunication/communicasion micro[scopic]/skopic/scopick trans[parent]/perent/parant','books',roots,vocab8,hist),
wk('Selling you something','Every word is there to make you want it.','','adv[ertisement]/ertisment/urtisement cons[umer]/umor/oomer prod[uct]/ukt/uckt slog[ans]/uns/anns persu[asive]/avsive/asiv attr[active]/activ/aktive bar[gain]/gin/gian guar[antee]/entee/antie','shopping-cart',media,media,rhet),
wk('Speak to change minds','Say it to one person in the back row.','','eloq[uent]/uant/wuent pron[unciation]/ounciation/unsiation hesit[ate]/ait/tate rhetor[ical]/icle/ickal campa[ign]/ine/in dem[ocracy]/ocrasy/ockracy cit[izen]/izan/ezin jus[tification]/tafication/tifikation','megaphone',rhet,media,craft8),
wk('Winter tales','A fire, a voice, a long dark night.','','whis[pering]/perring/pring fro[zen]/zan/zin bliz[zard]/ard/zerd shiv[ered]/erred/ard sil[houette]/ouette/houet dist[ance]/ense/anse tw[ilight]/ylight/ilite eer[ie]/ey/rie','snowflake',goth,craft8,poet),
back(8,'Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term: Animal Farm and poems of war and nature ---- */
wk('Animal Farm: rebellion','“Four legs good, two legs bad.”','','reb[ellious]/elious/ellius revol[ution]/ucion/usion equal[ity]/aty/itie manip[ulate]/ulait/ullate com[mandment]/andment/mandmant har[vest]/vist/vast com[rade]/raid/ered opp[ression]/retion/resion','pig-face',farm,farm,vocab8),
wk('Animal Farm: power and lies','Who writes the rules?','','cor[rupt]/upt/rrupt propa[gandist]/gandest/gandast dict[ator]/ater/etor int[imidate]/imadate/immidate dec[eitful]/ietful/eitfull hyp[ocrisy]/ocricy/okrisy priv[ilege]/iledge/elege sacr[ificed]/aficed/ifised','megaphone',farm,farm,analy),
wk('Allegory and satire','It is about a farm. It is not about a farm.','','all[egory]/igory/egery sat[irical]/ericle/iricle iron[ic]/ick/ik symb[olic]/ollic/olick par[ody]/idy/oddy rid[icule]/icual/ecule moral[ity]/aty/ety fab[ulous]/ulus/ulious','performing-arts',farm,media,plot),
wk('Poems of war','“The old Lie.”','','sol[diers]/jers/diars tren[ches]/chs/shes pat[riotic]/riotick/reotic suff[ering]/ring/erring hor[rific]/ific/riffic shel[tered]/terred/tird mem[orial]/oriel/morial brav[ery]/ary/erey','military-helmet',war,war,poet),
wk('War poems: compare','Same war, two voices.','','sac[rificial]/raficial/rificiel glor[ious]/ius/eous exh[austed]/orsted/austid mis[ery]/ary/erie nob[ility]/illity/ilety futil[ity]/aty/ety com[parable]/perable/parible con[trasting]/trarsting/trassting','dove',war,analy,romant),
wk('The Romantic poets','“I wandered lonely as a cloud.”','','ex[quisite]/quisit/quizite sol[itude]/atude/itood wan[dering]/dring/derring daff[odil]/adil/odill mel[low]/oe/loe imm[ortal]/ortel/mortal grand[eur]/ure/uer trans[cend]/end/sind','blossom',romant,romant,vocab8),
wk('Power that fades: Ozymandias','“Look on my Works, ye Mighty, and despair!”','','col[ossal]/ossel/osal phar[aoh]/oah/oh stat[uesque]/uesk/yuesque ped[estal]/istal/estle arro[gance]/gence/gants anti[quity]/kwity/quitty leg[acy]/asy/icy ruth[lessly]/lesly/lessley','desert',romant,analy,poet),
wk('Rhythm, rhyme and form','Clap it. Where does it trip?','','pent[ameter]/amiter/ametre son[net]/et/nit coup[let]/lit/lett quat[rain]/rane/rayn met[rical]/ricle/ricel stress[ed]/id/d caes[ura]/oora/ure unr[hymed]/ymed/himed','drum',poet,romant,war),
wk('Voices from many lands','“Still, like dust, I’ll rise.”','','her[itage]/atage/itige id[entity]/entaty/enditty emi[grate]/grait/gratte divers[ity]/aty/ety auto[nomy]/namy/nomey lib[erty]/aty/erti prej[udice]/udise/adice tol[erance]/erence/arance','globe-showing-europe-africa',world,world,vocab8),
wk('Write your own poem','Cut every word that does no work.','','inspi[ration]/rasion/reation vis[ualise]/uallise/ulise meta[phorical]/forical/phoricle orig[inality]/anality/inallity frag[ment]/mant/mint ech[oing]/owing/oeing del[icate]/icat/acate van[ished]/isht/ishd','feather',poet,world,craft8),
wk('English is always moving','Selfie, podcast, vlog: what next?','','ab[breviation]/reviation/breviasion pod[cast]/carst/kast col[loquial]/oquial/loquiel voc[abulary]/abulery/abulry arch[aic]/aik/ayic etym[ology]/ologie/alogy ling[uistic]/uistick/wistic trans[late]/lait/lat','scroll',hist,roots,punct8),
back(8,'Spring look back',15,25,'tulip'),
/* ---- summer term: Macbeth, the real world, your own voice ---- */
wk('Macbeth: ambition','“Stars, hide your fires.”','','amb[itious]/icious/itius proph[ecy]/isy/ecie treas[on]/en/un super[stitious]/sticious/stitius thane[ship]/shipp/shyp murd[erous]/erus/rous temp[tation]/tasion/tashun dag[gers]/ers/gars','crown',macb,macb,vocab8),
wk('Macbeth: guilt','“Out, damned spot!”','','guil[ty]/ity/tey con[scious]/cious/shious hall[ucinate]/usinate/ucinait para[noid]/noyd/nowd trem[bling]/beling/blng sleep[less]/les/liss apo[logise]/ligise/logice tor[mented]/mentid/manted','candle',macb,macb,analy),
wk('Macbeth: witches and stage magic','“Double, double toil and trouble.”','','caul[dron]/drun/dren app[arition]/erition/arision equiv[ocate]/ocait/acate sin[ister]/istar/nister omin[ous]/us/ious thund[erous]/erus/eruss disg[uise]/ise/uize spec[tacular]/taculer/tackular','sparkles',macb,craft8,romeo),
wk('News: who can you trust?','Check twice. Share once.','','jour[nalist]/nelist/nallist acc[urate]/urat/erate cens[orship]/ership/orshop cred[ible]/able/ibel exag[gerated]/erated/girated controv[ersial]/ersal/urcial investi[gation]/gasion/gacion mis[information]/informasion/infermation','newspaper',media,real,analy),
wk('Travel and nature writing','Slow down until you can hear it.','','lands[capes]/caips/kapes atmo[spheric]/sferic/spherick pict[uresque]/uresk/eresque expe[dition]/dision/dission wild[life]/lyf/lief pan[orama]/arama/orammer rem[ote]/oat/ott breath[taking]/tacking/takeing','national-park',real,craft8,romant),
wk('Lives: biography and memoir','One day can tell a whole life.','','bio[graphical]/graphicle/grafical ach[ievement]/eivement/ievment influ[ential]/encial/entual perse[verance]/verence/verense disap[pointment]/ointment/pointmant det[ermined]/ermind/urmined inspi[rational]/rasional/rationel signif[icant]/icent/acant','bust-in-silhouette',real,world,vocab8),
wk('Persuade in writing','Give their best point, then beat it.','','fur[thermore]/thurmore/themore nev[ertheless]/ertheles/atheless cons[equently]/iquently/equentley ther[efore]/efour/efoar undoubt[edly]/idly/edley contr[adict]/idict/adikt res[ponsibility]/ponsability/ponsibillity benef[icial]/itial/iciel','speech-balloon',rhet,punct8,media),
wk('Dystopias: a warning','What rule would you break first?','','surv[ival]/ivel/ivil apoc[alypse]/alips/olypse author[itarian]/itarien/atarian contr[olled]/oled/ollid dys[functional]/functionel/funcional obed[iently]/iantly/ientley resist[ance]/ence/anse nucl[ear]/ar/iar','robot',plot,craft8,farm),
wk('Descriptive writing','Pick three details. Make them sing.','','lumin[ous]/us/ious intr[icate]/icat/acate vib[rant]/rent/rint ser[ene]/ean/een ab[andoned]/anduned/bandoned glim[mering]/ering/mring grac[eful]/efull/ful desc[riptive]/riptiv/reptive','artist-palette',craft8,craft8,syn),
wk('Short stories: twist and turn','The end should shock us. Then make sense.','','surp[risingly]/risingley/ryzingly unex[pected]/pectid/spected coinc[idence]/idance/edence rev[elation]/ilation/elasion conseq[uence]/uance/uense decept[ive]/iv/tive unc[anny]/any/annie res[olve]/olv/oalve','open-book',plot,craft8,detect),
wk('Grammar for effect','Rules first. Then choose.','','grammat[ical]/icle/ickal subord[inate]/inat/enate impera[tive]/tiv/tave infin[itive]/ative/itiv ambig[uity]/uaty/uitty sub[ject]/jict/jeckt rep[etitive]/etetive/ititive pro[noun]/nown/nowne','input-latin-letters',passive,clause6,punct8),
wk('Ready for Year 9','Read what you love, then one step beyond.','','indep[endent]/endant/andent know[ledge]/lege/lage inte[lligent]/ligent/lligant schol[arship]/ership/arshipp imag[inative]/anative/inativ curr[iculum]/iculam/aculum prog[ress]/res/riss lit[erature]/rature/erachure','books',mixL8,mixW8,vocab8),
back(8,'The whole year look back',1,38,'trophy','This is everything you learned in Year 8. Well done for getting here!')
];
}
