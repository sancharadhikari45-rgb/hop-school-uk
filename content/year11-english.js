/* YEAR 11 ENGLISH (ages 15 to 16). 39 weeks, five lessons in every week.
   The GCSE exam year. Each week has 8 spelling words. Literature: Romeo and Juliet, An Inspector Calls, Jekyll and Hyde, love poems, A Christmas Carol, Jane Eyre, Animal Farm, Lord of the Flies, The Tempest, Macbeth, The War of the Worlds, a taste of Othello.
   Language: both papers, forms of writing, the speaking test, letters for jobs. The word format is explained in course-english.js. Never move a week: saved progress uses its number. */
{
const {wk,back}=KIT.E, {bankOf}=KIT.E5, {semi,clause6}=KIT.E6, {essay,sent7,rhet,poet}=KIT.E7, {romeo,macb,farm,craft8,punct8,analy}=KIT.E8, {insp,hyde,carol,ado,lotf,unseen,view,crea,debate,nine}=KIT.E9, {mac10,power,conflict,pap1,pap2,task,crit,vic,vocab10,gram10}=KIT.E10;
/* ---- books and plays ---- */
const rom11=bankOf(`
How long does the story of Romeo and Juliet last?|Less than a week|A year|Six months|They meet on Sunday and die before the week is out. Everything is rushed.
What does the prologue tell us at once?|The lovers will die|They will marry kings|The feud will never end|A pair of star-crossed lovers take their life.
What does star-crossed mean?|Fate is against them|They love the night sky|They are famous|People believed that the stars ruled our lives.
Who is Tybalt?|Juliet’s hot-headed cousin|Romeo’s father|The prince|What, drawn, and talk of peace? I hate the word.
What does Mercutio say as he dies?|A plague on both your houses|Parting is such sweet sorrow|I am fortune’s fool|He blames both families for his death.
What does Romeo call himself after he kills Tybalt?|Fortune’s fool|A brave knight|A free man|He blames luck, not himself. Do we agree?
Why does Friar Laurence marry the two in secret?|He hopes that it will end the feud|He is paid in gold|He is tricked|He means well, but he acts in haste.
What does Lord Capulet do when Juliet will not marry Paris?|He threatens to throw her out|He laughs|He agrees with her|Hang, beg, starve, die in the streets. A father owned his daughter’s future.
Why does Romeo not know that Juliet is only asleep?|A letter never reaches him|He does not care|The Nurse lies to him|The messenger is shut in a house because of the plague.
What picture does Romeo use for Juliet at the window?|The sun|A dagger|A ship|It is the east, and Juliet is the sun. Light runs through the whole play.
What does Juliet mean by: What’s in a name?|A name should not matter|She has forgotten his name|She wants a new name|A rose by any other word would smell as sweet.
Who ends the play by blaming the feud?|The Prince|The Nurse|Paris|All are punished.
What form do Romeo and Juliet share when they first speak?|A sonnet|A song|A riddle|They make 14 lines together. It shows that they fit.
What does Juliet fear about their love on the balcony?|It is too rash, too sudden|It is too slow|It is too quiet|It is too like the lightning, she says.`);
const insp11=bankOf(`
What does fire and blood and anguish warn of?|War, if people do not learn|A house fire|A storm at sea|The audience in 1945 had lived through two wars.
What does Mr Birling think a man should do?|Look after himself and his own|Share all he has|Join a union|He says it just before the doorbell rings.
What is the Inspector’s chain of events?|Each person’s act led to the next|A gold necklace|A list of trains|No one alone killed her. All of them did.
How does Sheila change?|From silly girl to someone who sees clearly|From kind to cruel|She does not change|These girls aren’t cheap labour. They’re people.
What does Mrs Birling refuse to do?|Take any blame|Sit down|Pour the tea|She blames the father of the child. It turns out to be her own son.
What is the trick on Mrs Birling an example of?|Dramatic irony|Rhyme|A flashback|We guess that it is Eric before she does.
What did Gerald do for Daisy Renton?|He helped her, and then he left her|He gave her a job|He never met her|He is not all bad, and that makes the question harder.
Why does the play stay in one room and one evening?|There is no escape from the questions|The theatre was tiny|To save paint|The tension never gets a rest.
What do the older Birlings do when they think it was a hoax?|They laugh and go back to normal|They cry|They give money away|They have learned nothing.
What did Priestley want people to vote for in 1945?|A fairer country that cares for all|A new king|Longer working days|The welfare state and the NHS came soon after.
What is a mouthpiece?|A character who speaks for the writer|A kind of phone|A loud actor|The Inspector says what Priestley believes.
What does Eva Smith stand for?|Millions of ordinary workers|Rich families|The police|There are millions and millions of Eva Smiths and John Smiths.
What does the Inspector look like?|Solid, and full of purpose|Tiny and weak|Dressed as a king|He makes an impression of massiveness.
What do the stage directions say about the house?|It is large but not cosy|It is falling down|It is warm and messy|Heavily comfortable, but not cosy and homelike.`);
const hyde11=bankOf(`
Who tells most of the story of Jekyll and Hyde?|A narrator who follows Mr Utterson|Mr Hyde|A policeman|He is a careful lawyer, so we trust him, and he keeps secrets.
What does Hyde do to the little girl at the start?|He tramples over her|He gives her sweets|He saves her|He does it calmly. That is what is so shocking.
What do people feel when they see Hyde?|Disgust that they cannot explain|Love|Pity|They say that he looks deformed, but they cannot say how.
Whom does Hyde kill with a stick?|Sir Danvers Carew|Dr Lanyon|Poole|He was an old and polite gentleman. A maid saw it all.
What does Jekyll believe about people?|Man is not truly one, but truly two|All people are good|All people are the same|Good and bad live in the same person.
Why does Dr Lanyon die?|Of shock at what he saw|Hyde stabs him|He falls from a horse|He saw Hyde turn into Jekyll, and science could not explain it.
How does the front of Jekyll’s house differ from the back?|One is grand and one is ugly|One is red and one is blue|They are the same|It has two faces, just like him.
Which idea about animals frightened many Victorian readers?|Darwin’s, that we share a past with apes|That dogs can talk|That birds are clever|Hyde is ape-like. He looks like a step back.
What does fog do in the book?|It hides things, and it feels unsafe|It makes it funny|It tells the time|Setting shows the secrets of the city.
When does Jekyll start to lose control?|He turns into Hyde in his sleep|He loses his keys|He is sent to prison|He no longer needs the drink to change.
What did Victorian gentlemen care about most, in the book?|Their reputation|Their hair|Their horses|They would rather hide a crime than face shame.
What does the last chapter give us?|Jekyll’s own confession|A wedding|A trial|Only then do we hear the truth from him.
What does my devil had been long caged tell us?|Hiding evil makes it stronger|He kept a tiger|He was in jail|He came out roaring.
What is duality?|Having two sides|Being alone|Fighting with swords|It is a key word for this book.`);
const love1=bankOf(`
What has Porphyria’s lover done by the end of the poem?|He has killed her|He has married her|He has lost her letter|He strangles her with her own hair to keep that moment for ever.
What kind of poem is Porphyria’s Lover?|A dramatic monologue|A sonnet|A ballad for dancing|We hear one speaker, and we slowly learn not to trust him.
How does the speaker feel in When We Two Parted?|Cold and betrayed|Joyful|Proud|Lord Byron ends where he began: with silence and tears.
What is the setting of Neutral Tones?|A pond on a winter day|A busy market|A summer beach|Even the sun is white. The love has no colour left.
Who wrote Neutral Tones?|Thomas Hardy|Lord Byron|Seamus Heaney|He wrote novels such as Tess of the d’Urbervilles too.
What are Barrett Browning’s thoughts like in Sonnet 29?|Vines around a tree|Birds in a cage|Waves on rocks|I think of thee! Her thoughts twine and bud about him.
What does she want in Sonnet 29?|The real man, not just thoughts of him|To forget him|A garden|She asks the tree to renew its presence.
What does Shelley use to argue for a kiss in Love’s Philosophy?|Nature mixes and joins|Kisses are free|Kings do it|The fountains mingle with the river.
What is wrong in The Farmer’s Bride?|She is afraid of her husband|She is too rich|She wants more land|She was too young, and she runs away like a hare.
What does the farmer keep comparing his bride to?|Small wild animals|Flowers in a vase|Cold stars|Shy as a leveret, swift as he. A leveret is a young hare.
What does pathetic fallacy do at the start of Porphyria’s Lover?|The storm warns us of danger|It makes us laugh|It tells us the date|The sullen wind was soon awake.
What does silence stand for in When We Two Parted?|Pain that cannot be shared|A happy secret|Sleep|Their love was secret, so his grief must be too.
Which two poems both show a love that has gone cold?|Neutral Tones and When We Two Parted|Love’s Philosophy and Sonnet 29|Singh Song! and Sonnet 29|Both look back with pain.`);
const love2=bankOf(`
What does the father watch in Walking Away?|His son going off after a football match|A train leaving|His son’s wedding|Love is proved in the letting go.
Who wrote Walking Away?|Cecil Day-Lewis|Ted Hughes|Simon Armitage|He wrote it for his first son.
What did the speaker’s father do in Follower?|He ploughed fields with horses|He was a sailor|He taught maths|His shoulders globed like a full sail strung.
How do things turn round at the end of Follower?|Now the father follows the son|The son buys a farm|The horse runs off|He is old now, stumbling behind, and will not go away.
What are mother and son holding in Mother, any distance?|A tape measure|A rope swing|A kite string|It links them like the line to an astronaut.
What must the son do at the end of Mother, any distance?|Fall or fly|Go to bed|Pay her back|He is ready to leave. It is scary and exciting.
What does the speaker imagine in Before You Were Mine?|Her mother as a happy teenager|Her own wedding|A house by the sea|Carol Ann Duffy thinks that her birth ended those dancing days.
Who waits by the stream in Eden Rock?|The speaker’s parents, young again|Two strangers|His children|They may be calling him across from death.
What does crossing the stream in Eden Rock seem to mean?|Dying, and joining them|Learning to swim|Going to work|Crossing is not as hard as you might think.
What is the grandfather like in Climbing My Grandfather?|A mountain|A river|A clock|The whole poem is one long metaphor.
What do Follower and Walking Away share?|A parent and child growing apart|A war|A wedding|In one the child looks back, and in the other the father does.
What does a present tense do in a memory poem?|It makes the past feel close|It is a mistake|It makes it formal|It is as if it is happening now.`);
const love3=bankOf(`
What are the two people in Letters from Yorkshire like?|Close, but living different lives|Enemies|Twins|One digs the soil, and one writes at a screen.
What do the letters bring in Letters from Yorkshire?|Air and light|Bills|Bad news|You pour air and light into an envelope.
What do the swans teach the couple in Winter Swans?|How to stay together after a storm|How to swim|How to fight|They mate for life.
What do the couple do at the end of Winter Swans?|They hold hands|They part for ever|They feed the birds|Like a pair of wings settling after flight.
Who wrote Winter Swans?|Owen Sheers|Lord Byron|Maura Dooley|He is a poet from Wales.
Where does the speaker of Singh Song! work?|In his father’s shop|On a farm|At a school|He keeps slipping upstairs to see his new wife.
Why does Daljit Nagra use Punjabi English in Singh Song!?|To celebrate a real voice|To hide the meaning|Because he was in a rush|It is warm, funny and proud.
What do Singh Song! and Sonnet 29 share?|Joy in being in love|Anger at parents|A sad ending|Both cannot stop thinking about the one they love.
What is distance in many love poems?|Both miles and feelings|Only miles|A sum|People can be close in a room and still be far apart.
What is a volta?|A turn in the poem|The last word|A French dance only|Look for but, yet or then.
What does enjambment do between two verses?|It carries a feeling over the gap|It stops the poem|It adds a rhyme|There is no full stop, so we keep moving.
What is a good way to begin a comparison?|Say one thing that both poems do|Tell both stories|Count the lines|Both poets show that love can hurt. However...`);
const car11=bankOf(`
What is Scrooge like at the start?|Solitary as an oyster|Merry as a schoolboy|Light as a feather|An oyster is shut tight, but there may be a pearl inside.
Why does Marley wear a chain?|He made it in life, link by link|It keeps him warm|He was a prisoner|It is made of cash-boxes, keys and purses.
What does Marley say that his business should have been?|Mankind|Money|Trains|The common welfare was my business.
Which two children hide under the robe of the second ghost?|Ignorance and Want|Peter and Martha|Hope and Joy|Beware them both, and most of all beware this boy.
What does Scrooge say about the poor at first?|They had better die, and decrease the surplus population|They need a pay rise|They should all come to dinner|The ghost later throws these words back at him.
Whom was Dickens attacking with surplus population?|People who thought like Malthus|Farmers|His own readers’ children|Malthus said that there would always be too many mouths to feed.
What does the first ghost show Scrooge?|His lonely childhood|His own grave|A party next year|We start to feel sorry for him.
Why did Belle leave Scrooge?|A golden idol had taken her place|She moved to France|He forgot her birthday|He loved money more.
What do the Cratchits have that Scrooge does not?|Love and warmth at home|A big house|Fine clothes|They are happy, grateful, pleased with one another.
What does the third ghost say?|Nothing at all|Bah, humbug|Merry Christmas to all|Its silence is what frightens him.
What does Scrooge send to the Cratchits?|A prize turkey|A bill|A new clock|He wants no thanks. He laughs in secret.
What is a redemption story?|Someone bad becomes good|Someone good becomes rich|A shop sale|It is never too late to change.
Why are the chapters called staves?|It is like a Christmas song|They are on sticks|Dickens could not spell|A carol has staves of music.`);
const jane=bankOf(`
Who wrote Jane Eyre?|Charlotte Brontë|Jane Austen|Mary Shelley|She used a man’s name, Currer Bell, so that people would take it seriously.
Who tells the story of Jane Eyre?|Jane herself|Mr Rochester|A servant|Reader, I married him.
Where is Jane locked up as a child?|The red-room|A cellar|A tower|Her uncle died there. She faints with fear.
What is Lowood?|A harsh school|A happy farm|A ship|The girls are cold and hungry, and many fall ill.
What does Jane learn from Helen Burns?|To be patient and forgive|To fight back|To sing|Helen dies young, in Jane’s arms.
What job does Jane take at Thornfield?|Governess|Cook|Nurse|She teaches a girl called Adèle. A governess was neither family nor servant.
What does Jane hear at night at Thornfield?|A strange laugh|Church bells|Wolves|There is a secret on the third floor.
Who is hidden in the attic?|Rochester’s wife, Bertha|His brother|A thief|He was married all along. The wedding is stopped.
What does Jane do when she learns the truth?|She leaves, though she loves him|She marries him at once|She calls the police|I care for myself.
I am no bird; and no net ensnares me. What does Jane mean?|She is free to choose|She likes birds|She is trapped|I am a free human being with an independent will.
How does Jane find Rochester at the end?|Blind, in a burnt house|Rich and laughing|Married again|Bertha set the fire. He tried to save her.
What was daring about Jane for 1847?|She was poor and plain, and she spoke her mind|She wore trousers|She became a queen|She says that women feel just as men feel.
What is a bildungsroman?|A story of growing up|A German castle|A long poem|Great Expectations is another one.
What does fire stand for in Jane Eyre?|Passion and danger|Water|Boredom|Ice and cold stand for the opposite.`);
const beast=bankOf(`
What is the only rule left at the end of Animal Farm?|All animals are equal, but some are more equal than others|Four legs good, two legs bad|No animal shall drink|It makes no sense. That is Orwell’s bitter joke.
What happens to Boxer?|He is sold to be killed|He becomes leader|He runs away|He believed in I will work harder. The pigs bought whisky with the money.
What does Squealer stand for?|Propaganda|The army|The Church|He could turn black into white.
How do the pigs end up?|Just like the humans|Poor|In a zoo|The animals look from pig to man, and cannot tell which is which.
What do the dogs do for Napoleon?|They rule by fear|They round up sheep|They teach|He took them as puppies and trained them in secret.
What does the windmill show?|Hard work that only helps the leaders|The love of nature|Good weather|The animals starve as it goes up.
Why does Orwell tell it as a fable?|A simple tale makes the truth sharp|He only wrote for infants|Animals are funny|He calls it a fairy story.
What does the conch stand for in Lord of the Flies?|Order and fair talk|Food|War|When it breaks, so do the rules.
What does Simon understand about the beast?|Maybe it’s only us|It lives in the sea|It is a bear|The boys are what they fear.
Who is Piggy?|A clever boy whom nobody listens to|The leader of the hunters|The pilot|He has the glasses, and he believes in science.
What do the painted faces do?|They free the boys from shame|They keep off the sun|They are for a play|Jack hides behind the mask.
What does Ralph weep for at the end?|The end of innocence, the darkness of man’s heart|His lost shoes|The conch|And for his true, wise friend called Piggy.
What had William Golding seen that shaped the book?|The Second World War|A shipwreck on TV|The Great Fire|He was in the navy on D-Day.
What do Animal Farm and Lord of the Flies share?|Power goes wrong when no one checks it|They are both set at sea|They both end in a wedding|One has pigs and one has boys, but both start with hope.`);
const temp=bankOf(`
What was Prospero before the island?|Duke of Milan|King of Naples|A sailor|His own brother took his place.
Why did Prospero lose his dukedom?|He cared more for his books|He lost a war|He was a child|He gave the work of ruling to Antonio.
Who is Ariel?|A spirit who serves Prospero|Prospero’s daughter|A drunken butler|Prospero freed him from a tree, and has promised to let him go.
What does Caliban say about the island?|This island’s mine|This island is cold|Nobody owns it|He says that Prospero took it from him.
You taught me language. What does Caliban say he gained?|He knows how to curse|He can write poems|He can teach|It is a famous line about power.
Who falls in love at first sight?|Miranda and Ferdinand|Ariel and Miranda|Antonio and Miranda|She has seen almost no other men.
O brave new world. Who says it?|Miranda|Prospero|Trinculo|She thinks that the lords are wonderful. We know better.
What does Prospero choose in the end?|To forgive|To drown them all|To stay for ever|The rarer action is in virtue than in vengeance.
What does Prospero give up?|His magic|His daughter’s love|His name|I’ll drown my book.
How do some people read The Tempest today?|As a play about colonies|As a weather report|As a cook book|Who has the right to rule someone else’s land?
We are such stuff as dreams are made on. What is it about?|How short life is|Sleep|Cloth|Our little life is rounded with a sleep.
Why might the last speech be special?|It may be Shakespeare’s own goodbye|It is in French|Ariel sings it|It was one of his last plays.`);
const worlds=bankOf(`
Who wrote The War of the Worlds?|H. G. Wells|Jules Verne|George Orwell|It came out as a book in 1898.
Who invades in The War of the Worlds?|Martians|Romans|Robots from the future|They land in Surrey, in quiet English villages.
What do the Martians use to move about?|Giant machines on three legs|Flying horses|Submarines|They are called tripods.
What weapon burns everything?|The Heat-Ray|A water gun|A bow|People cannot understand what is killing them.
What kills the Martians in the end?|Tiny germs|The army|A flood|The humblest things that God has put upon this earth.
Why did the book scare people in 1898?|England was the biggest power, and now it was invaded|It had pictures|It was in the news|Wells asked: how does it feel to be the weak ones?
What does Wells make readers think about?|What empires do to others|How to cook|The price of tea|He writes about Tasmania on the first pages.
Who loses his mind with fear?|The curate|The Queen|The brother|A curate is a kind of priest. He thinks that it is the end of the world.
What kind of narrator tells it?|A first-person witness|A Martian|A baby|It sounds like a news report, so it feels real.
What is science fiction good at?|Asking what if about our own world|Telling only the truth|Rhyming|It holds up a mirror by going far away.`);
const oth=bankOf(`
Who is Othello?|A great general in Venice|A prince of Denmark|A Roman emperor|He is a Black man, and an outsider, in a white city.
Who plots against Othello?|Iago|Cassio|Desdemona|I am not what I am.
What does Iago make Othello believe?|That his wife loves another man|That he is poor|That a war is lost|It is all a lie.
What object does Iago use as proof?|A handkerchief|A ring|A letter|It was Othello’s first gift to Desdemona.
What is the green-eyed monster?|Jealousy|Greed|A dragon|Iago warns Othello of it, as he feeds it.
What does the audience know that Othello does not?|Iago is lying|Cassio is the king|The ship has sunk|It is painful to watch. That is dramatic irony.
What do people call Iago again and again?|Honest|Cruel|Silly|It is one of the most ironic words in the play.
What is a soliloquy?|A speech alone on stage|A fight|A love song|Iago shares his plans with us, so we feel like partners.
What is new at A level English?|You read what critics say, and argue back|There is no reading|You only do spelling|There is no one right answer.
What is a feminist reading?|It looks at how women are shown|It is only for women|It counts the women|Is Desdemona silent, or is she silenced?
What does canon mean in English?|Books that are seen as great|A big gun|A camera|Who chose them? That is a good question.
What is tragedy, for the Greek thinker Aristotle?|A great person falls through a flaw|Any sad news|A comedy with a death|We feel pity and fear.`);
/* ---- the papers, writing and speaking ---- */
const plan11=bankOf(`
How many marks are for spelling, punctuation and grammar in each big writing task?|16 out of 40|1 out of 40|40 out of 40|It is the easiest place to pick up marks.
What is an essay’s thesis?|Your main answer in a sentence|The last page|A list of quotes|Everything else should prove it.
What is the best way to learn quotations?|Test yourself, little and often|Read them once|Copy them at midnight|Your brain grows by pulling them out again.
You have 45 minutes for an essay. How long should you plan?|About 5 minutes|About 30 minutes|No time at all|Three clear points are enough.
You run out of time. What should you do?|Finish with quick clear notes|Rub it all out|Draw a picture|Examiners can give marks for what they can see.
What should every paragraph go back to?|The question|The weather|Your first word|Use words from it.
How do you use context well?|Tie it to a word or a moment in the text|Put all the dates at the start|Leave it out|It should explain why the writer did it.
What makes a point perceptive?|It says something that is not obvious|It is long|It is in capitals|Ask: what else could it mean?
What is a good revision hour?|Two short goes with a break|One long stare|Music videos|Then test yourself with the book shut.
What does the examiner want most?|Your own clear thinking|A learnt essay|Pretty writing|Answer the question in front of you.
In a comparison question, when do you compare?|All the way through|Only at the end|Never|Keep both texts in every paragraph.
What does AO2 mean in English literature?|How the writer uses language, form and structure|Spelling|The story|AO stands for assessment objective.`);
const fic11=bankOf(`
How is a top answer on language different?|It zooms in on one word and opens it up|It names ten techniques|It is five pages long|Say what the word makes us picture, feel and think.
Her smile was a locked door. What does it suggest?|She is hiding something|She is a carpenter|She is very happy|A door keeps people out.
The road crawled up the hill. What does crawled suggest?|It is slow and steep|It is fast|It has insects|The verb makes the road seem tired.
What does a shift in focus do?|It moves us from one thing to another|It ends the story|It changes the font|Wide to close, outside to inside, now to then.
How does a cyclical structure end?|Where it began|With a question|With a list|Something has changed, even if the place has not.
What is foreshadowing?|A hint of what will come|A dark picture|A flashback|The crack in the ice on page one matters.
The writer tells us what she thinks but not what he thinks. Why?|So that we share her doubt|It is a mistake|He has no thoughts|We only know what she knows.
What does a one-line paragraph do?|It makes us stop|It saves paper|It is always wrong|The white space gives it weight.
What does a semantic field of war in a kitchen suggest?|The family is fighting|They are soldiers|Dinner is ready|Shells, blast, retreat: the words belong together.
The question gives lines 1 to 9. Where may you look?|Only in lines 1 to 9|Anywhere|Only at the end|Marks are only given for those lines.
What is the best first line for a story?|One that makes us ask a question|My name is|One day|The phone had been dead for years, so why was it ringing?
Show, don’t tell: he was nervous. Which is best?|He folded the ticket until it tore|He was really nervous|He was very, very nervous|We can see it.
How many characters does a short exam story need?|One or two|Ten|None at all|Then you have time to make them real.`);
const forms=bankOf(`
What does a newspaper article need?|A headline and a strong opening|Dear Sir|A cast list|A strapline underneath helps as well.
How do you end a letter that starts Dear Mr Khan?|Yours sincerely|Yours faithfully|Love from|You know the name, so sincerely.
How do you end a letter that starts Dear Sir or Madam?|Yours faithfully|Yours sincerely|See you|You do not know the name.
What does a speech do at the start?|It speaks to the people in the room|It gives an address|It lists facts|Good morning, Year 11. Look around you.
What helps a reader of a leaflet?|Subheadings and short parts|One long paragraph|Tiny writing|They want to find things fast.
What is a counter-argument?|What the other side would say|The number of points|A shop|Name it, then knock it down.
What is satire good for?|Making a point by mocking|Being polite|Giving directions|A sharp joke can beat a long rant.
What does an essay do that a rant does not?|It weighs both sides|It shouts|It uses capitals|Then it says which side is stronger, and why.
Which opening is strongest for an article on sleep?|Tonight, half your class will lie awake|Sleep is good|I will write about sleep|It has a fact and a person in it.
What is anecdote?|A short true story|A big number|A cure|It makes your point human.
What does register mean?|How formal your words are|A list of names only|How loud you are|Write to the person who will read it.
Which is the best way to use a statistic?|One, with a reason to care|Ten in a row|Never|One in five. That is six people in this room.
What can a short sentence do after a long one?|Hit hard|Bore us|Confuse us|It stops us. Like this.`);
const speak=bankOf(`
What is the spoken language part of GCSE English?|A talk, and then questions|A singing test|A phone call|You choose the topic yourself.
What results can you get in the speaking test?|Pass, merit or distinction|1 to 9|Gold or silver|It is shown next to your grade.
How should you use cue cards?|A few key words|Every word written out|Hide behind them|Then you can look at people.
What should your voice do?|Slow down for the big points|Stay the same|Rush|A pause is stronger than um.
Someone asks a hard question. What is a good answer?|That is a good point. I think...|No idea|Next!|It gives you time to think.
What is rhetoric?|The art of persuading|A kind of rock|Rhyming fast|Aristotle wrote a book about it.
What is ethos?|Why people should trust you|How sad it is|A fact|As someone who has worked there...
What is pathos?|Making people feel|A path|A number|A story about one child can do it.
What is logos?|Using reason and facts|A badge|A joke|If this, then that.
How do you make a big topic work in five minutes?|Pick one small part|Talk faster|Read a web page|Not space, but the boots left on the Moon.
What does eye contact show?|You mean what you say|You are angry|You are lost|Look at different parts of the room.
What is a rhetorical question?|One that you do not need answered|A test|A rude one|Who would not want clean air?`);
const work=bankOf(`
What does CV stand for?|Curriculum vitae|Career version|Clear voice|It is Latin for the course of your life.
How long should a first CV be?|One or two pages|Ten pages|One line|People read it in seconds.
What should a job letter show?|Why you, and why this job|Your favourite food|Your whole life|Use words from the advert.
Which line is best in a job letter?|I ran the school shop for a year|I am a nice person|I need money|It is proof, not just a claim.
What do you do before an interview?|Find out about the place|Nothing|Learn a poem|Then you can ask a good question.
They ask: do you have any questions? What is best?|What would a normal day be like?|No|How soon can I go home?|It shows that you care.
What is a referee on a CV?|Someone who can speak well of you|A football official|Your rival|Ask them first.
What is formal English for: I got the job done?|I completed the task|I smashed it|Job done, mate|Match the words to the reader.
What must you do before you send an email?|Read it again|Add ten kisses|Write it in capitals|Check the name, too.
What does Dear hiring manager do?|It works when you have no name|It is rude|It is a joke|A real name is even better.
What are transferable skills?|Skills you can use in any job|Skills for football only|Bus tickets|Teamwork, being on time, solving problems.`);
const gram11=bankOf(`
Which is right?|The team, who had lost twice, were tired|The team who, had lost twice were tired|The team who had, lost twice were tired|Two commas go round the extra part.
Which uses a colon well?|There was one thing left: hope|There was: one thing left hope|There: was one thing left hope|A colon says, here it is.
Which is a comma splice?|It was late, we went home|It was late, so we went home|It was late; we went home|Two sentences need more than a comma.
Which is right?|Its paw was hurt|It’s paw was hurt|Its’ paw was hurt|It’s means it is.
Which is right?|I should have gone|I should of gone|I should off gone|It sounds like of, but it is have.
Which is right?|She and I were chosen|Her and me were chosen|Me and she were chosen|Take one away: I was chosen.
Which is right?|Fewer people came|Less people came|Lesser people came|You can count people, so use fewer.
Which is right?|The effect was huge|The affect was huge|The affects was huge|The effect is a thing. To affect is to change.
Which sentence is in the passive?|The window was broken|He broke the window|He is breaking it|It hides who did it. That can be useful.
Which has a dangling start?|Running for the bus, my bag split|Running for the bus, I split my bag|As I ran, my bag split|It sounds as if the bag was running.
Which is right?|Whose coat is this?|Who’s coat is this?|Whos coat is this?|Who’s means who is.
Which one starts with an adverb?|Slowly, the door opened|The door opened slowly|A door opened|It puts the mood first.
What do you do for a new speaker?|Start a new line|Use a new colour|Add a star|It helps us to follow who is talking.
Which is right?|The children’s shoes|The childrens’ shoes|The childrens shoes|Children is already plural, so add ’s.`);
const quot=bankOf(`
Which quotation helps most with a question on ambition in Macbeth?|Vaulting ambition|Is this a dagger|Out, damned spot|It names the theme, and vaulting is a jump that may fail.
What is embedding a quotation?|Putting it inside your own sentence|Writing it in bed|Putting it at the end|Scrooge is “solitary as an oyster”, shut away from love.
How many quotations do you need for one book?|About ten short ones|A hundred|None|Choose ones that fit many questions.
Which Romeo quotation fits both love and danger?|These violent delights have violent ends|Good night, good night|Put up your swords|One line can work for two themes.
Which Inspector quotation fits class and duty?|We are members of one body|Hard-headed man of business|Just a knock|Short, and easy to learn.
What can you do if you forget the exact words?|Refer closely to the moment|Make one up|Leave the point out|Say what happens and how it is shown.
What do you do straight after a quotation?|Say what it does to us|Write another one|Start a new essay|Pick out one word.
What does evidence mean in an essay?|Words or moments from the text|What your friend thinks|A photograph|It can be a quotation or a reference.
What does this mean: the writer presents?|Shows us in a chosen way|Gives a gift|Writes neatly|Nothing in a book is by chance.
Why say Shakespeare, and not just Macbeth?|To show that a writer made choices|To be polite|To fill the line|Characters are not real people.`);
const joy=bankOf(`
Which is a good reason to read after school ends?|Books let you live more than one life|There is a test|To look clever|You choose now. Nobody marks it.
What is a memoir?|True memories of part of a life|A made-up diary|A recipe|Educated by Tara Westover is one.
Who wrote Noughts and Crosses?|Malorie Blackman|Charlotte Brontë|H. G. Wells|She was the Children’s Laureate.
Who wrote The Handmaid’s Tale?|Margaret Atwood|Mary Shelley|Jane Austen|It is about a world where women lose their rights.
Who wrote Things Fall Apart?|Chinua Achebe|George Orwell|William Golding|It is about a Nigerian village when colonists come.
What does a graphic novel use?|Pictures and words together|Only sums|Only photographs|Maus and Persepolis are famous ones.
What is a book club for?|Talking about the same book|Selling books|Writing a dictionary|Everyone sees something different.
Where can you borrow books for free?|A public library|A bank|A cinema|Many lend e-books as well.
What is translated fiction?|A story first written in another language|A story with a code|A true story|It lets you hear a whole new place.
You hate the first 50 pages. What can you do?|Stop, and try another book|Never read again|Read it twice|There are millions more.`);
KIT.E11={rom11,insp11,hyde11,love1,love2,love3,car11,jane,beast,temp,worlds,oth,plan11,fic11,forms,speak,work,gram11,quot,joy};

COURSE[11].english=[
/* ---- autumn term ---- */
wk('Plan your exam year','A little each day beats a lot at the end.','','sched[ule]/ual/uel prior[itise]/atise/itese strat[egy]/agy/igy object[ive]/iv/ave perform[ance]/ence/anse assess[ment]/mant/mint commit[ment]/mant/tment consol[idate]/adate/edate','spiral-calendar',plan11,task,gram11,essay),
wk('Romeo and Juliet: too fast','Too rash, too sudden, too like the lightning.','','impet[uous]/ious/uus infatu[ation]/asion/aition prol[ogue]/oge/ougue ido[lise]/lyse/lyze balc[ony]/any/oney passio[nate]/net/nat pilg[rim]/ram/rym cele[stial]/schal/stiel','rose',rom11,rom11,romeo,quot),
wk('Romeo and Juliet: who is to blame?','Fate, the feud or the lovers?','','feu[d]/de/dd accou[ntable]/ntible/ntabel venge[ance]/ence/anse aposto[lic]/lick/lik reconc[ile]/ille/yle banish[ment]/mant/mint patriar[chy]/ky/chey hast[ily]/ely/ilee','crossed-swords',rom11,rom11,crit,plan11),
wk('An Inspector Calls: words that warn','Fire and blood and anguish.','','angu[ish]/esh/iche conseq[uence]/uance/uense capit[alist]/elist/allist social[ism]/izm/issm compl[acent]/asent/acant inspec[tor]/ter/tar interro[gate]/gait/gat ominou[s]/ss/se','light-bulb',insp11,insp11,insp,quot),
wk('An Inspector Calls: young and old','Who learns, and who laughs?','','gener[ation]/asion/aition remor[se]/ce/sse condes[cending]/ending/sending expl[oit]/oyt/oite hypocri[tical]/ticle/tacal philan[thropy]/tropy/thropey morali[ty]/tey/tie collec[tive]/tiv/tave','telephone-receiver',insp11,insp11,crit,essay),
wk('Jekyll and Hyde: behind the door','Two doors, two faces, one man.','','respec[table]/tible/tabel repul[sive]/cive/siv discr[eet]/eat/eit allegor[ical]/icle/acal soli[citor]/siter/cister repre[ssion]/shion/tion grotes[que]/k/ck labora[tory]/tary/torey','door',hyde11,hyde11,hyde,vic),
wk('Jekyll and Hyde: man is truly two','Shut the beast in, and it grows.','','dual[ity]/aty/itty primi[tive]/tiv/tave evo[lution]/lusion/lucian conf[ession]/estion/etion atro[city]/sity/citty transcen[dental]/dantal/dentle depra[vity]/vaty/vitty tempt[ation]/asion/aition','test-tube',hyde11,hyde11,vic,quot),
wk('Fiction paper: open up a word','One word, three ideas.','','evoc[ative]/itive/ativ juxta[pose]/poze/poes conn[ote]/oat/ott ambigu[ous]/ious/os subt[lety]/ley/elty sens[ory]/ary/orey percep[tive]/tiv/tave intric[ate]/ait/et','magnifying-glass-tilted-left',fic11,fic11,pap1,analy),
wk('Fiction paper: write it well','Plan the ending before you start.','','atmos[pheric]/feric/pherick vivid[ly]/ley/lee ephem[eral]/eril/erel silhou[ette]/et/ete luminou[s]/ss/se labyr[inth]/enth/ynth deso[lation]/lasion/laition shimm[ering]/aring/iring','fountain-pen',fic11,crea,craft8,pap1),
wk('Love poems: love that hurts','Cold ponds, silence and storms.','','possess[ive]/iv/ave obses[sion]/tion/sian bitter[ness]/nes/niss betray[al]/el/le unrequ[ited]/ighted/itid melanc[holy]/oly/holey resen[tful]/tfull/tfal estr[anged]/ainged/angd','broken-heart',love1,love1,poet,unseen),
wk('Love poems: parents and children','Love is proved in the letting go.','','nostal[gia]/ja/gea adoles[cence]/ence/cense admir[ation]/asion/aition nurt[uring]/euring/uering separ[ation]/asion/aition matern[al]/le/el patern[al]/le/el metap[horical]/orical/horicle','footprints',love2,love2,poet,analy),
wk('Love poems: near and far','Two swans, a letter, a shop upstairs.','','intim[acy]/asy/icy affec[tion]/sion/shun roman[tic]/tick/tik endu[ring]/reing/rring harmon[ious]/eous/yous devot[ion]/ian/sion distan[ce]/se/ss tender[ness]/nes/niss','swan',love3,love3,love1,love2),
wk('Mock exams: literature','Read the question. Read it again.','','examin[er]/or/ar interpr[etation]/itation/etasion themat[ic]/ick/ik coher[ent]/ant/unt convin[cingly]/singly/cingley refere[nce]/nse/ntse extrac[t]/ct/kt chrono[logical]/logicle/lojical','alarm-clock',plan11,quot,crit,unseen),
back(11,'Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
wk('A Christmas Carol: a man can change','An oyster can hold a pearl.','','miser[ly]/ley/lee redem[ption]/tion/psion bene[factor]/facter/fector transfo[rmation]/rmasion/rmaition covet[ous]/ious/us avar[ice]/ise/iss repen[tance]/tence/tanse gener[osity]/ocity/osaty','christmas-tree',car11,car11,carol,quot),
wk('A Christmas Carol: Ignorance and Want','Mankind was my business.','','igno[rance]/rence/ranse destit[ution]/usion/uetion pover[ty]/tey/tie surpl[us]/uss/is workhou[se]/ze/ss compas[sionate]/ionate/sionet injust[ice]/iss/ise malnou[rished]/rishd/reshed','coin',car11,car11,vic,essay),
wk('Jane Eyre: a girl who speaks up','I am no bird; and no net ensnares me.','','orph[an]/en/on rebel[lious]/ious/lius govern[ess]/es/iss oppres[sion]/tion/sian integ[rity]/raty/ritty auton[omy]/emy/omey defia[nce]/nse/ntse passion[ately]/atly/itely','bird',jane,jane,crit,vocab10),
wk('Jane Eyre: the secret upstairs','A laugh in the dark, and a wedding stopped.','','manu[script]/skript/scrypt attic[s]/ks/x bigam[y]/ey/ie conceal[ment]/mant/mint supers[ede]/eed/eade consci[ence]/ance/ense equal[ity]/aty/itty imprison[ment]/mant/mint','candle',jane,jane,vic,quot),
wk('Animal Farm and Lord of the Flies','Who checks the ones in power?','','tot[alitarian]/aliterian/alatarian propa[ganda]/gander/gannda corru[pt]/ppt/bt sava[gery]/gry/jery civil[isation]/asation/isasion dicta[torship]/tership/torchip hierar[chy]/ky/chey innoc[ence]/ance/ense','pig-face',beast,beast,farm,lotf),
wk('Power on the page: compare two books','Both start with hope.','','mani[festo]/fasto/feisto domin[ance]/ence/anse coer[cion]/tion/sion intim[idation]/adation/idasion obed[ience]/iance/iense tyrann[ical]/icle/acal regi[me]/em/mme rhetor[ic]/ick/ik','crown',beast,beast,essay,plan11),
wk('The Tempest: forgive or punish?','The rarer action is in virtue.','','forgive[ness]/nes/niss sorc[erer]/orer/erar enslav[ed]/id/de usur[per]/por/par colon[ised]/isd/icsed enchan[tment]/tmant/tmint sovere[ignty]/inty/ighnty illu[sion]/tion/sian','water-wave',temp,temp,quot,crit),
wk('Non-fiction paper: then and now','What has changed? What has not?','','persp[ective]/ectiv/ictive contemp[orary]/orery/erary journ[alism]/elism/alizm editor[ial]/iel/yal obj[ectivity]/ectivaty/ictivity sarc[astic]/astick/asstic indig[nant]/nent/nunt credi[bility]/bilaty/bilety','newspaper',pap2,pap2,view,analy),
wk('Articles, letters, speeches, leaflets','Who will read it? Start there.','','form[ality]/allity/alaty head[line]/lign/lyne faith[fully]/fuly/fullie since[rely]/rly/reley anec[dote]/doat/dot conv[ention]/ension/entian leaf[let]/lette/lit audi[ence]/ance/ense','envelope',forms,forms,view,rhet),
wk('The speaking test','A pause is stronger than um.','','eloqu[ent]/ant/unt articu[late]/lait/let conf[idence]/idance/edence presen[tation]/tasion/taition ges[ture]/cher/tchure pronun[ciation]/ciasion/tiation artic[ulation]/ulasion/alation empha[sise]/syse/cise','microphone',speak,speak,rhet,debate),
wk('Sixteen easy marks','Commas, colons, capitals. Check them all.','','punctu[ation]/asion/aition apos[trophe]/trophy/trofe paren[thesis]/thasis/thisis semi[colon]/collon/colan ellips[is]/iss/ys gramm[ar]/er/or conjun[ction]/ktion/ctian para[graphing]/grafing/graphin','pencil',gram11,gram11,semi,punct8),
back(11,'Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
wk('Unseen poetry: two at once','First one alone. Then both.','','unfam[iliar]/illiar/ilier compa[rison]/rason/risen rhyth[mic]/mick/mik stanz[a]/ar/er tonal[ly]/ey/y conv[eys]/ays/ies simult[aneously]/aniously/aneusly explor[ation]/asion/aition','scroll',unseen,poet,love3,crit),
wk('Macbeth: one last time','Ambition, guilt, fate, kings.','','usurp[ation]/asion/aition paran[oia]/oya/oiya halluc[ination]/inasion/anation treach[erous]/arous/erus valou[r]/rr/re malev[olent]/elent/olant mortal[ity]/aty/itty damna[tion]/sion/cian','dagger',mac10,mac10,macb,quot),
wk('The War of the Worlds','What if someone did it to us?','','inva[sion]/tion/shun extrat[errestrial]/errestriel/erestrial cata[strophe]/strophy/strofe evac[uation]/uasion/uaition imper[ialism]/ializm/ealism annihi[late]/lait/let mech[anical]/anicle/inical micro[scopic]/scopick/skopic','flying-saucer',worlds,worlds,vic,fic11),
wk('Much Ado About Nothing: a last dance','Two people too clever to say it.','','slan[der]/dar/dir decep[tion]/sion/cian repart[ee]/ey/ie merri[ment]/mant/mint humil[iation]/iasion/eation eaves[dropping]/droping/dropin courts[hip]/chip/hipp banter[ing]/ring/eing','performing-arts',ado,ado,quot,essay),
wk('Power and conflict poems: final look','Fifteen poems. Learn four lines from each.','','trans[ience]/iance/iense decima[ted]/tid/tide memor[able]/ible/abel recoll[ection]/ektion/ecsion heroi[sm]/zm/ssm futil[ity]/aty/itty glori[fied]/fyed/fide vulner[able]/ible/abel','military-medal',power,conflict,poet,plan11),
wk('Quotations that work hard','One line, three themes.','','embed[ded]/ed/did versat[ile]/ial/yle memori[sing]/cing/zeing appro[priate]/priet/preate signi[ficance]/ficence/ficanse concis[ely]/ly/eley subst[antiate]/anciate/antiait illus[trate]/trait/tret','books',quot,quot,crit,plan11),
wk('Then and now: use context','Why did they write it then?','','historic[al]/le/el society[’s]/s’/es’ influ[enced]/enst/anced Victor[ian]/ien/ean Jacob[ean]/ian/een Elizab[ethan]/ethen/ithan industri[al]/el/le controver[sial]/tial/ciel','classical-building',vic,quot,crit,car11),
wk('Write with style','Long. Long. Short.','','elega[nt]/nnt/ntt rhetoric[ally]/aly/ley sophis[ticated]/ticatid/tacated crafts[manship]/menship/manchip vocab[ulary]/ulery/ulory paral[lelism]/elism/lelizm hyper[bole]/bowl/boly origi[nality]/nalaty/nallity','sparkles',fic11,forms,rhet,sent7),
wk('A taste of A level: Othello','I am not what I am.','','jeal[ousy]/ousey/osy mali[cious]/tious/shus sol[iloquy]/iliquy/iloquey credu[lous]/lus/lious hand[kerchief]/kercheif/kerchif tragi[cally]/caly/cly decei[tful]/tfull/tfal intel[lectual]/ectual/lectuel','performing-arts',oth,oth,crit,quot),
wk('Letters that open doors','Do not say it. Prove it.','','employ[er]/or/ar applic[ation]/asion/aition experi[ence]/ance/ense qualif[ications]/acations/icasions curric[ulum]/ulem/alum recom[mendation]/endation/mandation volun[teering]/tering/tearing profes[sional]/ional/sionel','briefcase',work,work,forms,gram11),
wk('The night before','Pens. Water. Sleep.','','resil[ient]/iant/yent organ[ised]/isd/icsed equip[ment]/mant/mint concen[trate]/trait/tret compos[ure]/ur/ewer punctua[l]/le/el reass[ured]/uerd/urred relax[ation]/asion/aition','sleeping-face',plan11,gram11,quot,task),
wk('Read for joy','Nobody marks it now.','','imagin[ation]/asion/aition escap[ism]/izm/issm libr[ary]/ery/arey trans[lated]/latid/layted curio[sity]/city/saty recommen[ded]/did/dead publi[shed]/sht/chid autobi[ography]/ografy/agraphy','open-book',joy,joy,worlds,jane),
back(11,'The whole year look back',1,38,'trophy','This is everything you learned in Year 11. Well done for getting here!')
];
}
