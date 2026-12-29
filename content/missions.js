/* STORY MISSIONS. Each has three parts: [game, subjects, story]. Finishing one wins the friend as a hero to play as.
   Add new missions at the END, so saved progress stays right. */
const MISSIONS = [
 {t:'The lost duckling', friend:'duck', prize:'Duck', parts:[
  ['run',['maths'],'A duckling has lost its pond. Hop along the path and open the gates to look for it.'],
  ['pop',['science'],'You hear a tiny quack! Pop the right balloons to clear the way.'],
  ['river',['english','maths'],'There is the pond! Cross the leaves and take the duckling home.']]},
 {t:'The slow, slow race', friend:'turtle', prize:'Turtle', parts:[
  ['run',['pe','maths'],'Turtle wants to win a race for the first time. Warm up together.'],
  ['river',['science','geography'],'The race goes over a river. Show Turtle the safe leaves.'],
  ['pop',['maths'],'Turtle can see the finish! Pop the balloons to cheer.']]},
 {t:'The missing map', friend:'hedgehog', prize:'Hedgehog', parts:[
  ['pop',['geography'],'The wind blew the map into the sky. Pop the balloons to get it back.'],
  ['run',['geography','maths'],'Follow the map through the woods. Open every gate.'],
  ['river',['english'],'Hedgehog is waiting on the other side. Read each clue and hop across.']]},
 {t:'The snow rescue', friend:'penguin', prize:'Penguin', parts:[
  ['river',['maths'],'The ice has cracked and Penguin is stuck. Hop across with care.'],
  ['run',['science','geography'],'Bring warm fish soup to the snow camp. Hurry!'],
  ['pop',['english','maths'],'Send up balloons so that the rescue team can see you.']]},
 {t:'The time machine', friend:'koala', prize:'Koala', parts:[
  ['run',['history'],'Koala built a time machine. Open the gates of the past.'],
  ['river',['history','english'],'You are stuck long ago! Hop back through the years.'],
  ['pop',['maths','history'],'Pop the right balloons to set the clock to today.']]},
 {t:'The broken robot', friend:'mouse', prize:'Mouse', parts:[
  ['pop',['computing'],'Mouse has a robot that will not wake up. Find the bugs.'],
  ['run',['dt','maths'],'Collect the parts to mend it. Hop to it!'],
  ['river',['computing','maths'],'The robot can walk! Teach it to cross the river.']]},
 {t:'The dragon who lost her song', friend:'dragon', prize:'Dragon', parts:[
  ['run',['music'],'Dragon has forgotten her song. Follow the sound of the drums.'],
  ['pop',['art','music'],'Paint the sky with colour to help her remember.'],
  ['river',['english','re'],'She is humming! Cross the river and sing with her.']]},
 {t:'The rainbow castle', friend:'unicorn', prize:'Unicorn', parts:[
  ['run',['maths','english'],'The castle has lost its colours. Run to the first tower.'],
  ['river',['science','history','geography'],'Cross the moat to reach the great door.'],
  ['pop',['maths','english','science','art'],'One last puzzle! Fill the sky with colour again.']]}
];
