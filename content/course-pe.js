/* PE, A WHOLE SCHOOL YEAR. 39 weeks for Year 2 and 39 for Year 3, one lesson a week.
   The line formats (groups, words, facts) are explained in helpers.js. Never move a week: saved progress uses its number. */
{
const {wk:w2,back:b2}=KIT.weeks('pe',2), {wk:w3,back:b3}=KIT.weeks('pe',3);

COURSE[2].pe=[
/* ---- autumn term ---- */
w2('Ready for PE','Tie your laces, take off jewellery, wear the right clothes.','running-shoe',`
is right for PE|trainers, shorts, a T-shirt, hair tied back|You can move safely.
is wrong for PE|long necklaces, sandals that slip, a thick coat indoors, loose laces|You could trip or get hurt.`,`
kit = the clothes you wear for sport
space = room to move safely
safe = will not get hurt
laces = the strings that tie your shoes`,`
What does find a space mean?|Stand where you can swing your arms|Go to the Moon|Stand next to the wall|Check that you touch nobody.
What do you do when the teacher says stop?|Freeze|Run more|Shout|Listen, so that you know what comes next.
Why drink water after PE?|You lose water when you sweat|To get cold|To grow hair|Your body needs it back.`),
w2('Warm up and cool down','Start slowly. End slowly.','fire',`
is a good warm-up|a gentle jog, big arm circles, skipping on the spot|It gets your muscles ready.
is a good cool-down|slow walking, gentle stretches, deep breaths|It helps your body calm down.`,`
warm up = get your body ready
cool down = slow your body after exercise
stretch = make your body long
pulse = the beat you can feel at your wrist`,`
Why do we warm up?|So muscles do not get hurt|To get tired|To win|Warm muscles stretch better.
What happens to your heart in a warm-up?|It beats faster|It stops|It beats slower|It sends more blood round.
When do you cool down?|At the end|At the start|In the middle|Your heart slows bit by bit.`),
w2('Ways to travel','Walk, run, hop, skip, jump, gallop.','person-running',null,`
hop = jump on one foot
skip = step and hop, one foot then the other
gallop = one foot always leads
jog = run slowly
sprint = run as fast as you can`,`
Which one uses only one foot?|Hopping|Running|Walking|Take off and land on the same foot.
Which is the fastest?|A sprint|A jog|A walk|You can only do it for a short time.
How should you land from a jump?|On soft bent knees|With stiff legs|On your heels only|Your knees act like springs.
You run and must turn quickly. What helps?|Small steps and bent knees|Big steps|Closed eyes|You stay in balance.
Where should you look when you run in a busy space?|Ahead and around you|At your feet|At the ceiling|Then you do not bump into people.
Which animal gallops?|A horse|A snail|A fish|Clip clop, clip clop.`,'Run, jump, throw, catch'),
w2('Running well','Look ahead, swing your arms, use the balls of your feet.','person-running',`
helps you run fast|swinging your arms, looking ahead, lifting your knees|Your whole body works together.
slows you down|looking back, flapping your arms, landing flat on your feet|You lose speed.`,`
start line = where a race begins
finish line = where a race ends
pace = how fast you go
relay = a race where a team takes turns`,`
Your right leg goes forward. Which arm goes forward?|The left|The right|Both|They swap to keep you balanced.
A long race: how should you start?|At a steady speed|As fast as you can|Walking backwards|Save some energy.
Sam took 12 seconds and Mia took 10. Who was faster?|Mia|Sam|They tied|Less time means faster.
When do you slow down in a race?|After the finish line|Before the finish line|At the start|Run right through it.`,'Run, jump, throw, catch'),
w2('Jumping','Swing, bend, push, land softly.','rabbit',`
is a way to jump|two feet to two feet, one foot to two feet, one foot to the other|There are five basic jumps.
is a way to throw|under your arm, over your head, from your chest|You send something with your hands.`,`
take off = when your feet leave the ground
land = when your feet touch down
leap = jump from one foot to the other
height = how high you go`,`
What helps you jump further?|Swinging your arms|Stiff knees|Holding your breath|Your arms pull you forward.
You jump 90 cm, then 110 cm. How much better is it?|20 cm|10 cm|200 cm|110 − 90 = 20
What should your feet sound like when you land?|Quiet|Like thunder|Like bells|A soft landing is safe.
How do you jump over a rope?|Bend, push and lift both knees|Walk|Lean back|Watch the rope.`,'Run, jump, throw, catch'),
w2('Rolling and stopping a ball','Get low and use two hands.','bowling',`
helps you stop a ball|getting behind it, bending your knees, two hands low|Your body blocks it too.
helps you roll a ball straight|stepping forward, letting go near the floor, pointing at the target|The ball goes where your hand points.`,`
aim = try to hit a target
target = the thing you try to hit
control = make the ball do what you want
partner = a person you work with`,`
Your ball goes to the left of the target. What do you change?|Point your hand more to the right|Throw it higher|Shut your eyes|Your hand steers the ball.
Which foot steps forward if you roll with your right hand?|The left|The right|Neither|It keeps you balanced.
Which is easiest to stop?|A slow large ball|A fast small ball|A ball behind you|Start with this one.`,'Run, jump, throw, catch'),
w2('Throwing','Step, point, swing, let go.','baseball',`
is good for a short gentle throw|an underarm throw, a chest pass|It is easy to catch.
is good for a long throw|an overarm throw, a shoulder throw|It has more power.`,`
underarm = with your hand below your shoulder
overarm = with your hand above your shoulder
distance = how far something goes
accurate = goes just where you want it`,`
What should you look at when you throw?|The target|Your shoes|The sky|Your body follows your eyes.
Your throw is too short. What do you do?|Swing faster|Stand still|Use your little finger|More speed makes it go further.
Which goes further, a beanbag or a feather?|A beanbag|A feather|The same|Air slows the feather.
You hit the target 3 times out of 5. How many did you miss?|2|3|8|5 − 3 = 2`,'Run, jump, throw, catch'),
w2('Catching','Watch the ball, make a nest, pull it in.','basketball',`
helps you catch|watching the ball, soft hands, fingers spread, moving to the ball|You are ready for it.
makes you drop it|looking away, stiff arms, closed fists|The ball bounces off.`,`
catch = hold a ball that comes to you
ready position = feet apart, knees bent, hands out
soft hands = hands that give a little
cushion = slow the ball as you catch`,`
A ball comes low. Where do your fingers point?|Down|Up|Behind you|Little fingers together.
A ball comes high. Where do your fingers point?|Up|Down|Sideways only|Thumbs together.
Why pull the ball to your chest?|To keep it safe|To hide it|To warm it|Then it cannot bounce out.
Which is easiest to learn with?|A beanbag or soft ball|A cricket ball|An egg|It does not hurt or roll away.`,'Run, jump, throw, catch'),
w2('Kicking and dribbling','Use the inside of your foot and keep the ball close.','soccer-ball',`
helps you dribble with your feet|small touches, looking up, keeping the ball close|You stay in control.
makes you lose the ball|huge kicks, looking only at the crowd, running past it|It rolls away.`,`
dribble = move with the ball in small touches
pass = send the ball to a partner
trap = stop the ball under your foot
goal = where you try to put the ball`,`
Which part of the foot is best for a short pass?|The inside|The toe|The heel|It is flat, so the ball goes straight.
Where does your other foot go when you kick?|Next to the ball|Far behind|On the ball|It points at the target.
When do you use small touches?|When people are close|Never|When you are alone in a big field|The ball stays safe.`,'Run, jump, throw, catch'),
w2('Playing as a team','Pass, talk, share, cheer.','handshake',`
is good teamwork|passing to a friend in space, saying well done, sharing the ball|Everyone plays a part.
is poor teamwork|keeping the ball all the time, blaming a friend, walking off|It spoils the game.`,`
team = people who play together
attack = try to score
defend = try to stop the other team
fair play = being honest and kind in games`,`
Your friend misses a goal. What do you say?|Good try|You are bad|Give up|Kind words help them try again.
Your team loses. What do you do?|Shake hands|Cry and shout|Say they cheated|Well played!
When should you pass?|When a friend has more space|Never|When you are bored|The ball moves faster than you.`,'Playing as a team'),
w2('Tag games','Dodge, turn, look, change speed.','person-running',`
helps you dodge|a quick turn, a change of speed, low knees|The tagger cannot guess where you will go.
is a rule in many tag games|tag gently, stay inside the lines, freeze when you are caught|It keeps the game fair and safe.`,`
tag = touch someone to catch them
dodge = move quickly out of the way
boundary = the line you must stay inside
tagger = the person who chases`,`
How do you tag?|A light touch on the back or arm|A push|A grab|Nobody should fall.
You are tagged but the tagger did not see. What do you do?|Be honest and stop|Run on|Hide|Fair play matters more than winning.
How could you make tag harder for the runners?|Make the space smaller|Make it bigger|Take away the tagger|There is less room to dodge.`,'Playing as a team'),
w2('Following and making rules','Rules keep games fair and safe.','clipboard',`
makes a game safe|no pushing, look where you run, stop at the whistle|Nobody gets hurt.
makes a game fair|the same number on each team, take turns, count points out loud|Each team has the same chance.`,`
rule = what you may and may not do
referee = the person who checks the rules
score = the points you have
turn = your chance to play`,`
One team has 6 and the other has 4. How do you make it fair?|Move one player across|Do nothing|Send two home|Then it is 5 and 5.
Who decides if you are not sure?|The referee|The loudest child|The ball|Accept it and play on.
You make up a game. What must you tell others?|The rules and how to win|Your address|Nothing|Then all can join in.`,'Playing as a team'),
w2('Skipping with a rope','Turn with your wrists and jump low.','thread',null,`
wrist = the part between your hand and arm
rhythm = a steady pattern
low jump = just high enough for the rope
continuous = without stopping`,`
How high should you jump?|Just over the rope|As high as you can|Not at all|Small jumps save energy.
What turns the rope?|Your wrists|Your whole arms|Your knees|Keep your elbows close to your sides.
How do you know the rope is the right length?|Stand on it and it reaches your armpits|It is red|It is very heavy|Too long and it drags.
You did 14 skips, then 20. How many more?|6|34|4|20 − 14 = 6
What part of your body gets stronger?|Your heart and legs|Your ears|Your nails|Skipping is great exercise.
You trip. What do you do?|Start again|Stop for good|Blame the rope|Each try makes you better.
What helps you keep time?|Counting or a rhyme|Holding your breath|Looking behind|Jump on the beat.`),
b2('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
w2('Gymnastics shapes','Stretch, tuck, star, straddle, pike.','person-cartwheeling',null,`
tuck = knees pulled into your chest
star = arms and legs wide apart
pike = legs straight out in front, body bent
straddle = legs wide apart and straight
straight = long and thin like a pencil`,`
Which shape is small and round?|A tuck|A star|A straight shape|Like a ball.
Which shape is the widest?|A star|A tuck|A pencil|Arms and legs reach out.
Which shape do you use for a pencil roll?|Straight|Tuck|Star|Arms by your ears.
Which shape do you use for an egg roll?|Tuck|Star|Straddle|Hold your knees.
What makes a shape look good?|Pointed toes and tight muscles|Floppy arms|Bent fingers|Hold it for 3 seconds.
You sit with straight legs in front and reach for your toes. Which shape?|Pike|Star|Tuck|You look like an L that folds.`,'Balance and dance'),
w2('Balancing','Tight muscles, still eyes, wide base.','person-in-lotus-position',`
is easy to balance on|two feet and two hands, your bottom, your back|A lot of your body touches the floor.
is hard to balance on|one foot, one knee and one hand, your toes|Only a small part touches the floor.`,`
balance = stay still without falling
still = not moving
base = the part of you that touches the floor
tense = make your muscles tight`,`
What helps you balance on one leg?|Look at one spot that does not move|Close your eyes|Wave fast|Your eyes help your body.
How long should you hold a balance?|About 3 seconds|1 minute at first|No time|Count: one elephant, two elephants...
You wobble. What do you do?|Tighten your tummy|Relax it all|Jump|A strong middle holds you still.`,'Balance and dance'),
w2('Rolling','Pencil roll, egg roll, teddy bear roll.','repeat-button',null,`
log roll = roll with a long straight body
egg roll = roll sideways in a tuck
teddy bear roll = sit with wide legs, hold them, and roll round
mat = a soft pad to keep you safe`,`
Where should you roll?|On a mat|On the stairs|On the grass by a road|It keeps your back safe.
What must you check first?|Nobody is in the way|Your hair colour|The time|Wait until the mat is clear.
How do you make a log roll straight?|Keep your body long and tight|Bend in the middle|Open your legs|Arms by your ears.
What do you do with your chin in a forward roll?|Tuck it in|Stick it out|Rest it on the mat|You roll on your back, not your head.
You feel dizzy after rolls. What do you do?|Sit still for a bit|Roll more|Run|The feeling will pass.
How many children should be on a mat for a roll?|One|Three|Ten|Take turns.`,'Balance and dance'),
w2('Jump off and land','Bend, arms forward, hold still.','kangaroo',`
is part of a good landing|bent knees, feet apart, arms out in front, head up|You stay on your feet.
is part of a bad landing|locked knees, looking down, falling back|It can hurt you.`,`
apparatus = big equipment such as benches and boxes
bench = a long low seat you can walk along
straight jump = a jump with a long thin shape
half turn = turn to face the other way`,`
How do you get on a box?|Climb carefully|Run and dive|Be pushed|Take your time.
Who may move the big equipment?|A team, with an adult|One child|Nobody ever|Bend your knees and lift together.
You jump and make a half turn. Which way do you face?|Back the way you came|The same way|Up|Two half turns make a full turn.`,'Balance and dance'),
w2('Joining moves together','A sequence has a start, a middle and an end.','person-cartwheeling',`
is a good way to start or end a sequence|standing tall and still, a strong shape, a smile|People know when you begin and finish.
can go in the middle of a sequence|a roll, a balance, a jump, a turn|These moves show what you can do.`,`
sequence = moves joined together in order
smooth = with no stops or bumps
level = how high or low you are
perform = show others`,`
Roll, balance, jump. What comes second?|Balance|Roll|Jump|Say them in order.
How can you make it more interesting?|Use high and low levels|Do the same move ten times|Hide|Change speed too.
How do you remember your sequence?|Practise it and say it in your head|Hope|Make a new one each time|Or draw it.`,'Balance and dance'),
w2('Dance: move to the music','Listen, feel the beat, move.','woman-dancing',`
could be a move for a storm dance|spinning fast, stamping, sudden jumps|It is wild and strong.
could be a move for a snowflake dance|floating arms, slow turns, soft tiptoes|It is light and gentle.`,`
beat = the steady pulse of music
expression = showing feelings with your face and body
action = a move
direction = the way you go`,`
The music gets slower. What do you do?|Move slower|Move faster|Stop dancing|Match the music.
How do you show you are a giant?|Big heavy steps|Tiny quick steps|A crawl|Think how a giant walks.
How do you show sad with your body?|Head down, slow steps|Arms high, big jumps|A skip|Your body can tell a story.`,'Balance and dance'),
w2('Dance with a partner','Copy, mirror, take turns, meet and part.','handshake',null,`
mirror = do the same as if you look in a mirror
unison = move at the same time
canon = one after the other, like a wave
partner = a person you work with
formation = where dancers stand`,`
In a mirror dance, your partner lifts the right arm. Which arm do you lift?|The left|The right|Both|You face each other.
One child moves, then the next, then the next. What is it?|Canon|Unison|A mirror|Like a wave in a crowd.
All move at the same time. What is it?|Unison|Canon|A solo|Uni means one.
How do you move safely together?|Watch and hold hands gently|Pull|Look away|Be kind to your partner.
How can you show friends in a dance?|Move close and copy each other|Stay far apart|Turn your backs|Closeness shows friendship.
How do you count many dances?|In eights|In hundreds|You never do|5, 6, 7, 8!`,'Balance and dance'),
w2('Dances from many places','People dance to celebrate.','sparkles',null,`
ceilidh = a party with Scottish or Irish dance
bhangra = a lively dance from Punjab
ballet = a graceful dance with pointed toes
Morris dance = an old English dance with bells
lion dance = a dance for Chinese New Year`,`
What do Morris dancers wear on their legs?|Bells|Skates|Feathers only|They jingle with each step.
Which dance may go round a tall pole with ribbons?|A maypole dance|A tango|Ballet|It is done in spring.
How many people are inside one Chinese lion?|2|10|1|One is the head and one is the tail.
Which dance is from Spain?|Flamenco|Bhangra|A ceilidh|Dancers clap and stamp.
What do tap dancers have on their shoes?|Metal plates|Bells|Wheels|The shoes make a rhythm.
Which country does samba come from?|Brazil|Wales|Japan|You see it at carnival.`,'Balance and dance'),
w2('Throw at a target','Near is easy. Far is hard.','bullseye',`
makes a target game easier|a bigger target, standing closer, a larger ball|You will hit it more.
makes a target game harder|a smaller target, standing further away, using your other hand|You will miss more.`,`
target = the thing you try to hit
underarm = with your hand below your shoulder
score = the points you have
improve = get better`,`
Hoop is 5 points, bucket is 10. You hit one of each. What is your score?|15|5|50|5 + 10 = 15
You keep going over the target. What do you do?|Use less power|Use more power|Stand on one leg|Swing more gently.
Which sport throws at a target?|Darts|Swimming|Tennis|The middle scores the most.`,'Run, jump, throw, catch'),
w2('Bat and ball','Watch, step, swing.','tennis',`
is hit with a racket|a tennis ball, a shuttlecock, a squash ball|A racket has strings.
is hit with a bat|a cricket ball, a rounders ball, a table tennis ball|A bat has no strings.`,`
racket = a bat with strings
bat = a solid thing for hitting a ball
rally = hitting the ball back and forth
bounce = when a ball hits the floor and comes up`,`
Where do you hold a racket?|By the handle|By the strings|By the top|Like shaking hands with it.
What helps you hit the ball?|Watching it all the way|Looking at your friend|A quick guess|Eyes on the ball.
You hit it 8 times, then 11 times without a miss. Which is your best?|11|8|19|Try to beat it.
How do you stand to hit?|Side on|With your back to the ball|On one leg|Then you can swing.`,'Run, jump, throw, catch'),
w2('Net games','Send the ball over the net and into a space.','volleyball',`
is a net game|tennis, badminton, volleyball|You send the ball or shuttle over a net.
is not a net game|football, rounders, hockey|Teams share the same space or take turns to bat.`,`
net = what divides the two sides
court = the place where you play tennis or badminton
serve = the hit that starts a point
space = a place where nobody stands`,`
Where should you aim?|Where the other player is not|Straight at them|Into the net|Make them run.
Where do you go after each hit?|Back to the middle|To the corner|Off the court|You can reach both sides.
What do you hit in badminton?|A shuttlecock|A ball|A ring|It has feathers or a plastic skirt.`,'Playing as a team'),
b2('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
w2('Athletics: run','Short races and long races need different speeds.','stopwatch',`
is good for a sprint|a fast start, pumping your arms, running on your toes|It is over in seconds.
is good for a long run|a steady speed, calm breathing, saving energy|It goes on for a long time.`,`
sprint = run as fast as you can
lane = your own strip of the track
baton = the stick you pass in a relay
personal best = the best you have ever done`,`
What do you hear at the start?|Ready, steady, go!|Good night|Time for tea|Move on the word go.
In a relay, what do you pass on?|A baton|A shoe|A ball|The next runner takes it.
Your times: 11, 10 and 12 seconds. Which is your best?|10|11|12|The smallest time is the fastest.
Which lane do you run in?|My own|Any|The one next to me|Stay between the lines.`,'Run, jump, throw, catch'),
w2('Athletics: jump and throw','Measure how far you go.','straight-ruler',`
is a jumping event|the long jump, the high jump, the triple jump|You leave the ground.
is a throwing event|the javelin, the shot put, the discus|You send something as far as you can.`,`
long jump = a jump to see how far you go
high jump = a jump to see how high you go
javelin = a long spear that is thrown
tape measure = a tool that shows length`,`
From where do you measure a long jump?|From the line to your heels|From your nose|From the door|Measure to the closest mark in the sand.
What do long jumpers land in?|Sand|Water|Glue|It is soft.
Throws: 6 m, 9 m, 7 m. Which is the best?|9 m|6 m|7 m|Further is better.
When do you fetch your javelin?|When the teacher says all is clear|At once|While others throw|Wait until everyone has thrown.`,'Run, jump, throw, catch'),
w2('Striking and fielding','One team hits. The other team stops the ball.','cricket-game',`
is a job for the fielding team|stopping the ball, throwing it back, catching it|They try to keep the score low.
is a job for the batting team|hitting the ball, running between the posts, calling yes or no|They try to score.`,`
batter = the person who hits the ball
bowler = the person who sends the ball to the batter
fielder = a person who stops the ball
wicket = the three sticks in cricket
rounder = a point for running all the way round`,`
Where should you hit the ball?|Into a gap|To a fielder|Behind you with no look|It takes longer to fetch.
A fielder catches your hit before it bounces. What happens?|You are out|You score 10|Play again|It is a rule in cricket and rounders.
How do fielders stand?|Spread out|In one big group|With their backs turned|They cover all the ground.`,'Playing as a team'),
w2('Follow a map','Find the markers and come back safely.','world-map',null,`
orienteering = finding places with a map
control = a marker you must find
map = a drawing of a place from above
route = the way you go
compass = a tool that shows north`,`
What do you do with the map before you go?|Turn it to match what you see|Fold it away|Colour it|Then left on the map is left in real life.
Who do you stay with?|Your partner|Nobody|A stranger|Two heads are better than one.
You cannot find a marker. What do you do?|Look at the map again|Give up|Take someone else’s|Go back to the last place you knew.
Which marker is best to find next?|The closest one on your route|The furthest|Any with a nice colour|Plan your way.
You found 6 of 10 markers. How many are left?|4|16|6|10 − 6 = 4
What do you do when the whistle blows?|Go back to the start|Hide|Keep looking|Everyone must be counted.`),
w2('Team challenges','Think, talk, try, change.','light-bulb',`
helps a team solve a problem|listening to each idea, giving everyone a job, trying again|You get there together.
stops a team from solving a problem|all talking at once, one person doing it all, arguing|Nobody hears the good ideas.`,`
challenge = something hard to do
plan = decide what to do first
leader = a person who helps the team stay together
trust = feeling safe with someone`,`
You must cross a river with 2 mats. What works?|Step on one and move the other forward|Swim|Jump the whole way|Pass the mat to the front.
You guide a friend with closed eyes. What do you do?|Speak clearly and go slowly|Run|Laugh and let go|They trust you.
The first plan fails. What next?|Change one thing and try again|Go home|Shout|Good teams learn.`,'Playing as a team'),
w2('Water safety and swimming','Stay with an adult, listen, float.','person-swimming',`
is safe near water|staying with an adult, wearing armbands if you need them, walking by the pool|You can enjoy it and stay safe.
is not safe near water|running by the pool, swimming alone, diving in the shallow end, going on thin ice|You could be badly hurt.`,`
float = stay on top of the water
shallow = not deep
lifeguard = a person who watches swimmers
front crawl = a stroke where arms go over in turn
breaststroke = a stroke where you kick like a frog`,`
You see a person in trouble in deep water. What do you do?|Shout for help and call 999|Jump in|Walk away|You could get into trouble too.
What do you do if you fall in?|Float on your back|Fight the water|Shout with your face down|Float to live: lie back and breathe.
What should you wear on a boat?|A life jacket|A heavy coat|Skates|It holds you up.`),
w2('Healthy heart','Exercise makes your heart strong.','red-heart',`
makes your heart beat faster|running, skipping, dancing, climbing|Your muscles need more air.
lets your heart rest|sleeping, reading, lying down|Your body is still.`,`
heart = the muscle that pumps your blood
lungs = the parts that fill with air
muscle = a part that pulls to move you
sweat = water on your skin that cools you down`,`
Where can you feel your pulse?|On your wrist or neck|On your nail|In your hair|Press gently with two fingers.
How long should you be active each day?|About 60 minutes|5 minutes|All night|It can be in small bits.
How do you feel after PE?|Warm and out of breath|Icy cold|The same as before|It means your body worked.
What helps you sleep well?|Being active in the day|Cola at bedtime|A bright screen|Your body is ready for rest.`),
w2('Yoga and calm','Breathe in, breathe out, stretch.','person-in-lotus-position',null,`
yoga = slow stretches with calm breathing
tree pose = standing on one leg with hands together
downward dog = hands and feet on the floor, bottom high
child’s pose = kneeling and folded forward to rest
breathe = take air in and out`,`
How should you breathe in yoga?|Slowly|Very fast|Not at all|In through your nose.
Which pose is good for balance?|Tree pose|Child’s pose|Lying down|You stand on one leg.
Where did yoga begin?|India|Wales|Brazil|It is thousands of years old.
A stretch hurts. What do you do?|Stop and ease off|Push more|Hold your breath|It should feel good, not sore.
When can calm breathing help?|When you are worried or cross|Only at the zoo|Never|It slows your heart.
Which pose looks like a snake with its head up?|Cobra pose|Tree pose|Star|Lie on your tummy and lift your chest.`),
w2('Sports of the world','Which ones have you tried?','sports-medal',`
is played with a ball|football, basketball, rugby, netball|Players throw, kick or carry it.
needs no ball|judo, gymnastics, swimming, skiing|The body does all the work.`,`
Olympics = a huge sports event every four years
medal = a prize you wear round your neck
Paralympics = games for athletes with a disability
athlete = a person who does sport`,`
Which medal is for first place?|Gold|Silver|Bronze|Then silver, then bronze.
How many players are in a football team on the pitch?|11|7|15|One is the goalkeeper.
How many rings are on the Olympic flag?|5|4|7|They stand for five parts of the world.
Where did the Olympics begin?|Greece|England|China|It was more than 2,700 years ago.`),
w2('Sports day','Try your best and cheer for others.','trophy',`
is a sports day race|the sack race, the egg and spoon race, the relay|You run it at school in summer.
is a kind thing to do on sports day|clapping for the last runner, saying well done, helping a friend who falls|It makes the day fun for all.`,`
spectator = a person who watches
event = one race or contest
cheer = shout happy words to help
participate = join in`,`
First gets 5 points, second gets 3. Your team is first and second. How many points?|8|15|2|5 + 3 = 8
You drop the egg. What do you do?|Stop, pick it up and go on|Cry|Run without it|That is the rule.
What matters most?|Trying your best|Winning|New shoes|You can be proud of that.
What do you wear on a sunny sports day?|A hat and sun cream|A scarf|Boots|Drink water too.`),
w2('Get better: watch and improve','Look at a friend, say one good thing and one tip.','eyes',`
is a helpful tip|bend your knees more, look at the target, swing your arms|It tells you just what to do.
is not a helpful tip|do it better, that was bad, hmm|It does not say what to change.`,`
skill = something you learn to do well
practise = do it again to get better
tip = a small piece of advice
goal = what you want to reach`,`
How do you get better at catching?|Practise a little each day|Try it once|Watch TV all day|Your brain and hands learn.
How can a video help?|You can see what your body does|It throws for you|It is loud|Look, then try again.
Which is a clear goal?|Skip 20 times without a stop|Be good|Do stuff|You can check if you did it.`,'Balance and dance'),
w2('Play outside, play for life','Find a sport you love.','kite',`
is active play|flying a kite, riding a bike, climbing a tree, playing chase|Your body moves.
is quiet play|a jigsaw, a card game, colouring|Your body rests and your mind works.`,`
active = moving a lot
helmet = a hard hat that protects your head
energy = what you need to move
hobby = something you like to do for fun`,`
What must you wear on a bike or scooter?|A helmet|A cape|A tie|It protects your head.
It is raining. How can you be active?|Dance indoors|Do nothing|Sleep all day|Put on a song and move.
Why play with others?|It is fun and you make friends|It is quiet|It is a rule|You learn to share too.
What is a good way to get to school if you live close?|Walk or scoot|Take a taxi|Fly|You start the day awake.`),
b2('The whole year look back',1,38,'trophy','This is everything you learned in Year 2. Well done for getting here!')
];
COURSE[2].pe.days=1;

COURSE[3].pe=[
/* ---- autumn term ---- */
w3('Warming up with a purpose','Raise your pulse, move your joints, stretch.','fire',`
raises your pulse|jogging, star jumps, side steps|Your heart sends more blood round.
gets your joints ready|arm circles, hip circles, ankle rolls|Your joints move more freely.`,`
pulse raiser = exercise that speeds up your heart
dynamic stretch = a stretch while you move
joint = where two bones meet
flexible = able to bend and stretch easily`,`
In what order?|Raise your pulse, move joints, stretch|Stretch hard, then jog|Sit, then sprint|Cold muscles do not like a hard stretch.
How long should a warm-up be?|About 5 to 10 minutes|10 seconds|2 hours|Long enough to feel warm.
Which stretch moves?|A dynamic one|A static one|A sleepy one|Walking lunges are one kind.
You feel warm and breathe faster. What does it mean?|You are ready|You are ill|You must stop|Your body is awake.`),
w3('What happens in your body','Heart, lungs and muscles work as a team.','anatomical-heart',`
happens when you exercise|your heart beats faster, you breathe more deeply, your skin gets warm, you sweat|Your muscles need oxygen and make heat.
happens when you rest|your pulse slows down, your breathing gets calm, your muscles relax|Your body needs less oxygen.`,`
oxygen = the gas your muscles need from the air
pulse rate = heartbeats in one minute
stamina = being able to keep going for a long time
strength = how much force your muscles have`,`
You count 20 beats in 15 seconds. How many in a minute?|80|35|20|There are four 15s in a minute. 4 × 20 = 80
Pulse at rest 80, after running 140. How much has it gone up?|60|220|40|140 − 80 = 60
Why do you sweat?|To cool down|To warm up|To get clean|Water leaves your skin and takes heat with it.`),
w3('Sending and receiving','Pass well, then move into space.','basketball',`
is a kind of pass in netball or basketball|a chest pass, a bounce pass, a shoulder pass|You send it with your hands.
is a kind of kick|a volley, a side-foot pass, a chip|You send it with your foot.`,`
receive = get a pass under control
possession = having the ball
marking = staying close to stop a player from getting the ball
intercept = catch a pass meant for the other team`,`
A player stands between you and a friend. Which pass is best?|A bounce pass|A chest pass|A roll to the player|It goes under their arms.
Which pass goes the furthest?|A shoulder pass|A bounce pass|A chest pass|Your whole arm swings.
What do you do right after you pass?|Move into a new space|Stand still|Sit down|Then you can get it back.
Where should a pass go to a running friend?|In front of them|Behind them|At their feet|They run on to it.`),
w3('Football skills','Dribble, pass, turn, shoot.','soccer-ball',`
is a way to turn with the ball|a drag back, an inside hook, a Cruyff turn|You go a new way and lose the defender.
is a job for the goalkeeper|saving shots, throwing the ball out, telling defenders where to stand|They can use their hands in their box.`,`
defender = a player who stops the other team
striker = a player who tries to score
tackle = take the ball from another player fairly
offside = too close to the other goal when the ball is passed
corner = a kick from the corner of the pitch`,`
Which part of the foot gives the most control for a pass?|The inside|The toe|The heel|It has a flat wide side.
Where should you aim a shot?|Low into a corner|At the goalkeeper|Over the bar|It is hard to reach.
A free kick is given when...|a player breaks a rule|a goal is scored|it rains|The other team gets the ball.`),
w3('Hockey and tag rugby','Stay safe with sticks and tags.','field-hockey',`
is a rule in school hockey|keep the stick low, use only the flat side, do not kick the ball|It keeps players safe.
is a rule in tag rugby|pass the ball backwards, no pushing, give back the tag you pull|It keeps the game fair.`,`
push pass = a smooth pass along the ground with a hockey stick
try = when you put the ball down over the line in rugby
tag = a strip on a belt that you pull off
grip = how you hold a stick or bat`,`
In rugby, which way can you pass by hand?|Backwards or sideways|Forwards|Any way|You carry the ball forward by running.
How do you hold a hockey stick?|Left hand at the top, right hand lower|Both hands at the bottom|One finger|Your left hand turns it.
Which hand takes the tag?|Either one|Only the right|None|Pull it, hold it up and shout tag.
How do you score in rugby?|Touch the ball down over the line|Kick a player|Throw it in a net|This is called a try.`),
w3('Netball and basketball','Find space, pivot and shoot.','basketball',`
is a rule in netball|you may not run with the ball, you have 3 seconds to pass, players stay in their areas|A whistle blows if you break it.
is a rule in basketball|you may bounce the ball as you run, five players a side, no double dribble|A whistle blows if you break it.`,`
pivot = turn on one foot while the other moves
dribble = bounce the ball as you move
rebound = a ball that comes back off the ring
footwork = how you land and move your feet`,`
When you pivot, how many feet stay on the spot?|One|Both|None|It is like a compass point.
How should you bounce the ball?|With your finger tips|With a flat palm|With your fist|You can feel and steer it.
How many players are on a netball team?|7|5|11|GS, GA, WA, C, WD, GD, GK.
What helps you shoot?|Bend your knees and push up|Lock your legs|Look at the floor|The power comes from your legs.`),
w3('Attack and defence','Make space when you have the ball. Close space when you do not.','shield',`
is what attackers do|spread out, pass quickly, run into space|They want to score.
is what defenders do|stay between the ball and the goal, mark a player, close the gap|They want to stop a goal.`,`
tactic = a plan to win
formation = how a team stands
counter-attack = a fast attack just after you win the ball
opponent = a person on the other team`,`
It is 3 against 2. Who has the advantage?|The 3|The 2|Nobody|One attacker must be free.
You defend. Where do you stand?|Between the player and the goal|Behind the player|Next to your friend|Goal side!
Your team keeps losing the ball. What can you change?|Shorter, safer passes|Longer wild kicks|Nothing|Talk about it at half-time.`),
w3('Dance: tell a story','Actions, space, speed, relationships.','woman-dancing',`
is about space in dance|high and low, forwards and back, a zigzag path|It tells where you move.
is about dynamics in dance|sharp, smooth, heavy, light|It tells how you move.
is about relationships in dance|mirror, canon, lead and follow|It tells how dancers work together.`,`
motif = a short set of moves that comes back
choreography = the plan of a dance
canon = one after the other
stimulus = something that gives you an idea`,`
A dance about a volcano starts small and slow, then...|explodes|falls asleep|stops|Build up, then burst.
What could be a stimulus?|A poem, a picture or a piece of music|A timetable|A shoelace|It gives you ideas.
How do you make a motif stronger?|Repeat it and change it a bit|Do it once|Forget it|People will know it again.`),
w3('Dance: Romans and machines','Sharp shapes, marching, working parts.','gear',`
could show a Roman army|marching in lines, a shield wall, a sharp salute|Everyone moves as one.
could show a machine|turning arms like gears, a push and pull, the same move again and again|Each dancer is a part.`,`
unison = all at the same time
repetition = doing it again
robotic = stiff and jerky
formation = where dancers stand`,`
How can six dancers show a wheel?|Join hands in the middle and walk round|Stand far apart|Lie down|They look like spokes.
The machine breaks. What could you do?|Slow down and stop one by one|Go home|Dance faster in time|Show it with your body.
How do you count in the group?|5, 6, 7, 8|1, 100|Do not count|All start on 1.`),
w3('Gymnastics: balances','Points and patches.','person-cartwheeling',`
is a point balance|on one foot, on two hands and one foot, on your toes|Small parts touch the floor.
is a patch balance|on your back, on your tummy, on your bottom, on your side|A large part touches the floor.`,`
point = a small body part such as a hand or foot
patch = a large body part such as your back
counterbalance = leaning away from a partner while you hold on
core = the muscles in your middle`,`
Front support looks like the start of a...|push-up|sit-up|star jump|Straight arms, straight back.
In a counterbalance, you both...|lean away and hold firmly|push each other over|stand apart|If one lets go, both fall.
Which is harder to hold?|2 points|4 points|1 patch|Less touches the floor.
How do you make a balance look finished?|Tight body, pointed toes, hold 3 seconds|Wobble|Chat|Stretch to your finger tips.`),
w3('Gymnastics: rolls and jumps','Forward roll, shoulder roll, tuck jump, half turn.','person-cartwheeling',`
is a jump with a shape|a tuck jump, a star jump, a straddle jump, a pike jump|You make it in the air.
is a roll|a forward roll, a log roll, an egg roll, a shoulder roll|You turn over on the mat.`,`
rotation = turning round or over
flight = the time you are in the air
landing = how you come down
momentum = the push that keeps you moving`,`
In a forward roll, what touches the mat after your hands?|The back of your shoulders|The top of your head|Your knees|Tuck your chin in.
A quarter turn jump is how many degrees?|90|180|360|A full turn is 360 degrees.
A half turn jump is how many degrees?|180|90|360|You face the other way.
Why use your arms in a jump?|They lift you higher|They keep you warm|They slow you|Swing them up as you push.`),
w3('Gymnastics: sequences','Link moves smoothly, on the floor and on apparatus.','performing-arts',`
makes a sequence better|smooth links, changes of level, a clear start and end|It looks planned.
makes a sequence worse|long stops, scratching your nose, forgetting the end|It looks messy.`,`
link = a move that joins two others
contrast = one thing very unlike the next
apparatus = benches, boxes, bars and ropes
symmetrical = both sides match
asymmetrical = the sides do not match`,`
Which balance is symmetrical?|A star on two feet|Standing on one leg with one arm up|A side lean|Both sides match.
After a forward roll, which link is smooth?|Stand up and step into a balance|Sit and rest|Walk off|Keep the flow.
Your sequence must have 2 rolls, 2 balances and a jump. How many moves?|5|3|4|2 + 2 + 1 = 5`),
w3('Judging fairly','Say what was good and how to improve.','clipboard',`
is about technique|toes were pointed, knees were bent on landing, the back was straight|It is about how the body moved.
is about fitness|kept going for 10 minutes, did not get tired, breathed steadily|It is about how long the body could work.`,`
technique = the correct way to do a skill
criteria = the things you look for
feedback = comments that help you improve
target = what you want to do next`,`
Scores: 7, 8, 9. What is the total?|24|15|21|7 + 8 + 9 = 24
Which feedback helps the most?|Bend your knees more when you land|OK|Rubbish|It is clear and kind.
What should you do when you get feedback?|Listen and try it|Argue|Cover your ears|Then see if it helped.
Is it fair to give your friend extra points?|No|Yes|Only on Fridays|Judge all in the same way.`),
b3('Autumn look back',1,13,'fallen-leaf'),
/* ---- spring term ---- */
w3('Badminton and tennis','Grip, ready position, forehand, backhand.','badminton',`
is part of the ready position|knees bent, racket up, weight on your toes|You can move any way.
is a kind of shot|a forehand, a backhand, a serve, a volley|You hit the ball or shuttle this way.`,`
forehand = a hit with your palm facing forward
backhand = a hit with the back of your hand facing forward
volley = a hit before the ball bounces
rally = hitting back and forth
serve = the hit that starts a point`,`
How many bounces are allowed in tennis?|1|2|3|You may hit it before it bounces too.
How many bounces are allowed in badminton?|0|1|2|The shuttle must not touch the floor.
Where do you aim to win a point?|Far from your opponent|Straight at them|Into the net|Make them move.
What do you do after each shot?|Go back to the middle|Stay in the corner|Turn round|You can reach the next one.`),
w3('Net games: tactics','Short, long, left, right.','tennis',`
makes your opponent run|a short shot after a long one, a shot to each side, a shot to a corner|They do not know what comes next.
makes it easy for your opponent|a slow high ball to the middle, the same shot each time, looking where you will hit|They can guess it.`,`
opponent = a person on the other side
tactic = a plan to win
baseline = the line at the back of a tennis court
doubles = two players on each side
singles = one player on each side`,`
Your opponent stands at the back. Where do you play the ball?|Just over the net|To the back|Off the court|They have far to run.
In doubles, how do partners cover the court?|One each side, and talk|Both at the net corner|One sits|Call mine or yours.
Score is 11 to 8. By how many do you lead?|3|19|2|11 − 8 = 3
What is love in tennis?|A score of 0|A win|A hug|Fifteen-love means 15 to 0.`),
w3('Swimming strokes','Front crawl, backstroke, breaststroke, butterfly.','person-swimming',null,`
front crawl = arms go over in turn while legs flutter kick
backstroke = swimming on your back
breaststroke = arms sweep round and legs kick like a frog
butterfly = both arms go over together
streamlined = a long thin shape that moves easily`,`
Which stroke is the fastest?|Front crawl|Breaststroke|Backstroke|It is used in freestyle races.
How do you breathe in front crawl?|Turn your head to the side|Lift it straight up|Hold it all the way|Blow out in the water.
What shape helps you glide?|Long and thin|A ball|A star|Water slides past you.
The pool is 25 m. You swim 4 lengths. How far?|100 m|29 m|50 m|4 × 25 = 100
How far should all children be able to swim by the end of primary school?|At least 25 m|1 m|5 km|It is in the national curriculum.
On your back, you should look...|up|at your toes|to the side|It keeps your hips high.
Which stroke has a frog kick?|Breaststroke|Butterfly|Front crawl|Bend, turn out, snap.`),
w3('Water safety','Stop and think, stay together, float, call 999.','anchor',`
is a danger in open water|cold water, a strong current, weeds under the surface, a steep bank|It can catch even good swimmers.
is a sign that helps you stay safe|a red and yellow flag, a no swimming board, a lifebelt|It shows where it is safe or how to help.`,`
current = water that moves strongly
cold water shock = when cold water makes you gasp
lifebelt = a ring to throw to a person in the water
lifeguard = a person who watches swimmers`,`
Which flags show where lifeguards watch?|Red and yellow|Black and white squares|Plain red|Swim between them.
What does a red flag mean?|Do not swim|Swim here|Ice cream|It is too dangerous.
You fall into cold water. What first?|Float and wait until you can breathe|Swim hard at once|Take off all your clothes|Cold water shock passes in about a minute.
A friend is in trouble. What do you do?|Call 999 and throw something that floats|Jump in after them|Run home|At the coast, ask for the Coastguard.`),
w3('Outdoor and adventurous: maps','Set the map, choose a route, find the control.','world-map',`
is a map skill|turning the map to match the land, reading the key, counting steps|It helps you know where you are.
is a teamwork skill|sharing jobs, listening, waiting for the slowest|It helps you stay together.`,`
orienteering = finding controls with a map
control = a marker you must find
set the map = turn it to match the land
pacing = counting steps to measure distance`,`
You take 20 double steps for 30 m. How many for 60 m?|40|30|50|Twice as far, twice the steps.
North on the map is at the top. You face east. Which way do you turn the map?|So that north on it points to real north|Upside down|It does not matter|The map must match the land.
You get lost. What do you do?|Stop and go back to the last place you knew|Run on|Split up|Stay with your partner.
What is best to wear in a wood?|Long trousers and boots|Flip-flops|A swimsuit|There are nettles and mud.`),
w3('Problem solving as a team','Plan, do, review.','puzzle-piece',`
is a role that helps a team|the leader, the timekeeper, the person who checks safety|Everyone knows what to do.
is a behaviour that hurts a team|ignoring ideas, blaming, doing it all alone|People stop trying.`,`
communicate = share ideas clearly
strategy = a plan for how to do something
compromise = agree on something in the middle
review = think about what went well`,`
Stand in order of birthday without speaking. How can you do it?|Use fingers to show numbers|Shout|Guess|Hands can talk.
Two people have good ideas. What do you do?|Try one, then the other|Fight|Do neither|Both may work.
A shy friend says nothing. What do you do?|Ask what they think|Leave them out|Speak for them|They may have the best idea.
10 minutes for 5 tasks. How long for each?|2 minutes|5 minutes|15 minutes|10 ÷ 5 = 2`),
w3('Fitness circuits','Short stations, short rests.','person-lifting-weights',`
makes your legs stronger|squats, lunges, step-ups|You push up with your thighs.
makes your arms stronger|push-ups, throwing a heavy ball, hanging from a bar|You push or pull with your arms.
makes your heart fitter|skipping, shuttle runs, star jumps|You breathe hard.`,`
circuit = a set of exercises done one after another
station = one place in a circuit
repetition = one time you do an exercise
rest = time to get your breath back`,`
6 stations of 1 minute each. How long is that?|6 minutes|7 minutes|60 minutes|6 × 1 = 6
You did 12 squats last week and 15 now. How many more?|3|27|2|15 − 12 = 3
Why rest between stations?|So you can do the next one well|To cool the floor|To chat|Your muscles get oxygen back.
What matters more, speed or good form?|Good form|Speed|Noise|Bad form can hurt you.`),
w3('Running for longer','Find a pace at which you can still talk.','stopwatch',null,`
pace = how fast you go
stamina = being able to keep going
stitch = a sharp pain in your side when you run
lap = once round the track
steady = at the same speed`,`
How do you know your pace is right for a long run?|You can still talk|You cannot breathe|You are cold|If you gasp, slow down.
Laps took 60, 61 and 60 seconds. What does this show?|A steady pace|A bad start|A stop|They are nearly the same.
Laps took 45, 70 and 95 seconds. What went wrong?|You started too fast|You started too slowly|Nothing|You ran out of energy.
You get a stitch. What do you do?|Slow down and breathe deeply|Sprint|Hold your breath|It will ease.
A lap is 200 m. You run 5. How far?|1,000 m|205 m|40 m|5 × 200 = 1,000
How do you build stamina?|Run a little more each week|Run once a year|Only stretch|Your heart gets stronger.
The Daily Mile takes about how long?|15 minutes|2 minutes|2 hours|You may run, jog or walk.`),
w3('Eating and drinking for sport','Fuel before, water during, food after.','bento-box',`
gives energy that lasts|porridge, pasta, brown rice, a banana|These carbohydrates let go of energy slowly.
helps muscles mend|eggs, milk, fish, beans|These have protein.`,`
fuel = what your body burns to move
hydrated = having enough water in your body
recovery = when your body mends after exercise
carbohydrate = food that gives you energy`,`
When should you eat a big meal before sport?|About 2 to 3 hours before|1 minute before|During the race|Your body needs time to digest.
Which drink is best for most PE lessons?|Water|Cola|Fizzy energy drinks|Energy drinks are not for children.
A sign that you need water is...|a dry mouth or a headache|a loud voice|warm feet|Drink a little and often.
You burn energy even when you...|sleep|stop having a body|turn into stone|Your heart and brain always work.`),
w3('Sport and fair play','Respect the rules, the referee and each other.','handshake',`
shows respect|shaking hands, giving the ball back, owning up to a foul|Everyone can enjoy the game.
shows no respect|arguing with the referee, laughing at a mistake, diving to win a free kick|It spoils the game.`,`
sportsmanship = being fair and kind in sport
foul = something against the rules
referee = the person in charge of a match
captain = the leader of a team`,`
The ball hit your hand but no one saw. What do you do?|Tell the referee|Say nothing|Blame someone|Honest players earn respect.
You win 10 to 0. What do you do?|Thank them and say well played|Dance in their faces|Ask for more|Think how they feel.
What does a yellow card mean in football?|A warning|A goal|Lunch time|Two yellows make a red.
What does a red card mean in football?|You must leave the pitch|Play faster|You scored|It is for a serious foul.`),
w3('Paralympic and inclusive sport','Sport is for everyone.','manual-wheelchair',`
is a Paralympic sport|boccia, goalball, wheelchair rugby, sitting volleyball|It has rules made for athletes with a disability.
is not yet a Paralympic sport|chess, darts, tug of war|You will not see it at the Paralympics.`,`
Paralympics = games for athletes with a disability
adapt = change something so that it fits
boccia = a game where you roll balls close to a white one
goalball = a game with a ball that has bells inside
inclusive = leaves nobody out`,`
Who is goalball for?|People who cannot see well|People with one arm only|Babies|They listen for the bells.
What must the crowd do in goalball?|Stay quiet|Sing|Throw balls|Players need to hear.
How do you make a game work for a friend in a wheelchair?|Change the space or the rules so all can play|Leave them out|Let them only keep score|Ask them what works best.
Who runs beside a blind sprinter?|A guide|A referee|A dog|They hold a short band together.
In which English village did the Paralympic story begin?|Stoke Mandeville|Wembley|St Ives|Games for injured soldiers began there in 1948.`),
b3('Spring look back',15,25,'tulip'),
/* ---- summer term ---- */
w3('Athletics: sprinting and hurdles','Explode at the start, drive your arms, run through the line.','person-running',`
helps a sprint start|leaning forward, one foot in front, pushing hard off the back foot|You get going fast.
helps you clear a hurdle|taking off early, leading with one straight leg, leaning forward|You lose little speed.`,`
hurdle = a small fence you jump in a race
stride = one long running step
reaction time = how fast you move after the signal
lane = your own strip of the track`,`
How many steps are best between low hurdles?|The same number each time|Any|None|Rhythm keeps you smooth.
Sprint times: 9.8, 10.1 and 9.6 seconds. Which is fastest?|9.6|9.8|10.1|The lowest time wins.
You start before the gun. What is it called?|A false start|A head start|A win|You may be out of the race.
Who holds the 100 m world record of 9.58 seconds?|Usain Bolt|Mo Farah|Roger Bannister|He is from Jamaica and set it in 2009.`),
w3('Athletics: relay','Pass at speed and shout hand.','running-shoe',null,`
baton = the stick passed in a relay
changeover = when one runner passes to the next
exchange zone = where the baton must be passed
anchor = the last runner in a relay
incoming runner = the runner who gives the baton`,`
When does the next runner start to run?|As the first runner gets close|After they have the baton|Before the race|Both move at the same speed.
You drop the baton. What do you do?|Pick it up and run on|Leave it|Stop the race|The baton must reach the end.
4 runners take 10, 11, 12 and 9 seconds. What is the total?|42|32|52|10 + 11 + 12 + 9 = 42
Where should the next runner look?|Forward, with a hand back|At the baton all the time|At the sky|Trust your team.
Which runner often goes last?|The fastest|The tallest|The one who is late|They can catch up.
In a 4 × 100 m relay, how far does the team run?|400 m|104 m|100 m|4 × 100 = 400`),
w3('Athletics: jumping','Run up, take off, fly, land.','straight-ruler',`
helps your long jump|a fast run up, a take-off from one foot, swinging your arms up|You fly further.
makes a jump not count|stepping over the line, walking back through the sand, taking off with two feet in the wrong place|The judge raises a red flag.`,`
run-up = the run before a jump
triple jump = hop, step and jump
standing long jump = a jump with no run-up
take-off board = the line you jump from`,`
Jumps: 1.45 m, 1.6 m, 1.52 m. Which is longest?|1.6 m|1.45 m|1.52 m|1.60 is more than 1.52.
You fall back on your hand in the sand. Where is it measured?|To your hand|To your feet|To your head|It goes to the mark closest to the line.
What is the order in triple jump?|Hop, step, jump|Jump, hop, step|Step, step, step|The hop lands on the same foot.
From 120 cm to 135 cm. How much better?|15 cm|25 cm|5 cm|135 − 120 = 15`),
w3('Athletics: throwing','Push, pull or sling.','bullseye',`
is a push throw|the shot put, a chest push with a heavy ball|It starts by your neck or chest.
is a pull throw|the javelin, an overarm throw|It goes back over your shoulder.
is a sling throw|the discus, a hoop throw|It swings round your body.`,`
shot put = pushing a heavy metal ball
discus = a flat heavy disc that is thrown
javelin = a spear thrown for distance
release = let go
angle = how steep a throw goes up`,`
Which angle makes a throw go furthest?|About half way between flat and straight up|Straight up|Flat along the ground|Not too high and not too low.
Where do you wait while others throw?|Behind the line|In the field|Next to the target|Never stand in front of a thrower.
When do you collect?|When all have thrown and you hear the signal|As soon as you like|During a throw|Walk, do not run.
How do you carry a javelin?|Point down and by your side|On your head|Like a sword|Keep others safe.`),
w3('Cricket','Bat, bowl, field, keep wicket.','cricket-game',`
is a way to be out in cricket|bowled, caught, run out, stumped|The batter must leave.
is a way to score in cricket|a four, a six, running between the wickets|Runs are added.`,`
wicket = three stumps with two bails on top
over = six balls from one bowler
stumps = the three wooden sticks
innings = a team’s turn to bat
long barrier = kneeling side on to stop the ball`,`
How many balls are in an over?|6|4|10|Then another bowler has a go.
The ball crosses the rope without a bounce. How many runs?|6|4|1|If it bounces first, it is 4.
2 fours, 1 six and 3 singles. How many runs?|17|13|10|8 + 6 + 3 = 17
How should the batter hold the bat?|Both hands together near the top|One at each end|With one finger|You can swing it straight.`),
w3('Rounders','Hit, run, stop at the post.','baseball',`
is a way to be out in rounders|your hit is caught, a fielder touches your post with the ball, you overtake a team mate|You wait for the next innings.
is a job for a fielder|backing up a post, throwing to second, catching high balls|It stops the other team scoring.`,`
rounder = a point for getting to fourth post
post = a tall stick you run to
backstop = the fielder behind the batter
no ball = a bad ball from the bowler
innings = a team’s turn to bat`,`
How many posts are there?|4|3|5|You run round them in order.
What do you get for reaching second post after a hit, or for some no balls?|Half a rounder|Two rounders|Nothing|Two halves make one.
Your team has 3 rounders and 4 halves. What is the score?|5|7|3 and a half|4 halves are 2. 3 + 2 = 5
Where should a fielder throw the ball?|To the post the runner goes to|To the bowler each time|In the air for fun|Get there before the runner.
How should a rounders ball be bowled?|Underarm|Overarm|With a kick|Between knee and head height.`),
w3('Fielding and throwing under pressure','Move early, get low, throw quickly.','baseball',`
helps you field well|moving as the ball is hit, getting behind the ball, a quick throw|You save runs.
costs your team|watching the birds, a wild throw, two people going for one ball in silence|The other team scores.`,`
anticipate = guess what will happen next
back up = stand behind a team mate in case they miss
accuracy = getting it just where you want
relay throw = passing a long throw through a team mate`,`
Two fielders run for one catch. What should happen?|One calls mine|Both dive|Both stop|Talk so you do not crash.
A ball is coming high. What do you do first?|Get under it|Close your eyes|Jump back|Move your feet, then your hands.
The batter always hits to the left. What do you do?|Move more fielders left|Move them right|Nothing|Use what you see.
You hit the stumps 6 times out of 10. How many misses?|4|6|16|10 − 6 = 4`),
w3('Design your own game','Players, space, equipment, rules, scoring.','light-bulb',`
is something you must decide|how to score, how many players, where the lines are, what happens if you break a rule|Without it nobody knows how to play.
can wait until later|the colour of the cones, the name of the trophy, the team song|It does not change how you play.`,`
equipment = the things you need to play
scoring = how you get points
modify = change a little
instructions = words that tell you what to do
trial = a first try`,`
Nobody can score in your game. What do you change?|Make the target bigger|Make it smaller|Add more defenders|A good game has some goals.
One player never gets the ball. What rule can help?|All must touch it before you score|Only one may score|Send them off|Everyone is in.
What is the best way to explain a game?|Show it, then say the rules|Say it all very fast|Write ten pages|People learn by watching.
What do you do after a trial?|Ask what worked and change it|Leave it|Bin it|Improve and play again.`),
w3('Famous athletes','They worked hard and did not give up.','sports-medal',null,null,`
Who ran a mile in under 4 minutes first?|Roger Bannister|Usain Bolt|Mo Farah|It was in Oxford in 1954.
Who won 10,000 m gold for Britain in 2012 and 2016?|Mo Farah|Andy Murray|David Beckham|He won the 5,000 m both times too.
Who won Olympic heptathlon gold in London in 2012?|Jessica Ennis-Hill|Serena Williams|Simone Biles|There are seven events in a heptathlon.
Who is one of the greatest gymnasts ever, from America?|Simone Biles|Venus Williams|Paula Radcliffe|Several moves are named after her.
Who won Wimbledon in 2013, the first British man for 77 years?|Andy Murray|Tim Peake|Lewis Hamilton|He won again in 2016.
Which British racing driver has won 7 world titles?|Lewis Hamilton|Harry Kane|Tom Daley|He started in go-karts.
Who won four gold medals at the 1936 Olympics?|Jesse Owens|Usain Bolt|Pelé|He was a Black American athlete in Berlin.
Who won 11 Paralympic gold medals in wheelchair racing?|Tanni Grey-Thompson|Amy Johnson|Emma Raducanu|She comes from Cardiff.
Which footballer from Brazil won three World Cups?|Pelé|Harry Kane|Lionel Messi|He played in 1958, 1962 and 1970.
Which England team won the football Euros in 2022?|The women’s team|The men’s team|The rugby team|They are called the Lionesses.
Which British diver won gold in Tokyo and knits by the pool?|Tom Daley|Adam Peaty|Mo Farah|He dived with Matty Lee.
Who was Walter Tull?|One of the first Black professional footballers in Britain|A cricketer from Kent|An Olympic swimmer|He was also an officer in the First World War.
What do most champions have in common?|Lots of practice|Good luck only|Fast shoes|They fail many times too.`),
w3('The Olympic story','From ancient Greece to today.','fire',`
was in the ancient Olympics|chariot races, wrestling, a crown of olive leaves|It was more than 2,000 years ago in Greece.
is only in the modern Olympics|skateboarding, BMX, gold medals, a TV crowd|It came long after ancient Greece.`,`
Olympia = the place in Greece where the games began
torch relay = carrying the flame to the games
opening ceremony = the show at the start
host city = the city where the games are held`,`
When did the modern Olympics begin?|1896|1066|2012|They were in Athens.
How often are the Summer Olympics?|Every 4 years|Every year|Every 10 years|2012, 2016...
In which year were they last in London?|2012|1999|2020|London also held them in 1908 and 1948.
What do the five rings stand for?|Five parts of the world joined together|Five sports|Five kings|The colours are on many flags.
What are the three words of the Olympic motto from the start?|Faster, higher, stronger|Ready, steady, go|Win, win, win|The word together was added in 2021.`),
w3('My fitness plan','Set a goal, keep a diary, enjoy it.','calendar',`
is a clear goal|run for 10 minutes without a stop, do 20 skips in a row, swim 25 metres|You can check if you did it.
is an unclear goal|be sporty, do more, get good|You cannot tell when you have done it.`,`
goal = what you want to reach
diary = where you write what you did each day
habit = something you do often
progress = getting better bit by bit
motivation = what makes you want to do it`,`
Active minutes: 30 on Monday, 45 on Tuesday. How many in all?|75|15|65|30 + 45 = 75
Your goal was 60 minutes and you did 40. How many more?|20|100|40|60 − 40 = 20
You miss a day. What do you do?|Start again the next day|Give up|Do ten times more|One day does not matter.
What makes it easier to keep going?|Doing it with a friend|Doing it alone in the dark|Never resting|It is more fun.`),
w3('Active for life','Clubs, parks, pools and play.','bicycle',`
is an activity for hills or country|hiking, mountain biking, climbing, sledging|You need slopes and open land.
is an activity for a street or a hall|table tennis, street dance, skateboarding|You can do it in a town.`,`
club = a group that meets to do something
coach = a person who teaches a sport
volunteer = a person who helps for free
wellbeing = feeling good in body and mind`,`
How does exercise help your mind?|It lifts your mood|It makes you forget your name|It does not|Your body makes feel-good chemicals.
What must you check on your bike before you ride?|Brakes, tyres and helmet|The colour|The bell only|ABC: air, brakes, chain.
What do you do if you do not like one sport?|Try another|Stop all sport|Moan|There are hundreds to choose from.
How much sleep does an 8-year-old need?|About 9 to 12 hours|4 hours|20 hours|Your body grows and mends.`),
b3('The whole year look back',1,38,'trophy','This is everything you learned in Year 3. Well done for getting here!')
];
COURSE[3].pe.days=1;
}
