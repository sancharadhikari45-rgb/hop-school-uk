/* YEAR 4 ENGLISH (ages 8 to 9), A WHOLE SCHOOL YEAR. 39 weeks, five lessons in every week.
   Each week has 8 spelling words and a grammar or reading focus. The word format is explained in course-english.js.
   Never move a week: saved progress uses its number. */
{
const {R,pick,shuf}=KIT, {wk,c,rows,nm,cls,inSent,speech,ownsMany,owns,commas,prep,perfect,joins,J3,back}=KIT.E;
const bankOf=s=>{const L=rows(s);return()=>{const [q,a,x,y,h]=pick(L);return c(q,a,[x,y],h)}};
/* ---- grammar ---- */
const front=()=>{const [f,k]=pick([['After lunch','when'],['In the garden','where'],['Without a sound','how'],['Before sunrise','when'],['Behind the shed','where'],['As fast as lightning','how'],['Every Tuesday','when'],['Under the old bridge','where'],['With a loud cheer','how'],['Last winter','when'],['At the top of the hill','where'],['Very carefully','how']]),n=nm(),v=pick(['found a coin','opened the box','began to dig','drew a map','hid the key']),s=`${f}, ${n} ${v}.`;return pick([()=>c(`${s} Which part is the fronted adverbial?`,f,[`${n} ${v}`,v],['It comes first and has a comma after it.',`It tells you ${k}: ${f}.`]),()=>c('Where does the comma go?',s,[`${f} ${n}, ${v}.`,`${f} ${n} ${v},`],'Put a comma after the fronted adverbial.'),()=>c(`${s} What does the first part tell you?`,k[0].toUpperCase()+k.slice(1),['When','Where','How'].filter(x=>x.toLowerCase()!==k),`${f} tells you ${k} it happened.`)])()};
const det=bankOf(`
Which word is a determiner? The dog barked.|The|dog|barked|A determiner goes before a noun: the dog.
Which word is a determiner? Some birds sang.|Some|birds|sang|It tells you how many: some birds.
Which word is a determiner? She lost her hat.|her|lost|hat|Her goes before the noun hat.
Which word is a determiner? Three boats sank.|Three|boats|sank|Numbers before a noun are determiners.
Which word is a determiner? I like this song.|this|like|song|This points to which song.
Which word can go before ___ owl?|an|a|many|Owl starts with a vowel sound, so use an.
Which word can go before ___ children?|many|an|this|Children is plural, so many fits.
Which word can go before ___ cheese?|some|many|an|You cannot count cheese, so use some.
Which word can go before ___ shoes?|those|this|a|Shoes is plural, so use those.
Pick the determiner: ___ book is mine.|This|Those|Many|Book is only one, so use this.
What kind of word comes after a determiner?|A noun|A full stop|A verb|For example: the cat, my bag, two eggs.`);
const mine=bankOf(`
This pen belongs to me. It is ___.|mine|my|me|Mine stands on its own. My needs a noun: my pen.
The kite belongs to her. It is ___.|hers|her|her’s|Hers has no apostrophe.
The ball belongs to us. It is ___.|ours|our|our’s|Ours has no apostrophe.
The house belongs to them. It is ___.|theirs|their|their’s|Theirs has no apostrophe.
Is this coat ___?|yours|your|your’s|Yours has no apostrophe.
That bike is his, and this one is ___.|mine|me|my|Mine means it belongs to me.
Which word is a possessive pronoun?|ours|we|our house|Ours tells you who owns it and stands on its own.
We ate our cake and they ate ___.|theirs|them|they|It means their cake.
Which one is right?|The dog wagged its tail.|The dog wagged it’s tail.|The dog wagged its’ tail.|It’s means it is. Its shows it belongs.
Which one is right?|It’s raining.|Its raining.|Its’ raining.|It’s is short for it is.`);
const std=bankOf(`
We ___ late for school.|were|was|is|We, you and they go with were.
I ___ at the park.|was|were|are|I, he, she and it go with was.
They ___ playing football.|were|was|is|They goes with were.
She ___ her homework last night.|did|done|do|Did stands alone. Done needs has or have.
I have ___ my work.|done|did|do|After have, use done.
He ___ it was his fault.|knew|knowed|known|The past of know is knew.
I ___ him yesterday.|saw|seen|see|Saw stands alone. Seen needs has or have.
You ___ very kind to me.|were|was|is|You goes with were.
Which one is Standard English?|I did it myself.|I done it meself.|I done it myself.|Did stands alone, and we write myself.
Which one is Standard English?|We were hungry.|We was hungry.|We is hungry.|We goes with were.
Which one is Standard English?|I haven’t got any.|I ain’t got none.|I haven’t got none.|Two no words cancel each other out.
Which one is Standard English?|Those apples are red.|Them apples are red.|Them apples is red.|Use those before a noun.
Which one is Standard English?|He could have won.|He could of won.|He could off won.|Could’ve is short for could have.`);
const big=bankOf(`
Which noun phrase tells you the most?|the tiny brown mouse with a long tail|the brown mouse|the mouse|It adds adjectives and a phrase that starts with with.
Which one adds more to the noun?|the old house on the hill|the house|a house|On the hill tells you which house.
The strict teacher with curly hair smiled. What is the main noun?|teacher|curly|smiled|The other words tell you about the teacher.
The rusty key under the mat was mine. What is the main noun?|key|rusty|under|The other words tell you about the key.
What does with the red door add? the shop with the red door|Which shop it is|When it opened|Who owns it|It tells you more about the noun.
Which one is a noun phrase?|the huge storm at sea|ran away quickly|because it rained|It names a thing, the storm.
Add to the noun: the dragon ___.|with golden scales|flew off|and then|It tells us what the dragon is like.
Which phrase fits best? the lake ___|behind the mountains|slowly|because|It tells us where the lake is.
Which adjective pair makes it sound scary? the ___ forest|dark, silent|sunny, bright|neat, tidy|Think about how it makes you feel.
What do adjectives in a noun phrase do?|Describe the noun|End the sentence|Join two sentences|They tell you what it is like.`);
const para=bankOf(`
When do you start a new paragraph?|When the time, place or topic changes|After every sentence|Only at the end|One paragraph has one main idea.
What is a paragraph?|A group of sentences about one idea|One word|A list of names|It helps the reader follow you.
A new person starts to speak. What do you do?|Start a new line|Carry on|Use a capital for each word|New speaker, new line.
You wrote about lions’ food. Now it is where they live. What do you do?|Start a new paragraph|Use a comma|Delete it|The topic has changed.
What does a heading tell you?|What the text is about|Who drew the pictures|The page number|It sits at the top.
What does a sub-heading do?|Tells you what one part is about|Ends the text|Asks for a sum|It helps you find facts fast.
Which one is a good first sentence about bees?|Bees are busy insects that make honey.|They do that too.|In the end it flew off.|It tells us the topic.
Which phrase moves the story to a new time?|The next morning|with a smile|the red box|It tells us that time has passed.
Which phrase moves the story to a new place?|On the other side of the river|A moment later|He said|It tells us where we are now.
Sam ran home. ___ was tired. Which word saves writing Sam again?|He|Sam’s|Them|A pronoun stands in for a noun.
The girls won. ___ cheered. Which word fits?|They|She|It|Girls is more than one.`);
const talk=bankOf(`
Which one is right?|“Come here,” said Mum.|“Come here” said Mum.|“Come here”, said Mum.|The comma goes inside the speech marks.
Which one is right?|Mum said, “Come here.”|Mum said “come here.”|Mum said, “come here”.|Comma first, then a capital, and the full stop goes inside.
Which one is right?|“Who are you?” asked Tom.|“Who are you,” asked Tom?|“Who are you”? asked Tom.|The question mark goes inside the speech marks.
Which one is right?|“Run!” shouted Ella.|“Run”! shouted Ella.|“Run! shouted Ella.”|The exclamation mark goes inside.
Which one is right?|Leo said, “I am lost.”|Leo said, I am lost.|“Leo said, I am lost.”|Only the spoken words go inside.
What goes before the speech marks here? Ava asked ___ “Is it time?”|a comma|a full stop|nothing|Ava asked, “Is it time?”
Which words are spoken? “I am ready,” said Zain.|I am ready|said Zain|Zain|They are inside the speech marks.
Which verb tells you someone spoke quietly?|whispered|yelled|roared|To whisper is to speak very softly.
Which verb fits? “I won!” ___ Mia.|cheered|sobbed|sighed|She is happy and loud.
How many people speak here? “Hello,” said Sam. “Hi,” said Jack.|2|1|3|Sam and Jack. Each gets a new line.`);
const hom=bankOf(`
I ___ your present.|accept|except|expect|Accept means take. Except means but not.
All came ___ Tom.|except|accept|expert|Except means but not.
The rain will ___ our picnic.|affect|effect|effort|Affect is the verb: to change something.
The rain had a bad ___ on us.|effect|affect|effort|Effect is the noun: what happened.
I threw the ___ into the net.|ball|bawl|bowl|Bawl means cry loudly.
The ___ fell on the ground like small stones.|hail|hale|hall|Hail is frozen rain.
He hurt the ___ of his foot.|heel|heal|he’ll|Heal means get better.
The cut will ___ soon.|heal|heel|he’ll|Heal means get better. Heel is part of a foot.
Thick ___ hid the road.|mist|missed|must|Mist is thin fog.
I ___ the bus.|missed|mist|must|Missed is the past of miss.
A horse has a long ___.|mane|main|man|Mane is the hair on its neck.
This is the ___ road in town.|main|mane|men|Main means most important.
We want ___, not war.|peace|piece|peas|A piece is a part of something.
The ___ sat on her throne.|queen|quean|quiet|She wears a crown.
The king will ___ for years.|reign|rain|rein|Reign means rule.
Pull the ___ to stop the horse.|reins|reigns|rains|Reins are straps for a horse.
What is the ___ like today?|weather|whether|wether|Weather is sun, rain and wind.
I do not know ___ to go.|whether|weather|wither|Whether means if.
___ bag is this?|Whose|Who’s|Whos|Who’s means who is.
___ at the door?|Who’s|Whose|Whos|Who’s is short for who is.
Do not ___ in the hall.|meddle|medal|metal|Meddle means interfere.
She won a gold ___.|medal|meddle|metal|You wear a medal round your neck.
Is it ___ to play?|fair|fare|fear|A fare is what you pay on a bus.
The bus ___ is £2.|fare|fair|far|A fare is money for a trip.
Tie a ___ in the string.|knot|not|note|The k is silent.`);
const plur=()=>{const [m,b]=pick([['two boys','boys’'],['many girls','girls’'],['some birds','birds’'],['three horses','horses’'],['the players','players’'],['a class of pupils','pupils’']]),t=pick(['bags','hats','games','homes']),s=b.slice(0,-2);return c(`The ${t} belong to ${m}. Which is right?`,`the ${b} ${t}`,[`the ${s}’s ${t}`,`the ${s}s ${t}`],['More than one owner, ending in s: put the apostrophe after the s.',`the ${b} ${t}`])};
/* ---- reading and words ---- */
const T=[['Mia pulled her coat tight and stamped her feet. Her breath made little clouds.',['How does Mia feel?','Cold','Hungry','Cross','A tight coat, stamping feet and cloudy breath all tell you.'],['Why does her breath make clouds?','The air is cold','She is smoking','She is running','Warm breath in cold air turns to mist.']],
['Omar crept past the sleeping dog. He did not dare to breathe.',['How does Omar feel?','Nervous','Bored','Proud','He creeps and holds his breath.'],['What does crept mean?','Moved quietly','Ran fast','Shouted','He does not want to wake the dog.']],
['The old gate groaned as Tess pushed it. Weeds grew high on both sides.',['What does this tell you about the garden?','Nobody looks after it','It is new','It is full of people','Old gate and high weeds.'],['Did the gate really groan?','No, it made a noise like a groan','Yes, it was sad','It was a robot','The writer makes it sound like a person.']],
['Leo looked at the empty plate, then at the dog. The dog licked its nose and looked away.',['What probably happened?','The dog ate the food','Leo ate the food','The plate broke','Think about why the dog licked its nose.'],['How does the dog feel?','Guilty','Angry','Cold','It looked away.']],
['The sea was a sheet of glass. Not one boat moved.',['What was the sea like?','Calm and flat','Wild and rough','Frozen solid','It is compared to glass.'],['Why did no boat move?','There was no wind','They were broken','It was night','A flat sea means no wind.']],
['Priya read the letter twice. Then she ran round the room, laughing.',['What kind of news was it?','Good news','Bad news','No news','She is laughing.'],['Why did she read it twice?','She could hardly believe it','It was too dark','She cannot read','It was a big surprise.']],
['Penguins cannot fly, but they are superb swimmers. Their wings work like flippers.',['What do penguins use their wings for?','Swimming','Flying','Walking','They work like flippers.'],['What does superb mean?','Very good','Very bad','Slow','It is praise.']],
['Honey never goes bad. Pots of it have been found in old Egyptian tombs, and it could still be eaten.',['What is special about honey?','It lasts for ages','It is blue','It is made by ants','It never goes bad.'],['Where was old honey found?','In tombs in Egypt','In the sea','In a school','Look at the second sentence.']],
['Jack’s hands shook as he stepped on to the stage. Then he saw Gran in the front row and smiled.',['How did Jack feel at first?','Scared','Sleepy','Angry','His hands shook.'],['What made him feel better?','Seeing Gran','A drink','The lights','He smiled when he saw her.']],
['A camel’s hump is full of fat, not water. The fat gives it energy when there is no food.',['What is in a camel’s hump?','Fat','Water','Bones','The text says it is not water.'],['Why does it need the fat?','For energy when it has no food','To float','To hide','Look at the second sentence.']]];
const read=()=>{const [t,...q]=pick(T),[a,b,x,y,h]=pick(q);return c(`${t} ${a}`,b,[x,y],h)};
const poem=bankOf(`
The wind whistled a tune. What is this?|Personification|A simile|A rhyme|The wind is doing what a person does.
As brave as a lion. What is this?|A simile|A verb|A question|It compares two things with as.
Her eyes shone like stars. What is this?|A simile|A command|A list|It compares two things with like.
Slippery snakes slide slowly. What is this?|Alliteration|A simile|A question|Most words start with the same sound.
Bang! Crash! Pop! What are these?|Words that sound like the noise|Rhymes|Names|This is called onomatopoeia.
The classroom was a zoo. What does it mean?|It was noisy and wild|There were lions|It was quiet|This is a metaphor: it says one thing is another.
What is a verse?|A group of lines in a poem|A poem’s title|A kind of story|It is like a paragraph for a poem.
How many lines has a haiku?|3|10|5|It has 5, 7 and 5 beats.
Which word rhymes with light?|kite|late|lit|They end with the same sound.
Finish the simile: as light as a ___.|feather|brick|whale|Feathers weigh very little.
Finish the simile: as busy as a ___.|bee|stone|cloud|Bees work all day.
Do all poems rhyme?|No|Yes|Only long ones|Many poems do not rhyme.`);
const mean=bankOf(`
What does enormous mean?|Very big|Very small|Very old|It means huge.
What does ancient mean?|Very old|Very new|Very loud|It comes from long ago.
What does furious mean?|Very angry|Very happy|Very shy|It is stronger than cross.
What does exhausted mean?|Very tired|Very cold|Very rich|You have no energy left.
What does reluctant mean?|Not wanting to do it|Ready to go|Very fast|You drag your feet.
What does peculiar mean?|Strange|Pretty|Heavy|It means odd.
What does cautious mean?|Careful|Careless|Loud|You look out for danger.
What does vanish mean?|Disappear|Grow|Paint|It is gone from sight.
What does ordinary mean?|Normal|Magic|Broken|There is nothing special about it.
What does generous mean?|Happy to share|Greedy|Late|They like to give.
Which word is closest to said loudly?|bellowed|muttered|sighed|To bellow is to shout.
Which word is closest to walked slowly?|strolled|dashed|leapt|To stroll is to walk in no hurry.
Which word means the opposite of arrive?|depart|enter|reach|To depart is to leave.
Which word means the opposite of increase?|decrease|grow|add|To decrease is to get smaller.
Which word means the opposite of ancient?|modern|old|dusty|Modern things are new.`);
const dict=bankOf(`
Which word comes first in a dictionary?|caterpillar|cauldron|cave|Look at the third letter: t, u, v.
Which word comes first in a dictionary?|prance|press|prince|Look at the third letter: a, e, i.
Which word comes last in a dictionary?|stripe|strap|street|Look at the fourth letter: a, e, i.
Which word comes first in a dictionary?|island|issue|itch|Look at the second letter, then the third.
Which word comes last in a dictionary?|guide|group|guard|After gu, i comes after a.
What does a thesaurus give you?|Words with a similar meaning|Maps|Recipes|Use it to find a better word.
What does a dictionary give you?|What words mean|Songs|Sums|It also shows how to spell them.
In a dictionary, what does the letter n. stand for?|noun|next|number|v. stands for verb.
Where is the index in a book?|At the back|On the cover|In the middle|It lists topics and page numbers.
Where is the contents page?|At the front|At the back|There is none|It lists the chapters.`);
const fam=bankOf(`
Which word is in the same family as sign?|signature|sigh|sing|A signature is your name when you sign it.
Which word is in the same family as solve?|solution|salt|sold|A solution solves a problem.
Which word is in the same family as real?|unreal|reel|read|They share the root real.
Which word is in the same family as phone?|telephone|phantom|pony|Phone means sound.
Which word is in the same family as act?|reaction|cat|ant|They share the root act.
Which word is in the same family as medic?|medicine|medal|middle|They are about making people well.
Which word is in the same family as press?|pressure|present|prince|They share the root press.
What does tele- mean? television, telephone|Far away|Near|Loud|A telescope sees far away.
What does aqua- mean? aquarium, aquatic|Water|Air|Fire|Fish live in an aquarium.
What does auto- mean? autograph, automatic|Self|Car|Under|An automatic door works by itself.
What does super- mean? superstar, supermarket|Above or bigger|Below|Small|A supermarket is a big market.
What does anti- mean? antiseptic, anticlockwise|Against|With|Before|Anticlockwise goes against the clock.
What does sub- mean? submarine, subway|Under|Over|Next to|A submarine goes under the sea.
What does inter- mean? international, internet|Between|Alone|Not|International is between nations.`);

COURSE[4].english=[
/* ---- autumn term ---- */
wk('Prefixes in-, im-, il- and ir-','They all mean not. The next letter tells you which to use.','','[in]accurate/im/un [in]secure/im/un [im]perfect/in/un [im]polite/in/un [il]logical/in/un [il]legible/in/un [ir]rational/in/un [ir]responsible/in/un','crystal-ball',fam,cls('noun','verb','adjective','adverb')),
wk('Prefixes sub- and super-','sub- means under. super- means above.','','[sub]title/sup/sab [sub]way/sup/sab [sub]zero/sup/sab [sub]tract/sup/sab [super]star/supper/soopa [super]sonic/supper/soopa [super]human/supper/soopa [super]vise/supper/soopa','trophy',fam,det),
wk('Prefixes inter-, anti- and auto-','inter- is between, anti- is against and auto- is self.','','[inter]city/enter/inta [inter]view/enter/inta [inter]rupt/enter/inta [anti]dote/anty/ante [anti]freeze/anty/ante [auto]pilot/orto/awto [auto]biography/orto/awto [auto]mobile/orto/awto','globe-with-meridians',fam,det,inSent('noun','verb','adjective','adverb')),
wk('Words ending in -ation','Many verbs become nouns with -ation.','ation ashun asion','found[ation] convers[ation] decor[ation] celebr[ation] educ[ation] transl[ation] dur[ation] imagin[ation]','party-popper',front,det),
wk('Words ending in -ly','Add -ly. If the word ends in y, change y to i.','','bus[ily]/yly/ely laz[ily]/yly/ely nob[ly]/lely/ley thirst[ily]/yly/ely genu[inely]/inly/inley automat[ically]/icly/icaly com[ically]/icly/icaly myst[ically]/icly/icaly','turtle',front,mean),
wk('Fronted adverbials','Start with when, where or how. Then add a comma.','','event[ually]/uly/ualy imm[ediately]/ediatly/idiately s[udden]ly/uden/uddin recent[ly]/ley/lie mean[while]/wile/whyle after[wards]/words/woods never[theless]/thless/theles oc[casionally]/asionally/cassionally','stopwatch',front,front,para),
wk('Words ending in -ous','-ous makes a word that describes.','','tremend[ous]/us/ouse ner[vous]/vus/vouse cour[ageous]/agous/ageus outr[ageous]/agous/ageus cur[ious]/ous/ius hid[eous]/ious/eus spont[aneous]/anious/aneus h[umorous]/umourous/umerous','snake',big,mean),
wk('Words ending in -sion','If it sounds like zhun, spell it -sion.','sion tion shun','revi[sion] preci[sion] ero[sion] deci[sion] provi[sion] illu[sion] conclu[sion] persua[sion]','television',big,read),
wk('Words ending in -tion and -ssion','Most shun endings are -tion. After a short vowel many are -ssion.','','posi[tion]/sion/shun ques[tion]/chun/tian atten[tion]/sion/shun compe[tition]/tision/tishun confe[ssion]/tion/shion profe[ssion]/tion/shion impre[ssion]/tion/shion percu[ssion]/tion/shion','drum',det,talk),
wk('Speech marks','The end of the speech has a comma, question mark or exclamation mark inside.','','r[epl]ied/ipl/ippl whis[pered]/perd/pred excl[aimed]/amed/aymed ans[wered]/ered/werd mu[ttered]/tered/tterd de[manded]/mandid/manndid sho[uted]/wted/utid qu[estioned]/estoned/uestioned','speech-balloon',talk,talk,speech),
wk('Words ending in -cian','Jobs with music, magic and electric end in -cian.','cian tion shan','musi[cian] politi[cian] techni[cian] magi[cian] opti[cian] electri[cian] clini[cian] physi[cian]','violin',talk,mine),
wk('ch that sounds like k, and sh','Greek words use ch for k. French words use ch for sh.','','[ch]emistry/k/c ar[ch]itect/k/ck or[ch]estra/k/ck te[ch]nology/k/ck [ch]auffeur/sh/s [ch]ampagne/sh/s para[ch]ute/sh/tch qui[ch]e/sh/tch','musical-notes',mine,dict),
wk('Apostrophes for more than one owner','girls ends in s, so the apostrophe goes after it: the girls’ hats.','','princess[es’]/es’s/s’s ladies[’]/’s/s fox[es’]/es’s/s’s hero[es’]/es’s/s’s children[’s]/s’/s women[’s]/s’/s mice[’s]/s’/s thiev[es’]/es’s/s’s','crown',plur,plur,ownsMany),
back(4,'Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
wk('Year 3 and 4 words 1','Look, say, cover, write, check.','','accident[ally]/ly/aly act[ually]/uly/ualy a[ddre]ss/dre/ddra a[pp]ear/p/bp bel[ie]ve/ei/ee bi[cycle]/cicle/cycel br[eathe]/eeth/eethe bu[s]iness/z/ss','bicycle',std,read),
wk('Year 3 and 4 words 2','Look, say, cover, write, check.','','cal[enda]r/anda/ende cau[gh]t/g/hg cent[ury]/ery/urey cer[tain]/tan/tern con[tinue]/tinew/tineu de[cide]/side/scide des[cribe]/kribe/cribbe dis[appear]/apear/sappear','calendar',std,big),
wk('Standard English','Say we were, not we was. Say I did, not I done.','','diff[erent]/rent/erant diff[icult]/acult/icalt ear[liest]/lyest/leist en[ough]/uff/ouf ex[ercise]/cersise/ersize exp[erience]/erence/eriance exp[eriment]/erement/eriement extr[eme]/eem/eam','person-running',std,std,perfect),
wk('Year 3 and 4 words 3','Look, say, cover, write, check.','','fav[ourite]/erite/ouret F[ebruary]/ebuary/eburary forw[ards]/oods/erds gr[ammar]/ammer/amar gu[ard]/ared/rad hei[ght]/te/hgt hist[ory]/ary/orey imag[ine]/in/eine','scroll',big,mine),
wk('Noun phrases that say more','Add adjectives before the noun and a phrase after it.','','imp[ortant]/ortent/otant incr[ease]/eese/eace int[erest]/rest/erist [is]land/i/ils kn[owledge]/owlege/oledge lib[rary]/ary/rery med[icine]/icin/isine mis[chievous]/chevious/chievious','castle',big,big,inSent('noun','adjective')),
wk('Paragraphs','New time, new place, new topic or new speaker: new paragraph.','','natur[al]/el/ul naug[hty]/ty/htey not[ice]/iss/ise occa[sion]/tion/ssion opp[osite]/osit/ersite ord[inary]/enary/inery par[ticular]/ticuler/tickular pec[uliar]/uliur/euliar','page-with-curl',para,para,front),
wk('Words with the s sound spelt sc','In these words the c is silent.','sc s ss','[sc]issors mu[sc]le fa[sc]inating di[sc]iple [sc]enery cre[sc]ent a[sc]end [sc]ientist','scissors',det,read),
wk('Words ending in -gue and -que','Say g or k at the end, but write -gue or -que.','','collea[gue]/g/ge ro[gue]/g/ug dialo[gue]/gg/ge ton[gue]/g/ug pla[que]/k/cke bouti[que]/k/eck grotes[que]/k/ck techni[que]/k/ck','mosque',mean,poem),
wk('The ei, eigh and ey words','These can all say ay.','','r[ei]ndeer/ay/ai surv[ey]/ay/ai conv[ey]/ay/ai fr[eigh]t/ay/aigh n[eigh]bour/ay/aigh [eigh]ty/ay/aigh b[ei]ge/ay/ai w[eigh]t/ay/aigh','deer',poem,joins(J3)),
wk('Same sound, different meaning 1','Read the whole sentence, then choose.','','a[ff]ect/f/ph e[ff]ect/f/ph acc[ept]/ebt/eppt exc[ept]/ebt/eppt m[eddle]/edle/eddel m[edal]/eddal/edol pl[ain]/ayn/eyn pl[ane]/ayne/eine','sports-medal',hom,hom,mine),
wk('Same sound, different meaning 2','Read the whole sentence, then choose.','','b[erry]/ery/errey b[ury]/urry/erey gr[ate]/ayt/aight gr[eat]/ayt/aight gr[oan]/oun/oen sc[ene]/ean/eene kn[ot]/ott/aut miss[ed]/d/ded','strawberry',hom,hom,perfect),
back(4,'Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
wk('Year 3 and 4 words 4','Look, say, cover, write, check.','','per[haps]/haaps/happs pop[ular]/uler/ulur pos[ition]/ision/ission poss[ession]/esion/ettion poss[ible]/able/ibel pot[atoes]/atos/aetoes pre[ssure]/sure/shure prob[ably]/ly/erbly','potato',mine,dict),
wk('Year 3 and 4 words 5','Look, say, cover, write, check.','','prom[ise]/iss/ice pur[pose]/pus/poss qu[arter]/ater/orter ques[tion]/chon/sion reg[ular]/uler/ulor r[eig]n/iag/ieg rem[ember]/enber/embar sent[ence]/ance/ense','pie',std,front),
wk('Poems and pictures in words','Similes use like or as. Metaphors say one thing is another.','','sep[arate]/erate/arite spec[ial]/ail/iel str[aight]/eight/aihgt str[ength]/enth/engh su[ppose]/pose/ppoze su[rprise]/prise/rprize ther[efore]/fore/efor thr[ough]/ugh/uogh','butterfly',poem,poem,mean),
wk('Year 3 and 4 words 6','Look, say, cover, write, check.','','var[ious]/ius/ous w[eig]ht/ieg/iag w[om]an/im/umm al[though]/tho/thogh tho[ugh]t/hg/uhg min[ute]/iut/utte c[omp]lete/onp/opm con[sider]/cider/sidder','stopwatch',read,commas),
wk('Words from other lands','English has borrowed words from all over the world.','','pyj[amas]/arma/amers k[etchup]/etchap/echup sh[ampoo]/ampu/ampoe ch[ocolate]/oclate/ocolat bung[alow]/allow/ulow sp[aghetti]/agetti/aghettie k[angaroo]/angeroo/angaru um[brella]/brela/berella','kangaroo',fam,read),
wk('Reading like a detective','Look for clues. What does the writer want you to feel?','','sus[picious]/pishus/picous myst[erious]/erous/irious n[erv]ous/urv/irv an[xious]/xous/kshus rel[uctant]/uctent/ucktant exh[austed]/orsted/ausded f[urious]/urous/yurious cau[tious]/shus/tous','detective',read,read,mean),
wk('Pronouns that make sense','Use he, she, it or they so you do not repeat a name.','','m[ys]elf/is/iys h[ims]elf/imms/ins th[ems]elves/ens/emms ours[elves]/elfs/elvs some[body]/boddy/bodey no[thing]/think/fing every[where]/were/ware any[one]/won/wun','mirror',mine,std,para),
wk('Suffixes -ful, -less and -ness','Change y to i before -ness or -ful.','','beaut[iful]/yful/ifull help[less]/les/liss happ[iness]/yness/inness thought[ful]/full/fil fear[less]/les/liss lone[liness]/lyness/linness mer[ciful]/cyful/cifull dark[ness]/nes/niss','red-heart',cls('noun','adjective'),mean),
wk('Commas and lists','Commas split a list and follow a fronted adverbial.','','l[ett]uce/et/itt cu[cumber]/cumbre/qumber br[occoli]/ocoli/occolli r[asp]berry/as/az str[aw]berry/or/au c[ele]ry/ela/elle b[iscu]it/isk/iscw sand[wich]/witch/which','sandwich',commas,front,talk),
wk('Non-fiction: tell me more','Headings, facts and clear words help a reader learn.','','envir[onment]/oment/onmint g[overn]ment/oven/uvern par[liament]/lament/liment t[emp]erature/emb/enp sk[eleton]/eliton/elaton habit[at]/tat/et v[olcan]o/olcen/ulcan c[limate]/limat/limmate','volcano',para,read,dict),
wk('Writing a story','Setting, characters, problem, ending.','','leg[end]/und/ind adven[ture]/cher/chure char[acter]/ecter/acktor v[illain]/illian/illin drag[on]/un/en tr[easure]/esure/easur kn[ight]/ite/ihgt jour[ney]/ny/nie','dragon',big,talk,poem),
wk('Editing week','Read it out loud. Check capitals, full stops, commas and spelling.','','def[initely]/inately/initly bec[ause]/ouse/uase p[eople]/eeple/oeple fr[iend]/eind/ennd qui[et]/it/ett th[eir]/ier/eyr w[here]/hear/hare t[ogether]/ogeather/ogther','memo',std,talk,plur,commas),
back(4,'The whole year look back',1,38,'trophy','This is everything you learned in Year 4. Well done for getting here!')
];
}
