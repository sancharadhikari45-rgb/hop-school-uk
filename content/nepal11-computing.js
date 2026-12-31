/* NEPAL CLASS 11 COMPUTER SCIENCE, a whole school year: 32 weeks, five lessons in every week.
   Follows the eight units of the government computer science curriculum for Class 11.
   Code is written between ⟦ and ⟧: it stays the same in both languages, digits too.
   Never move a week: saved progress uses its number. */
{
const {wk:week,back} = KIT.NP(111,'computing'), {R,pick,shuf} = KIT;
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

COURSE[111].computing = [
/* ---- first term ---- */
wk('The story of computers ~ कम्प्युटरको विकासक्रम','Valve, transistor, IC, microprocessor, AI. ~ भ्याकुम ट्युब, ट्रान्जिस्टर, आईसी, माइक्रोप्रोसेसर, एआई।','abacus',{m:[
 pairs([['First','पहिलो',['Vacuum tubes','भ्याकुम ट्युब']],['Second','दोस्रो',['Transistors','ट्रान्जिस्टर']],['Third','तेस्रो',['Integrated circuits (IC)','एकीकृत परिपथ (IC)']],['Fourth','चौथो',['Microprocessors','माइक्रोप्रोसेसर']],['Fifth','पाँचौँ',['Artificial intelligence','कृत्रिम बुद्धिमत्ता']]],e=>`What marks ${e.toLowerCase()} generation computers?`,k=>`${k} पुस्ताका कम्प्युटर केले चिनिन्छन्?`,'desktop-computer'),
 pairs([['Charles Babbage','चार्ल्स ब्याबेज',['Analytical Engine','एनालिटिकल इन्जिन']],['Ada Lovelace','एडा लभलेस',['First programmer','पहिलो प्रोग्रामर']],['Blaise Pascal','ब्लेज पास्कल',['Pascaline adding machine','पास्कलाइन जोड्ने मेसिन']],['Herman Hollerith','हर्मन होलेरिथ',['Punched card tabulator','पन्चकार्ड ट्याबुलेटर']],['John Napier','जोन नेपियर',['Napier’s bones','नेपियर्स बोन्स']]],e=>`What is ${e} known for?`,k=>`${k} केका लागि चिनिन्छन्?`,'gear')],f:`
Who is called the father of the computer? ~ कम्प्युटरका पिता कसलाई भनिन्छ? || Charles Babbage ~ चार्ल्स ब्याबेज | Isaac Newton ~ आइज्याक न्युटन | Bill Gates ~ बिल गेट्स
The first computer used in Nepal, in 2028 BS, was the... ~ नेपालमा वि.सं. 2028 मा पहिलो पटक ल्याइएको कम्प्युटर कुन हो? |flag-nepal| ⟦IBM 1401⟧ | ⟦ENIAC⟧ | ⟦Mac OS⟧
What was that first computer used for in Nepal? ~ नेपालमा त्यो पहिलो कम्प्युटर केका लागि ल्याइयो? |flag-nepal| The census ~ जनगणना | Games ~ खेल | Films ~ चलचित्र
The first general electronic computer was... ~ पहिलो सामान्य विद्युतीय कम्प्युटर कुन थियो? || ⟦ENIAC⟧ | ⟦Windows⟧ | ⟦Android⟧
The idea of keeping the program in memory came from... ~ प्रोग्रामलाई मेमोरीमै राख्ने विचार कसको हो? || John von Neumann ~ जोन भोन न्युम्यान | Pascal ~ पास्कल | Newton ~ न्युटन`}),
wk('Kinds of computer ~ कम्प्युटरका प्रकार','Super: weather. Mainframe: banks. Micro: you. ~ सुपर: मौसम। मेनफ्रेम: बैङ्क। माइक्रो: तिमी।','desktop-computer',{m:[
 pairs([['Supercomputer','सुपर कम्प्युटर',['Weather forecasting','मौसम पूर्वानुमान']],['Mainframe','मेनफ्रेम',['Big banks with many users','धेरै प्रयोगकर्ता भएका ठुला बैङ्क']],['Microcomputer','माइक्रो कम्प्युटर',['One person at a desk','टेबुलमा एक जना']],['Embedded computer','इम्बेडेड कम्प्युटर',['Inside a washing machine','लुगा धुने मेसिनभित्र']]],e=>`Where does a ${e.toLowerCase()} fit best?`.replace('a embedded','an embedded'),k=>`${k} कहाँ सबैभन्दा मिल्छ?`,'desktop-computer')],s:`
Which one works with analog signals? ~ एनालग सङ्केतमा चल्ने कुन हो? | Needle speedometer ~ सियोवाला स्पिडोमिटर, Mercury thermometer ~ पारोको थर्मोमिटर | It changes smoothly. ~ यो निरन्तर बदलिन्छ।
Which one works with digital signals? ~ डिजिटल सङ्केतमा चल्ने कुन हो? | Laptop ~ ल्यापटप, Calculator ~ क्यालकुलेटर, Smartphone ~ स्मार्टफोन | It works with 0 and 1. ~ यो 0 र 1 मा चल्छ।
Which one is a hybrid computer? ~ हाइब्रिड कम्प्युटर कुन हो? | ECG machine ~ ईसीजी मेसिन, Hospital ICU monitor ~ अस्पतालको आईसीयु मोनिटर | It mixes analog and digital. ~ यसमा एनालग र डिजिटल दुवै हुन्छ।`,f:`
Speed of a supercomputer is counted in... ~ सुपर कम्प्युटरको गति केमा गनिन्छ? || ⟦FLOPS⟧ | ⟦DPI⟧ | ⟦kg⟧
Mobile computing means using a computer... ~ मोबाइल कम्प्युटिङ भनेको कम्प्युटर... |mobile-phone| While moving about ~ हिँड्दाडुल्दा पनि चलाउनु | Only at a desk ~ टेबुलमा मात्र चलाउनु | Without power ~ विद्युत्विना चलाउनु
Which one is a limit of mobile computing? ~ मोबाइल कम्प्युटिङको सीमा कुन हो? |battery| Battery runs out ~ ब्याट्री सकिन्छ | It is too heavy to lift ~ उठाउनै नसक्ने गह्रौँ | It has no screen ~ स्क्रिन हुँदैन
A computer never gets tired. This is called... ~ कम्प्युटर कहिल्यै थाक्दैन। यो गुण के हो? || Diligence ~ लगनशीलता | Versatility ~ बहुमुखी प्रतिभा | Storage ~ भण्डारण
“Garbage in, garbage out” means... ~ “गलत हाले गलत आउँछ” को अर्थ के हो? |wastebasket| Wrong data gives wrong results ~ गलत डाटाले गलत नतिजा दिन्छ | Computers are dirty ~ कम्प्युटर फोहोर हुन्छ | Delete all files ~ सबै फाइल मेट`}),
wk('Inside the processor ~ सीपीयु र बस','ALU works out, CU directs, registers hold. ~ एएलयु हिसाब, सीयु निर्देशन, रजिस्टर थाम्ने काम।','gear',{m:[
 what([['ALU','एएलयु',['Does sums and compares','हिसाब र तुलना गर्छ']],['Control unit','कन्ट्रोल युनिट',['Directs all the parts','सबै भागलाई निर्देशन दिन्छ']],['Register','रजिस्टर',['Tiny fastest store in the CPU','सीपीयुभित्रको सबैभन्दा छिटो भण्डार']],['Clock','क्लक',['Keeps the beat for the CPU','सीपीयुको ताल मिलाउँछ']]]),
 pairs([['Address bus','एड्रेस बस',['Where the data is','डाटा कहाँ छ भन्ने ठेगाना']],['Data bus','डाटा बस',['The data itself','डाटा नै']],['Control bus','कन्ट्रोल बस',['Read and write signals','पढ्ने लेख्ने सङ्केत']]],e=>`What does the ${e.toLowerCase()} carry?`,k=>`${k}ले के बोक्छ?`,'bus'),
 ()=>{const k=R(4,12);return c([`An address bus has ${k} lines. How many places can it point to?`,`एड्रेस बसमा ${k} लाइन छन्। कति ठाउँ जनाउन सक्छ?`],`${2**k}`,[`${2**(k-1)}`,`${2**k+2}`,`${2*k}`],[`2 × 2 × … (${k}) = ${2**k}`],'bus')}],f:`
CPU stands for... ~ ⟦CPU⟧ को पूरा रूप कुन हो? || ⟦Central Processing Unit⟧ | ⟦Computer Power Unit⟧ | ⟦Common Program Unit⟧
The order of the machine cycle is... ~ मेसिन साइकलको क्रम कुन हो? || Fetch, decode, execute, store ~ ल्याउ, बुझ, गर, राख | Store, fetch, print, stop ~ राख, ल्याउ, छाप, रोक | Decode, sleep, fetch, play ~ बुझ, सुत, ल्याउ, खेल
Clock speed is measured in... ~ क्लक गति केमा नापिन्छ? || ⟦GHz⟧ | ⟦GB⟧ | ⟦DPI⟧
Four cores in a CPU help it to... ~ सीपीयुमा चार कोर हुँदा के फाइदा हुन्छ? || Do several jobs at once ~ एकै पटक धेरै काम गर्छ | Print in colour ~ रङ्गीन छाप्छ | Weigh less ~ हलुका हुन्छ
Where do all the parts of a computer plug in? ~ कम्प्युटरका सबै भाग कहाँ जोडिन्छन्? || Motherboard ~ मदरबोर्ड | Keyboard ~ किबोर्ड | Monitor ~ मोनिटर`}),
wk('Memory ~ मेमोरी','RAM forgets when the power goes. ROM does not. ~ बत्ती जाँदा र्‍यामले बिर्सन्छ, रोमले बिर्सँदैन।','floppy-disk',{m:[
 ()=>{const L=[['Register','रजिस्टर'],['Cache','क्यास'],['RAM','र्‍याम'],['SSD','एसएसडी'],['Hard disk','हार्ड डिस्क']],i=shuf([0,1,2,3,4]).slice(0,3).sort((a,b)=>a-b);return c(['Which one is the fastest?','सबैभन्दा छिटो कुन हो?'],L[i[0]],[L[i[1]],L[i[2]]],[['Nearer to the CPU means faster.','सीपीयुको जति नजिक, उति छिटो।']],'high-voltage')},
 ()=>{const k=R(1,16);return c([`How many MB are in ${k} GB?`,`${k} ⟦GB⟧ मा कति ⟦MB⟧ हुन्छ?`],`${k*1024}`,[`${k*1000}`,`${k*100}`],[`${k} × 1024 = ${k*1024}`],'floppy-disk')},
 ()=>{const k=R(2,20);return c([`How many bits are in ${k} bytes?`,`${k} बाइटमा कति बिट हुन्छ?`],`${k*8}`,[`${k*4}`,`${k*10}`],[`${k} × 8 = ${k*8}`],'floppy-disk')}],s:`
Which one is primary memory? ~ प्राथमिक मेमोरी कुन हो? | RAM ~ र्‍याम, ROM ~ रोम, Cache ~ क्यास | The CPU reads it directly. ~ सीपीयुले सिधै पढ्छ।
Which one is secondary memory? ~ सहायक मेमोरी कुन हो? | Hard disk ~ हार्ड डिस्क, Pen drive ~ पेन ड्राइभ, DVD ~ डीभीडी, SSD ~ एसएसडी | It keeps files for long. ~ यसले फाइल लामो समय राख्छ।`,f:`
Which RAM must be refreshed again and again? ~ बारम्बार रिफ्रेस गर्नुपर्ने र्‍याम कुन हो? || ⟦DRAM⟧ | ⟦SRAM⟧ | ⟦EPROM⟧
Which RAM is used to make cache? ~ क्यास बनाउन कुन र्‍याम प्रयोग हुन्छ? || ⟦SRAM⟧ | ⟦DRAM⟧ | ⟦PROM⟧
EPROM is wiped with... ~ ⟦EPROM⟧ केले मेटिन्छ? || Ultraviolet light ~ परावैजनी प्रकाश | Water ~ पानी | A magnet ~ चुम्बक
Virtual memory uses part of the... as RAM. ~ भर्चुअल मेमोरीले कसको भागलाई र्‍याम बनाउँछ? || Hard disk ~ हार्ड डिस्क | Screen ~ स्क्रिन | Printer ~ प्रिन्टर`}),
wk('Input, output and ports ~ इनपुट, आउटपुट र पोर्ट','Input goes in. Output comes out. Ports join them. ~ इनपुट भित्र जान्छ, आउटपुट बाहिर आउँछ, पोर्टले जोड्छ।','keyboard',{s:`
Which one is an input device? ~ इनपुट उपकरण कुन हो? | Keyboard ~ किबोर्ड, Scanner ~ स्क्यानर, Microphone ~ माइक्रोफोन, Barcode reader ~ बारकोड रिडर | It sends data in. ~ यसले डाटा भित्र पठाउँछ।
Which one is an output device? ~ आउटपुट उपकरण कुन हो? | Monitor ~ मोनिटर, Printer ~ प्रिन्टर, Speaker ~ स्पिकर, Plotter ~ प्लटर | It gives results out. ~ यसले नतिजा बाहिर दिन्छ।
Which one does both input and output? ~ इनपुट र आउटपुट दुवै गर्ने कुन हो? | Touch screen ~ टच स्क्रिन, Modem ~ मोडेम | Data goes both ways. ~ डाटा दुवैतिर जान्छ।`,m:[
 pairs([['HDMI','⟦HDMI⟧',['Picture and sound to a TV','टिभीमा चित्र र आवाज']],['RJ45','⟦RJ45⟧',['Network cable','नेटवर्कको तार']],['USB','⟦USB⟧',['Mouse, pen drive and phone','माउस, पेन ड्राइभ र फोन']],['Audio jack','अडियो ज्याक',['Headphones','हेडफोन']]],e=>`What is the ${e} port for?`,k=>`${k} पोर्ट केका लागि हो?`,'electric-plug'),
 pairs([['OMR','⟦OMR⟧',['Marks filled on exam sheets','परीक्षाको कागजमा भरेको गोलो']],['OCR','⟦OCR⟧',['Printed letters','छापिएका अक्षर']],['MICR','⟦MICR⟧',['Magnetic ink on cheques','चेकको चुम्बकीय मसी']],['Barcode reader','बारकोड रिडर',['Black lines on goods','सामानका काला धर्का']]],e=>`What does ${e} read?`.replace('does Bar','does a bar'),k=>`${k}ले के पढ्छ?`)],f:`
Which printer hits a ribbon with pins? ~ पिनले रिबनमा हिर्काएर छाप्ने प्रिन्टर कुन हो? |printer| Dot matrix ~ डट म्याट्रिक्स | Laser ~ लेजर | Inkjet ~ इन्कजेट
Which printer uses toner powder? ~ टोनर धुलो प्रयोग गर्ने प्रिन्टर कुन हो? |printer| Laser ~ लेजर | Inkjet ~ इन्कजेट | Dot matrix ~ डट म्याट्रिक्स
Which printer sprays tiny drops of ink? ~ मसीका स साना थोपा छर्ने प्रिन्टर कुन हो? |printer| Inkjet ~ इन्कजेट | Laser ~ लेजर | Dot matrix ~ डट म्याट्रिक्स
Printer sharpness is measured in... ~ प्रिन्टरको स्पष्टता केमा नापिन्छ? || ⟦DPI⟧ | ⟦GHz⟧ | ⟦bps⟧
A better monitor shows more... ~ राम्रो मोनिटरमा के धेरै हुन्छ? |desktop-computer| Pixels ~ पिक्सेल | Buttons ~ बटन | Keys ~ की`}),
wk('Number systems ~ सङ्ख्या पद्धति','Binary base 2, octal 8, decimal 10, hexadecimal 16. ~ बाइनरी 2, अक्टल 8, दशमलव 10, हेक्साडेसिमल 16।','input-numbers',{m:[
 ()=>{const x=R(20,120);return c([`Change ${x} to binary.`,`${x} लाई बाइनरीमा बदल।`],bin(x),[bin(x+1),bin(x+2),bin(x-1)],[`⟦${x} = ${x.toString(2)}⟧`],'input-numbers')},
 ()=>{const x=R(20,120);return c([`Change binary ⟦${x.toString(2)}⟧ to decimal.`,`बाइनरी ⟦${x.toString(2)}⟧ लाई दशमलवमा बदल।`],`${x}`,[`${x+2}`,`${x-1}`,`${x+4}`],[`⟦${x.toString(2)} = ${x}⟧`],'input-numbers')},
 ()=>{const x=R(30,250);return c([`Change ${x} to hexadecimal.`,`${x} लाई हेक्साडेसिमलमा बदल।`],hex(x),[hex(x+1),hex(x+16),hex(x-1)],[`⟦${x} = 16 × ${x>>4} + ${x%16}⟧`],'input-numbers')},
 ()=>{const x=R(30,250);return c([`Change hexadecimal ⟦${x.toString(16).toUpperCase()}⟧ to decimal.`,`हेक्साडेसिमल ⟦${x.toString(16).toUpperCase()}⟧ लाई दशमलवमा बदल।`],`${x}`,[`${x+16}`,`${x-6}`,`${x+1}`],[`⟦${x>>4} × 16 + ${x%16} = ${x}⟧`],'input-numbers')},
 ()=>{const x=R(20,250);return c([`Change ${x} to octal.`,`${x} लाई अक्टलमा बदल।`],oct(x),[oct(x+1),oct(x+8),oct(x-1)],[`⟦${x} = ${x.toString(8)}⟧`],'input-numbers')},
 ()=>{const x=R(64,250);return c([`Change binary ⟦${pad(x,8)}⟧ to hexadecimal.`,`बाइनरी ⟦${pad(x,8)}⟧ लाई हेक्साडेसिमलमा बदल।`],hex(x),[hex(x+1),hex(x-16),hex(x+2)],[`⟦${pad(x>>4,4)} = ${(x>>4).toString(16).toUpperCase()}, ${pad(x%16,4)} = ${(x%16).toString(16).toUpperCase()}⟧`],'input-numbers')}]}),
wk('Binary sums and complements ~ बाइनरी हिसाब र पूरक','1 + 1 = 10. Two’s complement: flip every bit, then add 1. ~ ⟦1 + 1 = 10⟧। टुज कम्प्लिमेन्ट: बिट उल्टाऊ, 1 जोड।','input-numbers',{m:[
 ()=>{const a=R(3,31),b=R(3,31);return c([`Add ⟦${a.toString(2)} + ${b.toString(2)}⟧.`,`जोड: ⟦${a.toString(2)} + ${b.toString(2)}⟧`],bin(a+b),[bin(a+b+1),bin(a+b-1),bin(a+b+2)],[`⟦${a} + ${b} = ${a+b} = ${(a+b).toString(2)}⟧`],'plus')},
 ()=>{const b=R(2,20),a=b+R(2,20);return c([`Take away ⟦${a.toString(2)} - ${b.toString(2)}⟧.`,`घटाऊ: ⟦${a.toString(2)} - ${b.toString(2)}⟧`],bin(a-b),[bin(a-b+1),bin(a-b-1),bin(a-b+2)],[`⟦${a} - ${b} = ${a-b} = ${(a-b).toString(2)}⟧`],'minus')},
 ()=>{const a=R(3,15),b=R(2,7);return c([`Multiply ⟦${a.toString(2)} × ${b.toString(2)}⟧.`,`गुणन गर: ⟦${a.toString(2)} × ${b.toString(2)}⟧`],bin(a*b),[bin(a*b+1),bin(a*b+2),bin(a*b-1)],[`⟦${a} × ${b} = ${a*b} = ${(a*b).toString(2)}⟧`],'multiply')},
 ()=>{const x=R(17,240);return c([`What is the one’s complement of ⟦${pad(x,8)}⟧?`,`⟦${pad(x,8)}⟧ को वन्ज कम्प्लिमेन्ट कुन हो?`],K(pad(255-x,8)),[pad(256-x,8),pad((255-x)^3^4,8),pad(x,8)].map(K),[['Turn every 0 to 1 and every 1 to 0.','⟦0⟧ लाई ⟦1⟧ र ⟦1⟧ लाई ⟦0⟧ बनाऊ।']],'counterclockwise-arrows-button')},
 ()=>{const x=R(17,240);return c([`What is the two’s complement of ⟦${pad(x,8)}⟧?`,`⟦${pad(x,8)}⟧ को टुज कम्प्लिमेन्ट कुन हो?`],K(pad(256-x,8)),[pad(255-x,8),pad(257-x,8),pad(x,8)].map(K),[`⟦${pad(255-x,8)} + 1 = ${pad(256-x,8)}⟧`],'counterclockwise-arrows-button')}]}),
wk('Logic gates ~ लजिक गेट','AND: all 1. OR: any 1. XOR: different. N at the front flips the answer. ~ ⟦AND⟧: सबै 1। ⟦OR⟧: कुनै 1। ⟦XOR⟧: फरक भए 1। अगाडि ⟦N⟧ भए उल्टो।','input-latin-uppercase',{m:[
 ()=>{const g=pick(Object.keys(GATE)),a=R(0,1),b=R(0,1),v=GATE[g](a,b);return c([`A = ${a}, B = ${b}. What comes out of ${g}?`,`⟦A = ${a}, B = ${b}⟧। ⟦${g}⟧ गेटबाट के आउँछ?`],K(v),[K(1-v),['Nothing','केही आउँदैन']],[`⟦${a} ${g} ${b} = ${v}⟧`],'high-voltage')},
 ()=>{const g=pick(Object.keys(GATE)),t=[[0,0],[0,1],[1,0],[1,1]].map(([a,b])=>GATE[g](a,b)).join(' ');return c([`Inputs 00, 01, 10, 11 give ${t}. Which gate is it?`,`इनपुट ⟦00, 01, 10, 11⟧ ले ⟦${t}⟧ दिन्छ। कुन गेट हो?`],K(g),shuf(Object.keys(GATE).filter(x=>x!==g)).map(K),[`⟦${g}: ${t}⟧`],'high-voltage')},
 ()=>{const g=pick(Object.keys(GATE)),k=Object.keys(GATE).map(x=>[0,1,2,3].filter(i=>GATE[x](i>>1,i&1)).length)[Object.keys(GATE).indexOf(g)];return c([`How many of the four rows of ${g} give 1?`,`⟦${g}⟧ का चार पङ्क्तिमध्ये कतिमा 1 आउँछ?`],`${k}`,['1','2','3','4'].filter(x=>x!==`${k}`),[`⟦${g}⟧: ${k}`],'high-voltage')}],f:`
Which gate has only one input? ~ एउटा मात्र इनपुट हुने गेट कुन हो? || ⟦NOT⟧ | ⟦AND⟧ | ⟦XOR⟧
Which gates are called universal? ~ युनिभर्सल गेट कुन हुन्? || ⟦NAND⟧ and ⟦NOR⟧ ~ ⟦NAND⟧ र ⟦NOR⟧ | ⟦AND⟧ and ⟦OR⟧ ~ ⟦AND⟧ र ⟦OR⟧ | ⟦NOT⟧ and ⟦XOR⟧ ~ ⟦NOT⟧ र ⟦XOR⟧
Two switches in series work like which gate? ~ श्रेणीमा जोडिएका दुई स्विच कुन गेटजस्ता हुन्? || ⟦AND⟧ | ⟦OR⟧ | ⟦NOT⟧
Two switches side by side (parallel) work like which gate? ~ समानान्तरमा जोडिएका दुई स्विच कुन गेटजस्ता हुन्? || ⟦OR⟧ | ⟦AND⟧ | ⟦NOT⟧`}),
wk('Laws of Boolean algebra ~ बुलियन बीजगणितका नियम','A + A = A. A · A = A. A + A′ = 1. A · A′ = 0. ~ ⟦A + A = A⟧, ⟦A · A = A⟧, ⟦A + A′ = 1⟧, ⟦A · A′ = 0⟧','input-latin-letters',{f:`
⟦A + 0⟧ equals... ~ ⟦A + 0⟧ कति हुन्छ? || ⟦A⟧ | ⟦0⟧ | ⟦1⟧
⟦A + 1⟧ equals... ~ ⟦A + 1⟧ कति हुन्छ? || ⟦1⟧ | ⟦A⟧ | ⟦0⟧
⟦A · 0⟧ equals... ~ ⟦A · 0⟧ कति हुन्छ? || ⟦0⟧ | ⟦A⟧ | ⟦1⟧
⟦A · 1⟧ equals... ~ ⟦A · 1⟧ कति हुन्छ? || ⟦A⟧ | ⟦1⟧ | ⟦0⟧
⟦A + A⟧ equals... ~ ⟦A + A⟧ कति हुन्छ? || ⟦A⟧ | ⟦2A⟧ | ⟦0⟧
⟦A · A⟧ equals... ~ ⟦A · A⟧ कति हुन्छ? || ⟦A⟧ | ⟦A²⟧ | ⟦1⟧
⟦A + A′⟧ equals... ~ ⟦A + A′⟧ कति हुन्छ? || ⟦1⟧ | ⟦0⟧ | ⟦A⟧
⟦A · A′⟧ equals... ~ ⟦A · A′⟧ कति हुन्छ? || ⟦0⟧ | ⟦1⟧ | ⟦A⟧
⟦(A′)′⟧ equals... ~ ⟦(A′)′⟧ कति हुन्छ? || ⟦A⟧ | ⟦A′⟧ | ⟦1⟧
De Morgan: ⟦(A + B)′⟧ equals... ~ डी मोर्गन: ⟦(A + B)′⟧ कति हुन्छ? || ⟦A′ · B′⟧ | ⟦A′ + B′⟧ | ⟦A · B⟧
De Morgan: ⟦(A · B)′⟧ equals... ~ डी मोर्गन: ⟦(A · B)′⟧ कति हुन्छ? || ⟦A′ + B′⟧ | ⟦A′ · B′⟧ | ⟦A + B⟧
⟦A · (B + C)⟧ equals... ~ ⟦A · (B + C)⟧ कति हुन्छ? || ⟦A·B + A·C⟧ | ⟦A + B·C⟧ | ⟦A·B·C⟧
⟦A + A·B⟧ equals... ~ ⟦A + A·B⟧ कति हुन्छ? || ⟦A⟧ | ⟦B⟧ | ⟦A·B⟧
⟦A + B = B + A⟧ is which law? ~ ⟦A + B = B + A⟧ कुन नियम हो? || Commutative ~ क्रमविनिमेय | Distributive ~ वितरण | Associative ~ सङ्घीय
The dual of ⟦A + 0 = A⟧ is... ~ ⟦A + 0 = A⟧ को द्वैत रूप कुन हो? || ⟦A · 1 = A⟧ | ⟦A · 0 = 0⟧ | ⟦A + 1 = 1⟧
Boolean algebra was made by... ~ बुलियन बीजगणित कसले बनाए? || George Boole ~ जर्ज बुल | Pascal ~ पास्कल | Newton ~ न्युटन`}),
wk('Boolean expressions ~ बुलियन अभिव्यञ्जक','Do the brackets and the ′ first, then ·, then +. ~ पहिले कोष्ठक र ⟦′⟧, अनि ⟦·⟧, अनि ⟦+⟧।','puzzle-piece',{m:[
 ()=>{const [A,B,C]=[R(0,1),R(0,1),R(0,1)],[t,f]=pick([['A · B + C',(a,b,d)=>(a&b)|d],['A + B · C',(a,b,d)=>a|(b&d)],['(A + B) · C',(a,b,d)=>(a|b)&d],['A′ + B · C',(a,b,d)=>(1-a)|(b&d)],['A · B′ + C',(a,b,d)=>(a&(1-b))|d],['(A · B)′ · C',(a,b,d)=>(1-(a&b))&d]]),v=f(A,B,C);return c([`A = ${A}, B = ${B}, C = ${C}. What is ⟦${t}⟧?`,`⟦A = ${A}, B = ${B}, C = ${C}⟧। ⟦${t}⟧ कति?`],K(v),[K(1-v),K(2)],[`⟦${t} = ${v}⟧`],'puzzle-piece')},
 ()=>{const k=R(1,5);return c([`A truth table has ${k} inputs. How many rows?`,`सत्यता तालिकामा ${k} इनपुट छन्। कति पङ्क्ति हुन्छन्?`],`${2**k}`,[`${2*k+(k<3?3:0)}`,`${2**k+1}`,`${k*k+2}`],[`2 × 2 × … (${k}) = ${2**k}`],'bar-chart')}],f:`
An alarm rings if the door OR the window is open. Which gate? ~ ढोका वा झ्याल खुले घण्टी बज्छ। कुन गेट? |bell| ⟦OR⟧ | ⟦AND⟧ | ⟦NOT⟧
A locker opens only with the key AND the code. Which gate? ~ साँचो र कोड दुवै मिले मात्र लकर खुल्छ। कुन गेट? |key| ⟦AND⟧ | ⟦OR⟧ | ⟦NOR⟧
A lamp lights when it is NOT day. Which gate? ~ दिन नभएको बेला बत्ती बल्छ। कुन गेट? |light-bulb| ⟦NOT⟧ | ⟦AND⟧ | ⟦OR⟧
Stairs light: one switch up, one down, either flips it. Which gate? ~ भर्‍याङको बत्ती: माथि र तलको जुनसुकै स्विचले फेर्छ। कुन गेट? |light-bulb| ⟦XOR⟧ | ⟦AND⟧ | ⟦NOR⟧
⟦A · B + A · B′⟧ becomes... ~ ⟦A · B + A · B′⟧ सरल गर्दा के हुन्छ? || ⟦A⟧ | ⟦B⟧ | ⟦1⟧
⟦(A + B) · (A + B′)⟧ becomes... ~ ⟦(A + B) · (A + B′)⟧ सरल गर्दा के हुन्छ? || ⟦A⟧ | ⟦B⟧ | ⟦0⟧`}),
back('Practice stop 1 ~ दोहोर्‍याऔँ १',1,10,'star'),
/* ---- second term ---- */
wk('Kinds of software ~ सफ्टवेयरका प्रकार','System software runs the machine. Application software does your work. ~ सिस्टम सफ्टवेयरले मेसिन चलाउँछ, एप्लिकेसनले काम गर्छ।','laptop',{s:`
Which one is system software? ~ सिस्टम सफ्टवेयर कुन हो? | Windows ~ विन्डोज, Device driver ~ डिभाइस ड्राइभर, Antivirus ~ एन्टिभाइरस, Compiler ~ कम्पाइलर | It helps the computer itself. ~ यसले कम्प्युटरलाई नै मद्दत गर्छ।
Which one is application software? ~ एप्लिकेसन सफ्टवेयर कुन हो? | Word processor ~ वर्ड प्रोसेसर, Photo editor ~ फोटो एडिटर, School result system ~ विद्यालयको नतिजा प्रणाली, Web browser ~ वेब ब्राउजर | It helps the person. ~ यसले मान्छेलाई मद्दत गर्छ।`,m:[
 what([['Open source','ओपन सोर्स',['Anyone may see and change the code','कोड जसले पनि हेर्न र बदल्न सक्छ']],['Freeware','फ्रिवेयर',['Free to use, code hidden','निःशुल्क, तर कोड लुकेको']],['Shareware','सेयरवेयर',['Try first, pay later','पहिले जाँच, पछि पैसा तिर']],['Proprietary','प्रोप्राइटरी',['Owned by a company, paid','कम्पनीको स्वामित्व, पैसा लाग्ने']]])],f:`
Which one is open source? ~ ओपन सोर्स कुन हो? || ⟦Linux⟧ | ⟦Windows⟧ | ⟦MS Word⟧
Software made for one bank only is... ~ एउटा बैङ्कका लागि मात्र बनाइएको सफ्टवेयर कस्तो हो? |bank| Tailored ~ टेलर्ड | Packaged ~ प्याकेज्ड | A virus ~ भाइरस
What does a device driver do? ~ डिभाइस ड्राइभरले के गर्छ? |printer| Lets the OS use a device ~ ओएसलाई उपकरण चलाउन दिन्छ | Drives a car ~ गाडी चलाउँछ | Writes letters ~ चिठी लेख्छ
A disk cleanup tool is... ~ डिस्क सफा गर्ने साधन के हो? |broom| Utility software ~ युटिलिटी सफ्टवेयर | Hardware ~ हार्डवेयर | A game ~ खेल
Using copied software without paying is... ~ पैसा नतिरी नक्कल सफ्टवेयर चलाउनु के हो? |pirate-flag| Piracy ~ पाइरेसी | Sharing ~ साझेदारी | Backup ~ ब्याकअप`}),
wk('What an operating system does ~ अपरेटिङ सिस्टमका काम','It shares out the CPU, the memory, the files and the devices. ~ यसले सीपीयु, मेमोरी, फाइल र उपकरण बाँडफाँट गर्छ।','desktop-computer',{m:[
 what([['Process management','प्रोसेस व्यवस्थापन',['Shares CPU time','सीपीयुको समय बाँड्छ']],['Memory management','मेमोरी व्यवस्थापन',['Shares out RAM','र्‍याम बाँड्छ']],['File management','फाइल व्यवस्थापन',['Keeps files and folders','फाइल र फोल्डर मिलाउँछ']],['Device management','उपकरण व्यवस्थापन',['Looks after printers and disks','प्रिन्टर र डिस्क हेर्छ']],['Security','सुरक्षा',['Checks passwords','पासवर्ड जाँच्छ']]]),
 what([['Multitasking','मल्टिटास्किङ',['One user, many programs at once','एक जना, एकै पटक धेरै प्रोग्राम']],['Multiuser','मल्टियुजर',['Many people on one system','एउटै प्रणालीमा धेरै जना']],['Real time','रियल टाइम',['Answers within a fixed time','तोकिएको समयभित्र उत्तर']],['Batch','ब्याच',['Runs a pile of jobs in turn','कामको थुप्रो पालैपालो']]])],f:`
Which one is an operating system? ~ अपरेटिङ सिस्टम कुन हो? || ⟦Ubuntu⟧ | ⟦Excel⟧ | ⟦Chrome⟧
A car’s airbag needs which system? ~ गाडीको एयरब्यागलाई कस्तो सिस्टम चाहिन्छ? |automobile| Real time ~ रियल टाइम | Batch ~ ब्याच | Multiuser ~ मल्टियुजर
Loading the OS into RAM at the start is... ~ सुरुमा ओएसलाई र्‍याममा राख्नुलाई के भन्छन्? |high-voltage| Booting ~ बुटिङ | Coding ~ कोडिङ | Printing ~ छपाइ
The core part of an operating system is the... ~ अपरेटिङ सिस्टमको मुख्य भागलाई के भन्छन्? |brain| Kernel ~ कर्नेल | Desktop ~ डेस्कटप | Icon ~ आइकन
Which is a mobile operating system? ~ मोबाइल अपरेटिङ सिस्टम कुन हो? |mobile-phone| ⟦Android⟧ | ⟦Ubuntu Server⟧ | ⟦MS-DOS⟧
Two programs wait for each other for ever. This is... ~ दुई प्रोग्रामले एकअर्कालाई सधैँ कुरिरहनु के हो? |hourglass-done| Deadlock ~ डेडलक | Booting ~ बुटिङ | Backup ~ ब्याकअप`}),
wk('Windows and Linux ~ विन्डोज र लिनक्स','GUI: click pictures. CLI: type commands. ~ ⟦GUI⟧: चित्रमा क्लिक। ⟦CLI⟧: आदेश टाइप।','laptop',{m:[
 pairs([['⟦ls⟧','⟦ls⟧',['List the files','फाइलको सूची देखाउँछ']],['⟦cd⟧','⟦cd⟧',['Change folder','फोल्डर फेर्छ']],['⟦mkdir⟧','⟦mkdir⟧',['Make a folder','फोल्डर बनाउँछ']],['⟦rm⟧','⟦rm⟧',['Remove a file','फाइल मेट्छ']],['⟦cp⟧','⟦cp⟧',['Copy a file','फाइल कपी गर्छ']],['⟦pwd⟧','⟦pwd⟧',['Show where you are','अहिलेको फोल्डर देखाउँछ']]],e=>`What does ${e} do in Linux?`,k=>`लिनक्समा ${k} ले के गर्छ?`,'penguin'),
 pairs([['⟦Ctrl + C⟧','⟦Ctrl + C⟧',['Copy','कपी']],['⟦Ctrl + V⟧','⟦Ctrl + V⟧',['Paste','पेस्ट']],['⟦Ctrl + Z⟧','⟦Ctrl + Z⟧',['Undo','अघिल्लोमा फर्काउने']],['⟦Alt + Tab⟧','⟦Alt + Tab⟧',['Switch programs','प्रोग्राम फेर्ने']],['⟦Windows + L⟧','⟦Windows + L⟧',['Lock the screen','स्क्रिन लक']]],e=>`What does ${e} do in Windows?`,k=>`विन्डोजमा ${k} ले के गर्छ?`,'keyboard')],f:`
Which animal is the Linux mascot? ~ लिनक्सको चिह्न कुन जनावर हो? |penguin| Penguin ~ पेन्गुइन | Tiger ~ बाघ | Cow ~ गाई
Who first wrote Linux? ~ लिनक्स पहिले कसले लेखे? || Linus Torvalds ~ लिनस टोर्भाल्ड्स | Bill Gates ~ बिल गेट्स | Ada Lovelace ~ एडा लभलेस
Where do deleted files go first in Windows? ~ विन्डोजमा मेटिएको फाइल पहिले कहाँ जान्छ? |wastebasket| Recycle Bin ~ रिसाइकल बिन | Printer ~ प्रिन्टर | Control Panel ~ कन्ट्रोल प्यानल
Which password is the strongest? ~ सबैभन्दा बलियो पासवर्ड कुन हो? |locked| ⟦Rara#97!Tal⟧ | ⟦123456⟧ | ⟦password⟧`}),
wk('Writing and presenting ~ वर्ड प्रोसेसर र प्रस्तुति','One idea on a slide. Big letters. Few words. ~ एउटा स्लाइड, एउटा कुरा। ठुला अक्षर, थोरै शब्द।','page-facing-up',{m:[
 what([['Mail merge','मेल मर्ज',['One letter for many names','एउटै चिठी धेरै नाममा']],['Header','हेडर',['Text at the top of each page','हरेक पेजको माथिको लेख']],['Footer','फुटर',['Text at the bottom of each page','हरेक पेजको तलको लेख']],['Indent','इन्डेन्ट',['Space before a line starts','लाइन अघिको खाली ठाउँ']],['Template','टेम्प्लेट',['A ready-made design','तयारी नमुना']]]),
 what([['Transition','ट्रान्जिसन',['Effect between two slides','दुई स्लाइडबीचको प्रभाव']],['Animation','एनिमेसन',['Movement of things on a slide','स्लाइडभित्रका वस्तुको चाल']],['Slide master','स्लाइड मास्टर',['One design for all slides','सबै स्लाइडको एउटै डिजाइन']],['Speaker notes','स्पिकर नोट',['Reminders only you see','आफूले मात्र देख्ने टिपोट']]])],f:`
Which key saves your work? ~ काम सेभ गर्ने कि कुन हो? |floppy-disk| ⟦Ctrl + S⟧ | ⟦Ctrl + P⟧ | ⟦Ctrl + X⟧
Which key prints your work? ~ छाप्ने कि कुन हो? |printer| ⟦Ctrl + P⟧ | ⟦Ctrl + S⟧ | ⟦Ctrl + Z⟧
Which key starts a slide show? ~ स्लाइड सो सुरु गर्ने कि कुन हो? || ⟦F5⟧ | ⟦F1⟧ | ⟦Esc⟧
Text straight on both sides is... ~ दुवै छेउ सिधा भएको लेख कस्तो हो? || Justified ~ जस्टिफाइड | Left aligned ~ बायाँ मिलाइएको | Centred ~ बीचमा मिलाइएको
Which slide is best for a talk? ~ प्रस्तुतिका लागि राम्रो स्लाइड कुन हो? || Three short points ~ तीन छोटा बुँदा | A full page of text ~ पूरा पेज लेख | Ten small tables ~ दस साना तालिका`}),
wk('Spreadsheets ~ स्प्रेडसिट','Every formula starts with =. A1 is column A, row 1. ~ हरेक सूत्र ⟦=⟧ बाट सुरु हुन्छ। ⟦A1⟧ भनेको लहर ⟦A⟧, पङ्क्ति ⟦1⟧।','bar-chart',{m:[
 ()=>{const [a,b,d]=[R(2,20),R(2,20),R(2,20)];return c([`A1 = ${a}, A2 = ${b}, A3 = ${d}. What does ⟦=SUM(A1:A3)⟧ show?`,`⟦A1 = ${a}, A2 = ${b}, A3 = ${d}⟧। ⟦=SUM(A1:A3)⟧ ले के देखाउँछ?`],K(a+b+d),[K(a+d===a+b+d?1:a+d),K(a+b+d+1)],[`⟦${a} + ${b} + ${d} = ${a+b+d}⟧`],'bar-chart')},
 ()=>{const m=R(5,30),k=R(1,4);return c([`A1 = ${m-k}, A2 = ${m}, A3 = ${m+k}. What does ⟦=AVERAGE(A1:A3)⟧ show?`,`⟦A1 = ${m-k}, A2 = ${m}, A3 = ${m+k}⟧। ⟦=AVERAGE(A1:A3)⟧ ले के देखाउँछ?`],K(m),[K(3*m),K(m+k)],[`⟦${3*m} / 3 = ${m}⟧`],'bar-chart')},
 ()=>{const m=R(20,60);return c([`B2 = ${m}. What does ⟦=IF(B2>=40,"Pass","Fail")⟧ show?`,`⟦B2 = ${m}⟧। ⟦=IF(B2>=40,"Pass","Fail")⟧ ले के देखाउँछ?`],K(m>=40?'Pass':'Fail'),[K(m>=40?'Fail':'Pass'),K('40')],[m>=40?`⟦${m} >= 40⟧`:`⟦${m} < 40⟧`],'trophy')},
 ()=>{const L=few2(1,50).concat(R(51,60));return c([`A1 = ${L[0]}, A2 = ${L[2]}, A3 = ${L[1]}. What does ⟦=MAX(A1:A3)⟧ show?`,`⟦A1 = ${L[0]}, A2 = ${L[2]}, A3 = ${L[1]}⟧। ⟦=MAX(A1:A3)⟧ ले के देखाउँछ?`],K(L[2]),[K(L[0]),K(L[1])],[['The largest number.','सबैभन्दा ठुलो संख्या।']],'bar-chart')},
 ()=>{const a=R(1,8),t=R(1,3);return c([`C1 has ⟦=A1*2⟧. You copy it down ${t} rows. What is it now?`,`⟦C1⟧ मा ⟦=A1*2⟧ छ। ${t} पङ्क्ति तल कपी गर्‍यौ। अब के हुन्छ?`],K(`=A${1+t}*2`),[K('=A1*2'),K(`=B${1+t}*2`)],[['The row number moves with it.','पङ्क्तिको नम्बर सँगै सर्छ।']],'down-arrow')}],f:`
Which one never changes when copied? ~ कपी गर्दा नफेरिने कुन हो? || ⟦$A$1⟧ | ⟦A1⟧ | ⟦A$1:B2⟧
Where a row and a column meet is a... ~ पङ्क्ति र लहर भेटिने ठाउँ के हो? || Cell ~ सेल | Slide ~ स्लाइड | Page ~ पेज
Which chart shows parts of a whole? ~ पूराका भाग देखाउने चार्ट कुन हो? || Pie ~ पाई | Line ~ रेखा | Table ~ तालिका`}),
wk('Software for one kind of work ~ क्षेत्र विशेषका प्रणाली','The same idea everywhere: put data in, get reports out. ~ जहाँ पनि उही: डाटा हाल, प्रतिवेदन निकाल।','school',{m:[
 pairs([['School system','विद्यालय प्रणाली',['Attendance and results','हाजिरी र नतिजा']],['Inventory system','इन्भेन्टरी प्रणाली',['Stock in a shop','पसलको सामान मौज्दात']],['Payroll system','पेरोल प्रणाली',['Salaries of workers','कर्मचारीको तलब']],['Hotel system','होटल प्रणाली',['Room bookings and bills','कोठा बुकिङ र बिल']],['Accounting system','लेखा प्रणाली',['Money in and out','आम्दानी र खर्च']],['Weather system','मौसम प्रणाली',['Rain and storm forecasts','वर्षा र आँधीको पूर्वानुमान']]],e=>`What does a ${e.toLowerCase()} look after?`.replace('a inv','an inv').replace('a acc','an acc'),k=>`${k}ले के हेर्छ?`,'laptop')],s:`
Which data belongs in a school system? ~ विद्यालय प्रणालीमा राखिने डाटा कुन हो? | Roll number ~ रोल नम्बर, Exam marks ~ परीक्षाको अङ्क, Class teacher ~ कक्षा शिक्षक | It is about pupils. ~ यो विद्यार्थीसम्बन्धी हो।
Which data belongs in a hotel system? ~ होटल प्रणालीमा राखिने डाटा कुन हो? | Room number ~ कोठा नम्बर, Check-in date ~ प्रवेश मिति, Guest name ~ पाहुनाको नाम | It is about guests. ~ यो पाहुनासम्बन्धी हो।
Which data belongs in a hospital system? ~ अस्पताल प्रणालीमा राखिने डाटा कुन हो? | Blood group ~ रक्त समूह, Ward number ~ वार्ड नम्बर, Medicine given ~ दिइएको औषधि | It is about patients. ~ यो बिरामीसम्बन्धी हो।`,f:`
A shop has 40 pens, sells 15 and buys 20. The system shows... ~ पसलमा 40 कलम थिए, 15 बिके, 20 किनिए। प्रणालीले कति देखाउँछ? |pen| 45 | 35 | 75
Basic pay Rs. 30000, allowance Rs. 5000, tax Rs. 300. Net pay is... ~ तलब रु. 30000, भत्ता रु. 5000, कर रु. 300। हात लाग्ने कति? |money-bag| Rs. 34700 ~ रु. 34700 | Rs. 35300 ~ रु. 35300 | Rs. 30000 ~ रु. 30000
What is good about computer billing? ~ कम्प्युटर बिलिङको फाइदा के हो? |receipt| Fast and fewer mistakes ~ छिटो र कम गल्ती | It is always free ~ सधैँ निःशुल्क | No power needed ~ विद्युत् नचाहिने
Who should be able to see a patient’s record? ~ बिरामीको विवरण कसले हेर्न पाउनुपर्छ? |hospital| Those treating them ~ उपचार गर्नेले | Everyone online ~ अनलाइनका सबैले | Any shop ~ जुनसुकै पसलले`}),
wk('Programming languages ~ प्रोग्रामिङ भाषा','Machine code, assembly, high level: each step is easier for people. ~ मेसिन कोड, एसेम्ब्ली, उच्च स्तर: मान्छेलाई झन् सजिलो।','laptop',{m:[
 what([['Compiler','कम्पाइलर',['Translates the whole program at once','पूरै प्रोग्राम एकै पटक अनुवाद']],['Interpreter','इन्टरप्रेटर',['Translates one line at a time','एक एक लाइन अनुवाद']],['Assembler','एसेम्बलर',['Turns assembly into machine code','एसेम्ब्लीलाई मेसिन कोड बनाउँछ']]]),
 pairs([['Syntax error','सिन्ट्याक्स त्रुटि',['A semicolon is forgotten','सेमिकोलन छुटेको']],['Semantic error','सिम्यान्टिक त्रुटि',['The meaning of a line is wrong','लाइनको अर्थ मिलेन']],['Run-time error','रन टाइम त्रुटि',['Dividing by zero while running','चल्दाचल्दै 0 ले भाग']],['Logical error','लजिकल त्रुटि',['It runs but the answer is wrong','चल्छ तर उत्तर गलत']]],e=>`Which one is a ${e.toLowerCase()}?`,k=>`${k} कुन हो?`,'bug')],s:`
Which one is a high level language? ~ उच्च स्तरको भाषा कुन हो? | ⟦Python⟧, ⟦Java⟧, ⟦C++⟧ | It looks a little like English. ~ यो अलिअलि अङ्ग्रेजीजस्तो हुन्छ।
Which is true of machine language? ~ मेसिन भाषाबारे सही कुन हो? | Only 0 and 1 ~ 0 र 1 मात्र, Runs without a translator ~ अनुवादक नचाहिने, Hard for people ~ मान्छेलाई गाह्रो | The CPU reads it directly. ~ सीपीयुले सिधै बुझ्छ।
Which is true of assembly language? ~ एसेम्ब्ली भाषाबारे सही कुन हो? | Uses short words like ⟦ADD⟧ ~ ⟦ADD⟧ जस्ता छोटा शब्द, Needs an assembler ~ एसेम्बलर चाहिने | It stands between the two. ~ यो दुईको बीचमा पर्छ।`,f:`
Which language is this course’s main one, made by Dennis Ritchie? ~ डेनिस रिचीले बनाएको भाषा कुन हो? || ⟦C⟧ | ⟦HTML⟧ | ⟦SQL⟧
A mistake in a program is called a... ~ प्रोग्रामको गल्तीलाई के भन्छन्? |bug| Bug ~ बग | Byte ~ बाइट | Bus ~ बस`}),
wk('Algorithms and flowcharts ~ एल्गोरिदम र फ्लोचार्ट','Oval: start. Slanted box: input or output. Box: work. Diamond: question. ~ अण्डाकार: सुरु। ढल्केको: इनपुट वा आउटपुट। बाकस: काम। हिरा: प्रश्न।','world-map',{m:[
 pairs([['Oval','अण्डाकार',['Start or stop','सुरु वा अन्त्य']],['Diamond','हिरा आकार',['A yes or no question','हो वा होइन प्रश्न']],['Rectangle','आयत',['Do some work','काम गर्ने']],['Parallelogram','समानान्तर चतुर्भुज',['Input or output','इनपुट वा आउटपुट']],['Arrow','तीर',['Which way to go','जाने दिशा']]],e=>`In a flowchart, what does the ${e.toLowerCase()} mean?`,k=>`फ्लोचार्टमा ${k}को अर्थ के हो?`),
 ()=>{const a=R(2,9),b=R(2,9),k=R(2,4);return c([`Read A = ${a}, B = ${b}. C = A + B × ${k}. Print C. What prints?`,`⟦A = ${a}, B = ${b}⟧ पढ। ⟦C = A + B × ${k}⟧। ⟦C⟧ छाप। के छापिन्छ?`],K(a+b*k),[K((a+b)*k),K(a+b+k),K(a+b*k+1)],[`⟦${a} + ${b*k} = ${a+b*k}⟧`],'input-numbers')},
 ()=>{const s=R(1,5),e=s+R(2,4);let t=0;for(let i=s;i<=e;i++)t+=i;return c([`S = 0. For I from ${s} to ${e}, add I to S. What is S at the end?`,`⟦S = 0⟧। ⟦I⟧ लाई ${s} देखि ${e} सम्म ⟦S⟧ मा जोड। अन्त्यमा ⟦S⟧ कति?`],K(t),[K(t-e),K(t+e+1),K(e)],[`⟦${Array.from({length:e-s+1},(_,i)=>s+i).join(' + ')} = ${t}⟧`],'counterclockwise-arrows-button')},
 ()=>{const [a,b]=few2(1,50);return c([`If A > B print A, else print B. A = ${a}, B = ${b}. What prints?`,`⟦A > B⟧ भए ⟦A⟧, नत्र ⟦B⟧ छाप। ⟦A = ${a}, B = ${b}⟧। के छापिन्छ?`],K(Math.max(a,b)),[K(Math.min(a,b)),K(a+b)],[['It prints the bigger one.','यसले ठुलो संख्या छाप्छ।']],'right-arrow')}],f:`
An algorithm is... ~ एल्गोरिदम भनेको के हो? || Clear steps to solve a problem ~ समस्या समाधानका स्पष्ट चरण | A kind of computer ~ एक किसिमको कम्प्युटर | A programming error ~ प्रोग्रामको त्रुटि
A good algorithm must... ~ राम्रो एल्गोरिदमले के गर्नैपर्छ? || Come to an end ~ कहिले न कहिले सकिनुपर्छ | Go on for ever ~ सधैँ चलिरहनुपर्छ | Be a secret ~ गोप्य हुनुपर्छ
Pseudocode is written in... ~ सुडोकोड केमा लेखिन्छ? || Simple everyday words ~ सरल बोलीचालीका शब्द | Only 0 and 1 ~ 0 र 1 मात्र | Pictures only ~ चित्र मात्र`}),
wk('Codes for letters ~ अक्षरका कोड','ASCII gives A the number 65. Unicode covers Nepali letters too. ~ ⟦ASCII⟧ मा ⟦A⟧ को नम्बर ⟦65⟧ हो। ⟦Unicode⟧ मा नेपाली पनि हुन्छ।','input-latin-letters',{m:[
 ()=>{const i=R(1,25);return c([`In ASCII, A is 65. What is ${String.fromCharCode(65+i)}?`,`⟦ASCII⟧ मा ⟦A⟧ को मान 65 छ। ⟦${String.fromCharCode(65+i)}⟧ कति?`],K(65+i),[K(64+i),K(66+i)],[`⟦65 + ${i} = ${65+i}⟧`],'input-latin-uppercase')},
 ()=>{const i=R(0,25);return c([`Capital ${String.fromCharCode(65+i)} is ${65+i}. What is small ${String.fromCharCode(97+i)}?`,`ठुलो ⟦${String.fromCharCode(65+i)}⟧ को मान ${65+i} छ। सानो ⟦${String.fromCharCode(97+i)}⟧ को कति?`],K(97+i),[K(65+i+26),K(96+i),K(98+i)],[`⟦${65+i} + 32 = ${97+i}⟧`],'input-latin-lowercase')},
 ()=>{const x=R(10,99),f=k=>[...String(k)].map(d=>pad(+d,4)).join(' ');return c([`Write ${x} in BCD.`,`${x} लाई ⟦BCD⟧ मा लेख।`],K(f(x)),[K(f(x===99?98:x+1)),K(f(x===10?11:x-1)),K(f(x===50?51:50))],[['Four bits for each digit.','हरेक अङ्कलाई चार बिट।']],'input-numbers')}],f:`
How many bits does standard ASCII use? ~ मानक ⟦ASCII⟧ ले कति बिट प्रयोग गर्छ? || 7 | 4 | 32
How many signs can 7 bits show? ~ 7 बिटले कति चिह्न जनाउँछ? || 128 | 14 | 256
Which code lets computers show Nepali letters? ~ नेपाली अक्षर देखाउन कुन कोड चाहिन्छ? |flag-nepal| ⟦Unicode⟧ | ⟦BCD⟧ | ⟦ASCII⟧
In BCD, 9 is... ~ ⟦BCD⟧ मा ⟦9⟧ कसरी लेखिन्छ? || ⟦1001⟧ | ⟦1111⟧ | ⟦0110⟧
How many bits does BCD use for one digit? ~ ⟦BCD⟧ मा एक अङ्कलाई कति बिट चाहिन्छ? || 4 | 8 | 2`}),
wk('C: the shape of a program ~ C: प्रोग्रामको बनोट','Every C program starts at main(). Lines end with ; ~ हरेक ⟦C⟧ प्रोग्राम ⟦main()⟧ बाट सुरु हुन्छ। लाइनको अन्त्यमा ⟦;⟧ हुन्छ।','laptop',{m:[
 pairs([['⟦int⟧','⟦int⟧',['Whole number','पूर्णाङ्क']],['⟦float⟧','⟦float⟧',['Number with a decimal point','दशमलव भएको संख्या']],['⟦char⟧','⟦char⟧',['One letter or sign','एउटा अक्षर वा चिह्न']]],e=>`What does ${e} hold in C?`,k=>`⟦C⟧ मा ${k} ले के राख्छ?`,'package'),
 pairs([['⟦%d⟧','⟦%d⟧',['A whole number','पूर्णाङ्क']],['⟦%f⟧','⟦%f⟧',['A decimal number','दशमलव संख्या']],['⟦%c⟧','⟦%c⟧',['One letter','एउटा अक्षर']],['⟦%s⟧','⟦%s⟧',['A word (string)','शब्द (स्ट्रिङ)']]],e=>`What does ${e} print?`,k=>`${k} ले के छाप्छ?`),
 ()=>{const [a,b]=few2(2,30);return cc(`int a = ${a}, b = ${b};\nprintf("%d", a + b);`,`${a+b}`,[`a + b`,`${a}${b}`])}],f:`
Which line lets you use ⟦printf⟧? ~ ⟦printf⟧ प्रयोग गर्न कुन लाइन चाहिन्छ? || ⟦#include <stdio.h>⟧ | ⟦#include <math.h>⟧ | ⟦import print⟧
Every statement in C ends with... ~ ⟦C⟧ मा हरेक स्टेटमेन्टको अन्त्यमा के हुन्छ? || ⟦;⟧ | ⟦.⟧ | ⟦:⟧
Which name is allowed for a variable? ~ चरको नाम कुन मिल्छ? || ⟦total_1⟧ | ⟦1total⟧ | ⟦total mark⟧
Which name is NOT allowed for a variable? ~ चरको नाम कुन मिल्दैन? || ⟦int⟧ | ⟦age⟧ | ⟦mark2⟧
Which one is a comment in C? ~ ⟦C⟧ मा कमेन्ट कुन हो? || ⟦/* hello */⟧ | ⟦# hello⟧ | ⟦<hello>⟧
⟦\\n⟧ inside ⟦printf⟧ means... ~ ⟦printf⟧ भित्र ⟦\\n⟧ को अर्थ के हो? || New line ~ नयाँ लाइन | The letter n ~ अक्षर ⟦n⟧ | Stop ~ रोक
A value that never changes is a... ~ कहिल्यै नफेरिने मानलाई के भन्छन्? || Constant ~ स्थिराङ्क | Variable ~ चर | Loop ~ लुप`}),
back('Practice stop 2 ~ दोहोर्‍याऔँ २',12,21,'star'),
/* ---- third term ---- */
wk('C: sums and signs ~ C: अपरेटर र इनपुट','/ on two ints drops the decimals. % gives the rest. ~ दुई ⟦int⟧ मा ⟦/⟧ ले दशमलव हटाउँछ। ⟦%⟧ ले शेष दिन्छ।','input-symbols',{m:[
 ()=>{const b=R(2,9),a=b*R(2,9)+R(1,b-1);return cc(`printf("%d", ${a} / ${b});`,`${Math.floor(a/b)}`,[`${(a/b).toFixed(2)}`,`${a%b===Math.floor(a/b)?a:a%b}`],[`⟦${a} = ${b} × ${Math.floor(a/b)} + ${a%b}⟧`])},
 ()=>{const b=R(2,9),a=b*R(2,9)+R(1,b-1);return cc(`printf("%d", ${a} % ${b});`,`${a%b}`,[`${a%b+1}`,`${b+a}`],[`⟦${a} = ${b} × ${Math.floor(a/b)} + ${a%b}⟧`])},
 ()=>{const [a,b]=[R(2,9),R(2,9)],k=R(2,5);return cc(`printf("%d", ${a} + ${b} * ${k});`,`${a+b*k}`,[`${(a+b)*k}`,`${a+b*k+1}`],[`⟦${b} * ${k} = ${b*k}⟧`])},
 ()=>{const a=R(2,30);return cc(`int a = ${a};\na++;\na += 5;\nprintf("%d", a);`,`${a+6}`,[`${a+5}`,`${a+1}`],[`⟦${a} + 1 + 5 = ${a+6}⟧`])},
 ()=>{const a=R(2,30),b=R(0,1);return cc(`int a = ${a}, b;\nb = ${b?'a++':'++a'};\nprintf("%d %d", a, b);`,b?`${a+1} ${a}`:`${a+1} ${a+1}`,[b?`${a+1} ${a+1}`:`${a+1} ${a}`,`${a} ${a}`],[b?['b takes the old value first.','⟦b⟧ ले पहिले पुरानो मान लिन्छ।']:['a grows first, then b takes it.','पहिले ⟦a⟧ बढ्छ, अनि ⟦b⟧ ले लिन्छ।']])}],f:`
Which one checks if two things are equal? ~ दुई चीज बराबर छन् कि भनेर जाँच्ने कुन हो? || ⟦==⟧ | ⟦=⟧ | ⟦!=⟧
Which one means “and” in C? ~ ⟦C⟧ मा “र” कुन हो? || ⟦&&⟧ | ⟦!⟧ | ⟦%⟧
Which line reads a whole number? ~ पूर्णाङ्क पढ्ने लाइन कुन हो? || ⟦scanf("%d", &a);⟧ | ⟦scanf("%d", a);⟧ | ⟦printf("%d", a);⟧
What is the & for in ⟦scanf⟧? ~ ⟦scanf⟧ मा ⟦&⟧ केका लागि हो? || The address of the variable ~ चरको ठेगाना | Adding numbers ~ संख्या जोड्न | Joining words ~ शब्द जोड्न`}),
wk('C: choosing a path ~ C: छनोट','if checks one thing. switch picks from a list. ~ ⟦if⟧ ले एउटा कुरा जाँच्छ। ⟦switch⟧ ले सूचीबाट छान्छ।','world-map',{m:[
 ()=>{const m=R(10,99),g=m>=80?'A':m>=40?'B':'F';return cc(`int m = ${m};\nif (m >= 80) printf("A");\nelse if (m >= 40) printf("B");\nelse printf("F");`,g,['A','B','F'].filter(x=>x!==g),[`⟦m = ${m}⟧`])},
 ()=>{const a=R(2,60);return cc(`int n = ${a};\nif (n % 2 == 0) printf("even");\nelse printf("odd");`,a%2?'odd':'even',[a%2?'even':'odd',`${a}`],[`⟦${a} % 2 = ${a%2}⟧`])},
 ()=>{const d=R(1,4);const L=['','Sun','Mon','Tue'];return cc(`switch (${d}) {\n case 1: printf("Sun"); break;\n case 2: printf("Mon"); break;\n case 3: printf("Tue"); break;\n default: printf("?"); }`,L[d]||'?',shuf(['Sun','Mon','Tue','?'].filter(x=>x!==(L[d]||'?'))).slice(0,2),[d===4?['No case matches, so default runs.','कुनै पनि ⟦case⟧ मिलेन, त्यसैले ⟦default⟧ चल्छ।']:`⟦case ${d}⟧`])},
 ()=>{const a=R(1,40),b=R(1,40);const v=a>10&&b>10;return cc(`int a = ${a}, b = ${b};\nif (a > 10 && b > 10) printf("Yes");\nelse printf("No");`,v?'Yes':'No',[v?'No':'Yes','a b'],[['Both must be true.','दुवै सत्य हुनुपर्छ।']])},
 ()=>{const [a,b]=few2(1,50);return cc(`int a = ${a}, b = ${b};\nprintf("%d", a > b ? a : b);`,`${Math.max(a,b)}`,[`${Math.min(a,b)}`,`${a+b}`],[['It gives the bigger one.','यसले ठुलो दिन्छ।']])}],f:`
What stops a ⟦switch⟧ from running into the next case? ~ ⟦switch⟧ लाई अर्को ⟦case⟧ मा जान केले रोक्छ? || ⟦break⟧ | ⟦stop⟧ | ⟦end⟧
When no case fits, which part runs? ~ कुनै ⟦case⟧ नमिल्दा कुन भाग चल्छ? || ⟦default⟧ | ⟦main⟧ | ⟦else if⟧`}),
wk('C: going round again ~ C: लुप','for: you know how many. while: check first. do while: runs at least once. ~ ⟦for⟧: कति पटक थाहा छ। ⟦while⟧: पहिले जाँच। ⟦do while⟧: कम्तीमा एक पटक।','counterclockwise-arrows-button',{m:[
 ()=>{const k=R(2,5);return cc(`for (i = 1; i <= ${k}; i++)\n  printf("%d ", i);`,Array.from({length:k},(_,i)=>i+1).join(' '),[Array.from({length:k},(_,i)=>i).join(' '),Array.from({length:k-1},(_,i)=>i+1).join(' ')],[`⟦i = 1 … ${k}⟧`])},
 ()=>{const k=R(3,8);return cc(`int s = 0;\nfor (i = 1; i <= ${k}; i++)\n  s = s + i;\nprintf("%d", s);`,`${k*(k+1)/2}`,[`${k}`,`${k*(k-1)/2===k?k+20:k*(k-1)/2}`],[`⟦1 + … + ${k} = ${k*(k+1)/2}⟧`])},
 ()=>{const a=R(1,4),d=R(2,4),k=R(2,3);const L=Array.from({length:k+1},(_,i)=>a+i*d);return cc(`int i = ${a};\nwhile (i <= ${L[k]}) {\n  printf("%d ", i);\n  i = i + ${d}; }`,L.join(' '),[L.slice(0,-1).join(' '),L.map(x=>x+1).join(' ')],[`⟦+ ${d}⟧`])},
 ()=>{const a=R(10,30);return cc(`int i = ${a};\ndo {\n  printf("%d", i);\n  i++;\n} while (i < 5);`,`${a}`,['Nothing',`${a} ${a+1}`],[['It runs once before it checks.','जाँच्नुअघि एक पटक चल्छ।']])},
 ()=>{const k=R(2,5),m=R(2,5);return cc(`int c = 0;\nfor (i = 0; i < ${k}; i++)\n  for (j = 0; j < ${m}; j++)\n    c++;\nprintf("%d", c);`,`${k*m}`,[`${k+m===k*m?k+m+1:k+m}`,`${k*m+k}`],[`⟦${k} × ${m} = ${k*m}⟧`])},
 ()=>{const k=R(3,6);return cc(`for (i = 1; i < 10; i++) {\n  if (i == ${k}) break;\n  printf("%d ", i); }`,Array.from({length:k-1},(_,i)=>i+1).join(' '),[Array.from({length:k},(_,i)=>i+1).join(' '),'1 2 3 4 5 6 7 8 9'],[['break leaves the loop.','⟦break⟧ ले लुपबाट बाहिर निकाल्छ।']])}]}),
wk('C: arrays ~ C: एरे','Counting starts at 0. An array of 5 ends at index 4. ~ गन्ती ⟦0⟧ बाट सुरु। 5 को एरे इन्डेक्स ⟦4⟧ मा सकिन्छ।','card-index-dividers',{m:[
 ()=>{const L=[R(1,20),R(21,40),R(41,60),R(61,80)],i=R(0,3);return cc(`int a[] = {${L.join(', ')}};\nprintf("%d", a[${i}]);`,`${L[i]}`,L.filter((_,j)=>j!==i).sort(()=>Math.abs(i-1)-1).map(String).slice(0,2),[`⟦a[${i}] = ${L[i]}⟧`])},
 ()=>{const L=[R(1,9),R(1,9),R(1,9)],t=L[0]+L[1]+L[2];return cc(`int a[] = {${L.join(', ')}}, s = 0;\nfor (i = 0; i < 3; i++)\n  s += a[i];\nprintf("%d", s);`,`${t}`,[`${L[0]+L[1]}`,`${t+1}`],[`⟦${L.join(' + ')} = ${t}⟧`])},
 ()=>{const k=R(5,30);return c([`An array has ${k} items. What is its last index?`,`एरेमा ${k} वस्तु छन्। अन्तिम इन्डेक्स कति?`],K(k-1),[K(k),K(k+1)],[`⟦${k} - 1 = ${k-1}⟧`],'card-index-dividers')},
 ()=>{const r=R(2,5),k=R(2,6);return c([`How many items fit in ⟦int m[${r}][${k}]⟧?`,`⟦int m[${r}][${k}]⟧ मा कति वस्तु अट्छन्?`],K(r*k),[K(r+k===r*k?r+k+1:r+k),K(r*k+r)],[`⟦${r} × ${k} = ${r*k}⟧`],'card-index-dividers')},
 ()=>{const [x,y]=[[R(1,9),R(10,19)],[R(20,29),R(30,39)]],i=R(0,1),j=R(0,1),M=[x,y];return cc(`int m[2][2] = {{${x}}, {${y}}};\nprintf("%d", m[${i}][${j}]);`.replace(/(\d),(\d)/g,'$1, $2'),`${M[i][j]}`,[`${M[1-i][j]}`,`${M[i][1-j]}`],[[`Row ${i}, column ${j}, counting from 0.`,`0 बाट गन्दा पङ्क्ति ⟦${i}⟧, लहर ⟦${j}⟧।`]])}],f:`
All items of one array must be of... ~ एउटै एरेका सबै वस्तु कस्ता हुनुपर्छ? || The same type ~ एउटै प्रकारका | Different types ~ फरक प्रकारका | Type ⟦char⟧ only ~ ⟦char⟧ मात्र
An array is stored in memory places that are... ~ एरे मेमोरीमा कसरी राखिन्छ? || Side by side ~ सँगसँगै | Far apart ~ टाढा टाढा | On the printer ~ प्रिन्टरमा`}),
wk('C: words ~ C: स्ट्रिङ','A string ends with a hidden \\0. Use string.h. ~ स्ट्रिङको अन्त्यमा लुकेको ⟦\\0⟧ हुन्छ। ⟦string.h⟧ चाहिन्छ।','input-latin-letters',{m:[
 ()=>{const w=pick(['nepal','rara','kathmandu','school','python','river','ilam']);return cc(`char s[] = "${w}";\nprintf("%d", strlen(s));`,`${w.length}`,[`${w.length+1}`,`${w.length-1}`],[['strlen does not count the hidden end mark.','⟦strlen⟧ ले लुकेको अन्त्य चिह्न गन्दैन।']])},
 ()=>{const [a,b]=pick([['Hello','Nepal'],['Good','Day'],['Sun','Rise'],['Book','Shop']]);return cc(`char a[20] = "${a}";\nstrcat(a, "${b}");\nprintf("%s", a);`,`${a}${b}`,[`${b}${a}`,a],[['strcat joins the second to the first.','⟦strcat⟧ ले दोस्रोलाई पहिलोमा जोड्छ।']])},
 ()=>{const w=pick(['rara','ilam','ram','book','moon','sita']),r=[...w].reverse().join('');return cc(`char s[] = "${w}";\nstrrev(s);\nprintf("%s", s);`,r,[w,w.toUpperCase()],[['strrev turns it back to front.','⟦strrev⟧ ले उल्टो बनाउँछ।']])},
 ()=>{const w=pick(['rara','ilam','ram','book','moon','sita']);return cc(`char s[] = "${w}";\nstrupr(s);\nprintf("%s", s);`,w.toUpperCase(),[w,[...w].reverse().join('')],[['strupr makes capital letters.','⟦strupr⟧ ले ठुला अक्षर बनाउँछ।']])},
 ()=>{const w=pick(['nepal','river','school','python']),i=R(0,3);return cc(`char s[] = "${w}";\nprintf("%c", s[${i}]);`,w[i],[...new Set(w)].filter(x=>x!==w[i]).slice(0,2),[`⟦s[${i}] = ${w[i]}⟧`])},
 ()=>{const [a,b]=pick([['cat','cat'],['cat','dog'],['ram','ram'],['sun','sum']]);return c([`What does ⟦strcmp("${a}", "${b}")⟧ give?`,`⟦strcmp("${a}", "${b}")⟧ ले के दिन्छ?`],a===b?K(0):['Not 0','⟦0⟧ बाहेक'],[a===b?K(1):K(0),K('yes')],[['It gives 0 only when both are the same.','दुवै उस्तै भए मात्र ⟦0⟧ दिन्छ।']],'balance-scale')}],f:`
Which file must be included for ⟦strlen⟧? ~ ⟦strlen⟧ का लागि कुन फाइल चाहिन्छ? || ⟦string.h⟧ | ⟦stdio.h⟧ | ⟦math.h⟧
Which one copies a string? ~ स्ट्रिङ कपी गर्ने कुन हो? || ⟦strcpy⟧ | ⟦strcmp⟧ | ⟦strlen⟧
⟦char s[] = "Hi";⟧ takes how many bytes? ~ ⟦char s[] = "Hi";⟧ ले कति बाइट लिन्छ? || 3 | 2 | 1`}),
wk('HTML: text and pictures ~ HTML: लेख र चित्र','Tags open and close: ⟦<b> … </b>⟧ ~ ट्याग खुल्छ र बन्द हुन्छ: ⟦<b> … </b>⟧','globe-with-meridians',{m:[
 pairs([['⟦<h1>⟧','⟦<h1>⟧',['Biggest heading','सबैभन्दा ठुलो शीर्षक']],['⟦<p>⟧','⟦<p>⟧',['Paragraph','अनुच्छेद']],['⟦<br>⟧','⟦<br>⟧',['New line','नयाँ लाइन']],['⟦<img>⟧','⟦<img>⟧',['Picture','चित्र']],['⟦<hr>⟧','⟦<hr>⟧',['A line across the page','पेजभरि तेर्सो रेखा']],['⟦<title>⟧','⟦<title>⟧',['Name on the browser tab','ब्राउजर ट्याबको नाम']]],e=>`What does ${e} make?`,k=>`${k} ले के बनाउँछ?`,'globe-with-meridians'),
 pairs([['⟦<b>⟧','⟦<b>⟧',['Thick letters','बाक्ला अक्षर']],['⟦<i>⟧','⟦<i>⟧',['Slanting letters','ढल्केका अक्षर']],['⟦<u>⟧','⟦<u>⟧',['A line under the words','शब्दमुनि धर्को']],['⟦<sub>⟧','⟦<sub>⟧',['Small and low, as in H₂O','सानो र तल, जस्तै H₂O']],['⟦<sup>⟧','⟦<sup>⟧',['Small and high, as in x²','सानो र माथि, जस्तै x²']]],e=>`What do letters inside ${e} look like?`,k=>`${k} भित्रका अक्षर कस्ता देखिन्छन्?`)],f:`
HTML stands for... ~ ⟦HTML⟧ को पूरा रूप कुन हो? || ⟦HyperText Markup Language⟧ | ⟦High Text Machine Language⟧ | ⟦Home Tool Main Line⟧
Which attribute gives the picture file? ~ चित्रको फाइल कुन एट्रिब्युटले दिन्छ? |framed-picture| ⟦src⟧ | ⟦href⟧ | ⟦alt⟧
Which attribute helps blind users know a picture? ~ दृष्टिविहीनलाई चित्र बुझाउने एट्रिब्युट कुन हो? |framed-picture| ⟦alt⟧ | ⟦src⟧ | ⟦width⟧
What people see on the page goes inside... ~ पेजमा देखिने कुरा केभित्र राखिन्छ? || ⟦<body>⟧ | ⟦<head>⟧ | ⟦<title>⟧
Which program shows web pages? ~ वेब पेज देखाउने प्रोग्राम कुन हो? || Browser ~ ब्राउजर | Compiler ~ कम्पाइलर | Printer ~ प्रिन्टर
Which one is a content management system? ~ कन्टेन्ट म्यानेजमेन्ट सिस्टम कुन हो? || ⟦WordPress⟧ | ⟦Google⟧ | ⟦Linux⟧`}),
wk('HTML: links, lists, tables, forms ~ HTML: लिङ्क, सूची, तालिका, फारम','ul has dots, ol has numbers. tr is a row, td a cell. ~ ⟦ul⟧ मा थोप्ला, ⟦ol⟧ मा अङ्क। ⟦tr⟧ पङ्क्ति, ⟦td⟧ कोठा।','link',{m:[
 pairs([['⟦<a>⟧','⟦<a>⟧',['Link','लिङ्क']],['⟦<ul>⟧','⟦<ul>⟧',['List with dots','थोप्ला भएको सूची']],['⟦<ol>⟧','⟦<ol>⟧',['List with numbers','अङ्क भएको सूची']],['⟦<table>⟧','⟦<table>⟧',['Table','तालिका']],['⟦<form>⟧','⟦<form>⟧',['A place to fill in details','विवरण भर्ने फारम']],['⟦<video>⟧','⟦<video>⟧',['Film player','भिडियो']]],e=>`What does ${e} make?`,k=>`${k} ले के बनाउँछ?`,'globe-with-meridians'),
 pairs([['⟦type="text"⟧','⟦type="text"⟧',['A line to type in','लेख्ने लाइन']],['⟦type="radio"⟧','⟦type="radio"⟧',['Choose only one','एउटा मात्र छान्ने']],['⟦type="checkbox"⟧','⟦type="checkbox"⟧',['Choose many','धेरै छान्न मिल्ने']],['⟦type="password"⟧','⟦type="password"⟧',['Letters shown as dots','अक्षर थोप्ला देखिने']],['⟦type="submit"⟧','⟦type="submit"⟧',['Button that sends the form','फारम पठाउने बटन']]],e=>`In a form, what is ${e}?`,k=>`फारममा ${k} के हो?`),
 ()=>{const r=R(2,5),k=R(2,5);return c([`A table has ${r} rows of ${k} cells. How many ⟦<td>⟧ tags are needed?`,`तालिकामा ${r} पङ्क्ति, हरेकमा ${k} कोठा छन्। कति ⟦<td>⟧ चाहिन्छ?`],`${r*k}`,[`${r+k===r*k?r+k+1:r+k}`,`${r*k+r}`],[`${r} × ${k} = ${r*k}`],'input-numbers')}],f:`
Which attribute tells a link where to go? ~ लिङ्क कहाँ जाने भन्ने एट्रिब्युट कुन हो? |link| ⟦href⟧ | ⟦src⟧ | ⟦alt⟧
Which one joins two cells side by side? ~ सँगैका दुई कोठा जोड्ने कुन हो? || ⟦colspan⟧ | ⟦rowspan⟧ | ⟦border⟧
Which one joins two cells one above the other? ~ तलमाथिका दुई कोठा जोड्ने कुन हो? || ⟦rowspan⟧ | ⟦colspan⟧ | ⟦width⟧
Which tag is a heading cell in a table? ~ तालिकाको शीर्षक कोठा कुन ट्याग हो? || ⟦<th>⟧ | ⟦<td>⟧ | ⟦<tr>⟧
Which HTML5 tag is for drawing with code? ~ कोडले चित्र कोर्ने ⟦HTML5⟧ ट्याग कुन हो? |artist-palette| ⟦<canvas>⟧ | ⟦<audio>⟧ | ⟦<nav>⟧
In ⟦www.example.com.np⟧, ⟦.np⟧ stands for... ~ ⟦www.example.com.np⟧ मा ⟦.np⟧ ले के जनाउँछ? |flag-nepal| Nepal ~ नेपाल | New page ~ नयाँ पेज | Network ~ नेटवर्क`}),
wk('CSS: style and colour ~ CSS: रूप र रङ','⟦selector { property: value; }⟧ ~ ⟦selector { property: value; }⟧'.replace('⟦selector { property: value; }⟧ ~','⟦selector { property: value; }⟧ ~'),'artist-palette',{m:[
 pairs([['⟦color⟧','⟦color⟧',['Colour of the letters','अक्षरको रङ']],['⟦background⟧','⟦background⟧',['Colour behind','पछाडिको रङ']],['⟦font-size⟧','⟦font-size⟧',['Size of the letters','अक्षरको आकार']],['⟦text-align⟧','⟦text-align⟧',['Left, right or centre','बायाँ, दायाँ वा बीच']],['⟦border⟧','⟦border⟧',['Line around a box','बाकस वरिपरिको रेखा']],['⟦margin⟧','⟦margin⟧',['Space outside a box','बाकसबाहिरको खाली ठाउँ']],['⟦padding⟧','⟦padding⟧',['Space inside a box','बाकसभित्रको खाली ठाउँ']]],e=>`What does ${e} change?`,k=>`${k} ले के फेर्छ?`,'artist-palette'),
 pairs([['Inline CSS','इनलाइन ⟦CSS⟧',['Inside one tag, with style=','एउटै ट्यागभित्र, ⟦style=⟧ मा']],['Internal CSS','इन्टर्नल ⟦CSS⟧',['Inside style tags in the head','⟦head⟧ को ⟦style⟧ ट्यागभित्र']],['External CSS','एक्सटर्नल ⟦CSS⟧',['In its own .css file','छुट्टै ⟦.css⟧ फाइलमा']]],e=>`Where is ${e.replace('Inline','inline').replace('Internal','internal').replace('External','external')} written?`,k=>`${k} कहाँ लेखिन्छ?`)],f:`
CSS stands for... ~ ⟦CSS⟧ को पूरा रूप कुन हो? || ⟦Cascading Style Sheets⟧ | ⟦Computer Style System⟧ | ⟦Colour Sheet Set⟧
Which rule makes every paragraph blue? ~ सबै अनुच्छेद निलो बनाउने नियम कुन हो? || ⟦p { color: blue; }⟧ | ⟦p = blue⟧ | ⟦<p blue>⟧
How do you pick the class ⟦card⟧ in CSS? ~ ⟦CSS⟧ मा ⟦card⟧ क्लास कसरी छानिन्छ? || ⟦.card⟧ | ⟦#card⟧ | ⟦card!⟧
How do you pick the id ⟦top⟧ in CSS? ~ ⟦CSS⟧ मा ⟦top⟧ आइडी कसरी छानिन्छ? || ⟦#top⟧ | ⟦.top⟧ | ⟦@top⟧
Which CSS is best for a site of 50 pages? ~ 50 पेजको साइटलाई कुन ⟦CSS⟧ राम्रो हुन्छ? || External ~ एक्सटर्नल | Inline ~ इनलाइन | None ~ कुनै होइन
The colour ⟦#FF0000⟧ is... ~ रङ ⟦#FF0000⟧ कुन हो? |red-circle| Red ~ रातो | Green ~ हरियो | Blue ~ निलो`}),
wk('Multimedia ~ मल्टिमिडिया','Text, picture, sound, film and movement together. ~ लेख, चित्र, ध्वनि, भिडियो र एनिमेसन सँगै।','clapper-board',{s:`
Which one is a picture file? ~ चित्रको फाइल कुन हो? | ⟦cat.jpg⟧, ⟦logo.png⟧, ⟦map.bmp⟧ | JPG PNG and BMP hold pictures. ~ ⟦JPG PNG BMP⟧ मा चित्र हुन्छ।
Which one is a sound file? ~ ध्वनिको फाइल कुन हो? | ⟦song.mp3⟧, ⟦bell.wav⟧ | MP3 and WAV hold sound. ~ ⟦MP3 WAV⟧ मा ध्वनि हुन्छ।
Which one is a video file? ~ भिडियोको फाइल कुन हो? | ⟦trip.mp4⟧, ⟦film.avi⟧, ⟦clip.mov⟧ | MP4 AVI and MOV hold video. ~ ⟦MP4 AVI MOV⟧ मा भिडियो हुन्छ।`,m:[
 ()=>{const f=pick([10,12,24,25,30]),t=R(2,20);return c([`A film runs at ${f} frames a second. How many frames are in ${t} s?`,`भिडियोमा प्रति सेकेन्ड ${f} फ्रेम छन्। ${t} सेकेन्डमा कति?`],`${f*t}`,[`${f+t}`,`${f*t+f}`,`${f*t-f}`],[`${f} × ${t} = ${f*t}`],'film-frames')},
 ()=>{const w=R(2,20)*10,h=R(2,20)*10;return c([`A picture is ${w} by ${h} pixels. How many pixels in all?`,`चित्र ${w} गुणा ${h} पिक्सेलको छ। जम्मा कति पिक्सेल?`],`${w*h}`,[`${w+h}`,`${w*h+w*10}`],[`${w} × ${h} = ${w*h}`],'framed-picture')}],f:`
Multimedia where you choose what comes next is... ~ आफूले छानेर अघि बढ्ने मल्टिमिडिया कस्तो हो? |video-game| Interactive ~ अन्तरक्रियात्मक | Linear ~ रेखीय | Silent ~ मौन
A cinema film is multimedia that is... ~ हलमा हेर्ने चलचित्र कस्तो मल्टिमिडिया हो? |clapper-board| Linear ~ रेखीय | Interactive ~ अन्तरक्रियात्मक | Text only ~ लेख मात्र
Which one helps pilots learn safely? ~ पाइलटलाई सुरक्षित रूपमा सिकाउने कुन हो? |airplane| Flight simulator ~ उडान सिमुलेटर | Spreadsheet ~ स्प्रेडसिट | Printer ~ प्रिन्टर
Making a file smaller is called... ~ फाइल सानो बनाउनुलाई के भन्छन्? || Compression ~ कम्प्रेसन | Expansion ~ विस्तार | Booting ~ बुटिङ
Wearing a headset to walk in a made-up world is... ~ हेडसेट लगाएर काल्पनिक संसारमा हिँड्नु के हो? || Virtual reality ~ भर्चुअल रियालिटी | Word processing ~ वर्ड प्रोसेसिङ | Payroll ~ पेरोल`}),
wk('Staying safe and the law ~ सूचना सुरक्षा र साइबर कानुन','Think before you click. Never share a password or a code. ~ क्लिक गर्नुअघि सोच। पासवर्ड वा कोड कसैलाई नदेऊ।','shield',{m:[
 what([['Phishing','फिसिङ',['Fake message to steal passwords','पासवर्ड चोर्ने नक्कली सन्देश']],['Worm','वर्म',['Spreads by itself in a network','नेटवर्कमा आफैँ फैलिन्छ']],['Trojan','ट्रोजन',['Looks useful, does harm','उपयोगी देखिने तर हानि गर्ने']],['Ransomware','र्‍यान्समवेयर',['Locks files and asks for money','फाइल लक गरी पैसा माग्छ']],['Spyware','स्पाइवेयर',['Watches you in secret','लुकेर निगरानी गर्छ']],['Firewall','फायरवाल',['Blocks unwanted traffic','नचाहिने डाटा रोक्छ']]]),
 what([['Copyright','प्रतिलिपि अधिकार',['Protects books, songs and code','किताब, गीत र कोड जोगाउँछ']],['Patent','पेटेन्ट',['Protects an invention','आविष्कार जोगाउँछ']],['Trademark','ट्रेडमार्क',['Protects a name or logo','नाम वा लोगो जोगाउँछ']]])],s:`
Which one is safe? ~ सुरक्षित काम कुन हो? | Updating your phone ~ फोन अपडेट गर्नु, Using two-step login ~ दुई चरणको लगइन, Keeping a backup ~ ब्याकअप राख्नु | It lowers the risk. ~ यसले जोखिम घटाउँछ।
Which one is risky? ~ जोखिमपूर्ण काम कुन हो? | Sharing your OTP ~ ओटीपी कसैलाई दिनु, One password for all ~ सबैमा एउटै पासवर्ड, Opening strange links ~ नचिनेको लिङ्क खोल्नु | It lets thieves in. ~ यसले चोरलाई बाटो दिन्छ।`,f:`
Nepal’s Electronic Transactions Act is from... ~ नेपालको विद्युतीय कारोबार ऐन कहिलेको हो? |classical-building| 2063 BS ~ वि.सं. 2063 | 2007 BS ~ वि.सं. 2007 | 2080 BS ~ वि.सं. 2080
What does a digital signature prove? ~ डिजिटल हस्ताक्षरले के प्रमाणित गर्छ? |pen| Who sent it, and that it is unchanged ~ पठाउने को हो र नबदलिएको | The sender’s height ~ पठाउनेको उचाइ | The price of a phone ~ फोनको मूल्य
The CIA of security: confidentiality, integrity and... ~ सुरक्षाका तीन आधार: गोपनीयता, शुद्धता र... || Availability ~ उपलब्धता | Artwork ~ कला | Airport ~ विमानस्थल
Someone is bullied online. What is the best first step? ~ कसैलाई अनलाइनमा सताइयो। पहिलो राम्रो कदम कुन हो? |handshake| Save proof, tell a trusted adult ~ प्रमाण राखी विश्वासिलो मान्छेलाई भन्ने | Send insults back ~ गाली फर्काउने | Keep it secret ~ लुकाउने
In Nepal, online crime can be reported to the... ~ नेपालमा अनलाइन अपराधको उजुरी कहाँ दिने? |police-officer| Cyber Bureau of the police ~ प्रहरीको साइबर ब्युरो | Post office ~ हुलाक | Weather office ~ मौसम कार्यालय`})
];
}
