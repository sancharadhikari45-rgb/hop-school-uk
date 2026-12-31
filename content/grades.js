/* British edition: the national curriculum for England. A new year needs a line in GRADES and a COURSE for each subject. */
const EDITION = {key:'hop-school-uk-v1', open:2, oneLanguage:true, words:{pickGrade:'Which year?', grade:'Year'}};
const SUBJECT = {
  english:  {n:['English','अङ्ग्रेजी'],              col:'#23a9d8', friend:'duck',     world:1},
  maths:    {n:['Maths','गणित'],                col:'#ff8a3d', friend:'penguin',  world:0},
  science:  {n:['Science','विज्ञान तथा प्रविधि'], col:'#43b35a', friend:'turtle',   world:2},
  history:  {n:'History',              col:'#b5764a', friend:'badger',   world:3},
  geography:{n:'Geography',            col:'#1fa79a', friend:'koala',    world:1},
  computing:{n:['Computing','कम्प्युटर विज्ञान'], col:'#5a7be8', friend:'mouse',    world:5},
  art:      {n:'Art and design',       col:'#ff6fa3', friend:'cat',      world:4},
  dt:       {n:'Design and technology',col:'#e0a21a', friend:'puppy',    world:0},
  music:    {n:'Music',                col:'#9a6be0', friend:'dragon',   world:5},
  pe:       {n:'Physical education',   col:'#e8476f', friend:'fox',      world:3},
  french:   {n:'Languages: French',    col:'#4f86d9', friend:'hedgehog', world:2},
  re:       {n:'Religious education',  col:'#c08a2e', friend:'panda',    world:4},
  nepali:   {n:['Nepali','नेपाली'],     col:'#e8476f', friend:'hedgehog', world:2},
  sero:     {n:['Hamro Serofero','हाम्रो सेरोफेरो'], col:'#43b35a', friend:'turtle', world:3},
  social:   {n:['Social studies','सामाजिक अध्ययन'], col:'#b5764a', friend:'badger', world:3},
  health:   {n:['Health and arts','स्वास्थ्य र सिर्जनात्मक कला'], col:'#9a6be0', friend:'fox', world:4},
  physics:  {n:['Physics','भौतिक विज्ञान'], col:'#4f86d9', friend:'panda', world:0},
  chemistry:{n:['Chemistry','रसायन विज्ञान'], col:'#1fa79a', friend:'dragon', world:5},
  biology:  {n:['Biology','जीव विज्ञान'], col:'#43b35a', friend:'turtle', world:2}
};
const GRADES = {
  1:['maths','english','science','history','geography','computing','art','dt','music','pe','re'],
  2:['maths','english','science','history','geography','computing','art','dt','music','pe','re'],
  3:['maths','english','science','history','geography','computing','art','dt','music','pe','french','re'],
  4:['maths','english','science','history','geography','computing','art','dt','music','pe','french','re'],
  5:['maths','english','science','history','geography','computing','art','dt','music','pe','french','re'],
  6:['maths','english','science','history','geography','computing','art','dt','music','pe','french','re'],
  7:['maths','english','science','history','geography','computing','art','dt','music','pe','french','re'],
  8:['maths','english','science','history','geography','computing','art','dt','music','pe','french','re'],
  9:['maths','english','science','history','geography','computing','art','dt','music','pe','french','re'],
  10:['maths','english','science','history','geography','computing','art','dt','music','pe','french','re'],
  11:['maths','english','science','history','geography','computing','art','dt','music','pe','french','re'],
  101:['maths','english','nepali','sero'], 102:['maths','english','nepali','sero'], 103:['maths','english','nepali','sero'],
  104:['maths','english','nepali','science','social','health'],
  105:['maths','english','nepali','science','social','health'],106:['maths','english','nepali','science','social','health'],107:['maths','english','nepali','science','social','health'],108:['maths','english','nepali','science','social','health'],109:['maths','english','nepali','science','social','computing'],110:['maths','english','nepali','science','social','computing'],
  111:['maths','english','nepali','social','physics','chemistry','biology','computing'],
  112:['maths','english','nepali','social','physics','chemistry','biology','computing']};
const GRADE_LEVELS = {};
/* A school year is saved by its number. The United Kingdom uses 1 to 11. Another country adds its own hundred, so Class 2 in Nepal is 102. */
const landOf = g => COUNTRIES[Math.floor(g/100)], gradeNo = g => g%100, yearsOf = k => Object.keys(GRADES).map(Number).filter(g => Math.floor(g/100) === k);
/* The school year: 39 weeks of 5 lessons. */
const TERMS = [['Autumn term',1,14],['Spring term',15,26],['Summer term',27,39]], termsOf = g => landOf(g).terms || TERMS;
