/* RELIGIOUS EDUCATION, A WHOLE SCHOOL YEAR. 39 weeks for Year 2 and 39 for Year 3, one lesson a week.
   It tells what people believe and do, and treats every faith, and having no religion, with the same respect.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:w2,back:b2}=KIT.weeks('re',2), {wk:w3,back:b3}=KIT.weeks('re',3);

COURSE[2].re=[
/* ---- autumn term ---- */
w2('What is important to me?','People care about different things, and that is fine.','red-heart',`
is a thing you can touch|a teddy bear, a photo, a ring, a book|You can hold it.
is something you cannot touch|love, hope, trust, kindness|You feel it or show it.`,`
special = means a lot to you
belief = something a person thinks is true
respect = treat people and their beliefs well
value = something you think is important`,`
Must we all care about the same things?|No, we can be different|Yes|Only at school|Listening to others helps us understand.
What do you do if a friend believes something else?|Listen with respect|Laugh|Walk away|You can be friends and think differently.
What is RE about?|What people believe and how they live|Running|Rocks|RE means religious education.`,'Being kind together'),
w2('Belonging','We belong to families, schools, clubs and faiths.','house',`
is a sign that you belong|a school jumper, a club badge, a team song|It shows you are part of a group.
is a way to welcome a person|say hello, share a game, learn their name, sit with them|It helps them feel they belong.`,`
belong = be part of a group
community = a group of people who share something
family = the people who love and care for you
faith = what a person believes about God or how to live`,`
A new child joins your class. What can you do?|Ask them to play|Stare|Hide|A kind word makes a big difference.
Can you belong to more than one group?|Yes|No|Only on Sundays|A family, a class and a club, for example.
Why might a person wear a cross, a turban or a headscarf?|To show their faith|To keep a secret|To be tall|It can be an important part of who they are.`,'Being kind together'),
w2('Six big religions','Christianity, Islam, Hinduism, Sikhism, Judaism, Buddhism.','globe-showing-europe-africa',null,`
Christian = a person who follows Jesus
Muslim = a person who follows Islam
Jewish = a person who follows Judaism
Hindu = a person who follows Hinduism
Sikh = a person who follows Sikhism
Buddhist = a person who follows the Buddha`,`
Which religion do Muslims follow?|Islam|Judaism|Buddhism|Islam means giving yourself to God.
Which religion do Sikhs follow?|Sikhism|Hinduism|Islam|It began in Punjab about 500 years ago.
Does everyone have a religion?|No, some people have none|Yes|Only adults|Many people live good lives without one.
Which religion has the most people in the world?|Christianity|Judaism|Sikhism|More than 2 billion people.`),
w2('Harvest','A time to say thank you for food.','sheaf-of-rice',`
is a good gift for a food bank|tins of soup, pasta, rice, cereal|It lasts a long time.
is not a good gift for a food bank|an ice cream, a half-eaten cake, a mouldy apple|It would not last or be safe.`,`
harvest = gathering food when it is ripe
thankful = glad for what you have
food bank = a place that gives food to people in need
Sukkot = a Jewish harvest festival with a hut called a sukkah`,`
Who can we thank for our bread?|The farmer, the baker and the driver|Only the shop|Nobody|Many people work to bring us food. Some people also thank God.
When is harvest time in the UK?|Autumn|Winter|Spring|Crops are gathered in late summer and autumn.
What do churches often do at harvest?|Collect food to give away|Plant wheat inside|Close|People sing and share.`,'Special days'),
w2('Stories that Jesus told','The stories are called parables.','ewe',`
is in the story of the Good Samaritan|a man who was robbed, two people who walked by, a stranger who helped|It is about being a good neighbour.
is in the story of the lost sheep|a shepherd, ninety-nine sheep that were safe, one that went missing|It is about how each one matters.`,`
parable = a story with a meaning
neighbour = anyone who needs your help
shepherd = a person who looks after sheep
Bible = the holy book of Christians`,`
Who helped the hurt man?|The Samaritan|The robber|Nobody|He came from a group that people did not like.
What does the story of the Good Samaritan teach?|Help anyone who needs it|Never travel|Sheep are nice|Your neighbour can be anyone.
What did the shepherd do when he found his sheep?|He was full of joy|He was cross|He sold it|Christians say God cares for each person like that.`,'Stories with a message'),
w2('Diwali','Hindus, Sikhs and others light lamps. Light wins over darkness.','diya-lamp',`
is part of Diwali|small lamps, fireworks, rangoli patterns, sweets|It is the festival of lights.
is part of Easter|chocolate eggs, hot cross buns, a cross of flowers|It is a Christian festival.`,`
diva = a small clay lamp
rangoli = a colourful pattern on the ground
Lakshmi = the Hindu goddess of good fortune
Ravana = the demon king with ten heads
Hanuman = the brave monkey in the story`,`
Who are the prince and princess in the story?|Rama and Sita|Mary and Joseph|Jack and Jill|Sita was taken and Rama rescued her.
Why do people light lamps?|To welcome Rama and Sita, and Lakshmi|To cook|To scare cats|The lamps showed them the way home.
What does Diwali teach?|Good wins over evil|Always run|Never share|Light is a sign of good.
When is Diwali?|In October or November|In June|In March|The date follows the Moon.`,'Special days'),
w2('Creation stories','Many faiths have a story of how the world began.','globe-with-meridians',null,`
creation = the making of the world
creator = the one who made something
Genesis = the first book of the Bible
rest = stop work`,`
In the Bible story, how many days did God take to make the world, and then rest?|Six, and rest on the seventh|One|Forty|Jews and Christians share this story.
What came first in the Bible story?|Light|People|Fish|Let there be light.
What did God see when it was made?|That it was good|That it was dark|That it was broken|Many believers say we should look after it.
What do Jewish people do on the seventh day?|Rest|Work hard|Fast for a month|It is called Shabbat.
How do scientists say the universe began?|With the Big Bang|With an egg|In a week|Some people believe both in God and in the Big Bang.
How can we look after the world?|Plant, recycle and care for animals|Drop litter|Waste water|People of all beliefs can agree on this.
What name do Christians give to God as the maker?|Creator|Captain|Neighbour|A creator makes things.`),
w2('Remembering','We remember people who died and pray or hope for peace.','dove',`
can help us remember|lighting a candle, a quiet minute, looking at a photo, planting a tree|It gives us time to think.
is a sign of peace|a dove, a white poppy, shaking hands|It says we want no war.`,`
remember = keep in your mind
peace = when there is no fighting
pray = talk or listen to God
candle = a stick of wax with a flame`,`
How do you act in a quiet minute?|Still and silent|Loud|Busy|Others may be thinking of people they love.
You feel sad about someone who died. What can help?|Talk to someone you trust|Keep it all inside|Pretend|It is OK to be sad.
Which day is Remembrance Day?|11 November|25 December|1 January|The First World War ended then.`),
w2('Hanukkah','A Jewish festival of light for eight days.','menorah',`
is part of Hanukkah|a candle stand with nine branches, a spinning top, potato pancakes, doughnuts|Families do this at home.
is part of Diwali|rangoli patterns, the story of Rama and Sita, small clay lamps|This is a different festival of light.`,`
hanukkiah = a candle stand with nine branches
dreidel = a spinning top with four sides
latkes = potato pancakes
Temple = the holy building in Jerusalem long ago`,`
How many nights does Hanukkah last?|8|5|12|One more candle is lit each night.
What was the miracle?|A little oil burned for eight days|It snowed|The sea opened|There was only enough for one day.
Why do people eat food cooked in oil?|To remember the oil in the story|To keep warm|It is cheap|Doughnuts too!
What is the ninth candle for?|To light the others|For luck|For the cat|It is called the shamash, or helper.`,'Special days'),
w2('Advent','Christians get ready for Christmas for four weeks.','candle',`
is part of Advent|a calendar with doors, a ring with candles, waiting and getting ready|It leads up to Christmas.
comes after Christmas|Lent, Easter, Pentecost|It is later in the Christian year.`,`
Advent = the weeks before Christmas
wreath = a ring of leaves or flowers
hope = believing that good will come
waiting = staying ready for something`,`
What does the word Advent mean?|Coming|Going|Sleeping|Christians wait for the birth of Jesus.
How many candles are lit before the one for Christmas Day?|4|10|1|One each Sunday.
Why are the leaves in an Advent ring green?|A sign of life that goes on|To match the door|For salad|A ring has no end too.`,'Special days'),
w2('The Christmas story','Christians celebrate the birth of Jesus.','star',`
is in the Christmas story|Mary and Joseph, shepherds, a bright star, wise men|You read it in the Bible.
is a Christmas custom but not in the Bible story|crackers, a tree with lights, mince pies|It was added later.`,`
manger = a box for animal food
Bethlehem = the town where Jesus was born
angel = a messenger from God
nativity = the story of the birth of Jesus`,`
Where was the baby laid?|In a manger|In a palace|In a boat|There was no room for them to stay.
Who told the shepherds?|An angel|A king|A camel|They went to see the baby.
What gifts did the wise men bring?|Gold, frankincense and myrrh|Toys|Socks|These were costly gifts.
Who do Christians believe Jesus is?|The Son of God|A shepherd boy|A king’s guard|That is why Christmas matters to them.`,'Special days'),
w2('Giving','Giving can be a gift, time or a kind act.','wrapped-gift',`
is a gift that costs no money|a hug, help with washing up, a kind note, time to listen|It comes from the heart.
is a gift from a shop|a toy car, a box of chocolates, a scarf|You pay for it.`,`
generous = happy to give and share
charity = a group that helps people in need
zakat = money that Muslims give to people in need
volunteer = a person who helps for free`,`
How does it often feel to give?|Good|Cold|Boring|Both people can feel happy.
You have two apples and your friend has none. What is generous?|Give one|Eat both|Hide them|Sharing is a kind of giving.
Who was Saint Nicholas?|A kind bishop who gave in secret|A king who kept gold|A shepherd|Father Christmas comes partly from his story.`,'Being kind together'),
w2('Festivals of light','Light is a sign of hope in many faiths.','sparkles',null,`
Diwali = a festival of lights for Hindus and Sikhs
Hanukkah = a Jewish festival of light
Christmas = when Christians celebrate the birth of Jesus
Bandi Chhor Divas = when Sikhs remember Guru Hargobind being set free
Vesak = when Buddhists remember the Buddha`,`
What is the same in many winter festivals?|Lights in the dark|Swimming|Silence all day|Light makes people feel hope.
Which festival lasts eight nights?|Hanukkah|Christmas Day|Vesak|One more light each night.
Which festival may have a star on a tree?|Christmas|Diwali|Vesak|The star led the wise men.
Why does light stand for good?|It helps us see in the dark|It is hot|It is loud|Many stories use light this way.
What do Sikhs remember at Bandi Chhor Divas?|A Guru who was freed with 52 princes|A flood|A star|They held on to his long cloak.`,'Special days'),
b2('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
w2('New beginnings','A new year is a time to start again.','sunrise',`
is part of Chinese New Year|a lion dance, red envelopes, lanterns, a big family meal|It is in January or February.
is part of Rosh Hashanah|apples dipped in honey, blowing a ram’s horn|It is the Jewish New Year, in the autumn.`,`
resolution = a promise to yourself
forgive = stop being cross about what someone did
fresh start = a chance to begin again
shofar = a ram’s horn that is blown like a trumpet`,`
Why dip apple in honey at Rosh Hashanah?|To wish for a sweet year|To feed bees|To clean it|Sweet food for sweet times.
What colour is lucky at Chinese New Year?|Red|Grey|White|People hang red paper and lanterns.
What is a good promise?|I will help more|I will never learn|I will be mean|Small and kind works well.`,'Special days'),
w2('Special books','Holy books are treated with great care.','open-book',`
is a holy book|the Bible, the Qur’an, the Torah, the Guru Granth Sahib|People of a faith learn from it.
is not a holy book|a cook book, a comic, an atlas|People use it in other ways.`,`
Bible = the holy book of Christians
Qur’an = the holy book of Muslims
Torah = the holy scroll of Jewish people
Guru Granth Sahib = the holy book of Sikhs
scroll = a long roll of paper or skin with writing`,`
In which language was the Qur’an first written?|Arabic|English|French|Many Muslims learn to read it in Arabic.
How is the Torah read without touching it?|With a pointer called a yad|With a glove puppet|With closed eyes|The scroll is written by hand.
What do Sikhs do for the Guru Granth Sahib?|Wave a fan over it and give it its own room|Put it under a chair|Take it swimming|They treat it like a living teacher.
Where do Muslims keep the Qur’an at home?|In a high clean place|On the floor|In the garden|It shows respect.`,'Stories with a message'),
w2('Church','A place where Christians meet to worship.','church',`
can be found in many churches|a cross, an altar, a font, rows of pews|Christians use it when they worship.
can be found in many mosques|a prayer mat, a place to wash, a niche that shows the way to Makkah|Muslims use it when they pray.`,`
altar = the special table in a church
font = a bowl of water for baptism
pew = a long wooden seat
vicar = a person who leads a church
hymn = a song to God`,`
On which day do most Christians go to church?|Sunday|Tuesday|Friday|They remember that Jesus rose on a Sunday.
What do stained glass windows often show?|Stories from the Bible|Maps|Football|Long ago many people could not read.
How should you behave when you visit?|Quietly and with respect|Loudly|Run about|It is special to people.`,'Special places'),
w2('Mosque','A place where Muslims meet to pray.','mosque',`
is something Muslims do to pray|wash hands face and feet, take off their shoes, face towards Makkah|It shows respect to God.
is a part of many mosques|a dome, a tall tower, a prayer hall with a carpet|You can see it when you visit.`,`
minaret = a tall tower at a mosque
imam = a person who leads prayers in a mosque
Allah = the Arabic word for God
prayer mat = a small rug to pray on
Makkah = the holy city of Muslims`,`
How many times a day do many Muslims pray?|5|1|12|From dawn to night.
On which day is the main prayer at the mosque?|Friday|Sunday|Monday|Many Muslims meet at midday.
Why are there no pictures of people in a mosque?|Muslims worship only God|They ran out of paint|It is dark|You will see patterns and writing.`,'Special places'),
w2('Synagogue','A place where Jewish people meet to pray and learn.','synagogue',`
can be found in a synagogue|the Ark with the Torah scrolls, a light that always burns, a reading desk|It is used in Jewish worship.
can be found in a mandir|statues of gods and goddesses, a bell to ring, a tray of lamps|It is used in Hindu worship.`,`
rabbi = a Jewish teacher and leader
Ark = the cupboard for the Torah scrolls
kippah = a small round cap
Shabbat = the Jewish day of rest`,`
When does Shabbat start?|Friday evening|Sunday morning|Monday|It ends on Saturday night.
What do families do on Friday night?|Light candles and share a meal|Go to work|Pack for a trip|There is special bread called challah.
Why does one light always burn?|To show that God is always there|To save matches|To find keys|It hangs in front of the Ark.`,'Special places'),
w2('Mandir and gurdwara','Hindus worship in a mandir. Sikhs worship in a gurdwara.','hindu-temple',`
belongs to a gurdwara|a free kitchen for all, the Guru Granth Sahib, an orange flag outside|Sikhs meet there.
belongs to a mandir|a bell at the door, statues of Krishna or Ganesh, offerings of fruit and flowers|Hindus meet there.`,`
langar = the free meal in a gurdwara
mandir = a Hindu temple
gurdwara = where Sikhs worship
puja = Hindu worship
shrine = a special place for a god`,`
Who can eat in the langar?|Anyone|Only Sikhs|Only adults|Sikhs believe all people are equal.
Why do people sit on the floor in a gurdwara?|To show that all are equal|There are no shops|It is warm|Rich and poor sit together.
Can Hindus worship at home?|Yes, many have a small shrine|No|Only in winter|A shrine may have pictures, flowers and a lamp.`,'Special places'),
w2('Stories from Hinduism: Ganesh','Ganesh has the head of an elephant.','elephant',null,`
Ganesh = the Hindu god who removes problems
Shiva = a Hindu god, the father of Ganesh
Parvati = a Hindu goddess, the mother of Ganesh
Brahman = the one great spirit that many Hindus believe in
offering = a gift given in worship`,`
When do Hindus often pray to Ganesh?|Before they start something new|After lunch only|Never|He is said to clear the way.
Which small animal does Ganesh ride?|A mouse|A lion|A horse|Even the small are important.
What sweet does Ganesh love?|Laddu|Jelly babies|Mint|They are round and yellow.
How did he win a race round the world?|He walked round his parents|He flew|He cheated|He said they were his whole world.
Why do Hindus have many gods and goddesses?|They show different sides of one God|They cannot count|They change each day|Many Hindus believe this.
What do big ears remind people to do?|Listen well|Shout|Sleep|And a small mouth: talk less.`,'Stories with a message'),
w2('The Buddha','Siddhartha was a prince who looked for the end of suffering.','lotus',`
is part of the Buddha’s story|a prince in a palace, sitting under a tree, teaching people to be kind|Buddhists learn from his life.
is part of the story of Moses|a baby in a basket, a burning bush, a sea that opened|This is a different story.`,`
Buddha = a name that means the one who woke up
meditate = sit still and calm your mind
monkey mind = when your thoughts jump about
lotus = a flower that grows from mud and is a sign for Buddhists`,`
What did Siddhartha do for the hurt swan?|Took care of it|Shot it|Sold it|His cousin had shot it with an arrow.
What did he see outside the palace?|People who were old, ill and sad|A circus|Snow|He wanted to help.
What do Buddhists try to be?|Kind and calm|Rich|Loud|They try not to hurt any living thing.`,'Stories with a message'),
w2('Rules to live by','Many faiths have rules that help people to be good.','scroll',`
is a rule in the Ten Commandments|do not steal, do not kill, respect your father and mother|It is in the Bible and the Torah.
is a class rule|put up your hand, line up quietly, hang up your coat|It helps your school day.`,`
commandment = a rule from God
Moses = the man who was given the Ten Commandments
Golden Rule = treat others as you want to be treated
promise = something you say you will do`,`
How many commandments did Moses receive?|10|5|20|They were on two stone tablets.
Which rule is found in nearly every faith?|Treat others as you want to be treated|Eat cake|Run fast|It is called the Golden Rule.
Why do we have rules?|To be safe and fair|To be bored|To be sad|Think of a game with no rules.`,'Being kind together'),
w2('Holi and spring','Hindus throw bright colours to welcome spring.','artist-palette',`
is part of Holi|throwing coloured powder, a bonfire, dancing and sharing sweets|It is a joyful Hindu festival.
is part of Shrove Tuesday|tossing pancakes, using up eggs and milk, a pancake race|It is the day before Lent.`,`
Holi = the Hindu festival of colours
Prahlad = the boy in the Holi story who kept his faith
Holika = the aunt who sat in the fire
Krishna = a Hindu god who loved to play tricks with colour`,`
When is Holi?|In spring|In winter|In autumn|It is often in March.
What do people wear to throw colours?|Old white clothes|Their best coat|Armour|The colours show up well.
What does everyone become when covered in colour?|The same, like friends|Cross|Invisible|Rich and poor play together.`,'Special days'),
w2('Easter','Christians remember that Jesus died and believe he came alive again.','hatching-chick',`
is a sign of new life at Easter|an egg, a chick, a lamb, spring flowers|It reminds people of new beginnings.
is part of the Easter story|a cross, an empty tomb, a stone rolled away|You read it in the Bible.`,`
Good Friday = the day Christians remember that Jesus died
Easter Sunday = the day Christians celebrate that Jesus rose
tomb = a place where a dead person is laid
Lent = the 40 days before Easter
Palm Sunday = when people waved branches for Jesus`,`
What did the women find on Easter Sunday?|An empty tomb|A locked door|A crowd|The stone had been moved.
What is on top of a hot cross bun?|A cross|A star|A face|It reminds people of how Jesus died.
What did people wave when Jesus rode into Jerusalem?|Palm branches|Flags|Scarves|He rode on a donkey.
Why do we give eggs?|A sign of new life|They are cheap|For breakfast only|A chick breaks out of its shell.`,'Special days'),
b2('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
w2('Stories of Muhammad','Muslims believe he is the last prophet of God.','star-and-crescent',`
is about kindness to animals in stories Muslims tell|a man who gave water to a thirsty dog, a camel that wept and was comforted, birds whose eggs were put back|It teaches care for all living things.
is about honesty in stories Muslims tell|people trusted him with their money, he was called the trustworthy one|It teaches us to tell the truth.`,`
prophet = a person who brings God’s message
Muhammad = the prophet of Islam
Islam = the religion of Muslims
peace be upon him = words Muslims say after the prophet’s name`,`
Where was Muhammad born?|Makkah|London|Rome|It is in Saudi Arabia.
Do Muslims draw pictures of Muhammad?|No, out of respect|Yes, many|Only at Eid|You will see his name in beautiful writing.
What is the story of the spider and the cave about?|A web hid the Prophet from his enemies|A spider who sang|A race|They thought no one could be inside.`,'Stories with a message'),
w2('Ramadan and Eid','Muslims fast in Ramadan and celebrate at Eid.','full-moon',`
is part of Ramadan|no food or drink in daylight, extra prayers, giving to people in need|It lasts for a month.
is part of Eid|new clothes, a big meal, gifts for children, visiting family|It is a happy day.`,`
fast = go without food for a time
Ramadan = the month when Muslims fast
Eid al-Fitr = the feast at the end of Ramadan
iftar = the meal at sunset`,`
What do people often eat first at sunset?|Dates and water|Cake|Ice cream|This is what the Prophet did.
Do small children have to fast?|No|Yes|Only on Mondays|Ill people and young children do not have to.
What do people say to each other?|Eid Mubarak|Happy Harvest|Shalom|It means blessed Eid.
What do Muslims look for to know the month has ended?|The new Moon|A rainbow|The first star|The Islamic calendar follows the Moon.`,'Special days'),
w2('Stories of Guru Nanak','He taught that all people are equal.','khanda',`
is something Guru Nanak taught|all people are equal, work honestly, share with others|Sikhs still live by this.
is against what Guru Nanak taught|only the rich matter, keep all you have, trick people|He spoke against this.`,`
Guru = a holy teacher
Guru Nanak = the first Guru of the Sikhs
Punjab = the land where Sikhism began
sewa = helping others without wanting a reward`,`
How many human Gurus did Sikhs have?|10|5|12|After them, the holy book became the Guru.
What came from the poor man’s bread in the story?|Milk|Gold|Water|Blood came from the rich man’s bread, because he had been unfair.
What did young Nanak buy with his father’s money?|Food for hungry people|Sweets|A horse|He said it was the best bargain.`,'Stories with a message'),
w2('Moses and Passover','Jewish people remember how they became free.','water-wave',`
is eaten at a Passover meal|flat bread, bitter herbs, a sweet apple paste|Each food tells part of the story.
is eaten at Hanukkah|potato pancakes, jam doughnuts|They are cooked in oil.`,`
Pharaoh = the king of Egypt
slave = a person who is made to work and is not free
Passover = the Jewish festival of freedom
matzah = flat bread with no yeast
Seder = the special meal at Passover`,`
Where was baby Moses hidden?|In a basket in the river|In a tree|In a cave|A princess found him.
Why is the bread flat?|They left too fast for it to rise|They lost the oven|They liked it|They ran from Egypt.
What opened so that people could cross?|The sea|A door|A mountain|Then they were free.
Who asks four questions at the meal?|The youngest child|The oldest man|The cook|Why is this night different?`,'Stories with a message'),
w2('Welcoming a baby','Families and faiths welcome a new child.','baby',`
is a Christian way to welcome a baby|water on the head, a white gown, godparents|It is called baptism or christening.
is a Muslim way to welcome a baby|whispering the call to prayer, a taste of something sweet, giving to people in need|It is done in the first days.
is a Sikh way to choose a name|opening the holy book at any page, taking the first letter|The letter starts the baby’s name.`,`
baptism = when a person joins the Christian church with water
godparent = a person who promises to help a child grow in faith
naming ceremony = a party to give a baby its name
promise = something you say you will do`,`
Can a family with no religion have a naming party?|Yes|No|Only for twins|Friends and family make promises too.
What does water stand for in baptism?|A clean new start|A swim|Rain|It is poured or the person goes under.`),
w2('Getting married','Two people promise to love and care for each other.','ring',`
may be part of a Hindu wedding|walking round a fire, henna patterns on hands, garlands of flowers|It can last for days.
may be part of a Jewish wedding|standing under a canopy, breaking a glass, dancing with chairs held high|It is full of joy.
may be part of a church wedding|walking up the aisle, a vicar, church bells|It is a Christian wedding.`,`
wedding = when two people get married
vow = a serious promise
canopy = a cover held up on poles
guest = a person who is invited`,`
What do rings stand for?|Love with no end|Money|Winning|A circle has no start and no end.
What is most important in a wedding?|The promises|The cake|The shoes|They promise to care for each other.`),
w2('Prayer','Some people talk to God, some sit still, some do neither.','folded-hands',`
may help some people to pray|beads, a mat, a candle, a quiet place|It helps them to think of God.
is something people say in prayer|thank you, sorry, please help|Prayers can be long or short.`,`
prayer = talking or listening to God
amen = a word that means let it be so
worship = show love for God
quiet = with little or no sound`,`
Where can people pray?|Anywhere|Only in a church|Only outside|At home, at school or on a bus.
A friend is praying. What do you do?|Be quiet and wait|Talk to them|Copy them as a joke|It shows respect.
What can people with no religion do to be calm?|Breathe, think or go for a walk|Nothing at all|Shout|Quiet time helps everyone.`),
w2('Caring for the Earth','Many people believe we must look after nature.','deciduous-tree',`
cares for the Earth|planting a tree, saving water, feeding birds, picking up litter|It helps living things.
harms the Earth|wasting food, leaving taps on, breaking branches|It takes more than we need.`,`
steward = a person who looks after something for others
nature = plants, animals and the land
Tu B’Shevat = the Jewish birthday of the trees
vegetarian = a person who does not eat meat or fish`,`
Why are many Hindus vegetarian?|They believe we should not harm animals|They dislike cooking|Meat is heavy|All life is holy to them.
Who is remembered for talking to birds and animals?|Saint Francis|Saint George|Saint Patrick|He is a Christian saint.
Who owns the Earth, as many believers say?|God, and we look after it|The king|The fish|They say we are its caretakers.`,'Being kind together'),
w2('People who helped others','Faith or a strong belief made them brave.','handshake',null,`
saint = a very holy person
brave = doing right even when you are scared
Desmond Tutu = a bishop who spoke up for fairness in South Africa
Mother Teresa = a nun who cared for the poor in Kolkata
Gandhi = a man who worked for freedom in India without fighting`,`
What did Mother Teresa do?|Cared for poor and sick people|Climbed mountains|Wrote songs|She was given the Nobel Peace Prize.
How did Gandhi fight for freedom?|In peaceful ways|With swords|With tricks|He walked, spoke and refused to hurt people.
Who gave the I have a dream speech?|Martin Luther King|Guy Fawkes|Columbus|He was a Christian minister.
Do you need a religion to be kind?|No|Yes|Only on Sundays|People of all beliefs do good things.
What did the boy with five loaves and two fish do?|Shared his lunch|Ate alone|Sold them|In the Bible, Jesus fed a crowd with it.
How can a child help others?|Be a friend to someone alone|Wait to be older|Do nothing|Small acts matter.`,'Being kind together'),
w2('Saying sorry and forgiving','Everyone makes mistakes.','thinking-face',`
is part of a good sorry|look at the person, say what you did, put it right, try not to do it again|It shows that you mean it.
is not a real sorry|say it with a laugh, blame someone else, do it again at once|The other person still feels hurt.`,`
forgive = stop being cross about what someone did
apologise = say sorry
Yom Kippur = the Jewish day to say sorry to God
mend = make right again`,`
In the story of the lost son, what did the father do?|Ran to hug him|Shut the door|Sent him away|He forgave him.
Is it always easy to forgive?|No, it can take time|Yes|Never try|You can talk to an adult about it.
You broke your friend’s pencil. What do you do?|Say sorry and offer yours|Hide it|Say it was the cat|Tell the truth.`,'Being kind together'),
w2('Signs and symbols','A symbol stands for a big idea.','om',null,`
cross = a sign for Christianity
star and crescent = a sign often used for Islam
Star of David = a sign for Judaism
Om = a sign and sound for Hinduism
Khanda = a sign for Sikhism
wheel with eight spokes = a sign for Buddhism`,`
Which symbol has six points?|The Star of David|The cross|The crescent|It is on the flag of Israel too.
Why do people wear a symbol?|To remind them of what they believe|To tell the time|To keep dry|It can also show others.
What does a heart shape stand for?|Love|Speed|Water|Not all symbols are about religion.
What does a dove with a leaf stand for?|Peace|Food|Rain|In the story of Noah, it showed that the flood was over.`),
w2('Big questions','Some questions have many answers.','thinking-face',`
is a big question|is there a God, why are we here, what happens when we die|People have thought about it for thousands of years.
is a question with one answer|what is 2 add 2, how many legs has a dog, what is the capital of France|You can look it up.`,`
wonder = think about something with interest
agree = think the same
disagree = think something different
humanist = a person who thinks we can be good without a god`,`
Your friend has a different answer. What do you say?|Tell me more|You are silly|Be quiet|We learn when we listen.
Is it OK to say I do not know?|Yes|No|Only to your cat|It is an honest answer.
What may a humanist say makes life good?|Being kind and happy now|Praying each day|Gold|They look for answers in reason and science.`),
b2('The whole year look back',1,38,'trophy','This is everything you learned in Year 2. Well done for getting here!')
];
COURSE[2].re.days=1;

COURSE[3].re=[
/* ---- autumn term ---- */
w3('Religion and worldviews','A worldview is how a person sees the world and life.','globe-with-meridians',null,`
worldview = how a person sees life and the world
religion = a shared way of believing and living
atheist = a person who does not believe in a god
agnostic = a person who is not sure if there is a god
humanist = a person who thinks we can be good without a god`,`
Do all people in one religion do the same things?|No, there are many ways|Yes, always|Only in the UK|Families and places have their own customs.
Which is the best way to ask about a faith?|Can you tell me what this means to you?|Why do you do that silly thing?|Is it true or false?|Be curious and polite.
Where can you learn about religions?|From people, books and visits|Only from films|From a guess|Meeting people is a great way.
Which word means many faiths living side by side?|Multi-faith|One-way|Multi-storey|Many British towns are like this.
What should you do with facts and beliefs?|Know which is which|Mix them up|Throw away both|Say: Christians believe that...`),
w3('Hinduism: one God, many forms','Brahman is in everything.','om',`
is one of the three main gods in Hinduism|Brahma the creator, Vishnu the preserver, Shiva the destroyer|Together they are called the Trimurti.
is a goddess in Hinduism|Lakshmi, Saraswati, Durga, Parvati|Each one shows a power of God.`,`
Brahman = the one great spirit in all things
Trimurti = Brahma, Vishnu and Shiva
murti = a statue of a god
Saraswati = the goddess of learning and music
avatar = a form that a god takes on Earth`,`
What does salt in water help to explain?|Brahman is everywhere but cannot be seen|Hindus like soup|Water is holy|You cannot see it, but you can taste it.
Why do some gods have many arms?|To show their many powers|To swim|To count|Each hand may hold a symbol.
What does Namaste mean?|I bow to the good in you|Goodbye for ever|Hurry up|You put your hands together.`),
w3('Hindu worship: puja','The five senses take part.','diya-lamp',`
is on a puja tray|a bell, a small lamp, water, red powder, incense|Each thing has a use in worship.
is done in puja|ringing the bell, offering fruit, singing, taking blessed food|People show love to God.`,`
puja = Hindu worship
shrine = a special place for a god
arti = moving a lamp in circles in worship
prashad = food that has been blessed
incense = a stick that burns with a sweet smell`,`
Which sense does the bell use?|Hearing|Smell|Taste|It tells God that you are there.
Which sense does incense use?|Smell|Touch|Hearing|It fills the room.
Where do many Hindu families do puja?|At home, at a shrine|Only in India|At the shops|It may be every day.
Why do you take off your shoes?|To keep the holy place clean|To be cold|To count them|It shows respect.`),
w3('Diwali and dharma','Doing what is right, even when it is hard.','diya-lamp',`
is in the story of Rama and Sita|a golden deer, a bridge built by monkeys, a king with ten heads|It is told at Diwali.
is in the story of Noah|a huge boat, animals in pairs, a rainbow|It is in the Bible and the Torah.`,`
dharma = doing what is right for you to do
Ramayana = the long poem about Rama and Sita
Lakshman = Rama’s loyal brother
Hanuman = the monkey god who helped Rama
karma = the idea that what you do comes back to you`,`
Why did Rama go to the forest for 14 years?|He kept his father’s promise|He was lost|He liked trees|He did his duty.
What did Lakshman draw to keep Sita safe?|A circle|A map|A door|She stepped over it to help an old man, who was Ravana.
Which quality does Hanuman show?|Loyalty|Greed|Fear|He would do anything for Rama.
What do Hindu business owners often do at Diwali?|Start new account books|Close for a year|Paint shoes|It is a new year for many of them.`),
w3('What do Christians mean by God?','One God: Father, Son and Holy Spirit.','latin-cross',`
is used to explain three in one|a clover leaf with three parts, water as ice and steam, a triangle|It is one thing in three forms or parts.
is a name Christians use for God|Father, Creator, Lord|They use it in prayer.`,`
Trinity = one God as Father, Son and Holy Spirit
Holy Spirit = God’s power and presence with people
Son of God = a name Christians give to Jesus
creed = a list of what people believe`,`
Which saint used a clover leaf in Ireland, as people say?|Saint Patrick|Saint George|Saint Andrew|His day is 17 March.
What are common signs of the Holy Spirit?|A dove, wind and fire|A lion and a key|A fish and a boat|They are in the Bible.
What do Christians do when they are baptised in the name of the Trinity?|They join the church|They leave home|They get a crown|Water is used three times.`),
w3('The Bible','Many books in one, in two parts.','open-book',`
is in the Old Testament|Noah’s ark, Moses, David and Goliath, Jonah and the big fish|It is from before Jesus was born.
is in the New Testament|the birth of Jesus, the Good Samaritan, letters of Paul, the feeding of the five thousand|It is about Jesus and his followers.`,`
testament = one of the two parts of the Bible
gospel = good news, and the name of four books about Jesus
psalm = a song or poem to God
disciple = a follower of Jesus`,`
How many books are in most Bibles?|66|10|1|Some churches have a few more.
Who wrote the four gospels, as the names tell us?|Matthew, Mark, Luke and John|Peter, Paul, Mary and Tom|Adam, Noah, Moses and David|They tell the life of Jesus.
How did David beat Goliath?|With a sling and a stone|With a sword|With a trick map|He trusted God.
In which languages was the Bible first written?|Mostly Hebrew and Greek|English and French|Latin only|Now it is in over 700 languages.`),
w3('Miracles and what they mean','Christians see God’s power and love in them.','sparkles',null,`
miracle = a wonderful event that seems impossible
disciple = a follower of Jesus
heal = make well
symbol = something that stands for an idea
faith = trust in God`,`
What did Jesus do to the storm?|He made it calm|He ran from it|He drew it|He said: Peace, be still.
How many people were fed with five loaves and two fish?|About 5,000|12|100|There were twelve baskets left over.
Who climbed a tree to see Jesus?|Zacchaeus|Goliath|Noah|He was a tax collector who changed his life.
What happened at the wedding in Cana?|Water became wine|It rained|The bride ran away|It is the first miracle in John’s gospel.
How did friends get a man who could not walk to Jesus?|Through the roof|By boat|On a camel|The house was too full.
Do all people believe that miracles happened?|No, people think different things|Yes|Only kings|Some see them as stories with a message.
What did Zacchaeus do after he met Jesus?|Gave back the money he had taken|Climbed more trees|Hid|He paid back four times as much.`),
w3('Sikhism: the ten Gurus','From Guru Nanak to Guru Gobind Singh.','khanda',`
is one of the Sikh Gurus|Guru Nanak, Guru Arjan, Guru Hargobind, Guru Gobind Singh|There were ten human Gurus.
is a person from another faith|Moses, Siddhartha, Saint Peter|Sikhs do not count this person as a Guru.`,`
Guru = a holy teacher
Waheguru = a Sikh name for God
Ik Onkar = the words that mean there is one God
Khalsa = the group of Sikhs who have made special promises`,`
Where did Guru Nanak go for three days, as the story says?|Into a river|Up a tree|To the Moon|He came back with a message from God.
What did Guru Nanak say when he came back?|There is no Hindu and no Muslim|I am a king|Buy more|He meant that God sees all as equal.
Which city has the Golden Temple?|Amritsar|London|Rome|It has doors on all four sides, to welcome everyone.
Who is the Sikh Guru now?|The Guru Granth Sahib|The Pope|The king|The holy book is the lasting Guru.`),
w3('The five Ks','Signs that some Sikhs wear.','thread',null,`
kesh = hair that is not cut
kangha = a small wooden comb
kara = a steel bracelet
kirpan = a small sword that stands for protecting people
kachera = special cotton shorts`,`
What does the round kara stand for?|God has no start and no end|Money|A wheel|A circle goes on for ever.
Why do many Sikhs wear a turban?|To cover and care for their long hair|For football|Because it is cold|It is also a sign of faith.
What does the kangha stand for?|Being clean and tidy|Being strong|Being fast|You comb your hair each day.
What does the kirpan stand for?|Standing up for what is right|Fighting for fun|Cooking|It is never to be used to attack.
Do all Sikhs wear all five?|No, it is a choice, often made at Amrit|Yes, from birth|Only at school|Amrit is the special ceremony.
Why is it called the five Ks?|Each word starts with K in Punjabi|There are five kings|It is a race|Kesh, kangha, kara, kirpan, kachera.`),
w3('Langar and sewa','Serving others is a way to serve God.','pot-of-food',`
is sewa|washing up for others, cooking free meals, cleaning shoes at the gurdwara, visiting a sick person|It is help with no reward.
is not sewa|helping only for money, doing a job to be praised, sharing with only your friends|A reward is wanted.`,`
sewa = serving others without wanting a reward
langar = the free kitchen in a gurdwara
equality = when all people are treated the same
vegetarian = with no meat or fish`,`
Why is langar food vegetarian?|So that everyone can eat it|It is cheap|Meat is noisy|All faiths are welcome.
Even an emperor had to do what before he met the Guru?|Sit on the floor and eat with everyone|Pay gold|Sing|It is said of Emperor Akbar.
How many people does the Golden Temple feed on many days?|Tens of thousands|Ten|One hundred|It never closes.
How can you do sewa at school?|Tidy up without being asked|Ask for a prize|Tell others to do it|Do it quietly.`),
w3('Light in many faiths','Diwali, Hanukkah, Advent, Vesak.','candle',`
uses light in a Christian setting|an Advent ring, a candle at baptism, a candle lit at Easter|Christians call Jesus the light of the world.
uses light in a Jewish setting|a hanukkiah, two Shabbat candles, the light above the Ark|It marks holy times and places.
uses light in a Hindu setting|an arti lamp, rows of divas at Diwali|It welcomes the gods.`,null,`
What does light often stand for?|Hope and goodness|Speed|Noise|It helps people find their way.
How many candles does a full hanukkiah hold?|9|7|5|Eight nights and one helper.
What do Buddhists light at Vesak?|Lamps and lanterns|Cars|Bonfires of books|They stand for wisdom.
Who said I am the light of the world, in the Bible?|Jesus|Moses|David|It is in John’s gospel.
How do some people with no religion use light?|A candle to remember someone|To tell their future|Never|It can bring people together.`),
w3('Christmas: God on Earth','Christians call it the incarnation.','star',`
is told in Luke’s gospel|the shepherds, the manger, the angel who visited Mary|Luke tells this side of the story.
is told in Matthew’s gospel|the star, the wise men, King Herod|Matthew tells this side of the story.`,`
incarnation = God becoming a human, as Christians believe
Emmanuel = a name that means God with us
Messiah = the one that people were waiting for
Magi = the wise men from the east`,`
Why did Mary and Joseph go to Bethlehem?|To be counted|For a holiday|To see a star|The emperor had ordered a count.
What did gold stand for?|A king|A baker|A sailor|Frankincense stood for God, and myrrh for his death.
Why did the wise men not go back to Herod?|They were warned in a dream|They got lost|They forgot|Herod wanted to harm the baby.
How many wise men does the Bible say there were?|It does not say|3|12|People say three because there were three gifts.`),
w3('Peace','Shalom, salaam, shanti: words for peace.','dove',null,`
shalom = the Hebrew word for peace
salaam = the Arabic word for peace
shanti = the Hindu word for peace
truce = when both sides stop fighting for a time
peacemaker = a person who helps others to stop fighting`,`
What happened on Christmas Day in 1914?|Some soldiers stopped fighting and met|The war ended|It began|They sang carols and some played football.
Which bird stands for peace?|A dove|An eagle|A crow|It comes from the story of Noah.
What does as-salamu alaykum mean?|Peace be upon you|Good night|Happy birthday|Muslims greet each other with it.
Two friends argue. What can a peacemaker do?|Let each one speak in turn|Take sides|Shout louder|Listening comes first.
Which prize is given for work for peace?|The Nobel Peace Prize|An Oscar|A gold cup|Malala Yousafzai won it at 17.
What did Sadako fold for hope?|Paper cranes|Boats|Hats|Children still send them to Hiroshima.`),
b3('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
w3('Judaism: the Shema and one God','Hear, O Israel, the Lord is our God, the Lord is one.','star-of-david',`
is linked with Jewish prayer|the Shema, a prayer shawl, a small box on the doorpost|It helps Jewish people to remember God.
is linked with Muslim prayer|a prayer mat, the call from the minaret, facing Makkah|It is part of Islam.`,`
Shema = the most important Jewish prayer
mezuzah = a small box with a prayer on the doorpost
tallit = a prayer shawl
Hebrew = the language of Jewish prayers`,`
What is inside a mezuzah?|The words of the Shema|A key|A coin|Some people touch it as they go in.
When is the Shema often said?|In the morning and at night|Once a year|Only at weddings|Many children say it at bedtime.
What does Judaism teach about God?|There is one God|There are ten|There is none|Christians and Muslims believe in one God too.`),
w3('Shabbat','A day of rest from Friday evening to Saturday night.','bread',`
is on the Shabbat table|two candles, plaited bread, a cup of wine or grape juice|The family says blessings over them.
is left until after Shabbat|homework, shopping, cooking a big meal|Many Jewish people do no work that day.`,`
Shabbat = the Jewish day of rest
challah = plaited bread
kiddush = the blessing over wine
havdalah = the ceremony that ends Shabbat
rest = stop work`,`
Why do Jewish people rest on the seventh day?|God rested on the seventh day of creation|They are ill|Shops are shut|It is in the Torah.
Why are there two loaves?|To remember double food in the desert|One is for the dog|In case one burns|It was called manna.
What do people smell at havdalah?|Sweet spices|Paint|Flowers from the garden only|It keeps the sweetness of the day.
What greeting do people say?|Shabbat shalom|Eid Mubarak|Merry Christmas|It means a peaceful Shabbat.`),
w3('Abraham: a father of three faiths','Jews, Christians and Muslims all tell his story.','camping',null,`
Abraham = the man God asked to leave his home
covenant = a special promise between God and people
Ibrahim = the Muslim name for Abraham
descendants = your children, their children and so on
idol = a statue that people worship`,`
What did God promise Abraham?|As many children’s children as the stars|A gold crown|A long sleep|You can read it in Genesis.
What did Abraham do when God asked him to leave?|He trusted and went|He said no|He hid|He did not know where he was going.
Who was Abraham’s wife?|Sarah|Mary|Ruth|She had a son when she was very old.
Which three faiths share Abraham?|Judaism, Christianity and Islam|Sikhism, Hinduism and Buddhism|None|They are called the Abrahamic faiths.
Why did he break the idols in the story?|He believed in only one God|He was clumsy|He wanted stone|Muslims and Jews tell this story.
What kind of home did he have on his journey?|A tent|A castle|A flat|He welcomed strangers in it.`),
w3('Passover: the story of freedom','Each food on the Seder plate has a meaning.','water-wave',`
stands for the sad parts of the Passover story|bitter herbs, salt water|Bitter lives and tears of the slaves.
stands for the work or the hurry in the Passover story|a sweet paste that looks like mortar, flat bread|They built with bricks, then left in a rush.`,`
Exodus = the story of the escape from Egypt
plague = a terrible event such as frogs everywhere
Seder = the special meal at Passover
matzah = flat bread with no yeast
Haggadah = the book read at the Seder`,`
How many plagues were there?|10|3|7|Frogs, flies and darkness were some of them.
What did Moses say to Pharaoh?|Let my people go|Give me gold|Good morning|Pharaoh said no again and again.
What do children search for at the meal?|A hidden piece of matzah|A coin|A key|It is called the afikoman.
Why do they tell the story each year?|To remember what it is to be free|To learn to cook|To stay awake|Each person should feel as if they had left Egypt.`),
w3('Islam: the five pillars','Belief, prayer, giving, fasting, pilgrimage.','star-and-crescent',null,`
Shahadah = saying that there is one God and Muhammad is his messenger
Salah = praying five times a day
Zakat = giving part of your money to people in need
Sawm = fasting in Ramadan
Hajj = the journey to Makkah`,`
Why are they called pillars?|They hold up the faith like a building|They are made of stone|There are many|If one is weak, the building shakes.
How often should a Muslim do Hajj if they can?|Once in their life|Every week|Every day|It costs a lot and takes strength.
What part of their savings do many Muslims give?|One fortieth|Half|All|It is 2.5 in every 100.
Which pillar happens in Ramadan?|Sawm|Hajj|Shahadah|No food or drink in daylight.
How many pillars are there?|5|10|3|Count them on one hand.
Who does not have to fast?|A person who is ill|A teacher|Anyone who is bored|Also young children and people on a hard journey.`),
w3('The Qur’an','Muslims believe it is the word of God.','open-book',`
shows respect for the Qur’an|washing before you touch it, keeping it on a high shelf, putting it on a stand to read|It is very holy to Muslims.
shows no respect for a holy book|putting it on the floor, writing on its pages, eating over it|It would upset people.`,`
Jibril = the angel who spoke to Muhammad
surah = a chapter of the Qur’an
Arabic = the language of the Qur’an
calligraphy = beautiful writing
hafiz = a person who knows the whole Qur’an by heart`,`
Where was Muhammad when the angel came?|In a cave|In a boat|In a shop|It was on a mountain near Makkah.
What was the first word he was told?|Read, or recite|Run|Sleep|He said that he could not read.
How many surahs are there?|114|10|66|The first is called the Opening.
What is the night of the first words called?|The Night of Power|The Longest Day|Boxing Day|It is near the end of Ramadan.`),
w3('Hajj','Millions of Muslims go to Makkah each year.','mosque',`
is done on Hajj|walking seven times round the Kaaba, wearing plain white clothes, standing to pray on the plain of Arafat|It is part of the journey.
is not done on Hajj|a football match, a fashion show, a big sale|The time is for God.`,`
Kaaba = the black cube-shaped building in Makkah
pilgrimage = a journey to a holy place
pilgrim = a person on a holy journey
ihram = the plain white clothes and special state of Hajj
Zamzam = the holy spring in Makkah`,`
Why do men all wear the same white cloth?|To show that all are equal|It is the only colour|To keep clean|You cannot tell rich from poor.
Which way do all Muslims face to pray?|Towards the Kaaba|North|Towards the Sun|From all over the world.
Which festival comes at the end of Hajj?|Eid al-Adha|Diwali|Hanukkah|Families share meat with people in need.`),
w3('Pilgrimage in other faiths','A journey can change how you think and feel.','hiking-boot',`
is a place Christians visit as pilgrims|Lourdes, Bethlehem, Canterbury, Santiago de Compostela|They go to pray or remember.
is a place Hindus visit as pilgrims|Varanasi, the River Ganges, Vrindavan|They go to worship or bathe.
is a place Buddhists visit as pilgrims|Bodh Gaya, Lumbini|It is part of the Buddha’s life.`,`
pilgrim = a person on a holy journey
sacred = holy
souvenir = something that reminds you of a trip
reflect = think deeply`,`
Why do Hindus bathe in the Ganges?|They believe it washes away wrongs|To cool off only|To fish|The river is a goddess, Ganga.
Which holy island off north-east England can you walk to at low tide?|Lindisfarne|Jersey|Skye|Saint Cuthbert lived there.
Where might a person with no religion go to reflect?|A mountain or a family grave|Nowhere|Only a shop|Many journeys can be special.`),
w3('Lent and Holy Week','Forty days that lead to Easter.','cherry-blossom',`
is something Christians may do in Lent|give up a treat, pray more, help a charity|They think about Jesus in the desert.
happens in Holy Week|Palm Sunday, Maundy Thursday, Good Friday|It is the week before Easter.`,`
Ash Wednesday = the first day of Lent
Maundy Thursday = the day of the Last Supper
Last Supper = the final meal of Jesus with his friends
crucifix = a cross with a figure of Jesus
communion = sharing bread and wine to remember Jesus`,`
What did Jesus do for his friends at the Last Supper?|Washed their feet|Gave them gold|Cut their hair|He showed them how to serve.
What does the king give out on Maundy Thursday?|Special coins|Eggs|Shoes|It is an old custom.
Why is it called Good Friday?|Christians believe good came from it|It is a fun day|It is sunny|They believe Jesus died to save people.
How many days did Jesus spend in the desert?|40|3|100|He had no food and was tempted.`),
w3('Easter: hope','Christians believe that death is not the end.','sunrise',null,`
resurrection = coming back to life
tomb = a place where a dead person is laid
Pentecost = when the Holy Spirit came to the disciples
salvation = being saved
paschal candle = a tall candle lit at Easter`,`
Who first saw Jesus alive in the garden?|Mary Magdalene|Herod|Goliath|She thought he was the gardener.
Which disciple said he must see to believe?|Thomas|Peter|John|People still say a doubting Thomas.
Who said three times that he did not know Jesus?|Peter|Paul|Luke|Then a cockerel crowed.
What do churches do on Easter morning?|Ring bells, sing and light candles|Stay dark|Close|It is their most joyful day.
What do Christians say on Easter Day?|He is risen|Good night|Happy harvest|The reply is: He is risen indeed!
What is Pentecost sometimes called?|The birthday of the Church|The last day|Pancake Day|It is 50 days after Easter.`),
w3('Buddhism: the Eightfold Path','The Buddha taught a middle way.','lotus',`
is a promise many Buddhists try to keep|do not harm living things, do not steal, do not lie|These are part of the five precepts.
is something you see in a Buddhist temple|a statue of the Buddha, flowers, incense, a prayer wheel|It helps people to focus.`,`
enlightenment = seeing the truth clearly
meditation = sitting still and calming the mind
Eightfold Path = eight ways to live well
precept = a promise about how to live
Sangha = the group of all Buddhists`,`
Under which tree did the Buddha sit?|The Bodhi tree|An oak|A pine|It is a kind of fig tree.
What did the Buddha say causes much suffering?|Always wanting more|Rain|Friends|He called it craving.
Do Buddhists worship the Buddha as a god?|No, most see him as a teacher|Yes, always|Only on Sundays|He was a man who woke up to the truth.
How many spokes has the Buddhist wheel?|8|5|12|One for each step of the path.`),
b3('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
w3('Humanism','Be good for goodness’ sake.','thinking-face',`
is something many humanists believe|we have one life, we should use reason, we can be kind without a god|They look to people and science for answers.
is something many religious people believe|there is a God who made us, prayer is heard, there is life after death|Faith guides them.`,`
humanist = a person who thinks we can be good without a god
reason = thinking things through
evidence = facts that show something is true
empathy = feeling what others feel`,`
What do humanists do at a wedding?|Make their own promises|Sing only hymns|Stay silent|A celebrant leads it.
What is the Golden Rule?|Treat others as you want to be treated|Gold is best|Win at all costs|Humanists and many faiths share it.
How do humanists decide what is right?|They think about who it helps or harms|They flip a coin|They do as they like|Reason and empathy.`),
w3('Growing up in faith','Special ceremonies mark that you are older.','birthday-cake',`
is linked with a bar or bat mitzvah|reading from the Torah, being 12 or 13, a party after the synagogue|It is a Jewish ceremony.
is linked with confirmation|a bishop, promises made at baptism, taking communion|It is a Christian ceremony.
is linked with Amrit|sweet water stirred with a sword, wearing the five Ks, joining the Khalsa|It is a Sikh ceremony.`,`
bar mitzvah = when a Jewish boy becomes an adult in the faith
bat mitzvah = when a Jewish girl becomes an adult in the faith
confirmation = when a Christian says yes to their baptism
ceremony = a special set of actions for a big moment`,`
What does bar mitzvah mean?|Son of the commandment|Big party|Old man|He now takes on the rules himself.
Why mark growing up?|To show you have new duties|To get tall|To leave school|With more freedom comes more care for others.`),
w3('Weddings in different faiths','Promises, symbols and joy.','ring',`
may be part of a Sikh wedding|walking four times round the holy book, a scarf that links the couple|It takes place in a gurdwara.
may be part of a Muslim wedding|signing a contract, a gift from the groom, a feast called walimah|It is called a nikah.
may be part of a Hindu wedding|seven steps, a sacred fire, red clothes and henna|Each step is a promise.`,`
vow = a serious promise
symbol = something that stands for an idea
contract = a written promise
commitment = sticking to a promise`,`
Which words do you hear at many church weddings?|To have and to hold|Once upon a time|Ready, steady, go|For better, for worse...
What do all weddings share?|A promise between two people|The same cake|A white dress|Colours and customs change.
Must a couple have a religious wedding?|No, they can choose|Yes|Only in Wales|Some marry in a register office.`),
w3('Death and what comes after','People find comfort in different ways.','cherry-blossom',null,`
funeral = a time to say goodbye to a person who has died
heaven = where Christians and Muslims hope to be with God
reincarnation = being born again in a new body
memory = what we keep in our minds
comfort = help someone who is sad`,`
Who believes in reincarnation?|Many Hindus, Sikhs and Buddhists|Nobody|Only cats|They believe the soul or life goes on in a new body.
What do many humanists say lives on?|Our memories and what we did|Our shoes|Nothing good|They remember the life of the person.
What can you say to a sad friend?|I am here if you want to talk|Cheer up now|Forget it|You do not need perfect words.
Is it OK to laugh about happy memories?|Yes|No|Only after a year|Love has many feelings.
You feel very sad for a long time. What do you do?|Tell an adult you trust|Hide it|Pretend|People can help you.
What do people plant to remember someone?|A tree or flowers|A stone|A bell|It grows and gives life.`),
w3('Creation and care','Believers and scientists both ask us to look after the Earth.','deciduous-tree',`
is a faith idea about nature|we are caretakers of God’s world, all living things are linked, do not harm animals|It tells people how to treat the Earth.
is a scientific idea about nature|species change over millions of years, the universe began with the Big Bang, plants make oxygen|It is based on evidence.`,`
steward = a person who looks after something for others
khalifah = the Muslim word for a caretaker of the Earth
ahimsa = the Hindu and Buddhist idea of doing no harm
Eco Church = a church that tries to be green`,`
Can a person believe in God and in science?|Yes, many do|No|Only on Mondays|They may ask different kinds of questions.
What question does science answer best?|How does it work?|Is it beautiful?|What should I hope for?|Science tests ideas.
What question do faiths often ask?|Why are we here?|How heavy is iron?|What is 6 × 7?|They look for meaning.
How might a mosque or church go green?|Put solar panels on the roof|Leave the lights on|Cut down its trees|Many have done it.`),
w3('What makes a good leader?','Courage, fairness, care.','crown',`
is a quality of a good leader|listening, being fair, keeping promises, being brave|People can trust them.
is a sign of a poor leader|only helping friends, telling lies, blaming others|People stop trusting them.`,`
Pope = the leader of the Roman Catholic Church
Dalai Lama = a leader of Tibetan Buddhists
Archbishop of Canterbury = the leader of the Church of England
rabbi = a Jewish teacher and leader
imam = a person who leads prayers in a mosque`,`
Where does the Pope live?|Vatican City|Canterbury|Makkah|It is in Rome.
How did Moses lead?|He guided people out of slavery|He built a palace|He won a race|Even though he was shy about speaking.
Why did Guru Gobind Singh ask who would give their head?|To test who was brave and loyal|To be cruel|For a game|The five who stood up are called the Beloved Five.`),
w3('People who changed the world','Belief can lead to action.','raised-fist',null,null,`
Who led peaceful marches for equal rights in America?|Martin Luther King|Isaac Newton|Henry VIII|He was a Baptist minister.
Who led India to freedom without fighting?|Gandhi|Caesar|Drake|He was a Hindu who respected all faiths.
Who stood up for girls to go to school in Pakistan?|Malala Yousafzai|Amy Johnson|Beatrix Potter|She was hurt for it, but did not stop.
Who helped to end slave trading in Britain?|William Wilberforce|Guy Fawkes|Samuel Pepys|He was a Christian and a member of Parliament.
Who wrote about his life as a slave and changed minds?|Olaudah Equiano|Isambard Brunel|Lowry|His book came out in 1789.
Who saved 669 children just before the Second World War?|Nicholas Winton|Francis Drake|William Morris|He brought them by train from Prague.
Who cared for people with leprosy and the dying in Kolkata?|Mother Teresa|Queen Victoria|Rosa Parks|She was a Roman Catholic nun.
Who was a bishop who fought unfair laws in South Africa?|Desmond Tutu|Christopher Wren|Holst|He worked for people to forgive each other.
Who founded the Salvation Army with his wife Catherine?|William Booth|William Caxton|William Shakespeare|They gave soup, soap and help.
Who visited prisons and made them better?|Elizabeth Fry|Elizabeth I|Mary Anning|She was a Quaker.
Who hid from the Nazis and wrote a famous diary?|Anne Frank|Florence Nightingale|Ada Lovelace|She was a Jewish girl in Amsterdam.
What did all these people share?|They acted on what they believed|They were rich|They lived in London|One person can make a difference.
What did Khalsa Aid volunteers do in floods and wars?|Brought food and water|Sold tickets|Took photos only|It is a charity based on Sikh ideas.`),
w3('Charity','Love in action.','coin',`
is a charity started by Christians|Christian Aid, the Salvation Army, CAFOD|It helps people of any faith.
is a charity started by Muslims|Islamic Relief, Muslim Hands|It helps people of any faith.
is a charity that is not linked with a religion|the RNLI, Shelter, the RSPCA|It helps people or animals.`,`
charity = a group that helps people in need
donate = give money or things to help
refugee = a person who has had to leave their country
volunteer = a person who helps for free`,`
In the Bible, who gave the most: rich men with a lot, or a widow with two small coins?|The widow|The rich men|Nobody|She gave all she had.
Which is a way to give with no money?|Give your time|Do nothing|Give advice you did not check|Help at a food bank, for example.
You raise £40 and £35. How much is it in all?|£75|£65|£5|40 + 35 = 75`),
w3('Sacred art and music','Beauty can say what words cannot.','musical-notes',`
is Christian art or music|a stained glass window, a hymn, an icon of Mary|You find it in churches.
is Islamic art|beautiful Arabic writing, star patterns, blue tiles|You find it in mosques.
is Hindu art or music|a bhajan song, a dancing Shiva, a carved temple tower|You find it at a mandir.`,`
icon = a holy picture of Jesus or a saint
hymn = a song to God
bhajan = a Hindu song of love for God
kirtan = Sikh hymns sung in the gurdwara
mandala = a round pattern used in Buddhism and Hinduism`,`
What do some Buddhist monks do with a sand mandala when it is done?|Sweep it away|Sell it|Glue it|It shows that nothing lasts for ever.
Why does Islamic art have patterns and not pictures of God?|Muslims believe God cannot be drawn|They cannot draw|It is faster|Patterns with no end point to God.
What is a gospel choir known for?|Joyful singing with claps|Silence|Slow drums only|It grew in Black American churches.`),
w3('Places of worship near you','Plan a visit and ask good questions.','place-of-worship',`
is good to do on a visit|cover your head if asked, take off your shoes if asked, speak quietly, say thank you|You are a guest.
is not good to do on a visit|run about, touch holy things, make fun of what you see|It would upset people.`,`
guide = a person who shows you round
custom = something people have always done
worship = show love for God
interfaith = between people of different faiths`,`
Which question is best to ask?|What does this place mean to you?|Why is it so odd?|Can I go home?|People like to share what matters to them.
In which building will you be offered a free meal?|A gurdwara|A castle|A museum|It is called langar.
Where do you take off your shoes?|A mosque, a mandir and a gurdwara|A train|Most churches|There are racks by the door.`),
w3('Right and wrong','How do we decide?','balance-scale',`
can help you decide what is right|asking who it will hurt, thinking how you would feel, talking to someone wise|It helps you choose well.
does not help you decide what is right|copying the crowd, doing what is easiest, hoping no one sees|You may be sorry later.`,`
conscience = the feeling inside that tells you right from wrong
temptation = wanting to do something you should not
justice = fairness for everyone
consequence = what happens because of what you do`,`
You find £10 in the playground. What is right?|Hand it in|Keep it quietly|Share it with friends|Someone may be looking for it.
A friend asks you to lie for them. What can you say?|I will help you tell the truth|OK|Go away|A good friend helps you do right.
In the Bible, what does the Good Samaritan teach about justice?|Help even people who are not like you|Mind your own business|Punish robbers|Love your neighbour.
Is it brave to own up?|Yes|No|Only if you are caught|It is hard, and people trust you more.`),
w3('What have I learned?','Same and different: compare the faiths.','scroll',`
is a holy book|the Torah, the Bible, the Qur’an, the Guru Granth Sahib|People learn how to live from it.
is a place of worship|a synagogue, a mandir, a mosque, a gurdwara|People meet there.
is a festival|Passover, Holi, Eid, Vaisakhi|People celebrate it each year.`,null,`
What do Judaism, Christianity and Islam share?|Belief in one God|The same holy day|The same food rules|They also share Abraham.
Which faith began first of these?|Judaism|Islam|Sikhism|Judaism is over 3,000 years old.
Which faith is the youngest of these?|Sikhism|Islam|Christianity|It began about 500 years ago.
What do nearly all faiths teach?|Be kind to others|Never sing|Win every time|So do humanists.
What is Vaisakhi?|The Sikh festival that remembers the first Khalsa|A Jewish fast|A Christian feast|It is in April.
What is the best way to live with different beliefs?|With respect and questions|With fights|By hiding|We can disagree and still be friends.`),
b3('The whole year look back',1,38,'trophy','This is everything you learned in Year 3. Well done for getting here!')
];
COURSE[3].re.days=1;
}
