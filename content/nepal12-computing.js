/* NEPAL CLASS 12 COMPUTER SCIENCE, a whole school year: 32 weeks, five lessons in every week.
   Follows the seven units of the government computer science curriculum for Class 12.
   Code is written between ⟦ and ⟧: it stays the same in both languages, digits too.
   Never move a week: saved progress uses its number. */
{
const {wk:week,back} = KIT.NP(112,'computing'), {R,pick,shuf} = KIT;
/* code is kept between two invisible marks, so say2 leaves its digits alone */
const K = s => `\u2060${s}\u2060`, X = s => s.replace(/⟦([^]*?)⟧/g,(_,x) => K(x));
const wk = (t,tip,pic,p) => week(t,X(tip),pic,{...p, ...(p.f ? {f:X(p.f)} : {}), ...(p.s ? {s:X(p.s)} : {})});
const q = (t,a,w,h,pic) => ({q:[].concat(t).map(X),a:Array.isArray(a) ? a.map(X) : a,w:w.map(x => Array.isArray(x) ? x.map(X) : x),pic,how:h.map(x => Array.isArray(x) ? x.map(X) : X(x))});
/* the first two wrong answers that differ from each other and from the right one */
const c = (t,a,w,h,pic) => { const s = new Set([String(a)]); return q(t,a,w.filter(x => !s.has(String(x)) && s.add(String(x))).slice(0,2),h,pic) };
const what = (L,pic) => () => { const [a,x,y] = shuf(L); return R(0,1) ? q([`${a[0]}: what is it?`,`${a[1]} भनेको के हो?`],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) : q([`Which one is this? ${a[2][0]}.`,`यो कुन हो? ${a[2][1]}।`],[a[0],a[1]],[[x[0],x[1]],[y[0],y[1]]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };
const bin = x => K(x.toString(2)), oct = x => K(x.toString(8)), hex = x => K(x.toString(16).toUpperCase());
/* code: [English, Nepali], the lines, the answer, two wrong ones */
const run = (code,a,w,h) => c([`What does this print?\n⟦${code}⟧`,`यसले के देखाउँछ?\n⟦${code}⟧`],K(a),[...w,...(isNaN(a) ? [] : [+a+1,+a+3])].map(x => K(x)),h || [`⟦${code}⟧ → ⟦${a}⟧`],'laptop');

const few2 = (lo,hi) => { const s = new Set; while (s.size < 2) s.add(R(lo,hi)); return [...s] };
/* full names: [short, the right one, two wrong ones], the same in both languages */
const full = L => () => { const [a,b,x,y] = pick(L); return q([`What does ${a} stand for?`,`${a} को पूरा रूप कुन हो?`],K(b),[K(x),K(y)],[`${a} = ⟦${b}⟧`]) };

const pairs = (L,e,k,pic) => () => { const [a,x,y] = shuf(L); return q([e(a[0]),k(a[1])],a[2],[x[2],y[2]],[[`${a[0]}: ${a[2][0]}.`,`${a[1]}: ${a[2][1]}।`]],pic) };
const pad = (x,k) => x.toString(2).padStart(k,'0');
/* a function inside main, so the program is short enough for a small screen */
const cc = (body,a,w,h) => run(body,a,w,h);
const GATE = {AND:(a,b)=>a&b, OR:(a,b)=>a|b, NAND:(a,b)=>1-(a&b), NOR:(a,b)=>1-(a|b), XOR:(a,b)=>a^b, XNOR:(a,b)=>1-(a^b)};

const first = (L,e,k,pic) => () => { const i = shuf(L.map((_,j) => j)).slice(0,3).sort((a,b) => a-b); return q([e,k],L[i[0]],[L[i[1]],L[i[2]]],[[i.map(j => L[j][0]).join(' → '),i.map(j => L[j][1]).join(' → ')]],pic) };
const nxt = (L,e,k,pic) => () => { const i = R(0,L.length-2), o = shuf(L.filter((_,j) => j !== i && j !== i+1)); return q([e(L[i][0]),k(L[i][1])],L[i+1],[o[0],o[1]],[[`${L[i][0]} → ${L[i+1][0]}`,`${L[i][1]} → ${L[i+1][1]}`]],pic) };
const n = (t,a,w,h,pic) => c(t,K(a),[...w,a+1,a+2].map(x => K(x)),h,pic);
const NAMES = ['Asha','Bina','Chet','Dipa','Hari','Mina','Ram','Sita'];
/* a tiny table with names and marks */
const tab = () => shuf(NAMES).slice(0,3).map((x,i) => [i+1,x,R(4,9)*10+R(0,9)]);
const show = T => `ID NAME MARKS\n${T.map(r => r.join(' ')).join('\n')}`;
/* pairs whose names are code */
const cp = (L,e,k,pic) => pairs(L.map(([a,b,x]) => [`⟦${a}⟧`,`⟦${b}⟧`,x]),e,k,pic);
COURSE[112].computing = [
/* ---- first term ---- */
wk('Databases ~ डाटाबेस','A database keeps data in order. A DBMS looks after it. ~ डाटाबेसले डाटा मिलाएर राख्छ। DBMS ले हेरचाह गर्छ।','file-cabinet',{s:`
Which one is DBMS software? ~ DBMS सफ्टवेयर कुन हो? | ⟦MySQL⟧, ⟦Oracle⟧, ⟦MS Access⟧, ⟦PostgreSQL⟧ | It keeps and manages tables of data. ~ यसले डाटाका तालिका राख्छ र मिलाउँछ।
Which one is NOT DBMS software? ~ DBMS नभएको कुन हो? | ⟦Paint⟧, ⟦VLC⟧, ⟦Chrome⟧ | It does another job. ~ यसको काम अर्कै हो।
What is good about a database? ~ डाटाबेसको फाइदा कुन हो? | Less repeated data ~ दोहोरो डाटा कम, Fast search ~ छिटो खोजी, Many users can share ~ धेरैले सँगै चलाउन मिल्ने, Safer data ~ सुरक्षित डाटा | That is why banks use one. ~ त्यसैले बैङ्कले यो चलाउँछ।
What is hard about a database? ~ डाटाबेसको कठिनाइ कुन हो? | It costs more ~ खर्च बढी, It needs trained people ~ सिपालु जनशक्ति चाहिने | It is a big system. ~ यो ठुलो प्रणाली हो।`,m:[
 what([['Field','फिल्ड',['One column','एउटा स्तम्भ']],['Record','रेकर्ड',['One row','एउटा पङ्क्ति']],['Table','तालिका',['Rows and columns together','पङ्क्ति र स्तम्भ मिलेको']],['Data','डाटा',['Raw facts','कच्चा तथ्य']],['Information','सूचना',['Data that has a meaning','अर्थ लाग्ने डाटा']]],'file-cabinet'),
 ()=>{const f=R(3,8),r=R(5,40);return n([`A table has ${f} columns and ${r} rows. How many records?`,`तालिकामा ${f} स्तम्भ र ${r} पङ्क्ति छन्। कति रेकर्ड?`],r,[f,f*r],[['One row is one record.','एक पङ्क्ति एक रेकर्ड हो।']],'bar-chart')},
 ()=>{const f=R(3,8),r=R(5,40);return n([`A table has ${f} columns and ${r} rows. How many fields?`,`तालिकामा ${f} स्तम्भ र ${r} पङ्क्ति छन्। कति फिल्ड?`],f,[r,f*r],[['One column is one field.','एक स्तम्भ एक फिल्ड हो।']],'bar-chart')},
 full([['DBMS','Database Management System','Data Board Making System','Digital Base Main Store'],['DBA','Database Administrator','Data Bank Account','Digital Base Area']])],f:`
Which person looks after the whole database? ~ पूरै डाटाबेस हेर्ने व्यक्ति को हुन्? |technologist| ⟦DBA⟧ | ⟦CPU⟧ | ⟦USB⟧`}),
wk('Keys ~ कीहरू','A primary key is never empty and never repeats. ~ प्राइमरी की खाली हुँदैन र दोहोरिँदैन।','key',{m:[
 what([['Primary key','प्राइमरी की',['Picks out one row, never empty','एउटै पङ्क्ति चिनाउने, खाली नहुने']],['Foreign key','फरेन की',['Points to a key in another table','अर्को तालिकाको की देखाउने']],['Candidate key','क्यान्डिडेट की',['Could be chosen as primary','प्राइमरी बन्न सक्ने']],['Alternate key','अल्टरनेट की',['Could be primary but was not chosen','बन्न सक्ने तर नछानिएको']],['Composite key','कम्पोजिट की',['Made of two or more columns','दुई वा बढी स्तम्भको']]],'key'),
 ()=>{const T=tab();return q([`⟦${show(T)}⟧\nWhich column is best as primary key?`,`⟦${show(T)}⟧\nप्राइमरी कीका लागि उत्तम स्तम्भ कुन हो?`],K('ID'),[K('NAME'),K('MARKS')],[['Two pupils can share a name or a mark, but not an ID.','नाम वा अङ्क मिल्न सक्छ, ID मिल्दैन।']],'key')},
 ()=>{const a=R(1,4),L=shuf([1,2,3,4,5,6]).slice(0,4),bad=R(0,1);const l=bad?[...L.slice(0,3),L[0]]:L;return q([`Can this column be a primary key?\n⟦${l.join('  ')}⟧`,`यो स्तम्भ प्राइमरी की हुन सक्छ?\n⟦${l.join('  ')}⟧`],bad?['No, a value repeats','सक्दैन, मान दोहोरियो']:['Yes, all differ','सक्छ, सबै फरक छन्'],[bad?['Yes, all differ','सक्छ, सबै फरक छन्']:['No, a value repeats','सक्दैन, मान दोहोरियो'],['Only on Mondays','सोमबार मात्र']],[['Check whether any value comes twice.','कुनै मान दुई पटक छ कि हेर।']],'key')}],s:`
Which one makes a good primary key? ~ राम्रो प्राइमरी की कुन हो? | Citizenship number ~ नागरिकता नम्बर, Exam symbol number ~ परीक्षाको सिम्बोल नम्बर, Bank account number ~ बैङ्क खाता नम्बर | No two people share it. ~ दुई जनाको एउटै हुँदैन।
Which one makes a poor primary key? ~ प्राइमरी कीका लागि नमिल्ने कुन हो? | First name ~ नाम, District ~ जिल्ला, Age ~ उमेर | Many people share it. ~ धेरैको एउटै हुन्छ।`,f:`
Can a primary key be ⟦NULL⟧? ~ के प्राइमरी की ⟦NULL⟧ हुन सक्छ? || Never ~ कहिल्यै सक्दैन | Always ~ सधैँ सक्छ | Only at night ~ राति मात्र
Can a foreign key repeat in its own table? ~ के फरेन की आफ्नो तालिकामा दोहोरिन सक्छ? || Yes ~ सक्छ | No ~ सक्दैन | Only twice ~ दुई पटक मात्र
A pupil table and a class table are joined by... ~ विद्यार्थी र कक्षाका तालिका के ले जोडिन्छन्? |link| A foreign key ~ फरेन की | A password ~ पासवर्ड | A colour ~ रङ
How many primary keys can one table have? ~ एउटा तालिकामा कति प्राइमरी की हुन्छ? || ⟦1⟧ | ⟦2⟧ | ⟦10⟧`}),
wk('SQL: making tables ~ SQL: तालिका बनाउने','DDL shapes the table. DML works on the rows. ~ DDL ले तालिकाको ढाँचा, DML ले पङ्क्ति मिलाउँछ।','hammer-and-wrench',{s:`
Which one is DDL? ~ DDL कुन हो? | ⟦CREATE⟧, ⟦ALTER⟧, ⟦DROP⟧, ⟦TRUNCATE⟧ | It changes the shape of the table. ~ यसले तालिकाको ढाँचा फेर्छ।
Which one is DML? ~ DML कुन हो? | ⟦SELECT⟧, ⟦INSERT⟧, ⟦UPDATE⟧, ⟦DELETE⟧ | It works on the rows inside. ~ यसले भित्रका पङ्क्तिमा काम गर्छ।`,m:[
 pairs([['Make a new table','नयाँ तालिका बनाउन',['⟦CREATE TABLE⟧','⟦CREATE TABLE⟧']],['Add a column','स्तम्भ थप्न',['⟦ALTER TABLE⟧','⟦ALTER TABLE⟧']],['Throw the table away','तालिकै हटाउन',['⟦DROP TABLE⟧','⟦DROP TABLE⟧']],['Add a row','पङ्क्ति थप्न',['⟦INSERT INTO⟧','⟦INSERT INTO⟧']],['Change a mark in a row','पङ्क्तिको अङ्क फेर्न',['⟦UPDATE⟧','⟦UPDATE⟧']],['Take out one row','एउटा पङ्क्ति हटाउन',['⟦DELETE FROM⟧','⟦DELETE FROM⟧']]],e=>`${e}: which command?`,k=>`${k} कुन आदेश?`,'laptop'),
 pairs([['a whole number','पूर्णाङ्क',['⟦INT⟧','⟦INT⟧']],['a name','नाम',['⟦VARCHAR(40)⟧','⟦VARCHAR(40)⟧']],['a birthday','जन्मदिन',['⟦DATE⟧','⟦DATE⟧']],['a price with paisa','पैसासहितको मूल्य',['⟦DECIMAL(8,2)⟧','⟦DECIMAL(8,2)⟧']]],e=>`Which type fits ${e}?`,k=>`${k} राख्न कुन प्रकार मिल्छ?`,'input-numbers'),
 ()=>{const r=R(3,20),a=R(1,5),b=R(1,2);return n([`A table has ${r} rows. ${a} are inserted and ${b} deleted. How many now?`,`तालिकामा ${r} पङ्क्ति छन्। ${a} थपिए, ${b} हटाइए। अब कति?`],r+a-b,[r+a+b,r],[`${r} + ${a} − ${b} = ${r+a-b}`],'bar-chart')}],f:`
Which one is right? ~ सही कुन हो? || ⟦INSERT INTO PUPIL VALUES (1,'Asha')⟧ | ⟦INSERT PUPIL IN (1,'Asha')⟧ | ⟦ADD PUPIL = (1,'Asha')⟧
⟦DROP TABLE PUPIL⟧ removes... ~ ⟦DROP TABLE PUPIL⟧ ले के हटाउँछ? |wastebasket| The table and all its rows ~ तालिका र सबै पङ्क्ति | One row ~ एउटा पङ्क्ति | One column ~ एउटा स्तम्भ
⟦DELETE⟧ with no ⟦WHERE⟧ removes... ~ ⟦WHERE⟧ नराखी ⟦DELETE⟧ गर्दा के हट्छ? |warning| Every row ~ सबै पङ्क्ति | The first row ~ पहिलो पङ्क्ति | Nothing ~ केही हट्दैन
Which word stops a column from being empty? ~ स्तम्भ खाली हुन नदिने शब्द कुन हो? || ⟦NOT NULL⟧ | ⟦NO BLANK⟧ | ⟦FULL⟧`}),
wk('SQL: asking questions ~ SQL: सोध्ने','SELECT what FROM where WHERE rule. ~ के SELECT, कहाँबाट FROM, कुन सर्त WHERE।','magnifying-glass-tilted-left',{m:[
 ()=>{const T=tab(),s=[...T].sort((a,b)=>b[2]-a[2]);if(new Set(T.map(r=>r[2])).size<3)T[0][2]=99,s.sort((a,b)=>b[2]-a[2]);const hi=R(0,1);return q([`⟦${show(T)}\nSELECT NAME ... ORDER BY MARKS${hi?' DESC':''}⟧\nWho is first?`,`⟦${show(T)}\nSELECT NAME ... ORDER BY MARKS${hi?' DESC':''}⟧\nपहिलो को हुन्छ?`],K(hi?s[0][1]:s[2][1]),[K(s[1][1]),K(hi?s[2][1]:s[0][1])],[hi?['DESC: biggest first.','DESC: ठुलो पहिले।']:['Without DESC: smallest first.','DESC नभए सानो पहिले।']],'magnifying-glass-tilted-left')},
 ()=>{const T=tab(),m=R(5,8)*10,k=T.filter(r=>r[2]>m).length;return c([`⟦${show(T)}\nSELECT * ... WHERE MARKS > ${m}⟧\nHow many rows come back?`,`⟦${show(T)}\nSELECT * ... WHERE MARKS > ${m}⟧\nकति पङ्क्ति आउँछन्?`],K(k),shuf([0,1,2,3].filter(x=>x!==k)).map(x=>K(x)),[['Count only the rows that fit the rule.','सर्त मिल्ने पङ्क्ति मात्र गन।']],'magnifying-glass-tilted-left')},
 ()=>{const L=Array.from({length:4},()=>R(1,9)*10),S=L.reduce((a,b)=>a+b),[f,a]=pick([['SUM',S],['MAX',Math.max(...L)],['MIN',Math.min(...L)],['COUNT',4],['AVG',S/4]]);return c([`MARKS holds ⟦${L.join('  ')}⟧. What is ⟦${f}(MARKS)⟧?`,`MARKS मा ⟦${L.join('  ')}⟧ छ। ⟦${f}(MARKS)⟧ कति?`],K(a),[S,Math.max(...L),4,Math.min(...L),S+10].map(x=>K(x)),[`⟦${f}⟧ → ⟦${a}⟧`],'abacus')}],s:`
Which one picks a name that starts with A? ~ A बाट सुरु हुने नाम कुनले छान्छ? | ⟦LIKE 'A%'⟧, ⟦LEFT(NAME,1)='A'⟧ | The % stands for any letters after A. ~ % ले A पछिका जुनसुकै अक्षर जनाउँछ।
Which one picks a name that ends with A? ~ A मा अन्त्य हुने नाम कुनले छान्छ? | ⟦LIKE '%A'⟧, ⟦RIGHT(NAME,1)='A'⟧ | The % stands for any letters before A. ~ % ले A अघिका जुनसुकै अक्षर जनाउँछ।`,f:`
The star in ⟦SELECT *⟧ means... ~ ⟦SELECT *⟧ मा तारा चिह्नको अर्थ के हो? |star| All columns ~ सबै स्तम्भ | Only one ~ एउटा मात्र | The best ones ~ राम्रा मात्र
Which part puts the rows in order? ~ पङ्क्ति क्रम मिलाउने भाग कुन हो? || ⟦ORDER BY⟧ | ⟦GROUP BY⟧ | ⟦WHERE⟧
Which part puts rows into groups? ~ पङ्क्तिको समूह बनाउने भाग कुन हो? || ⟦GROUP BY⟧ | ⟦ORDER BY⟧ | ⟦FROM⟧
Which rule keeps ages from 10 to 15? ~ 10 देखि 15 सम्मको उमेर राख्ने सर्त कुन हो? || ⟦BETWEEN 10 AND 15⟧ | ⟦= 10, 15⟧ | ⟦LIKE '1015'⟧`}),
wk('Database models ~ डाटाबेस मोडेल','Tree, net or tables. Tables are used the most. ~ रुख, जाल वा तालिका। तालिका सबैभन्दा चल्तीमा छ।','evergreen-tree',{m:[
 what([['Hierarchical model','हाइरार्किकल मोडेल',['A tree: one parent for each child','रुखजस्तो: एक सन्तान एक अभिभावक']],['Network model','नेटवर्क मोडेल',['A net: a child may have many parents','जालजस्तो: धेरै अभिभावक हुन सक्ने']],['Relational model','रिलेसनल मोडेल',['Tables joined by keys','कीले जोडिएका तालिका']],['E-R model','E-R मोडेल',['A drawing of things and their links','वस्तु र सम्बन्धको चित्र']]],'evergreen-tree'),
 pairs([['a rectangle','आयत',['A thing (entity)','वस्तु']],['an oval','अण्डाकार',['A detail (attribute)','गुण']],['a diamond','हीरा आकार',['A link (relationship)','सम्बन्ध']]],e=>`In an E-R diagram, what is ${e}?`,k=>`E-R चित्रमा ${k} ले के जनाउँछ?`,'large-blue-diamond'),
 pairs([['One person, one passport','एक व्यक्ति, एक राहदानी',['One to one','एक–एक']],['One teacher, many pupils of one class','एक कक्षाशिक्षक, धेरै विद्यार्थी',['One to many','एक–धेरै']],['Many pupils, many subjects','धेरै विद्यार्थी, धेरै विषय',['Many to many','धेरै–धेरै']]],e=>`${e}: what kind of link?`,k=>`${k}: कस्तो सम्बन्ध?`,'link')],s:`
Which one is an entity in a school? ~ विद्यालयको एन्टिटी कुन हो? | Pupil ~ विद्यार्थी, Teacher ~ शिक्षक, Book ~ किताब | It is a thing we store facts about. ~ यसबारे तथ्य राखिन्छ।
Which one is an attribute? ~ एट्रिब्युट कुन हो? | Name ~ नाम, Birthday ~ जन्मदिन, Price ~ मूल्य | It is one fact about a thing. ~ यो वस्तुको एउटा तथ्य हो।`,f:`
Who gave the relational model? ~ रिलेसनल मोडेल कसले दिए? || ⟦E. F. Codd⟧ | ⟦Bill Gates⟧ | ⟦Ada Lovelace⟧
In the relational model, a table is also called a... ~ रिलेसनल मोडेलमा तालिकालाई के पनि भनिन्छ? || Relation ~ रिलेसन | Station ~ स्टेसन | Nation ~ नेसन
A school with head, teachers, then pupils drawn as a tree is... ~ प्रधानाध्यापक, शिक्षक, विद्यार्थीको रुखजस्तो चित्र कुन हो? || Hierarchical ~ हाइरार्किकल | Relational ~ रिलेसनल | Circular ~ गोलाकार
Which model is easiest to search with SQL? ~ SQL ले खोज्न सजिलो मोडेल कुन हो? || Relational ~ रिलेसनल | Hierarchical ~ हाइरार्किकल | Network ~ नेटवर्क`}),
wk('Normal forms ~ नर्मलाइजेसन','Split tables so that each fact is kept once. ~ हरेक तथ्य एकै ठाउँ रहने गरी तालिका छुट्याऔँ।','puzzle-piece',{m:[
 what([['⟦1NF⟧','⟦1NF⟧',['One value in each box','हरेक कोठामा एउटा मान']],['⟦2NF⟧','⟦2NF⟧',['No column hangs on half of the key','कीको आधामा कोही नभर पर्ने']],['⟦3NF⟧','⟦3NF⟧',['No column hangs on a non-key column','गैर-कीमा कोही नभर पर्ने']]],'puzzle-piece'),
 ()=>{const [a,b]=shuf(NAMES),bad=R(0,1),x=bad?`1 ${a} Tennis,Chess\n2 ${b} Chess`:`1 ${a} Tennis\n2 ${b} Chess`;return q([`Is this table in ⟦1NF⟧?\n⟦${x}⟧`,`यो तालिका ⟦1NF⟧ मा छ?\n⟦${x}⟧`],bad?['No, one box holds two values','छैन, एक कोठामा दुई मान छन्']:['Yes, one value in each box','छ, हरेक कोठामा एक मान'],[bad?['Yes, one value in each box','छ, हरेक कोठामा एक मान']:['No, one box holds two values','छैन, एक कोठामा दुई मान छन्'],['No, the names are short','छैन, नाम छोटा छन्']],[['Look for a comma inside a box.','कोठाभित्र अल्पविराम छ कि हेर।']],'puzzle-piece')},
 ()=>{const p=R(3,9),t=R(2,p-1);return n([`A teacher’s phone is written beside each of ${p*10} pupils. It changes. How many boxes must you fix?`,`${p*10} विद्यार्थीको छेउमा शिक्षकको फोन लेखिएको छ। फोन फेरियो। कति कोठा सच्याउने?`],p*10,[1,p],[['Kept once in its own table, you would fix only 1.','छुट्टै तालिकामा भए 1 मात्र सच्याए पुग्थ्यो।']],'telephone')}],s:`
What does normalisation give us? ~ नर्मलाइजेसनले के दिन्छ? | Less repeated data ~ दोहोरो डाटा कम, Fewer update mistakes ~ सच्याउँदा कम गल्ती, Less space used ~ कम ठाउँ | Each fact is stored once. ~ हरेक तथ्य एकै ठाउँ रहन्छ।
What happens with no normalisation? ~ नर्मलाइजेसन नगर्दा के हुन्छ? | The same fact in many rows ~ एउटै तथ्य धेरै पङ्क्तिमा, Rows that disagree ~ आपसमा नमिल्ने पङ्क्ति | That is why we split the tables. ~ त्यसैले तालिका छुट्याइन्छ।`,f:`
Which comes first? ~ पहिले कुन आउँछ? || ⟦1NF⟧ | ⟦2NF⟧ | ⟦3NF⟧
To be in ⟦3NF⟧, a table must first be in... ~ ⟦3NF⟧ मा हुन तालिका पहिले कुनमा हुनुपर्छ? || ⟦2NF⟧ | ⟦5NF⟧ | ⟦PDF⟧
Pupil, class and class teacher sit in one table. The teacher depends on... ~ विद्यार्थी, कक्षा र कक्षाशिक्षक एउटै तालिकामा छन्। शिक्षक केमा भर पर्छ? || The class ~ कक्षा | The pupil’s height ~ विद्यार्थीको उचाइ | Nothing ~ केहीमा पर्दैन
Storing the same fact many times is called... ~ एउटै तथ्य धेरै पटक राख्नुलाई के भनिन्छ? || Redundancy ~ रिडन्डेन्सी | Security ~ सुरक्षा | Recovery ~ रिकभरी
Splitting into ⟦2NF⟧ matters when the key has... ~ ⟦2NF⟧ मा छुट्याउनु कहिले महत्त्वपूर्ण हुन्छ? || Two or more columns ~ कीमा दुई वा बढी स्तम्भ हुँदा | No column ~ स्तम्भ नहुँदा | A picture ~ तस्बिर हुँदा`}),
wk('Where data lives, and safety ~ डाटाको ठाउँ र सुरक्षा','Centralised: one place. Distributed: many places. ~ केन्द्रीकृत: एक ठाउँ। वितरित: धेरै ठाउँ।','locked-with-key',{s:`
Which one is a centralised database? ~ केन्द्रीकृत डाटाबेस कुन हो? | All data on one server ~ सबै डाटा एउटै सर्भरमा, One school office computer ~ विद्यालयको एउटै कम्प्युटर | If it stops, everyone waits. ~ त्यो रोकिए सबै रोकिन्छन्।
Which one is a distributed database? ~ वितरित डाटाबेस कुन हो? | Data in many cities ~ धेरै सहरमा डाटा, Copies on several servers ~ धेरै सर्भरमा प्रति | If one stops, the rest go on. ~ एउटा रोकिए अरू चल्छन्।
What keeps data safe? ~ डाटा सुरक्षित राख्ने कुन हो? | Strong passwords ~ बलियो पासवर्ड, Backups ~ ब्याकअप, Encryption ~ इन्क्रिप्सन, Giving rights only as needed ~ आवश्यक अधिकार मात्र दिनु | It guards against loss and theft. ~ यसले हराउन र चोरिनबाट जोगाउँछ।
What puts data in danger? ~ डाटा खतरामा पार्ने कुन हो? | Sharing passwords ~ पासवर्ड बाँड्नु, No backup ~ ब्याकअप नराख्नु, Open virus files ~ भाइरस फाइल खोल्नु | It lets data be lost or stolen. ~ यसले डाटा हराउन वा चोरिन दिन्छ।`,m:[
 pairs([['Give a user a right','अधिकार दिन',['⟦GRANT⟧','⟦GRANT⟧']],['Take a right away','अधिकार फिर्ता लिन',['⟦REVOKE⟧','⟦REVOKE⟧']],['Save changes for good','परिवर्तन पक्का गर्न',['⟦COMMIT⟧','⟦COMMIT⟧']],['Undo unsaved changes','परिवर्तन फिर्ता गर्न',['⟦ROLLBACK⟧','⟦ROLLBACK⟧']]],e=>`${e}: which command?`,k=>`${k} कुन आदेश?`,'locked-with-key'),
 ()=>{const d=R(1,6);return n([`Backup is made every Sunday. The disk dies ${d} days later. How many days of work are lost?`,`हरेक आइतबार ब्याकअप हुन्छ। ${d} दिनपछि डिस्क बिग्रियो। कति दिनको काम हराउँछ?`],d,[7,7-d],[['Work after the last backup is lost.','अन्तिम ब्याकअपपछिको काम हराउँछ।']],'floppy-disk')}],f:`
Sending ₹ from A to B must be all or nothing. This is... ~ A बाट B लाई पैसा पूरै जाने वा जाँदै नजाने। यो के हो? |bank| A transaction ~ ट्रान्जेक्सन | A picture ~ तस्बिर | A key ~ की
Data that is true and correct has... ~ सही र मिल्दो डाटामा के हुन्छ? || Integrity ~ इन्टिग्रिटी | Gravity ~ ग्राभिटी | Density ~ डेन्सिटी
How many digits are safest here? ~ यहाँ सबैभन्दा सुरक्षित पासवर्ड कुन हो? |locked| ⟦Momo#Hill29sky⟧ | ⟦123456⟧ | ⟦password⟧`}),
wk('Sending signals ~ सञ्चार प्रणाली','Simplex: one way. Half: in turns. Full: both at once. ~ सिम्प्लेक्स: एकतर्फी। हाफ: पालैपालो। फुल: दुवै एकैचोटि।','satellite-antenna',{s:`
Which one is simplex? ~ सिम्प्लेक्स कुन हो? | Radio broadcast ~ रेडियो प्रसारण, Keyboard to computer ~ किबोर्डबाट कम्प्युटर, Television ~ टेलिभिजन | It goes one way only. ~ एकतर्फी मात्र जान्छ।
Which one is half duplex? ~ हाफ डुप्लेक्स कुन हो? | Walkie-talkie ~ वाकीटकी, Police radio set ~ प्रहरीको रेडियो सेट | Both ways but in turns. ~ दुवैतिर तर पालैपालो।
Which one is full duplex? ~ फुल डुप्लेक्स कुन हो? | Phone call ~ फोन कल, Video call ~ भिडियो कल | Both ways at once. ~ दुवैतिर एकैचोटि।`,m:[
 nxt([['Sender','पठाउने'],['Encoder','इन्कोडर'],['Medium','माध्यम'],['Decoder','डिकोडर'],['Receiver','पाउने']],e=>`A message goes on its way. What comes right after the ${e.toLowerCase()}?`,k=>`सन्देशको बाटोमा ${k} पछि के आउँछ?`,'envelope-with-arrow'),
 what([['Attenuation','एटेनुएसन',['The signal grows weak','सङ्केत कमजोर हुनु']],['Noise','नोइज',['Unwanted signal gets in','अनावश्यक सङ्केत मिसिनु']],['Distortion','डिस्टोर्सन',['The signal changes shape','सङ्केतको आकार बिग्रनु']],['Crosstalk','क्रसटक',['One wire leaks into another','एक तारको सङ्केत अर्कोमा चुहिनु']],['Jitter','जिटर',['Packets come at uneven times','प्याकेट असमान समयमा आउनु']]],'satellite-antenna'),
 ()=>{const s=R(2,10),m=R(2,10);return n([`A ${s*m} Mb file goes at ${s} Mb each second. How many seconds?`,`${s*m} Mb फाइल सेकेन्डमा ${s} Mb का दरले जान्छ। कति सेकेन्ड?`],m,[s,s*m],[`${s*m} ÷ ${s} = ${m}`],'stopwatch')},
 ()=>{const k=R(1,12);return n([`A speed of ${k*8} Mbps moves how many megabytes a second?`,`सेकेन्डमा ${k*8} मेगाबिटको गतिले कति मेगाबाइट सार्छ?`],k,[k*8,k*64],[`${k*8} ÷ 8 = ${k}`],'stopwatch')}],f:`
Which one is made strong again by a repeater? ~ रिपिटरले के बलियो बनाउँछ? || A weak signal ~ कमजोर सङ्केत | A weak table ~ कमजोर टेबुल | A battery ~ ब्याट्री`}),
wk('Networks and cables ~ नेटवर्क र माध्यम','PAN < LAN < MAN < WAN. ~ PAN < LAN < MAN < WAN।','globe-with-meridians',{m:[
 pairs([['Your phone and earbuds','फोन र इयरबड',['⟦PAN⟧','⟦PAN⟧']],['One school building','एउटा विद्यालय भवन',['⟦LAN⟧','⟦LAN⟧']],['Offices across one city','एउटै सहरभरिका कार्यालय',['⟦MAN⟧','⟦MAN⟧']],['Countries joined together','धेरै देश जोडिएको',['⟦WAN⟧','⟦WAN⟧']]],e=>`${e}: which network?`,k=>`${k}: कुन नेटवर्क?`,'globe-with-meridians'),
 pairs([['Optical fibre','अप्टिकल फाइबर',['Light','प्रकाश']],['Twisted pair','ट्विस्टेड पेयर',['Electric signal in copper','तामामा विद्युत् सङ्केत']],['Satellite','भूउपग्रह',['Microwaves in space','अन्तरिक्षमा माइक्रोवेभ']],['TV remote','टिभी रिमोट',['Infrared','इन्फ्रारेड']]],e=>`What carries the message in: ${e.replace(/^[OTS](?!V)/,x=>x.toLowerCase())}?`,k=>`${k} मा सन्देश के ले बोक्छ?`,'electric-plug'),
 full([['LAN','Local Area Network','Long Area Network','Light And Network'],['WAN','Wide Area Network','Wire And Network','Web Area Name'],['MAN','Metropolitan Area Network','Main Access Net','Mobile Area Name'],['UTP','Unshielded Twisted Pair','User Transfer Port','United Test Program'],['NIC','Network Interface Card','New Internet Cable','National Input Code']])],s:`
Which one is a guided medium? ~ तारयुक्त माध्यम कुन हो? | Optical fibre ~ अप्टिकल फाइबर, Coaxial cable ~ कोएक्सियल तार, Twisted pair ~ ट्विस्टेड पेयर | The signal stays inside a cable. ~ सङ्केत तारभित्रै रहन्छ।
Which one is an unguided medium? ~ ताररहित माध्यम कुन हो? | Bluetooth ~ ब्लुटुथ, Satellite ~ भूउपग्रह, Radio waves ~ रेडियो तरङ्ग | The signal goes through the air. ~ सङ्केत हावाबाट जान्छ।
Which one is peer-to-peer? ~ पियर टु पियर कुन हो? | Two laptops sharing files ~ फाइल बाँड्ने दुई ल्यापटप, All computers equal ~ सबै कम्प्युटर बराबर | There is no main server. ~ मुख्य सर्भर हुँदैन।
Which one is client-server? ~ क्लाइन्ट सर्भर कुन हो? | A bank website ~ बैङ्कको वेबसाइट, An online game server ~ अनलाइन खेलको सर्भर | One strong computer serves the rest. ~ एउटा बलियो कम्प्युटरले अरूलाई सेवा दिन्छ।`,f:`
Which cable is fastest over long ways? ~ लामो दूरीमा सबैभन्दा छिटो तार कुन हो? || Optical fibre ~ अप्टिकल फाइबर | Twisted pair ~ ट्विस्टेड पेयर | Rope ~ डोरी`}),
wk('Shapes of networks and devices ~ टोपोलोजी र उपकरण','Star: all meet at one switch. ~ स्टार: सबै एउटै स्विचमा जोडिन्छन्।','star',{m:[
 what([['Star','स्टार',['All join one middle switch','सबै बिचको स्विचमा जोडिने']],['Bus','बस',['All share one long cable','सबै एउटै लामो तारमा']],['Ring','रिङ',['Each joins the next in a circle','घेरामा एकपछि अर्को']],['Mesh','मेस',['Each joins every other one','हरेक अर्को सबैसँग जोडिने']],['Tree','ट्री',['Stars joined in branches','हाँगा हाँगामा स्टार']]],'star'),
 ()=>{const k=R(3,9);return n([`A full mesh of ${k} computers needs how many cables?`,`${k} कम्प्युटरको पूर्ण मेसमा कति तार चाहिन्छ?`],k*(k-1)/2,[k,k*(k-1)],[`${k} × ${k-1} ÷ 2 = ${k*(k-1)/2}`],'link')},
 ()=>{const k=R(4,30);return n([`${k} computers join one switch in a star. How many cables?`,`${k} कम्प्युटर स्टारमा एउटा स्विचमा जोडिए। कति तार?`],k,[k-1,k*2],[['One cable for each computer.','हरेक कम्प्युटरलाई एउटा तार।']],'link')},
 what([['Router','राउटर',['Joins different networks','फरक नेटवर्क जोड्ने']],['Switch','स्विच',['Sends data only to the right computer','सही कम्प्युटरमा मात्र पठाउने']],['Hub','हब',['Sends data to every computer','सबै कम्प्युटरमा पठाउने']],['Modem','मोडेम',['Turns digital to analog and back','डिजिटल र एनालग फेर्ने']],['Gateway','गेटवे',['Joins networks with other rules','फरक नियमका नेटवर्क जोड्ने']]],'antenna-bars')],f:`
In a star, one cable breaks. What happens? ~ स्टारमा एउटा तार काटियो। के हुन्छ? |broken-chain| Only that computer is cut off ~ त्यही कम्प्युटर मात्र छुट्छ | All stop ~ सबै रोकिन्छन् | Nothing works again ~ कहिल्यै चल्दैन
In a star, the switch breaks. What happens? ~ स्टारमा स्विच बिग्रियो। के हुन्छ? || All are cut off ~ सबै छुट्छन् | One is cut off ~ एउटा छुट्छ | It gets faster ~ झन् छिटो हुन्छ
Which plug fits a LAN cable? ~ LAN तारको प्लग कुन हो? |electric-plug| ⟦RJ45⟧ | ⟦HDMI⟧ | ⟦USB-C⟧`}),
back('Practice stop 1 ~ दोहोर्‍याऔँ १',1,10,'star'),
/* ---- second term ---- */
wk('Seven layers and IP ~ सात तह र IP','Please Do Not Throw Sausage Pizza Away. ~ तल देखि: PHYSICAL, DATA LINK, NETWORK, TRANSPORT, SESSION, PRESENTATION, APPLICATION।','bookmark-tabs',{m:[
 ()=>{const L=['Physical','Data Link','Network','Transport','Session','Presentation','Application'],i=R(0,6);return c([`Which OSI layer is number ${i+1}, counting from the bottom?`,`तलबाट गन्दा OSI को ${i+1} नम्बर तह कुन हो?`],K(L[i]),shuf(L.filter((_,j)=>j!==i)).map(K),[`⟦${L.join(', ')}⟧`],'bookmark-tabs')},
 pairs([['Finds the way with IP','IP ले बाटो खोज्ने',['⟦Network⟧','⟦Network⟧']],['Bits on the wire','तारमा बिट पठाउने',['⟦Physical⟧','⟦Physical⟧']],['Web and mail for the user','वेब र मेल देखाउने',['⟦Application⟧','⟦Application⟧']],['Locks and squeezes data','डाटा लक र खुम्च्याउने',['⟦Presentation⟧','⟦Presentation⟧']],['Makes sure all parts arrive','सबै भाग पुगेको हेर्ने',['⟦Transport⟧','⟦Transport⟧']]],e=>`${e}: which layer?`,k=>`${k} तह कुन हो?`,'bookmark-tabs'),
 ()=>{const [a,cl]=pick([[R(1,126),'A'],[R(128,191),'B'],[R(192,223),'C']]);return c([`⟦${a}.${R(0,255)}.${R(0,255)}.${R(1,254)}⟧ is which class?`,`⟦${a}.${R(0,255)}.${R(0,255)}.${R(1,254)}⟧ कुन वर्गको हो?`],K(cl),['A','B','C'].filter(x=>x!==cl).map(K),['⟦A: 1–126, B: 128–191, C: 192–223⟧'],'globe-with-meridians')},
 ()=>{const ok=R(0,1),p=()=>R(1,254),g=[p(),p(),p(),p()].join('.');const bad=[[p(),p(),R(256,400),p()].join('.'),[p(),p(),p()].join('.')];return c(['Which one is a proper IPv4 address?','सही IPv4 ठेगाना कुन हो?'].map(x=>x.replace('v4','V4').replace('IPV4','IP')),K(g),bad.map(K),[['Four numbers, each from 0 to 255.','चार सङ्ख्या, हरेक 0 देखि 255 सम्म।']],'globe-with-meridians')}],f:`
How many bits has an IPv4 address? ~ IP संस्करण 4 को ठेगानामा कति बिट हुन्छ? || ⟦32⟧ | ⟦64⟧ | ⟦128⟧
How many bits has an IPv6 address? ~ IP संस्करण 6 को ठेगानामा कति बिट हुन्छ? || ⟦128⟧ | ⟦32⟧ | ⟦16⟧
The address burnt into a network card is the... ~ नेटवर्क कार्डमा कुँदिएको ठेगाना कुन हो? || ⟦MAC address⟧ | ⟦Email address⟧ | ⟦Home address⟧
A normal mask for class C is... ~ वर्ग C को साधारण सबनेट मास्क कुन हो? || ⟦255.255.255.0⟧ | ⟦255.0.0.0⟧ | ⟦0.0.0.255⟧
Which one turns a web name into an IP number? ~ वेब नामलाई IP मा फेर्ने कुन हो? || ⟦DNS⟧ | ⟦USB⟧ | ⟦RAM⟧
An intranet is a private web for... ~ इन्ट्रानेट कसका लागि हो? |office-building| People inside one office ~ एउटै कार्यालयका मान्छे | The whole world ~ सारा संसार | Only fish ~ माछा मात्र`}),
wk('Hello JavaScript ~ JS को सुरुआत','Client side runs in the browser. Server side runs far away. ~ क्लाइन्ट ब्राउजरमा, सर्भर टाढा चल्छ।','laptop',{s:`
Which one runs on the client side? ~ क्लाइन्टतर्फ चल्ने कुन हो? | ⟦HTML⟧, ⟦CSS⟧, ⟦jQuery⟧ | The browser runs it. ~ ब्राउजरले चलाउँछ।
Which one runs on the server side? ~ सर्भरतर्फ चल्ने कुन हो? | ⟦PHP⟧, ⟦MySQL⟧, ⟦ASP.NET⟧ | The server runs it. ~ सर्भरले चलाउँछ।`,m:[
 ()=>{const a=R(2,9),b=R(2,9);return run(`let a = ${a};\nlet b = ${b};\nalert(a * b);`,a*b,[a+b,`${a}${b}`])},
 ()=>{const a=R(1,9),b=R(1,9);return run(`alert("${a}" + ${b});`,`${a}${b}`,[a+b===+`${a}${b}`?a*b:a+b,a*b+100],[['Text + number joins them.','पाठ + सङ्ख्या जोडिएर बस्छ।']])},
 ()=>{const a=R(10,40),b=R(3,9);return run(`let x = ${a};\nalert(x % ${b});`,a%b,[Math.floor(a/b)+10,b+1],[['% gives what is left over.','% ले बाँकी दिन्छ।']])},
 ()=>{const a=R(1,9);return run(`let x = ${a};\nx += ${a+1};\nx++;\nalert(x);`,2*a+2,[2*a+1,a+1])},
 pairs([['⟦"Nepal"⟧','⟦"Nepal"⟧',['⟦string⟧','⟦string⟧']],['⟦42⟧','⟦42⟧',['⟦number⟧','⟦number⟧']],['⟦true⟧','⟦true⟧',['⟦boolean⟧','⟦boolean⟧']]],e=>`What type is ${e}?`,k=>`${k} कुन प्रकारको डाटा हो?`,'input-symbols')],f:`
Which tag holds JavaScript? ~ JavaScript राख्ने ट्याग कुन हो?`.replace(/~ JavaScript/,'~ ⟦JavaScript⟧')+` || ⟦<script>⟧ | ⟦<js>⟧ | ⟦<code>⟧
Which one writes a comment for one line? ~ एक हरफको टिप्पणी कुन हो? || ⟦// note⟧ | ⟦## note⟧ | ⟦<< note⟧
Which name is allowed for a variable? ~ चरका लागि मिल्ने नाम कुन हो? || ⟦total1⟧ | ⟦1total⟧ | ⟦my total⟧
Which one never changes once it is set? ~ एक पटक राखेपछि नफेरिने कुन हो? |locked| ⟦const⟧ | ⟦let⟧ | ⟦var⟧`}),
wk('JavaScript: choices and loops ~ JS: छनोट र लुप','if chooses. for repeats. ~ ⟦if⟧ ले छान्छ। ⟦for⟧ ले दोहोर्‍याउँछ।','counterclockwise-arrows-button',{m:[
 ()=>{const m=R(20,60);return run(`let m = ${m};\nif (m >= 35) alert("Pass");\nelse alert("Again");`,m>=35?'Pass':'Again',[m>=35?'Again':'Pass',m])},
 ()=>{const k=R(3,7);return run(`let s = 0;\nfor (let i = 1; i <= ${k}; i++)\n  s += i;\nalert(s);`,k*(k+1)/2,[k,k*(k-1)/2],[`1 + … + ${k} = ${k*(k+1)/2}`])},
 ()=>{const k=R(3,9);return c([`How many times does it say Hi?\n⟦for (let i = 0; i < ${k}; i++)\n  alert("Hi");⟧`,`Hi कति पटक देखिन्छ?\n⟦for (let i = 0; i < ${k}; i++)\n  alert("Hi");⟧`.replace('Hi कति','⟦Hi⟧ कति')],K(k),[K(k-1),K(k+1)],[`i = 0 … ${k-1}`],'laptop')},
 ()=>{const a=R(1,9),b=R(1,9);return run(`let a = ${a}, b = ${b};\nalert(a > b ? a : b);`,Math.max(a,b),[a===b?a+4:Math.min(a,b),a+b])},
 ()=>{const k=R(2,6);return run(`let n = ${k}, f = 1;\nwhile (n > 0) {\n  f *= n;\n  n--;\n}\nalert(f);`,[2,6,24,120,720][k-2],[k,0,k*k+1])},
 cp([['a === b','a === b',['Same value and same type','मान र प्रकार दुवै उस्तै']],['a == b','a == b',['Same value','मान उस्तै']],['a != b','a != b',['Not the same','फरक']],['a && b','a && b',['Both are true','दुवै सत्य']]],e=>`What does ${e} mean?`,k=>`${k} को अर्थ के हो?`,'input-symbols')],f:`
Which loop always runs at least once? ~ कम्तीमा एक पटक चल्ने लुप कुन हो? || ⟦do…while⟧ | ⟦while⟧ | ⟦for⟧
Which word leaves a loop at once? ~ लुपबाट तुरुन्त निस्कने शब्द कुन हो? || ⟦break⟧ | ⟦continue⟧ | ⟦return to top⟧
Which one is best for many fixed choices? ~ धेरै निश्चित विकल्पका लागि राम्रो कुन हो? || ⟦switch⟧ | ⟦while⟧ | ⟦alert⟧`}),
wk('JavaScript on the page ~ पानामा JS','Functions, arrays, dates and clicks bring a page to life. ~ फङ्सन, एरे, मिति र क्लिकले पाना जीवन्त बनाउँछ।','computer-mouse',{m:[
 ()=>{const L=shuf([2,3,4,5,6,7,8,9]).slice(0,4),i=R(0,3);return run(`let a = [${L.join(', ')}];\nalert(a[${i}]);`,L[i],[L[(i+3)%4],L[(i+1)%4]],[['Counting starts at 0.','गन्ती 0 बाट सुरु हुन्छ।']])},
 ()=>{const L=shuf([2,3,4,5,6,7,8,9]).slice(0,R(3,6));return run(`let a = [${L.join(', ')}];\nalert(a.length);`,L.length,[L.length-1,L[0]+7])},
 ()=>{const a=R(2,9);return run(`function f(x) {\n  return x * x;\n}\nalert(f(${a}));`,a*a,[a*2===a*a?a+7:a*2,a])},
 ()=>{const w=pick(['Nepal','Ilam','Pokhara','Jumla','Everest']);return run(`alert("${w}".length);`,w.length,[w.length-1,w.length+1])},
 ()=>{const w=pick(['Nepal','Ilam','Pokhara','Jumla','Mustang']);return run(`alert("${w}".charAt(1));`,w[1],[w[0],w[2]],[['Counting starts at 0.','गन्ती 0 बाट सुरु हुन्छ।']])},
 pairs([['Someone clicks it','क्लिक गर्दा',['⟦onclick⟧','⟦onclick⟧']],['The page has loaded','पाना खुलिसक्दा',['⟦onload⟧','⟦onload⟧']],['The mouse moves over it','माउस माथि आउँदा',['⟦onmouseover⟧','⟦onmouseover⟧']],['The form is sent','फारम पठाउँदा',['⟦onsubmit⟧','⟦onsubmit⟧']],['A key is pressed','की थिच्दा',['⟦onkeydown⟧','⟦onkeydown⟧']]],e=>`${e}: which event?`,k=>`${k} हुने घटना कुन हो?`,'computer-mouse')],f:`
Which one finds a part of the page by its id? ~ ID ले पानाको भाग खोज्ने कुन हो? || ⟦getElementById("x")⟧ | ⟦findMe("x")⟧ | ⟦openPage("x")⟧
Which one gives today’s date? ~ आजको मिति दिने कुन हो? |calendar| ⟦new Date()⟧ | ⟦today.now⟧ | ⟦Date.make⟧
Which one gives a random number from 0 to 1? ~ 0 देखि 1 सम्मको अनियमित सङ्ख्या दिने कुन हो? |game-die| ⟦Math.random()⟧ | ⟦Math.luck()⟧ | ⟦Dice.roll()⟧
Which one changes the text on the page? ~ पानाको पाठ फेर्ने कुन हो? || ⟦innerHTML⟧ | ⟦outerSpace⟧ | ⟦textPaint⟧`}),
wk('Forms and jQuery ~ फारम र JQUERY','Check a form before it is sent. ~ फारम पठाउनुअघि जाँच गरौँ।','clipboard',{m:[
 ()=>{const [v,a]=pick([['""','Write a name'],['"Asha"','OK'],['"Ram"','OK']]);return run(`let n = ${v};\nif (n == "") alert("Write a name");\nelse alert("OK");`,a,[a==='OK'?'Write a name':'OK','Error 404'])},
 ()=>{const k=R(4,12),w='abcdefghijklmnop'.slice(0,k);return run(`let p = "${w}";\nif (p.length < 8) alert("Too short");\nelse alert("OK");`,k<8?'Too short':'OK',[k<8?'OK':'Too short',k])},
 ()=>{const a=R(10,60),k=R(1,9);return run(`alert(parseInt("${a}kg") + ${k});`,a+k,[`${a}kg${k}`,`${a}${k}`],[['parseInt takes the number at the start.','⟦parseInt⟧ ले सुरुको सङ्ख्या लिन्छ।']])},
 cp([['$("p")','$("p")',['Every ⟦<p>⟧','सबै ⟦<p>⟧']],['$("#box")','$("#box")',['The part with id box','ID ⟦box⟧ भएको भाग']],['$(".red")','$(".red")',['Parts with class red','वर्ग ⟦red⟧ भएका भाग']]],e=>`What does ${e} pick?`,k=>`${k} ले के छान्छ?`,'magnifying-glass-tilted-left'),
 cp([['.hide()','.hide()',['Makes it vanish','लुकाउँछ']],['.show()','.show()',['Brings it back','देखाउँछ']],['.fadeOut()','.fadeOut()',['Makes it go slowly','बिस्तारै हराउँछ']],['.addClass()','.addClass()',['Gives it a new style name','नयाँ शैली नाम थप्छ']]],e=>`jQuery ${e}: what does it do?`,k=>`${k} ले के गर्छ?`,'magic-wand')],s:`
Which check belongs on an e-mail box? ~ इमेल कोठामा मिल्ने जाँच कुन हो? | It has an @ ~ @ छ कि छैन, It has a dot ~ थोप्लो छ कि छैन | Every e-mail address has it. ~ हरेक इमेल ठेगानामा यो हुन्छ।
Which check belongs on an age box? ~ उमेर कोठामा मिल्ने जाँच कुन हो? | It is a number ~ सङ्ख्या हो कि होइन, It is above 0 ~ 0 भन्दा ठुलो छ कि छैन | An age is a number above zero. ~ उमेर शून्यभन्दा ठुलो सङ्ख्या हो।`,f:`
Which input hides the letters you type? ~ टाइप गरेका अक्षर लुकाउने इनपुट कुन हो? |locked| ⟦type="password"⟧ | ⟦type="text"⟧ | ⟦type="radio"⟧
Which input lets you pick only one? ~ एउटा मात्र छान्न दिने इनपुट कुन हो? |radio-button| ⟦type="radio"⟧ | ⟦type="checkbox"⟧ | ⟦type="text"⟧
jQuery is a library for... ~ ⟦jQuery⟧ केको लाइब्रेरी हो? |books| ⟦JavaScript⟧ | ⟦Python⟧ | ⟦C⟧`}),
wk('Hello PHP ~ PHP को सुरुआत','PHP runs on the server. Its variables start with $. ~ PHP सर्भरमा चल्छ। चर $ बाट सुरु हुन्छ।','elephant',{m:[
 ()=>{const a=R(2,20),b=R(2,20);return run(`<?php\n$a = ${a};\n$b = ${b};\necho $a + $b;\n?>`,a+b,[`${a}${b}`,Math.abs(a-b)])},
 ()=>{const w=pick(NAMES);return run(`<?php\n$n = "${w}";\necho "Hi " . $n;\n?>`,`Hi ${w}`,['Hi $n','Hi .'],[['A dot joins text.','थोप्लोले पाठ जोड्छ।']])},
 ()=>{const k=R(3,6);return run(`<?php\nfor ($i = 1; $i <= ${k}; $i++)\n  echo $i;\n?>`,Array.from({length:k},(_,i)=>i+1).join(''),[k,Array.from({length:k-1},(_,i)=>i+1).join('')])},
 ()=>{const L=shuf(['momo','tea','rice','dal']),i=R(0,2);return run(`<?php\n$f = array("${L.slice(0,3).join('", "')}");\necho $f[${i}];\n?>`,L[i],[L[(i+1)%3],L[(i+2)%3]],[['Counting starts at 0.','गन्ती 0 बाट सुरु हुन्छ।']])},
 ()=>{const a=R(2,9);return run(`<?php\nfunction twice($x) {\n  return $x * 2;\n}\necho twice(${a});\n?>`,a*2,[a,a*2+2])},
 cp([['$_GET','$_GET',['Shown in the web address','वेब ठेगानामा देखिने']],['$_POST','$_POST',['Sent out of sight','नदेखिने गरी पठाइने']],['$_SESSION','$_SESSION',['Kept while you are logged in','लगइन रहुन्जेल रहने']]],e=>`Data in ${e} is...`,k=>`${k} को डाटा कस्तो हुन्छ?`,'envelope-with-arrow')],f:`
Which ending has a PHP file? ~ PHP फाइलको अन्त्यमा के हुन्छ? || ⟦.php⟧ | ⟦.exe⟧ | ⟦.mp3⟧
Which way should a password be sent? ~ पासवर्ड कुन तरिकाले पठाउने? |locked| ⟦POST⟧ | ⟦GET⟧ | ⟦ECHO⟧
Which one is a proper PHP variable? ~ PHP को सही चर कुन हो? || ⟦$name⟧ | ⟦name$⟧ | ⟦#name⟧`}),
wk('PHP and MySQL ~ PHP र MYSQL','Connect, ask, fetch, close. ~ जोड्ने, सोध्ने, ल्याउने, बन्द गर्ने।','electric-plug',{m:[
 first([['Connect to the server','सर्भरसँग जोड्ने'],['Write the SQL','SQL लेख्ने'],['Run the query','क्वेरी चलाउने'],['Fetch the rows','पङ्क्ति ल्याउने'],['Close the connection','जडान बन्द गर्ने']],'PHP and MySQL: which step comes first?','PHP र ⟦MySQL⟧: पहिले कुन चरण?','electric-plug'),
 cp([['mysqli_connect','mysqli_connect',['Joins PHP to the database','PHP लाई डाटाबेससँग जोड्छ']],['mysqli_query','mysqli_query',['Runs an SQL line','SQL चलाउँछ']],['mysqli_fetch_assoc','mysqli_fetch_assoc',['Brings one row','एउटा पङ्क्ति ल्याउँछ']],['mysqli_num_rows','mysqli_num_rows',['Counts the rows','पङ्क्ति गन्छ']],['mysqli_close','mysqli_close',['Ends the connection','जडान टुङ्ग्याउँछ']]],e=>`What does ${e} do?`,k=>`${k} ले के गर्छ?`,'electric-plug'),
 ()=>{const T=tab(),k=R(1,3);return run(`ID NAME MARKS\n${T.map(r=>r.join(' ')).join('\n')}\n\nSELECT NAME WHERE ID = ${k}`,T[k-1][1],[T[k%3][1],T[(k+1)%3][1]])}],s:`
What makes a web database safer? ~ वेब डाटाबेस सुरक्षित बनाउने कुन हो? | Prepared statements ~ तयारी स्टेटमेन्ट, Checking the input ~ इनपुट जाँच्नु, Hashed passwords ~ ह्यास पासवर्ड | It stops bad SQL and stolen passwords. ~ यसले खराब SQL र पासवर्ड चोरी रोक्छ।
What makes it less safe? ~ असुरक्षित बनाउने कुन हो? | Passwords kept as plain text ~ पासवर्ड जस्ताको तस्तै राख्नु, Trusting every input ~ सबै इनपुट पत्याउनु | A thief could use it. ~ चोरले फाइदा उठाउन सक्छ।`,f:`
Slipping SQL into a form box is called... ~ फारमको कोठामा SQL घुसाउनुलाई के भनिन्छ? |warning| SQL injection ~ SQL इन्जेक्सन | SQL vaccine ~ SQL खोप | SQL music ~ SQL सङ्गीत
The four parts to connect are server, user, password and... ~ जोड्न सर्भर, प्रयोगकर्ता, पासवर्ड र के चाहिन्छ? || Database name ~ डाटाबेसको नाम | Phone number ~ फोन नम्बर | Shoe size ~ जुत्ताको नाप
On your own computer the server name is often... ~ आफ्नै कम्प्युटरमा सर्भरको नाम प्रायः के हुन्छ? |desktop-computer| ⟦localhost⟧ | ⟦faraway⟧ | ⟦google⟧
Which HTML tag shows rows from the database neatly? ~ डाटाबेसका पङ्क्ति मिलाएर देखाउने ट्याग कुन हो? || ⟦<table>⟧ | ⟦<br>⟧ | ⟦<img>⟧
XAMPP gives you Apache, PHP and... ~ ⟦XAMPP⟧ ले ⟦Apache⟧, PHP र के दिन्छ? || ⟦MySQL⟧ | ⟦Photoshop⟧ | ⟦Word⟧`}),
wk('C: functions ~ C: फङ्सन','A function does one job. You call it by name. ~ फङ्सनले एउटा काम गर्छ। नामले बोलाइन्छ।','gear',{m:[
 ()=>{const a=R(2,12),b=R(2,12);return run(`int add(int a, int b) {\n  return a + b;\n}\nprintf("%d", add(${a}, ${b}));`,a+b,[a*b===a+b?a+b+5:a*b,a])},
 ()=>{const a=R(2,9);return run(`int cube(int x) {\n  return x*x*x;\n}\nprintf("%d", cube(${a}));`,a**3,[a*3,a*a])},
 ()=>{const a=R(2,9);return run(`void f(int x) { x = 99; }\nint a = ${a};\nf(a);\nprintf("%d", a);`,a,[99,a+99],[['Call by value: f changes only its own copy.','⟦f⟧ ले आफ्नो प्रति मात्र फेर्छ।']])},
 ()=>{const k=R(2,5);return run(`void f() {\n  static int n = 0;\n  n++;\n  printf("%d", n);\n}\n// f() is called ${k} times`,Array.from({length:k},(_,i)=>i+1).join(''),['1'.repeat(k),k],[['static keeps its value between calls.','⟦static⟧ ले मान सम्झिराख्छ।']])},
 what([['⟦auto⟧','⟦auto⟧',['Normal, inside one block','सामान्य, ब्लकभित्र']],['⟦static⟧','⟦static⟧',['Remembers its value','मान सम्झिराख्ने']],['⟦register⟧','⟦register⟧',['Asks for a fast place in the CPU','CPU को छिटो ठाउँ माग्ने']],['⟦extern⟧','⟦extern⟧',['Made in another place or file','अर्को ठाउँ वा फाइलमा बनेको']]],'file-folder')],s:`
Which one is a library function? ~ लाइब्रेरी फङ्सन कुन हो? | ⟦printf()⟧, ⟦scanf()⟧, ⟦sqrt()⟧, ⟦strlen()⟧ | It comes with C. ~ यो C सँगै आउँछ।
Which one is a user-defined function? ~ प्रयोगकर्ताले बनाएको फङ्सन कुन हो? | ⟦addMyMarks()⟧, ⟦showMenu()⟧ | You write it yourself. ~ यो आफैँ लेखिन्छ।`,f:`
A function that returns nothing has the type... ~ केही नफर्काउने फङ्सनको प्रकार कुन हो? || ⟦void⟧ | ⟦int⟧ | ⟦float⟧
Every C program starts at... ~ हरेक C प्रोग्राम कहाँबाट सुरु हुन्छ? || ⟦main()⟧ | ⟦start()⟧ | ⟦begin()⟧
A line that tells C about a function early is its... ~ फङ्सनबारे पहिल्यै जानकारी दिने हरफ के हो? || Prototype ~ प्रोटोटाइप | Password ~ पासवर्ड | Picture ~ तस्बिर`}),
wk('C: recursion ~ C: रिकर्सन','A function that calls itself needs a stop. ~ आफैँलाई बोलाउने फङ्सनलाई रोकिने सर्त चाहिन्छ।','spiral-shell',{m:[
 ()=>{const k=R(3,6),f=[6,24,120,720][k-3];return run(`int f(int n) {\n  if (n <= 1) return 1;\n  return n * f(n-1);\n}\nprintf("%d", f(${k}));`,f,[k*(k+1)/2===f?f+4:k*(k+1)/2,k*k],[Array.from({length:k},(_,i)=>k-i).join(' × ')+` = ${f}`])},
 ()=>{const k=R(3,9);return run(`int s(int n) {\n  if (n == 0) return 0;\n  return n + s(n-1);\n}\nprintf("%d", s(${k}));`,k*(k+1)/2,[k*(k-1)/2,k*k])},
 ()=>{const k=R(4,8),F=[0,1,1,2,3,5,8,13,21];return run(`int fib(int n) {\n  if (n < 2) return n;\n  return fib(n-1)+fib(n-2);\n}\nprintf("%d", fib(${k}));`,F[k],[F[k-1],F[k]+F[k-1]],['0, 1, 1, 2, 3, 5, 8, 13, 21'])},
 ()=>{const a=R(2,5),b=R(2,4);return run(`int p(int a, int b) {\n  if (b == 0) return 1;\n  return a * p(a, b-1);\n}\nprintf("%d", p(${a}, ${b}));`,a**b,[a*b===a**b?a+b+3:a*b,a**(b-1)])},
 ()=>{const k=R(3,6);return run(`void d(int n) {\n  if (n == 0) return;\n  printf("%d", n);\n  d(n-1);\n}\nd(${k});`,Array.from({length:k},(_,i)=>k-i).join(''),[Array.from({length:k},(_,i)=>i+1).join(''),k])}],s:`
What does every good recursion have? ~ राम्रो रिकर्सनमा के हुन्छ? | A stop rule ~ रोकिने सर्त, A smaller problem each time ~ हरेक पटक सानो समस्या | So it ends at last. ~ त्यसैले यो अन्त्यमा रोकिन्छ।
What is a sign of a normal loop? ~ साधारण लुपको चिनो कुन हो? | ⟦for⟧, ⟦while⟧ | It repeats with no call to itself. ~ आफैँलाई नबोलाई दोहोरिन्छ।`,f:`
A recursion with no stop rule ends with... ~ रोकिने सर्त नभएको रिकर्सनको अन्त्य के हुन्छ? |collision| Stack overflow ~ स्ट्याक ओभरफ्लो | A prize ~ पुरस्कार | A new file ~ नयाँ फाइल
Two mirrors facing each other are like... ~ आमनेसामने राखेका दुई ऐना केजस्ता हुन्? |mirror| Recursion ~ रिकर्सन | A table ~ तालिका | A printer ~ प्रिन्टर
⟦f(3)⟧ calls ⟦f(2)⟧, which calls ⟦f(1)⟧. Which ends first? ~ ⟦f(3)⟧ ले ⟦f(2)⟧, त्यसले ⟦f(1)⟧ बोलाउँछ। पहिले कुन सकिन्छ? || ⟦f(1)⟧ | ⟦f(2)⟧ | ⟦f(3)⟧`}),
wk('C: structures and unions ~ C: स्ट्रक्चर र युनियन','A structure keeps different types together. ~ स्ट्रक्चरले फरक प्रकारका डाटा सँगै राख्छ।','package',{m:[
 ()=>{const i=R(1,3),f=R(1,3),ch=R(1,20),a=4*i+4*f+ch;return n([`Count int 4, float 4, char 1. ⟦struct⟧ has ${i} int, ${f} float, ⟦char[${ch}]⟧. How many bytes in all?`,`INT 4, FLOAT 4, CHAR 1 मान। ⟦struct⟧ मा ${i} INT, ${f} FLOAT, ⟦char[${ch}]⟧ छ। जम्मा कति बाइट?`],a,[Math.max(4,ch),i+f+ch],[`4×${i} + 4×${f} + ${ch} = ${a}`],'package')},
 ()=>{const ch=pick([8,12,16,20,24]);return n([`A ⟦union⟧ has an int (4), a double (8) and ⟦char[${ch}]⟧. How many bytes?`,`⟦union⟧ मा INT (4), DOUBLE (8) र ⟦char[${ch}]⟧ छ। कति बाइट?`],ch,[ch+12,4],[['A union is as big as its biggest part.','युनियन आफ्नो सबैभन्दा ठुलो भागजत्रै हुन्छ।']],'package')},
 ()=>{const m=R(40,99),w=pick(NAMES);return run(`struct P { char n[20]; int m; };\nstruct P a = {"${w}", ${m}};\nprintf("%d", a.m);`,m,[w,20])},
 ()=>{const L=[R(10,40),R(41,70),R(71,99)],i=R(0,2);return run(`struct P { int m; };\nstruct P a[3] = {{${L[0]}},{${L[1]}},{${L[2]}}};\nprintf("%d", a[${i}].m);`,L[i],[L[(i+1)%3],L[(i+2)%3]])}],s:`
Which one is true of a structure? ~ स्ट्रक्चरबारे सत्य कुन हो? | Each part has its own space ~ हरेक भागको आफ्नै ठाउँ, All parts can be used together ~ सबै भाग सँगै चल्ने | Good for one pupil’s record. ~ विद्यार्थीको रेकर्डका लागि राम्रो।
Which one is true of a union? ~ युनियनबारे सत्य कुन हो? | All parts share one space ~ सबै भागको एउटै ठाउँ, Only one part at a time ~ एक पटकमा एउटै भाग | It saves memory. ~ यसले मेमोरी जोगाउँछ।`,f:`
Which sign reaches a part of a structure? ~ स्ट्रक्चरको भागमा पुग्ने चिह्न कुन हो? || ⟦.⟧ | ⟦#⟧ | ⟦@⟧
Which sign is used with a pointer to a structure? ~ स्ट्रक्चरको पोइन्टरसँग कुन चिह्न चल्छ? || ⟦->⟧ | ⟦<-⟧ | ⟦::⟧
An array holds the same type. A structure holds... ~ एरेमा एउटै प्रकार हुन्छ। स्ट्रक्चरमा के हुन्छ? || Different types ~ फरक फरक प्रकार | Only letters ~ अक्षर मात्र | Nothing ~ केही हुँदैन
What ends a ⟦struct⟧ definition? ~ ⟦struct⟧ को परिभाषा के ले टुङ्गिन्छ? || ⟦};⟧ | ⟦)⟧ | ⟦end⟧`}),
back('Practice stop 2 ~ दोहोर्‍याऔँ २',12,21,'star'),
/* ---- third term ---- */
wk('C: pointers ~ C: पोइन्टर','& gives the address. * gives what lives there. ~ & ले ठेगाना दिन्छ। * ले त्यहाँको मान दिन्छ।','backhand-index-pointing-right',{m:[
 ()=>{const a=R(2,99);return run(`int a = ${a};\nint *p = &a;\nprintf("%d", *p);`,a,[a*2,'&a'])},
 ()=>{const a=R(2,40),b=R(41,99);return run(`int a = ${a};\nint *p = &a;\n*p = ${b};\nprintf("%d", a);`,b,[a,a+b])},
 ()=>{const L=shuf([11,22,33,44,55]).slice(0,3),i=R(1,2);return run(`int a[3] = {${L.join(', ')}};\nint *p = a;\nprintf("%d", *(p+${i}));`,L[i],[L[0],L[0]+i])},
 ()=>{const a=R(1,9),b=R(10,19);return run(`void swap(int *x, int *y) {\n  int t = *x;\n  *x = *y;\n  *y = t;\n}\nint a = ${a}, b = ${b};\nswap(&a, &b);\nprintf("%d", a);`,b,[a,a+b])},
 ()=>{const ad=R(100,400)*10,k=R(1,4);return n([`An int takes 4 bytes. ⟦p⟧ holds ${ad}. What is ⟦p + ${k}⟧?`,`INT ले 4 बाइट लिन्छ। ⟦p⟧ मा ${ad} छ। ⟦p + ${k}⟧ कति?`],ad+4*k,[ad+k,ad],[`${ad} + 4 × ${k} = ${ad+4*k}`],'house')}],s:`
Which one gives an address? ~ ठेगाना दिने कुन हो? | ⟦&a⟧, ⟦p⟧ after ⟦p = &a⟧ ~ ⟦p = &a⟧ पछिको ⟦p⟧ | It says where a lives. ~ ⟦a⟧ कहाँ छ भन्ने बताउँछ।
Which one gives the value? ~ मान दिने कुन हो? | ⟦a⟧, ⟦*p⟧ after ⟦p = &a⟧ ~ ⟦p = &a⟧ पछिको ⟦*p⟧ | It says what is kept there. ~ त्यहाँ के छ भन्ने बताउँछ।`,f:`
A pointer is like a... ~ पोइन्टर केजस्तो हो? |house| House address on paper ~ कागजमा लेखेको घरको ठेगाना | House itself ~ घर आफैँ | Bag of rice ~ चामलको बोरा
A pointer that points nowhere holds... ~ कतै नदेखाउने पोइन्टरमा के हुन्छ? || ⟦NULL⟧ | ⟦FULL⟧ | ⟦ZERO.0⟧
Which one makes a pointer to a float? ~ FLOAT को पोइन्टर बनाउने कुन हो? || ⟦float *p;⟧ | ⟦float &p;⟧ | ⟦pointer p;⟧
Why does ⟦scanf⟧ need ⟦&⟧? ~ ⟦scanf⟧ मा ⟦&⟧ किन चाहिन्छ? || It must know where to put the number ~ सङ्ख्या कहाँ राख्ने थाहा हुनुपर्छ | To look nice ~ राम्रो देखिन | To print faster ~ छिटो छाप्न`}),
wk('C: files ~ C: फाइल','Open, use, close. ~ खोल्ने, चलाउने, बन्द गर्ने।','file-folder',{m:[
 what([['⟦"r"⟧','⟦"r"⟧',['Read a file that is there','भएको फाइल पढ्ने']],['⟦"w"⟧','⟦"w"⟧',['Write from new, old text goes','नयाँ लेख्ने, पुरानो मेटिने']],['⟦"a"⟧','⟦"a"⟧',['Add at the end','अन्त्यमा थप्ने']],['⟦"r+"⟧','⟦"r+"⟧',['Read and write a file that is there','भएको फाइल पढ्ने र लेख्ने']]],'file-folder'),
 cp([['fopen()','fopen()',['Opens a file','फाइल खोल्छ']],['fclose()','fclose()',['Closes a file','फाइल बन्द गर्छ']],['fprintf()','fprintf()',['Writes with a pattern','ढाँचा मिलाएर लेख्छ']],['fscanf()','fscanf()',['Reads with a pattern','ढाँचा मिलाएर पढ्छ']],['fgetc()','fgetc()',['Reads one letter','एक अक्षर पढ्छ']],['remove()','remove()',['Deletes a file','फाइल मेट्छ']],['rename()','rename()',['Gives a new name','नाम फेर्छ']]],e=>`What does ${e} do?`,k=>`${k} ले के गर्छ?`,'file-folder'),
 ()=>{const [a,b]=shuf(NAMES),m=pick(['w','a']);return c([`A file holds ⟦${a}⟧. It is opened with ⟦"${m}"⟧ and ⟦${b}⟧ is written. What does it hold now?`,`फाइलमा ⟦${a}⟧ छ। ⟦"${m}"⟧ ले खोलेर ⟦${b}⟧ लेखियो। अब के छ?`],K(m==='w'?b:a+b),[K(m==='w'?a+b:b),K(a)],[m==='w'?['w starts from new.','⟦w⟧ ले नयाँबाट सुरु गर्छ।']:['a adds at the end.','⟦a⟧ ले अन्त्यमा थप्छ।']],'file-folder')},
 first([['Make a FILE pointer','⟦FILE⟧ पोइन्टर बनाउने'],['Open the file','फाइल खोल्ने'],['Check it is not NULL','⟦NULL⟧ होइन भनी जाँच्ने'],['Read or write','पढ्ने वा लेख्ने'],['Close the file','फाइल बन्द गर्ने']],'Working with a file: which step comes first?','फाइल चलाउँदा पहिले कुन चरण?','file-folder')],f:`
What does ⟦fopen⟧ give back when it fails? ~ ⟦fopen⟧ असफल हुँदा के फर्काउँछ? |warning| ⟦NULL⟧ | ⟦OK⟧ | ⟦100⟧
⟦EOF⟧ stands for... ~ ⟦EOF⟧ को पूरा रूप के हो? || ⟦End Of File⟧ | ⟦Edit Old File⟧ | ⟦Easy Open Folder⟧
Why keep data in a file? ~ डाटा फाइलमा किन राख्ने? |floppy-disk| It stays after the program ends ~ प्रोग्राम सकिए पनि रहन्छ | It makes noise ~ आवाज आउँछ | It is a rule of maths ~ गणितको नियम हो
Which type is used for a file pointer? ~ फाइल पोइन्टरको प्रकार कुन हो? || ⟦FILE *fp;⟧ | ⟦int fp;⟧ | ⟦file[] fp;⟧`}),
wk('Thinking in objects ~ वस्तुमुखी सोच','A class is the plan. An object is the real thing. ~ क्लास नक्सा हो। अब्जेक्ट वास्तविक वस्तु हो।','building-construction',{m:[
 what([['Class','क्लास',['The plan','नक्सा']],['Object','अब्जेक्ट',['A real thing made from the plan','नक्साबाट बनेको वस्तु']],['Inheritance','इन्हेरिटेन्स',['A child class gets the parent’s features','बच्चा क्लासले गुण पाउनु']],['Polymorphism','पोलिमर्फिजम',['One name, many ways to act','एउटै नाम, धेरै काम']],['Encapsulation','इन्क्याप्सुलेसन',['Data and its functions in one box','डाटा र फङ्सन एउटै बट्टामा']],['Abstraction','एब्स्ट्र्याक्सन',['Show the buttons, hide the wires','बटन देखाउने, तार लुकाउने']]],'building-construction')],s:`
Which language is object-oriented? ~ वस्तुमुखी भाषा कुन हो? | ⟦Java⟧, ⟦C++⟧, ⟦Python⟧ | It has classes. ~ यसमा क्लास हुन्छ।
Which language is procedure-oriented? ~ प्रक्रियामुखी भाषा कुन हो? | ⟦C⟧, ⟦Pascal⟧, ⟦FORTRAN 77⟧ | It is built from functions. ~ यो फङ्सनले बन्छ।
If Dog is a class, which one is an object? ~ कुकुर क्लास हो भने अब्जेक्ट कुन हो? | My dog Kale ~ मेरो कुकुर काले, Your dog Seti ~ तिम्रो कुकुर सेती | It is one real dog. ~ यो एउटा वास्तविक कुकुर हो।
If Dog is a class, which one is a feature? ~ कुकुर क्लास हो भने गुण कुन हो? | Colour ~ रङ, Age ~ उमेर, Name ~ नाम | Each dog has its own value. ~ हरेक कुकुरको आफ्नै मान हुन्छ।`,f:`
Class: Vehicle. Which one can be its child class? ~ क्लास: सवारी। बच्चा क्लास कुन हुन सक्छ? |bus| Bus ~ बस | Banana ~ केरा | Cloud ~ बादल
A shape can draw itself as a circle or a square. This is... ~ आकारले आफूलाई गोलो वा वर्ग बनाउँछ। यो के हो? |artist-palette| Polymorphism ~ पोलिमर्फिजम | Printing ~ छपाइ | Copying ~ नक्कल
You press a TV button and do not see the wires. This is... ~ टिभीको बटन थिच्छौ, तार देख्दैनौ। यो के हो? |television| Abstraction ~ एब्स्ट्र्याक्सन | Distraction ~ ध्यान भङ्ग | Subtraction ~ घटाउ
Which one is a gain of OOP? ~ OOP को फाइदा कुन हो? || Code can be used again ~ कोड फेरि चलाउन मिल्छ | No thinking needed ~ सोच्नै पर्दैन | Free electricity ~ निःशुल्क विद्युत्
Which one is a cost of OOP? ~ OOP को बेफाइदा कुन हो? || Small programs get longer ~ साना प्रोग्राम लामा हुन्छन् | It cannot make games ~ खेल बनाउन सक्दैन | It breaks screens ~ स्क्रिन फुटाउँछ
A function inside a class is called a... ~ क्लासभित्रको फङ्सनलाई के भनिन्छ? || Method ~ मेथड | Metal ~ धातु | Museum ~ सङ्ग्रहालय
Private data of a class can be used... ~ क्लासको ⟦private⟧ डाटा कहाँ चलाउन मिल्छ? |locked| Only inside the class ~ क्लासभित्र मात्र | By anyone ~ जोसुकैले | Only at night ~ राति मात्र`}),
wk('How software is made ~ सफ्टवेयर कसरी बन्छ','Study, plan, design, code, test, use, look after. ~ अध्ययन, योजना, डिजाइन, कोड, परीक्षण, प्रयोग, मर्मत।','construction-worker',{m:[
 nxt([['Study the need','आवश्यकता अध्ययन'],['Analysis','विश्लेषण'],['Design','डिजाइन'],['Coding','कोडिङ'],['Testing','परीक्षण'],['Putting it to use','लागु गर्ने'],['Maintenance','मर्मत']],e=>`In the SDLC, what comes right after: ${e.toLowerCase()}?`,k=>`SDLC मा ${k} पछि के आउँछ?`,'construction-worker'),
 what([['System analyst','सिस्टम एनालिस्ट',['Finds out what users need','प्रयोगकर्तालाई के चाहिन्छ पत्ता लगाउने']],['Programmer','प्रोग्रामर',['Writes the code','कोड लेख्ने']],['Tester','टेस्टर',['Hunts for mistakes','गल्ती खोज्ने']],['Project manager','प्रोजेक्ट म्यानेजर',['Looks after time and money','समय र खर्च हेर्ने']]],'technologist'),
 full([['SDLC','Software Development Life Cycle','Simple Data Line Code','System Design Logic Card'],['SRS','Software Requirement Specification','System Repair Service','Simple Route Search'],['DFD','Data Flow Diagram','Disk File Drive','Digital Form Design'],['UAT','User Acceptance Testing','Unit Access Table','Upper Area Tool']])],s:`
Which one is a way to find out what users need? ~ आवश्यकता पत्ता लगाउने तरिका कुन हो? | Interview ~ अन्तर्वार्ता, Questionnaire ~ प्रश्नावली, Watching people work ~ काम हेर्नु | We ask or watch first. ~ पहिले सोध्छौँ वा हेर्छौँ।
Which one is a design tool? ~ डिजाइनको साधन कुन हो? | Flowchart ~ फ्लोचार्ट, Data flow diagram ~ डाटा फ्लो चित्र, E-R diagram ~ E-R चित्र | We draw before we build. ~ बनाउनुअघि चित्र बनाउँछौँ।`,f:`
Can we pay for it and is it worth it? This is... ~ खर्च धान्न सकिन्छ र लाभ छ? यो कुन सम्भाव्यता हो? |money-bag| Economic feasibility ~ आर्थिक सम्भाव्यता | Technical feasibility ~ प्राविधिक सम्भाव्यता | Legal feasibility ~ कानुनी सम्भाव्यता
Testing without looking at the code is... ~ कोड नहेरी गरिने परीक्षण कुन हो? |black-large-square| Black box testing ~ ब्ल्याक बक्स | White box testing ~ ह्वाइट बक्स | Lunch box testing ~ लन्च बक्स
Testing while looking inside the code is... ~ कोड हेरेर गरिने परीक्षण कुन हो? || White box testing ~ ह्वाइट बक्स | Black box testing ~ ब्ल्याक बक्स | Letter box testing ~ लेटर बक्स
A mistake in a program is called a... ~ प्रोग्रामको गल्तीलाई के भनिन्छ? |bug| Bug ~ बग | Hug ~ हग | Mug ~ मग`}),
wk('Waterfall, prototype, agile ~ वाटरफल, प्रोटोटाइप, एजाइल','Waterfall: step by step. Agile: small pieces, often. ~ वाटरफल: क्रमशः। एजाइल: साना टुक्रा, पटक पटक।','water-wave',{s:`
Which one belongs to waterfall? ~ वाटरफलसँग मिल्ने कुन हो? | One step fully ends before the next ~ एक चरण सकेर मात्र अर्को, Good when needs are clear ~ आवश्यकता प्रस्ट हुँदा राम्रो, Hard to go back ~ फर्कन गाह्रो | Like water it only flows down. ~ पानीजस्तै तलतिर मात्र बग्छ।
Which one belongs to prototype? ~ प्रोटोटाइपसँग मिल्ने कुन हो? | A sample first ~ पहिले नमुना, Users try a rough model ~ प्रयोगकर्ताले कच्चा नमुना चलाउने | People see it early and tell you what to fix. ~ छिट्टै देखेर सुधार बताउँछन्।
Which one belongs to agile? ~ एजाइलसँग मिल्ने कुन हो? | Short sprints ~ छोटा स्प्रिन्ट, A small daily meeting ~ सानो दैनिक बैठक, Changes are welcome ~ परिवर्तन स्वागतयोग्य | Working pieces come every few weeks. ~ केही हप्तामै चल्ने टुक्रा आउँछ।`,m:[
 ()=>{const w=pick([2,3,4]),k=R(3,9);return n([`Each sprint is ${w} weeks. How many weeks for ${k} sprints?`,`हरेक स्प्रिन्ट ${w} हप्ताको छ। ${k} स्प्रिन्टलाई कति हप्ता?`],w*k,[w+k,k],[`${w} × ${k} = ${w*k}`],'calendar')},
 ()=>{const [e,k,a]=pick([['A shop is not sure what it wants','पसललाई के चाहिने प्रस्ट छैन',['Prototype','प्रोटोटाइप']],['Rules are fixed and will not change','नियम निश्चित छ, फेरिँदैन',['Waterfall','वाटरफल']],['A game gets new parts every two weeks','खेलमा दुई हप्तामा नयाँ भाग थपिन्छ',['Agile','एजाइल']]]),A=[['Prototype','प्रोटोटाइप'],['Waterfall','वाटरफल'],['Agile','एजाइल']];return q([`${e}. Which model fits?`,`${k}। कुन मोडेल मिल्छ?`],a,A.filter(x=>x[0]!==a[0]),[['Clear needs: waterfall. Unclear: prototype. Often changing: agile.','प्रस्ट: वाटरफल। अप्रस्ट: प्रोटोटाइप। फेरिरहने: एजाइल।']],'construction-worker')}],f:`
Good software should be... ~ राम्रो सफ्टवेयर कस्तो हुन्छ? |sparkles| Correct, safe and easy to use ~ सही, सुरक्षित र सजिलो | Big and slow ~ ठुलो र ढिलो | Hard to open ~ खोल्न गाह्रो
Fixing a mistake is cheapest... ~ गल्ती सच्याउन सबैभन्दा सस्तो कहिले हुन्छ? |money-bag| At the start ~ सुरुमै | After selling ~ बेचेपछि | Never ~ कहिल्यै होइन
The spiral model looks hard at... ~ स्पाइरल मोडेलले के मा ध्यान दिन्छ? |cyclone| Risk ~ जोखिम | Colour ~ रङ | Music ~ सङ्गीत
Notes that explain how software works are... ~ सफ्टवेयर कसरी चल्छ भन्ने टिपोट के हो? |notebook| Documentation ~ डकुमेन्टेसन | Decoration ~ सजावट | Donation ~ दान
A software that works on Windows and Linux is... ~ विन्डोज र लिनक्स दुवैमा चल्ने सफ्टवेयर कस्तो हो? || Portable ~ पोर्टेबल | Breakable ~ फुट्ने | Edible ~ खान मिल्ने
In agile, the list of work to do is the... ~ एजाइलमा गर्नुपर्ने कामको सूची के हो? |clipboard| Backlog ~ ब्याकलग | Backpack ~ झोला | Backyard ~ आँगन`}),
wk('AI and robots ~ एआई र रोबोट','AI learns from many examples. It can be wrong. ~ एआई धेरै उदाहरणबाट सिक्छ। यो गलत हुन पनि सक्छ।','robot',{s:`
Which one uses AI? ~ एआई चल्ने कुन हो? | Face unlock ~ अनुहारले फोन खोल्नु, Voice helper ~ आवाज सहायक, Map that warns of traffic ~ जाम बताउने नक्सा, Translation app ~ अनुवाद एप | It learnt from many examples. ~ यसले धेरै उदाहरणबाट सिकेको छ।
Which one uses no AI? ~ एआई नचल्ने कुन हो? | Wall switch ~ भित्ताको स्विच, Wooden abacus ~ काठको गन्ने फ्रेम, Bicycle bell ~ साइकलको घण्टी | It follows no learning at all. ~ यसले केही सिकेको हुँदैन।
Where do robots help most? ~ रोबोट धेरै काम लाग्ने ठाउँ कुन हो? | Welding cars ~ गाडी जोड्नु, Defusing bombs ~ बम निस्क्रिय पार्नु, Exploring Mars ~ मङ्गल ग्रह अन्वेषण | The work is dangerous or the same all day. ~ काम जोखिमको वा दिनभरि उस्तै हुन्छ।
Where are people still better? ~ मान्छे नै राम्रो हुने काम कुन हो? | Comforting a friend ~ साथीलाई सान्त्वना दिनु, Judging what is fair ~ न्याय के हो भन्ने निर्णय, Raising a child ~ बच्चा हुर्काउनु | It needs heart and care. ~ यसमा मन र माया चाहिन्छ।`,m:[
 what([['Sensor','सेन्सर',['The robot’s eyes and ears','रोबोटका आँखा र कान']],['Actuator','एक्चुएटर',['The robot’s muscles','रोबोटका मांसपेशी']],['Controller','कन्ट्रोलर',['The robot’s brain','रोबोटको मस्तिष्क']],['Power supply','पावर सप्लाई',['The robot’s food','रोबोटको खाना']]],'robot'),
 ()=>{const t=R(5,20)*10,r=pick([70,80,90]);return n([`An AI is right ${r} times in 100. In ${t} pictures, about how many are right?`,`एआई 100 मा ${r} पटक सही हुन्छ। ${t} तस्बिरमा करिब कति सही?`],t*r/100,[t-t*r/100,t],[`${t} × ${r} ÷ 100 = ${t*r/100}`],'robot')}],f:`
Who gave the test “can a machine seem human”? ~ “मेसिन मान्छेजस्तै लाग्छ कि” भन्ने परीक्षण कसले दिए? || Alan Turing ~ एलन ट्युरिङ | Isaac Newton ~ आइज्याक न्युटन | Marie Curie ~ मेरी क्युरी
An AI taught only with pictures of black dogs may... ~ काला कुकुरका तस्बिर मात्र देखेको एआईले के गर्न सक्छ? |dog| Not know a white dog ~ सेतो कुकुर नचिन्न सक्छ | Know every animal ~ सबै जनावर चिन्छ | Bark ~ भुक्छ
An AI gives you an answer for homework. You should... ~ एआईले गृहकार्यको उत्तर दियो। तिमी के गर्छौ? |magnifying-glass-tilted-left| Check it and learn from it ~ जाँच्छौ र सिक्छौ | Copy it blindly ~ आँखा चिम्लेर सार्छौ | Send it your password ~ पासवर्ड पठाउँछौ
Robots in a Kathmandu restaurant have been used to... ~ काठमाडौँको एक रेस्टुरेन्टमा रोबोटले के गर्थ्यो? |robot| Bring food to tables ~ टेबुलमा खाना ल्याउँथ्यो | Climb Everest ~ सगरमाथा चढ्थ्यो | Grow rice ~ धान रोप्थ्यो`}),
wk('Cloud and big data ~ क्लाउड र ठुलो डाटा','Cloud: rent computers over the internet. ~ क्लाउड: इन्टरनेटबाट कम्प्युटर भाडामा लिने।','cloud',{m:[
 what([['⟦SaaS⟧','⟦SaaS⟧',['Ready software in the browser','ब्राउजरमै तयार सफ्टवेयर']],['⟦PaaS⟧','⟦PaaS⟧',['A place to build and run apps','एप बनाउने र चलाउने ठाउँ']],['⟦IaaS⟧','⟦IaaS⟧',['Rented servers and storage','भाडाका सर्भर र भण्डारण']]],'cloud'),
 pairs([['Volume','भोल्युम',['How much data','डाटा कति धेरै']],['Velocity','भेलोसिटी',['How fast it comes','कति छिटो आउँछ']],['Variety','भेराइटी',['How many kinds','कति थरी']],['Veracity','भेरासिटी',['How true it is','कति साँचो']]],e=>`Big data: what does ${e.toLowerCase()} mean?`,k=>`ठुलो डाटा: ${k} को अर्थ के हो?`,'bar-chart'),
 ()=>{const g=R(1,9),k=R(1,3)*10;return n([`A phone makes ${g} GB a day. How many GB in ${k} days?`,`फोनले दिनमा ${g} GB बनाउँछ। ${k} दिनमा कति GB?`],g*k,[g+k,k],[`${g} × ${k} = ${g*k}`],'mobile-phone')},
 ()=>{const k=R(2,9);return n([`How many GB is ${k} TB, with 1 TB = 1024 GB?`,`1 TB = 1024 GB भए ${k} TB मा कति GB?`],k*1024,[k*1000,k*100],[`${k} × 1024 = ${k*1024}`],'floppy-disk')}],s:`
Which one is a cloud service? ~ क्लाउड सेवा कुन हो? | ⟦Google Drive⟧, ⟦Dropbox⟧, ⟦OneDrive⟧, ⟦iCloud⟧ | Your files live on far servers. ~ फाइल टाढाको सर्भरमा रहन्छ।
Which one is NOT the cloud? ~ क्लाउड नभएको कुन हो? | A pen drive ~ पेनड्राइभ, A DVD ~ DVD, Your own hard disk ~ आफ्नै हार्ड डिस्क | It is in your hand. ~ यो आफ्नै हातमा हुन्छ।
What is good about the cloud? ~ क्लाउडको फाइदा कुन हो? | Reach files from anywhere ~ जहाँबाट पनि फाइल, Pay only for what you use ~ चलाएजति मात्र तिर्ने, Easy to grow ~ सजिलै बढाउन मिल्ने | You need not buy big computers. ~ ठुला कम्प्युटर किन्नु पर्दैन।
What is a worry about the cloud? ~ क्लाउडको चिन्ता कुन हो? | No internet means no files ~ इन्टरनेट नभए फाइल नपाइने, Privacy ~ गोपनीयता | Think about it before you store secrets. ~ गोप्य कुरा राख्नुअघि सोचौँ।`,f:`
A cloud used only by one bank is a... cloud ~ एउटा बैङ्कले मात्र चलाउने क्लाउड कस्तो हो? |bank| Private ~ प्राइभेट | Public ~ पब्लिक | Rain ~ वर्षा
A mix of private and public is a... cloud ~ प्राइभेट र पब्लिक मिलेको क्लाउड कस्तो हो? || Hybrid ~ हाइब्रिड | Broken ~ टुटेको | Tiny ~ सानो`}),
wk('VR, IoT and life on a phone ~ VR, IOT र मोबाइल जीवन','Things around us can talk to each other. ~ वरिपरिका वस्तु आपसमा कुरा गर्न सक्छन्।','mobile-phone',{s:`
Which one is IoT? ~ ⟦IoT⟧ कुन हो? | A lamp you turn on by phone ~ फोनले बाल्ने बत्ती, A watch that sends your pulse ~ नाडी पठाउने घडी, A farm sensor that waters plants ~ बिरुवा सिँचाइ गर्ने सेन्सर | A thing joined to the internet. ~ इन्टरनेटमा जोडिएको वस्तु।
Which one is NOT IoT? ~ ⟦IoT⟧ नभएको कुन हो? | A clay pot ~ माटोको भाँडो, A wooden chair ~ काठको कुर्सी, A paper map ~ कागजको नक्सा | It has no link to the internet. ~ यो इन्टरनेटमा जोडिएको छैन।
Which one is VR? ~ VR कुन हो? | A headset that shows a made-up world ~ काल्पनिक संसार देखाउने हेडसेट, A pilot trainer room ~ पाइलट तालिमको सिमुलेटर | You feel you are inside it. ~ त्यहीँ भित्र भएजस्तो लाग्छ।
Which one is AR? ~ AR कुन हो? | A cat drawn over your real room ~ साँचो कोठामाथि देखिने बिरालो, A phone filter with dog ears ~ कुकुरको कान लगाउने फिल्टर | Pictures sit on top of the real world. ~ साँचो संसारमाथि चित्र थपिन्छ।`,m:[
 full([['IoT','Internet of Things','Input or Transfer','Inside of Tables'],['VR','Virtual Reality','Video Recorder','Very Real'],['AR','Augmented Reality','Automatic Robot','Area Router'],['GPS','Global Positioning System','Great Phone Service','General Paper Size']]),
 pairs([['Buying a book on a site','साइटमा किताब किन्नु',['E-commerce','ई-कमर्स']],['A doctor sees you by video','भिडियोमा डाक्टरले हेर्नु',['E-medicine','ई-मेडिसिन']],['Paying tax on a state site','सरकारी साइटमा कर तिर्नु',['E-government','ई-गभर्नेन्स']],['A class on the internet','इन्टरनेटमा कक्षा',['E-learning','ई-लर्निङ']]],e=>`${e}: what is it?`,k=>`${k}: यो के हो?`,'shopping-cart'),
 pairs([['A shop sells to you','पसलले तिमीलाई बेच्नु',['⟦B2C⟧','⟦B2C⟧']],['A factory sells to a shop','कारखानाले पसललाई बेच्नु',['⟦B2B⟧','⟦B2B⟧']],['You sell an old bike to a person','पुरानो साइकल अर्को व्यक्तिलाई बेच्नु',['⟦C2C⟧','⟦C2C⟧']]],e=>`${e}: which kind of e-commerce?`,k=>`${k}: कुन ई-कमर्स हो?`,'shopping-cart')],f:`
Which one is a digital wallet from Nepal? ~ नेपालको डिजिटल वालेट कुन हो? |credit-card| ⟦eSewa⟧ | ⟦Netflix⟧ | ⟦Bluetooth⟧
A site asks for your bank PIN by message. You... ~ सन्देशमा बैङ्कको PIN मागियो। तिमी के गर्छौ? |warning| Do not give it, tell an adult ~ दिँदैनौ, ठुलालाई भन्छौ | Send it fast ~ छिटो पठाउँछौ | Post it online ~ अनलाइन राख्छौ`}),
wk('SQL with two tables ~ दुई तालिकासँग SQL','Match the foreign key with the primary key. ~ फरेन कीलाई प्राइमरी कीसँग मिलाऔँ।','link',{m:[
 ()=>{const P=shuf(NAMES).slice(0,3),C=shuf(['Red','Blue','Green']),L=P.map(()=>R(1,3)),i=R(0,2);return c([`⟦PUPIL  TEAM\n${P.map((x,j)=>`${x}  ${L[j]}`).join('\n')}\n\nTEAM: 1 ${C[0]}, 2 ${C[1]}, 3 ${C[2]}⟧\nWhich team is ${P[i]} in?`,`⟦PUPIL  TEAM\n${P.map((x,j)=>`${x}  ${L[j]}`).join('\n')}\n\nTEAM: 1 ${C[0]}, 2 ${C[1]}, 3 ${C[2]}⟧\n⟦${P[i]}⟧ कुन टोलीमा छ?`],K(C[L[i]-1]),C.filter((_,j)=>j!==L[i]-1).map(K),[['Find the number, then look it up in TEAM.','नम्बर हेर, अनि ⟦TEAM⟧ मा खोज।']],'link')},
 ()=>{const L=Array.from({length:5},()=>R(1,3)),k=R(1,3),a=L.filter(x=>x===k).length;return c([`TEAM column: ⟦${L.join('  ')}⟧. How many rows for ⟦WHERE TEAM = ${k}⟧?`,`⟦TEAM⟧ स्तम्भ: ⟦${L.join('  ')}⟧। ⟦WHERE TEAM = ${k}⟧ मा कति पङ्क्ति?`],K(a),shuf([0,1,2,3,4,5].filter(x=>x!==a)).slice(0,2).map(x=>K(x)),[['Count the matching numbers.','मिल्ने सङ्ख्या गन।']],'link')},
 ()=>{const m=R(30,60),k=R(2,9);return run(`MARKS is ${m}\n\nUPDATE PUPIL\nSET MARKS = MARKS + ${k}\nWHERE ID = 1`,m+k,[m,k+100])}],s:`
Which rule keeps marks above 50? ~ 50 भन्दा बढी अङ्क राख्ने सर्त कुन हो? | ⟦MARKS > 50⟧, ⟦NOT MARKS <= 50⟧ | 50 itself is not kept. ~ 50 आफैँ पर्दैन।
Which rule keeps marks of 50 or less? ~ 50 वा कम अङ्क राख्ने सर्त कुन हो? | ⟦MARKS <= 50⟧, ⟦NOT MARKS > 50⟧ | 50 is kept too. ~ 50 पनि पर्छ।`,f:`
Which word joins two tables? ~ दुई तालिका जोड्ने शब्द कुन हो? |link| ⟦JOIN⟧ | ⟦GLUE⟧ | ⟦TIE⟧
Which one lists each city only once? ~ हरेक सहर एक पटक मात्र देखाउने कुन हो? || ⟦SELECT DISTINCT CITY⟧ | ⟦SELECT ONCE CITY⟧ | ⟦SELECT CITY!⟧
⟦WHERE CITY = 'Ilam' AND AGE > 15⟧ needs... ~ ⟦WHERE CITY = 'Ilam' AND AGE > 15⟧ मा के चाहिन्छ? || Both to be true ~ दुवै सत्य | One to be true ~ एउटा सत्य | None to be true ~ कुनै सत्य नहुनु
⟦WHERE CITY = 'Ilam' OR CITY = 'Palpa'⟧ keeps... ~ ⟦WHERE CITY = 'Ilam' OR CITY = 'Palpa'⟧ ले के राख्छ? || People of either city ~ जुनसुकै एक सहरका | People of both at once ~ एकैचोटि दुवैका | Nobody ~ कोही होइन
Text values in SQL are put inside... ~ SQL मा पाठ केभित्र राखिन्छ? || Quote marks ~ उद्धरण चिह्न | Boxes ~ बाकस | Brackets only ~ कोष्ठक मात्र
Which filter works on groups, after ⟦GROUP BY⟧? ~ ⟦GROUP BY⟧ पछि समूहमा लाग्ने सर्त कुन हो? || ⟦HAVING⟧ | ⟦WHERE⟧ | ⟦FROM⟧`}),
wk('A big program check ~ प्रोग्राम जाँच्ने अभ्यास','Read one line at a time. Write the values down. ~ एक एक हरफ पढ। मान टिप्दै जाऊ।','detective',{m:[
 ()=>{const L=Array.from({length:4},()=>R(1,9));return run(`int a[4] = {${L.join(', ')}}, s = 0;\nfor (int i = 0; i < 4; i++)\n  s += a[i];\nprintf("%d", s);`,L.reduce((a,b)=>a+b),[L[3],L[0]+L[1]+L[2]])},
 ()=>{const L=shuf([12,25,37,48,56,63]).slice(0,4);return run(`int a[4] = {${L.join(', ')}}, m = a[0];\nfor (int i = 1; i < 4; i++)\n  if (a[i] > m) m = a[i];\nprintf("%d", m);`,Math.max(...L),[Math.min(...L),L.reduce((a,b)=>a+b)])},
 ()=>{const x=R(123,987);let r=+[...String(x)].reverse().join('');return run(`int n = ${x}, r = 0;\nwhile (n > 0) {\n  r = r*10 + n%10;\n  n /= 10;\n}\nprintf("%d", r);`,r,[r===x?x+9:x,[...String(x)].reduce((a,b)=>a+ +b,0)],[['It turns the digits round.','अङ्क उल्ट्याउँछ।']])},
 ()=>{const x=R(123,987);return run(`int n = ${x}, s = 0;\nwhile (n > 0) {\n  s += n % 10;\n  n /= 10;\n}\nprintf("%d", s);`,[...String(x)].reduce((a,b)=>a+ +b,0),[3,x],[[...String(x)].join(' + ')])},
 ()=>{const k=R(4,10);return run(`int c = 0;\nfor (int i = 1; i <= ${k}; i++)\n  if (i % 2 == 0) c++;\nprintf("%d", c);`,Math.floor(k/2),[k,Math.floor(k/2)+3],[['It counts the even numbers.','जोर सङ्ख्या गन्छ।']])}],s:`
Which mistake stops a C program from compiling? ~ C प्रोग्राम कम्पाइल हुन नदिने गल्ती कुन हो? | A semicolon left out ~ सेमिकोलन छुट्नु, A bracket left open ~ कोष्ठक बन्द नगर्नु | This is a syntax error. ~ यो वाक्यरचना गल्ती हो।
Which mistake lets it run but gives a wrong answer? ~ चल्ने तर गलत उत्तर दिने गल्ती कुन हो? | Adding instead of taking away ~ घटाउनुपर्नेमा जोड्नु, A loop one step short ~ लुप एक पटक कम | This is a logic error. ~ यो तर्कको गल्ती हो।`,f:`
Which one prints a new line in C? ~ C मा नयाँ हरफ दिने कुन हो? || ⟦\\n⟧ | ⟦/n⟧ | ⟦%n⟧
Which one reads a whole number in C? ~ C मा पूर्णाङ्क पढ्ने कुन हो? || ⟦scanf("%d", &a);⟧ | ⟦read(a);⟧ | ⟦scanf(a);⟧
⟦10 / 4⟧ with ints in C gives... ~ C मा पूर्णाङ्क ⟦10 / 4⟧ कति हुन्छ? || ⟦2⟧ | ⟦2.5⟧ | ⟦3⟧`})
];
}
