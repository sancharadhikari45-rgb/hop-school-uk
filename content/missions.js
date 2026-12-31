/* STORY MISSIONS. Each has three parts: [game, subjects, story]. Finishing one wins the friend as a hero to play as.
   Add new missions at the END, so saved progress stays right. */
const MISSIONS = [
 {t:['The lost duckling','हराएको हाँसको बच्चा'], friend:'duck', prize:['Duck','हाँस'], parts:[
  ['run',['maths'],['A duckling has lost its pond. Hop along the path and open the gates to look for it.','हाँसको बच्चाले आफ्नो पोखरी हरायो। बाटोमा उफ्रँदै ढोका खोल र पोखरी खोज।']],
  ['pop',['science'],['You hear a tiny quack! Pop the right balloons to clear the way.','सानो क्वाक सुनियो! सही बेलुन फुटाएर बाटो खोल।']],
  ['river',['english','maths'],['There is the pond! Cross the leaves and take the duckling home.','ऊ त्यहाँ पोखरी छ! पात टेक्दै खोला तर र बच्चालाई घर पुर्‍याऊ।']]]},
 {t:['The slow, slow race','बिस्तारैको दौड'], friend:'turtle', prize:['Turtle','कछुवा'], parts:[
  ['run',['pe','maths'],['Turtle wants to win a race for the first time. Warm up together.','कछुवा पहिलो पटक दौड जित्न चाहन्छ। सँगै शरीर तताऊ।']],
  ['river',['science','geography'],['The race goes over a river. Show Turtle the safe leaves.','दौड खोला पार गर्छ। कछुवालाई सुरक्षित पात देखाऊ।']],
  ['pop',['maths'],['Turtle can see the finish! Pop the balloons to cheer.','कछुवाले अन्तिम रेखा देख्यो! हौसला दिन बेलुन फुटाऊ।']]]},
 {t:['The missing map','हराएको नक्सा'], friend:'hedgehog', prize:['Hedgehog','काँडेमुसा'], parts:[
  ['pop',['geography'],['The wind blew the map into the sky. Pop the balloons to get it back.','हावाले नक्सा आकाशमा उडायो। बेलुन फुटाएर फिर्ता ल्याऊ।']],
  ['run',['geography','maths'],['Follow the map through the woods. Open every gate.','नक्सा हेर्दै जङ्गलको बाटो जाऊ। सबै ढोका खोल।']],
  ['river',['english'],['Hedgehog is waiting on the other side. Read each clue and hop across.','काँडेमुसा पारि कुरिरहेको छ। पढ्दै खोला तर।']]]},
 {t:['The snow rescue','हिउँमा उद्धार'], friend:'penguin', prize:['Penguin','पेन्गुइन'], parts:[
  ['river',['maths'],['The ice has cracked and Penguin is stuck. Hop across with care.','बरफ फुट्यो र पेन्गुइन अड्कियो। होस गरेर उफ्रँदै तर।']],
  ['run',['science','geography'],['Bring warm fish soup to the snow camp. Hurry!','हिउँको शिविरमा तातो झोल पुर्‍याऊ। छिटो!']],
  ['pop',['english','maths'],['Send up balloons so that the rescue team can see you.','उद्धार टोलीले देख्ने गरी बेलुन उडाऊ।']]]},
 {t:['The time machine','समयको गाडी'], friend:'koala', prize:['Koala','कोआला'], parts:[
  ['run',['history'],['Koala built a time machine. Open the gates of the past.','कोआलाले समयको गाडी बनायो। पुराना ढोका खोल।']],
  ['river',['history','english'],['You are stuck long ago! Hop back through the years.','तिमी धेरै अघिको समयमा अड्कियौ! उफ्रँदै फर्क।']],
  ['pop',['maths','history'],['Pop the right balloons to set the clock to today.','सही बेलुन फुटाएर घडीलाई आजमा ल्याऊ।']]]},
 {t:['The broken robot','बिग्रेको रोबोट'], friend:'mouse', prize:['Mouse','मुसा'], parts:[
  ['pop',['computing'],['Mouse has a robot that will not wake up. Find the bugs.','मुसाको रोबोट ब्युँझँदैन। गल्ती खोज।']],
  ['run',['dt','maths'],['Collect the parts to mend it. Hop to it!','रोबोट बनाउने भाग जम्मा गर। लौ, उफ्र!']],
  ['river',['computing','maths'],['The robot can walk! Teach it to cross the river.','रोबोट हिँड्न थाल्यो! खोला तर्न सिकाऊ।']]]},
 {t:['The dragon who lost her song','गीत बिर्सेको ड्रागन'], friend:'dragon', prize:['Dragon','ड्रागन'], parts:[
  ['run',['music'],['Dragon has forgotten her song. Follow the sound of the drums.','ड्रागनले आफ्नो गीत बिर्सी। मादलको आवाज पछ्याऊ।']],
  ['pop',['art','music'],['Paint the sky with colour to help her remember.','सम्झाउन आकाशमा रङ भर।']],
  ['river',['english','re'],['She is humming! Cross the river and sing with her.','ऊ गुनगुनाउँदै छे! खोला तर र सँगै गाऊ।']]]},
 {t:['The rainbow castle','इन्द्रेणी दरबार'], friend:'unicorn', prize:['Unicorn','युनिकर्न'], parts:[
  ['run',['maths','english'],['The castle has lost its colours. Run to the first tower.','दरबारको रङ हरायो। पहिलो धरहरासम्म दौड।']],
  ['river',['science','history','geography'],['Cross the moat to reach the great door.','ठुलो ढोकासम्म पुग्न खाडल तर।']],
  ['pop',['maths','english','science','art'],['One last puzzle! Fill the sky with colour again.','अन्तिम प्रश्न! फेरि आकाशमा रङ भर।']]]}
];
