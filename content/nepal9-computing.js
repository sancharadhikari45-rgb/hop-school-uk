/* NEPAL CLASS 9 COMPUTER SCIENCE, a whole school year: 32 weeks, five lessons in every week.
   Follows the seven units of the government computer science curriculum for Class 9. It is an optional subject in Nepal.
   Code is written between ⟦ and ⟧: it stays the same in both languages, digits too.
   Never move a week: saved progress uses its number. */
{
const {wk:week,back} = KIT.NP(109,'computing'), {R,pick,shuf} = KIT;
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

COURSE[109].computing = [
/* ---- first term ---- */
wk('How a computer works ~ कम्प्युटरले कसरी काम गर्छ','Input, process, output, storage. ~ इनपुट, प्रोसेस, आउटपुट, भण्डारण।','desktop-computer',{m:[what([['Input','इनपुट',['Data that goes in','भित्र पठाइने डाटा']],['Process','प्रोसेस',['Work done on the data','डाटामाथि गरिने काम']],['Output','आउटपुट',['The result that comes out','बाहिर आउने नतिजा']],['Storage','भण्डारण',['Keeping data for later','पछिका लागि डाटा राख्नु']]],'desktop-computer')],s:`
Which one is hardware? ~ हार्डवेयर कुन हो? | Keyboard ~ किबोर्ड, Monitor ~ मोनिटर, Hard disk ~ हार्ड डिस्क | You can touch it. ~ यसलाई छुन सकिन्छ।
Which one is software? ~ सफ्टवेयर कुन हो? | A game ~ गेम, A web browser ~ वेब ब्राउजर, Windows ~ विन्डोज | It is a set of instructions. ~ यो निर्देशनको समूह हो।`,f:`
You type 5 + 3 and see 8. What is the output? ~ 5 + 3 टाइप गर्दा 8 देखियो। आउटपुट कुन हो? |abacus| 8 | 5 | +
What is raw facts called? ~ कच्चा तथ्यलाई के भनिन्छ? || Data ~ डाटा | Information ~ सूचना | Memory ~ मेमोरी
Data that has been worked on and has meaning is... ~ प्रोसेस भई अर्थ दिने डाटा के हो? || Information ~ सूचना | Hardware ~ हार्डवेयर | A cable ~ तार
Which word means a computer does not get tired? ~ कम्प्युटर नथाक्ने गुणलाई के भनिन्छ? || Diligence ~ निरन्तरता | Speed ~ गति | Storage ~ भण्डारण
A computer gives a wrong answer because you typed wrong data. This is... ~ गलत डाटा हाल्दा गलत नतिजा आउनु के हो? || Garbage in, garbage out ~ गलत इनपुट, गलत आउटपुट | A virus always ~ सधैँ भाइरस | A power cut ~ बिजुली जानु
What can a computer not do by itself? ~ कम्प्युटरले आफैँ के गर्न सक्दैन? || Have feelings ~ भावना राख्न | Add fast ~ छिटो जोड्न | Store photos ~ फोटो राख्न`}),
wk('Input devices ~ इनपुट उपकरण','Input devices send data into the computer. ~ इनपुट उपकरणले कम्प्युटरभित्र डाटा पठाउँछ।','keyboard',{m:[what([['Keyboard','किबोर्ड',['Types letters and numbers','अक्षर र अङ्क टाइप गर्ने']],['Mouse','माउस',['Points and clicks','देखाउने र क्लिक गर्ने']],['Scanner','स्क्यानर',['Copies paper into a file','कागजलाई फाइलमा उतार्ने']],['Microphone','माइक्रोफोन',['Takes in sound','आवाज लिने']],['Webcam','वेबक्याम',['Takes in live video','प्रत्यक्ष भिडियो लिने']],['Joystick','जोयस्टिक',['Moves things in games','गेममा चाल दिने']]])],s:`
Which one is an input device? ~ इनपुट उपकरण कुन हो? | Keyboard ~ किबोर्ड, Mouse ~ माउस, Scanner ~ स्क्यानर | It sends data in. ~ यसले डाटा भित्र पठाउँछ।
Which one is not an input device? ~ इनपुट उपकरण नभएको कुन हो? | Printer ~ प्रिन्टर, Speaker ~ स्पिकर | It gives results out. ~ यसले नतिजा बाहिर दिन्छ।`,f:`
Which reader is used on shop goods? ~ पसलको सामानमा कुन रिडर प्रयोग हुन्छ? |shopping-cart| Barcode reader ~ बारकोड रिडर | Joystick ~ जोयस्टिक | Webcam ~ वेबक्याम
Which one reads answer sheets with dark circles? ~ गोलो भरिएको उत्तरपुस्तिका पढ्ने उपकरण कुन हो? |memo| OMR | GPS | RAM
Which one reads the special ink on bank cheques? ~ चेकको विशेष मसी पढ्ने उपकरण कुन हो? |bank| MICR | OMR | LCD
A finger opens your phone. Which device reads it? ~ औँलाले फोन खुल्छ। कुन उपकरणले पढ्छ? |mobile-phone| Fingerprint reader ~ फिङ्गरप्रिन्ट रिडर | Speaker ~ स्पिकर | Charger ~ चार्जर
A touch screen is... ~ टच स्क्रिन कस्तो उपकरण हो? |mobile-phone| Both input and output ~ इनपुट र आउटपुट दुवै | Only output ~ आउटपुट मात्र | Only storage ~ भण्डारण मात्र`}),
wk('The CPU and the motherboard ~ सीपीयू र मदरबोर्ड','CPU = ALU + CU + registers. ~ सीपीयू = ALU + CU + रजिस्टर।','gear',{m:[what([['ALU','ALU',['Does sums and compares','हिसाब र तुलना गर्ने भाग']],['Control unit','कन्ट्रोल युनिट',['Directs all the parts','सबै भागलाई निर्देशन दिने']],['Register','रजिस्टर',['Tiny, very fast store in the CPU','सीपीयूभित्रको सानो, छिटो भण्डार']],['Motherboard','मदरबोर्ड',['Main board that joins all parts','सबै भाग जोड्ने मुख्य बोर्ड']],['Data bus','डाटा बस',['Path that carries data','डाटा बोक्ने बाटो']]],'gear')],f:`
What does CPU stand for? ~ CPU को पूरा रूप कुन हो? || Central Processing Unit ~ सेन्ट्रल प्रोसेसिङ युनिट | Computer Power Unit ~ कम्प्युटर पावर युनिट | Copy Print Undo ~ कपी प्रिन्ट अन्डु
Which part is called the brain of the computer? ~ कम्प्युटरको मस्तिष्क भनेर कसलाई भनिन्छ? |brain| CPU | Mouse ~ माउस | Monitor ~ मोनिटर
What does ALU stand for? ~ ALU को पूरा रूप कुन हो? || Arithmetic Logic Unit ~ अरिथ्मेटिक लजिक युनिट | All Lights Used ~ अल लाइट युज्ड | Auto Load Undo ~ अटो लोड अन्डु
CPU speed is measured in... ~ सीपीयूको गति केमा नापिन्छ? || GHz (gigahertz) ~ गिगाहर्ज (GHz) | Kilograms ~ किलोग्राम | Litres ~ लिटर
Which part would work out 7 > 4? ~ 7 > 4 ठिक हो कि होइन, कुन भागले जाँच्छ? || ALU | Data bus ~ डाटा बस | Speaker ~ स्पिकर
What cools a hot CPU? ~ तातिएको सीपीयूलाई केले चिस्याउँछ? || A fan and heat sink ~ पङ्खा र हिट सिङ्क | A keyboard ~ किबोर्ड | Water from a tap ~ धाराको पानी
What do four cores let a CPU do? ~ चार कोर भएको सीपीयूले के गर्न सक्छ? || Several tasks at the same time ~ एकै पटक धेरै काम | Only one task a day ~ दिनमा एउटा काम | Nothing ~ केही पनि होइन
The steps of a CPU are fetch, decode and... ~ सीपीयूको चरण: ल्याउने, बुझ्ने, अनि... || Execute ~ गर्ने (एक्जिक्युट) | Sleep ~ सुत्ने | Paint ~ रङ्ग्याउने`}),
wk('Memory and storage ~ मेमोरी र भण्डारण','8 bits = 1 byte. 1024 bytes = 1 KB. ~ 8 बिट = 1 बाइट। 1024 बाइट = 1 KB।','floppy-disk',{m:[
 ()=>{const b=R(2,20);return c([`How many bits are in ${b} bytes?`,`${b} बाइटमा कति बिट हुन्छन्?`],b*8,[b*4,b*10,b*8+8],[`${b} × 8 = ${b*8}`])},
 ()=>{const k=R(2,9),[a,b]=pick([['KB','bytes'],['MB','KB'],['GB','MB'],['TB','GB']]);return c([`How many ${b} are in ${k} ${a}?`,`${k} ${a} मा कति ${b==='bytes'?'बाइट':b} हुन्छन्?`],k*1024,[k*1000,k*8,k*1024+24],[`${k} × 1024 = ${k*1024}`])},
 ()=>{const [s,g]=[pick([2,4,5]),pick([1,2,4,8])];return c([`One song is ${s} MB. How many fit in ${g} GB (about ${g*1000} MB)?`,`एउटा गीत ${s} MB को छ। ${g} GB (करिब ${g*1000} MB) मा कति अट्छन्?`],g*1000/s,[g*1000*s,g*1000/s+100,g*100],[`${g*1000} ÷ ${s} = ${g*1000/s}`],'musical-notes')}],s:`
Which one is primary memory? ~ प्राथमिक मेमोरी कुन हो? | RAM, ROM, Cache ~ क्यास | The CPU uses it directly. ~ सीपीयूले यसलाई सिधै चलाउँछ।
Which one is secondary storage? ~ सहायक भण्डारण कुन हो? | Hard disk ~ हार्ड डिस्क, Pen drive ~ पेनड्राइभ, SSD, Memory card ~ मेमोरी कार्ड | It keeps files when power is off. ~ बिजुली गए पनि फाइल रहन्छ।`,f:`
Which memory is lost when power goes off? ~ बिजुली जाँदा कुन मेमोरी मेटिन्छ? |high-voltage| RAM | ROM | SSD
Which memory holds the start-up program? ~ कम्प्युटर सुरु गर्ने प्रोग्राम कुन मेमोरीमा हुन्छ? || ROM | RAM | DVD
Which one is the smallest unit? ~ सबैभन्दा सानो एकाइ कुन हो? || Bit ~ बिट | Byte ~ बाइट | KB
Which one is the biggest? ~ सबैभन्दा ठुलो कुन हो? || 1 TB | 1 GB | 1 MB
Why is an SSD faster than a hard disk? ~ SSD हार्ड डिस्कभन्दा किन छिटो हुन्छ? || It has no moving parts ~ घुम्ने भाग हुँदैन | It is heavier ~ गह्रौँ हुन्छ | It is round ~ गोलो हुन्छ`}),
wk('Output devices and ports ~ आउटपुट उपकरण र पोर्ट','Match the plug with its port. ~ प्लग र पोर्ट मिलाऊ।','printer',{m:[what([['Monitor','मोनिटर',['Shows text and pictures','अक्षर र चित्र देखाउने']],['Printer','प्रिन्टर',['Puts work on paper','कागजमा छाप्ने']],['Speaker','स्पिकर',['Gives out sound','आवाज दिने']],['Projector','प्रोजेक्टर',['Shows a big picture on a wall','भित्तामा ठुलो चित्र देखाउने']],['Plotter','प्लटर',['Draws very big maps and plans','ठुला नक्सा कोर्ने']]]),what([['USB port','USB पोर्ट',['Pen drive, mouse, charger','पेनड्राइभ, माउस, चार्जर']],['HDMI port','HDMI पोर्ट',['Picture and sound to a TV','टिभीमा चित्र र आवाज']],['Ethernet port','इथरनेट पोर्ट',['Network cable','नेटवर्कको तार']],['Audio jack','अडियो ज्याक',['Headphones','हेडफोन']]])],f:`
Which printer uses a powder called toner? ~ टोनर धुलो प्रयोग गर्ने प्रिन्टर कुन हो? |printer| Laser ~ लेजर | Inkjet ~ इन्कजेट | Dot matrix ~ डट म्याट्रिक्स
A paper print is called a... ~ कागजमा छापिएको नतिजालाई के भनिन्छ? || Hard copy ~ हार्ड कपी | Soft copy ~ सफ्ट कपी | Copyright ~ प्रतिलिपि अधिकार
What you see on a screen is a... ~ पर्दामा देखिने नतिजालाई के भनिन्छ? || Soft copy ~ सफ्ट कपी | Hard copy ~ हार्ड कपी | Hard disk ~ हार्ड डिस्क
The tiny dots that make a picture are... ~ चित्र बनाउने साना थोप्ला के हुन्? || Pixels ~ पिक्सेल | Bytes ~ बाइट | Ports ~ पोर्ट`}),
wk('System software and apps ~ सिस्टम र एप्लिकेसन सफ्टवेयर','System software runs the machine. Apps do your jobs. ~ सिस्टम सफ्टवेयरले मेसिन चलाउँछ, एपले तिम्रो काम गर्छ।','optical-disk',{s:`
Which one is system software? ~ सिस्टम सफ्टवेयर कुन हो? | Windows ~ विन्डोज, Linux ~ लिनक्स, Device driver ~ डिभाइस ड्राइभर | It runs the computer itself. ~ यसले कम्प्युटर नै चलाउँछ।
Which one is application software? ~ एप्लिकेसन सफ्टवेयर कुन हो? | A word processor ~ वर्ड प्रोसेसर, A photo editor ~ फोटो एडिटर, A spreadsheet ~ स्प्रेडसिट | It does one kind of job for you. ~ यसले तिम्रो एक खास काम गर्छ।`,m:[what([['Open source','खुला स्रोत (ओपन सोर्स)',['Anyone may see and change the code','कोड सबैले हेर्न र फेर्न पाउने']],['Proprietary','स्वामित्व भएको (प्रोप्राइटरी)',['The owner keeps the code closed','धनीले कोड बन्द राख्ने']],['Mobile app','मोबाइल एप',['Installed on a phone','फोनमा राखिने']],['Web app','वेब एप',['Runs inside a browser','ब्राउजरभित्रै चल्ने']]])],f:`
What does OS stand for? ~ OS को पूरा रूप कुन हो? || Operating System ~ अपरेटिङ सिस्टम | Open Screen ~ ओपन स्क्रिन | Only Sound ~ ओन्ली साउन्ड
Which one is open source? ~ खुला स्रोतको सफ्टवेयर कुन हो? || Linux ~ लिनक्स | Windows ~ विन्डोज | macOS ~ म्याक ओएस
Software that cleans, checks or protects a computer is... ~ कम्प्युटर सफा गर्ने र जाँच्ने सफ्टवेयर के हो? |broom| Utility software ~ युटिलिटी सफ्टवेयर | A game ~ गेम | Hardware ~ हार्डवेयर
Using paid software that was copied illegally is... ~ गैरकानुनी रूपमा कपी गरिएको सफ्टवेयर चलाउनु के हो? |warning| Piracy ~ पाइरेसी | Sharing nicely ~ राम्रो बाँडचुँड | Updating ~ अद्यावधिक
What helps a printer talk to the computer? ~ प्रिन्टर र कम्प्युटरलाई कुरा गराउने के हो? |printer| A driver ~ ड्राइभर | A poem ~ कविता | A scanner ~ स्क्यानर`}),
wk('Binary and decimal ~ बाइनरी र डेसिमल','Places: 1, 2, 4, 8, 16, 32. Add where there is a 1. ~ स्थानमान: 1, 2, 4, 8, 16, 32। 1 भएको ठाउँ जोड।','input-numbers',{m:[
 ()=>{const x=R(5,63);return c([`Change binary ${bin(x)} to decimal.`,`बाइनरी ${bin(x)} लाई डेसिमलमा लैजाऊ।`],x,[x+1,x-2,x+4],[[...x.toString(2)].map((d,i,a)=>d==='1'?2**(a.length-1-i):0).filter(Boolean).join(' + ')+` = ${x}`])},
 ()=>{const x=R(5,63);return c([`Change decimal ${x} to binary.`,`डेसिमल ${x} लाई बाइनरीमा लैजाऊ।`],bin(x),[bin(x+1),bin(x-1),bin(x+2)],[['Divide by 2 again and again. Read the remainders upward.','2 ले भाग गर्दै जाऊ। शेष तलबाट माथि पढ।']])},
 ()=>{const k=R(2,8);return c([`How many different values can ${k} bits show?`,`${k} बिटले कति फरक मान देखाउन सक्छ?`],2**k,[2**k-1,2**(k+1),k*2===2**k?6:k*2],[Array(k).fill(2).join(' × ')+` = ${2**k}`])}],f:`
What is the base of the binary system? ~ बाइनरी प्रणालीको आधार कति हो? || 2 | 10 | 8
What is the base of the decimal system? ~ डेसिमल प्रणालीको आधार कति हो? || 10 | 2 | 16
Why do computers use binary? ~ कम्प्युटरले बाइनरी किन प्रयोग गर्छ? |light-bulb| Circuits are either on or off ~ परिपथ अन वा अफ मात्र हुन्छ | It is prettier ~ राम्रो देखिन्छ | It has more digits ~ अङ्क धेरै हुन्छन्`}),
wk('Octal and hexadecimal ~ अक्टल र हेक्साडेसिमल','Octal: groups of 3 bits. Hex: groups of 4 bits. ~ अक्टल: 3 बिटको समूह। हेक्स: 4 बिटको समूह।','input-latin-uppercase',{m:[
 ()=>{const x=R(9,120);return c([`Change decimal ${x} to octal.`,`डेसिमल ${x} लाई अक्टलमा लैजाऊ।`],oct(x),[oct(x+1),oct(x+8),oct(x-1)],[`${x} ÷ 8 = ${Math.floor(x/8)}, R ${x%8}`])},
 ()=>{const x=R(17,250);return c([`Change decimal ${x} to hexadecimal.`,`डेसिमल ${x} लाई हेक्साडेसिमलमा लैजाऊ।`],hex(x),[hex(x+1),hex(x+16),hex(x-1)],[`${x} ÷ 16 = ${Math.floor(x/16)}, R ${x%16}`])},
 ()=>{const x=R(17,250);return c([`Change hexadecimal ${hex(x)} to decimal.`,`हेक्साडेसिमल ${hex(x)} लाई डेसिमलमा लैजाऊ।`],x,[x+1,x-16>0?x-16:x+16,x+10],[`${Math.floor(x/16)} × 16 + ${x%16} = ${x}`])},
 ()=>{const x=R(17,250);return c([`Change binary ${bin(x)} to hexadecimal.`,`बाइनरी ${bin(x)} लाई हेक्साडेसिमलमा लैजाऊ।`],hex(x),[hex(x+1),hex(x+16),hex(x+2)],[[`Groups of four: ${K(x.toString(2).padStart(8,'0').replace(/(.{4})/,'$1 '))}`,`चार चारको समूह: ${K(x.toString(2).padStart(8,'0').replace(/(.{4})/,'$1 '))}`]])},
 ()=>{const d=R(10,15);return c([`Which hexadecimal digit means ${d}?`,`हेक्साडेसिमलमा ${d} लाई कुन अक्षरले जनाउँछ?`],'ABCDEF'[d-10],['ABCDEF'[(d-9)%6],'ABCDEF'[(d-8)%6]],['A = 10, B = 11, C = 12, D = 13, E = 14, F = 15'])},
 ()=>{const x=R(9,63);return c([`Change binary ${bin(x)} to octal.`,`बाइनरी ${bin(x)} लाई अक्टलमा लैजाऊ।`],oct(x),[oct(x+1),oct(x+8),oct(x+2)],[[`Groups of three: ${K(x.toString(2).padStart(6,'0').replace(/(.{3})/,'$1 '))}`,`तीन तीनको समूह: ${K(x.toString(2).padStart(6,'0').replace(/(.{3})/,'$1 '))}`]])}],f:`
Which digit can never be in an octal number? ~ अक्टलमा कहिल्यै नआउने अङ्क कुन हो? || 8 | 7 | 0
What is the base of hexadecimal? ~ हेक्साडेसिमलको आधार कति हो? || 16 | 8 | 6
Where do you often see hex codes like #FF0000? ~ #FF0000 जस्तो हेक्स कोड कहाँ देखिन्छ? |artist-palette| Colours on web pages ~ वेब पेजको रङमा | Bus tickets ~ बसको टिकटमा | Recipes ~ परिकारमा`}),
wk('Adding and subtracting in binary ~ बाइनरी जोड र घटाउ','1 + 1 = 10. Borrow 1 and it becomes 10. ~ 1 + 1 = 10। सापट लिँदा 10 हुन्छ।','plus',{m:[
 ()=>{const [a,b]=[R(2,15),R(2,15)];return c([`${bin(a)} + ${bin(b)} = ? (binary)`,`${bin(a)} + ${bin(b)} = ? (बाइनरी)`],bin(a+b),[bin(a+b+1),bin(a+b-1),bin(a+b+2)],[[`In decimal: ${a} + ${b} = ${a+b}`,`डेसिमलमा: ${a} + ${b} = ${a+b}`]])},
 ()=>{const b=R(1,12),a=b+R(2,15);return c([`${bin(a)} − ${bin(b)} = ? (binary)`,`${bin(a)} − ${bin(b)} = ? (बाइनरी)`],bin(a-b),[bin(a-b+1),bin(a-b-1),bin(a-b+2)],[[`In decimal: ${a} − ${b} = ${a-b}`,`डेसिमलमा: ${a} − ${b} = ${a-b}`]])}],f:`
In binary, 1 + 1 is... ~ बाइनरीमा 1 + 1 कति हुन्छ? || ⟦10⟧ | ⟦2⟧ | ⟦11⟧
In binary, 1 + 1 + 1 is... ~ बाइनरीमा 1 + 1 + 1 कति हुन्छ? || ⟦11⟧ | ⟦3⟧ | ⟦10⟧
In binary, 10 − 1 is... ~ बाइनरीमा ⟦10 − 1⟧ कति हुन्छ? || ⟦1⟧ | ⟦9⟧ | ⟦11⟧
Which part of the CPU adds numbers? ~ सीपीयूको कुन भागले जोड्छ? || ALU | Register ~ रजिस्टर | Bus ~ बस`}),
wk('From idea to file: using a computer well ~ फाइल, फोल्डर र हेरचाह','Name it, save it, back it up. ~ नाम देऊ, सेभ गर, ब्याकअप राख।','open-file-folder',{m:[what([['Ctrl + S',K('Ctrl + S'),['Save','सेभ']],['Ctrl + C',K('Ctrl + C'),['Copy','कपी']],['Ctrl + V',K('Ctrl + V'),['Paste','पेस्ट']],['Ctrl + Z',K('Ctrl + Z'),['Undo','अन्डु']],['Ctrl + P',K('Ctrl + P'),['Print','प्रिन्ट']],['Ctrl + F',K('Ctrl + F'),['Find','खोज्ने']]],'keyboard'),what([['.jpg','⟦.jpg⟧',['A picture','चित्र']],['.mp3','⟦.mp3⟧',['A sound','आवाज']],['.mp4','⟦.mp4⟧',['A video','भिडियो']],['.py','⟦.py⟧',['A Python program','पाइथन प्रोग्राम']],['.html','⟦.html⟧',['A web page','वेब पेज']]].map(x=>[x[0],X(x[1]),x[2]]))],f:`
Which file name is the most useful? ~ सबैभन्दा काम लाग्ने फाइल नाम कुन हो? |open-file-folder| Science report ~ विज्ञान प्रतिवेदन | asdf ~ कखगघ | New file 7 ~ नयाँ फाइल 7
What is a backup? ~ ब्याकअप भनेको के हो? || A second copy kept safe ~ सुरक्षित राखिएको अर्को प्रति | A lost file ~ हराएको फाइल | A fast mouse ~ छिटो माउस
How should you switch off a computer? ~ कम्प्युटर कसरी बन्द गर्ने? || Shut down from the menu ~ मेनुबाट सट डाउन | Pull the plug ~ प्लग तान्ने | Hit it ~ हिर्काउने
What is the healthy way to use a screen? ~ पर्दा हेर्ने स्वस्थ तरिका कुन हो? |glasses| Rest your eyes every 20 minutes ~ हरेक 20 मिनेटमा आँखा आराम | Sit very close ~ धेरै नजिक बस्ने | Work in the dark ~ अँध्यारोमा काम गर्ने`}),
back('First term look back ~ पहिलो त्रैमासिक दोहोर्‍याऔँ',1,10,'star'),
/* ---- second term ---- */
wk('Block programming with Scratch ~ स्क्र्याचमा ब्लक प्रोग्रामिङ','Snap blocks together. The cat does what they say. ~ ब्लक जोड, बिरालोले त्यही गर्छ।','cat-face',{m:[
 ()=>{const [k,s]=[R(2,10),R(2,20)*5];return c([`Repeat ${k}: move ${s} steps. How far does the cat go?`,`${k} पटक दोहोर्‍याऊ: ${s} पाइला जाऊ। बिरालो कति पाइला जान्छ?`],k*s,[k+s,k*s+s,s],[`${k} × ${s} = ${k*s}`],'cat')},
 ()=>{const [k,n]=pick([[3,'triangle'],[4,'square'],[6,'hexagon'],[5,'pentagon'],[8,'octagon']]),e={triangle:'त्रिभुज',square:'वर्ग',hexagon:'षट्भुज',pentagon:'पञ्चभुज',octagon:'अष्टभुज'}[n];return c([`To draw a regular ${n}, how far must the cat turn each time?`,`${e} कोर्न हरेक पटक कति डिग्री मोड्नुपर्छ?`],`${360/k}°`,[`${180-360/k===360/k?45:180-360/k}°`,`${360/k+30}°`],[`360 ÷ ${k} = ${360/k}`],'cat')},
 ()=>{const [a,b]=[R(1,20),R(2,9)];return c([`Set score to ${a}. Change score by ${b}. What is the score?`,`स्कोर ${a} राख। स्कोर ${b} ले बढाऊ। स्कोर कति भयो?`],a+b,[b,a,a+b+1],[`${a} + ${b} = ${a+b}`],'trophy')}],f:`
A character that moves on the Scratch stage is a... ~ स्क्र्याचको मञ्चमा चल्ने पात्रलाई के भनिन्छ? |cat| Sprite ~ स्प्राइट | Script ~ स्क्रिप्ट | Folder ~ फोल्डर
The area where sprites act is the... ~ स्प्राइटले काम गर्ने ठाउँलाई के भनिन्छ? |performing-arts| Stage ~ स्टेज | Desktop ~ डेस्कटप | Port ~ पोर्ट
Which block starts a program? ~ प्रोग्राम सुरु गर्ने ब्लक कुन हो? |triangular-flag| When green flag clicked ~ हरियो झन्डा क्लिक हुँदा | Stop all ~ सबै रोक | Hide ~ लुकाऊ
Which block does something again and again without end? ~ सधैँ दोहोर्‍याउने ब्लक कुन हो? || Forever ~ फरएभर (सधैँ) | Wait 1 second ~ 1 सेकेन्ड पर्ख | Say hello ~ नमस्ते भन
Which block group has “if ... then”? ~ “यदि ... भने” ब्लक कुन समूहमा हुन्छ? || Control ~ कन्ट्रोल | Sound ~ साउन्ड | Looks ~ लुक्स
Sprites wear different looks called... ~ स्प्राइटका फरक रूपलाई के भनिन्छ? |t-shirt| Costumes ~ कस्ट्युम | Files ~ फाइल | Ports ~ पोर्ट`}),
wk('micro:bit and Arduino ~ माइक्रोबिट र आर्डुइनो','Sensor in, decision, light or motor out. ~ सेन्सरले लिन्छ, बोर्डले सोच्छ, बत्ती वा मोटर चल्छ।','robot',{s:`
Which one is a sensor (input)? ~ सेन्सर (इनपुट) कुन हो? | Light sensor ~ प्रकाश सेन्सर, Temperature sensor ~ तापक्रम सेन्सर, Push button ~ बटन | It tells the board what is happening. ~ यसले बोर्डलाई खबर दिन्छ।
Which one is an output part? ~ आउटपुट भाग कुन हो? | LED light ~ LED बत्ती, Motor ~ मोटर, Buzzer ~ बजर | The board switches it on. ~ बोर्डले यसलाई चलाउँछ।`,f:`
How many small LEDs are on a micro:bit front? ~ माइक्रोबिटको अगाडि कति LED हुन्छन्? || 25 | 5 | 100
A micro:bit has two buttons. They are called... ~ माइक्रोबिटका दुई बटनको नाम के हो? || A, B | X, Y | 1, 2
What is an Arduino UNO? ~ आर्डुइनो युनो के हो? |robot| A small programmable board ~ प्रोग्राम गर्न मिल्ने सानो बोर्ड | A web browser ~ वेब ब्राउजर | A card game ~ तासको खेल
Arduino code has setup and... ~ आर्डुइनोको कोडमा सेटअप र अर्को कुन भाग हुन्छ? || Loop ~ लुप | Chapter ~ अध्याय | Menu ~ मेनु
What does the setup part do? ~ सेटअप भाग कति पटक चल्छ? || Runs once at the start ~ सुरुमा एक पटक | Runs forever ~ सधैँ | Never runs ~ कहिल्यै होइन
How do you send code to the board? ~ कोड बोर्डमा कसरी पठाइन्छ? || Through a USB cable ~ USB तारबाट | By letter ~ चिठीबाट | By shouting ~ चिच्याएर
A lamp must turn on when it gets dark. Which sensor is needed? ~ अँध्यारो हुँदा बत्ती बल्नुपर्‍यो। कुन सेन्सर चाहिन्छ? |light-bulb| Light sensor ~ प्रकाश सेन्सर | Sound sensor ~ ध्वनि सेन्सर | Weight sensor ~ तौल सेन्सर
A plant waterer needs to know if soil is dry. It uses a... ~ माटो सुक्खा छ कि छैन थाहा पाउन कुन सेन्सर चाहिन्छ? |potted-plant| Moisture sensor ~ ओस सेन्सर | Speaker ~ स्पिकर | Camera flash ~ क्यामेरा फ्ल्यास
Which part protects an LED from too much current? ~ LED लाई धेरै धाराबाट केले जोगाउँछ? || Resistor ~ रेजिस्टर | Magnet ~ चुम्बक | Tape ~ टेप`}),
wk('Web pages, UI and UX ~ वेब पेज, UI र UX','UI is how it looks. UX is how it feels to use. ~ UI देखिने रूप, UX चलाउँदाको अनुभव।','globe-with-meridians',{m:[what([['Web page','वेब पेज',['One page on the web','वेबको एउटा पाना']],['Website','वेबसाइट',['Many linked pages','जोडिएका धेरै पेज']],['Home page','होम पेज',['The first page of a site','साइटको पहिलो पेज']],['Web server','वेब सर्भर',['A computer that sends out pages','पेज पठाउने कम्प्युटर']],['Wireframe','वायरफ्रेम',['A simple sketch of a page','पेजको सामान्य खाका']]],'globe-with-meridians')],f:`
What does UI stand for? ~ UI को पूरा रूप कुन हो? || User Interface ~ युजर इन्टरफेस | Under Ink ~ अन्डर इन्क | Useful Internet ~ युजफुल इन्टरनेट
What does UX stand for? ~ UX को पूरा रूप कुन हो? || User Experience ~ युजर एक्सपेरियन्स | Extra User ~ एक्स्ट्रा युजर | Unix Export ~ युनिक्स एक्सपोर्ट
A button is so small that people miss it. This is a problem of... ~ बटन यति सानो छ कि मान्छेले देख्दैनन्। यो केको समस्या हो? || Design (UI and UX) ~ डिजाइन (UI र UX) | Electricity ~ बिजुली | Spelling ~ हिज्जे
What do you draw before you code a page? ~ कोड लेख्नुअघि पेजको के बनाइन्छ? |pencil| A wireframe ~ वायरफ्रेम | A bill ~ बिल | A virus ~ भाइरस
A static page is one that... ~ स्थिर (स्ट्याटिक) वेब पेज कस्तो हुन्छ? || Shows everyone the same thing ~ सबैलाई उही देखाउँछ | Changes for each user ~ हरेकलाई फरक देखाउँछ | Cannot be opened ~ खुल्दैन
Which colours are easy to read? ~ कुन रङ पढ्न सजिलो हुन्छ? |artist-palette| Dark text on a light page ~ हल्का पेजमा गाढा अक्षर | Yellow on white ~ सेतोमा पहेँलो | Grey on grey ~ खैरोमा खैरो
Why must a page work on phones too? ~ वेब पेज फोनमा पनि किन मिल्नुपर्छ? |mobile-phone| Most people use phones ~ धेरैले फोन नै चलाउँछन् | Phones are heavier ~ फोन गह्रौँ हुन्छ | It is a law of nature ~ प्रकृतिको नियम हो`}),
wk('HTML: the frame of a page ~ HTML को बनावट','⟦<html> <head> <body>⟧ Every opened tag is closed. ~ ⟦<html> <head> <body>⟧ खोलेको ट्याग बन्द गर।','laptop',{m:[what([['⟦<html>⟧','⟦<html>⟧',['Holds the whole page','पूरा पेज राख्ने']],['⟦<head>⟧','⟦<head>⟧',['Information about the page','पेजबारेको जानकारी']],['⟦<title>⟧','⟦<title>⟧',['The name on the tab','ट्याबमा देखिने नाम']],['⟦<body>⟧','⟦<body>⟧',['Everything you see on the page','पेजमा देखिने सबै कुरा']]].map(x=>[X(x[0]),X(x[1]),x[2]]),'laptop')],f:`
What does HTML stand for? ~ HTML को पूरा रूप कुन हो? || HyperText Markup Language ~ हाइपर टेक्स्ट मार्कअप ल्याङ्ग्वेज | High Tech Many Links ~ हाई टेक मेनी लिङ्क | Home Tool ML ~ होम टुल एमएल
Which one closes ⟦<p>⟧? ~ ⟦<p>⟧ लाई बन्द गर्ने कुन हो? || ⟦</p>⟧ | ⟦<p/p>⟧ | ⟦<end p>⟧
Which one opens a page body? ~ पेजको मुख्य भाग खोल्ने ट्याग कुन हो? || ⟦<body>⟧ | ⟦</body>⟧ | ⟦(body)⟧
Which file name is right for a web page? ~ वेब पेजको सही फाइल नाम कुन हो? || ⟦index.html⟧ | ⟦index.jpg⟧ | ⟦index.mp3⟧
Which one is nested in the right order? ~ ट्यागको सही क्रम कुन हो? || ⟦<b><i>Hi</i></b>⟧ | ⟦<b><i>Hi</b></i>⟧ | ⟦<b><i>Hi<b><i>⟧
Which tag has no closing tag? ~ बन्द गर्नु नपर्ने ट्याग कुन हो? || ⟦<br>⟧ | ⟦<p>⟧ | ⟦<h1>⟧
Where does ⟦<title>⟧ go? ~ ⟦<title>⟧ कहाँ राखिन्छ? || ⟦<head>⟧ | ⟦<body>⟧ | ⟦<table>⟧
In ⟦<a href="x.html">⟧, what is ⟦href⟧? ~ ⟦<a href="x.html">⟧ मा ⟦href⟧ के हो? || An attribute ~ एट्रिब्युट | A tag ~ ट्याग | A colour ~ रङ
Which one is the first line of an HTML page? ~ HTML पेजको पहिलो लाइन कुन हो? || ⟦<!DOCTYPE html>⟧ | ⟦</html>⟧ | ⟦<footer>⟧
What opens and shows an HTML file? ~ HTML फाइल केले खोलेर देखाउँछ? || A web browser ~ वेब ब्राउजर | A calculator ~ क्याल्कुलेटर | A music player ~ म्युजिक प्लेयर`}),
wk('Headings, text and links ~ शीर्षक, अक्षर र लिङ्क','⟦<h1>⟧ is the biggest heading, ⟦<h6>⟧ the smallest. ~ ⟦<h1>⟧ सबैभन्दा ठुलो, ⟦<h6>⟧ सबैभन्दा सानो।','link',{m:[what([['⟦<p>⟧','⟦<p>⟧',['A paragraph','अनुच्छेद']],['⟦<b>⟧','⟦<b>⟧',['Bold text','गाढा अक्षर']],['⟦<i>⟧','⟦<i>⟧',['Slanting text','ढल्केको अक्षर']],['⟦<u>⟧','⟦<u>⟧',['Underlined text','मुनि रेखा भएको अक्षर']],['⟦<br>⟧','⟦<br>⟧',['A new line','नयाँ लाइन']],['⟦<hr>⟧','⟦<hr>⟧',['A line across the page','पेजमा तेर्सो रेखा']],['⟦<a>⟧','⟦<a>⟧',['A link','लिङ्क']]].map(x=>[X(x[0]),X(x[1]),x[2]])),
 ()=>{const [a,b]=shuf([1,2,3,4,5,6]).slice(0,2).sort();return c([`Which heading is bigger: ⟦<h${a}>⟧ or ⟦<h${b}>⟧?`,`कुन शीर्षक ठुलो देखिन्छ: ⟦<h${a}>⟧ कि ⟦<h${b}>⟧?`],K(`<h${a}>`),[K(`<h${b}>`),['They are the same','दुवै उस्तै']],[['A smaller number is a bigger heading.','सानो अङ्क, ठुलो शीर्षक।']])}],f:`
Which one makes a correct link? ~ सही लिङ्क कुन हो? |link| ⟦<a href="b.html">Go</a>⟧ | ⟦<a>b.html Go⟧ | ⟦<link>Go</go>⟧
What does ⟦x<sup>2</sup>⟧ show? ~ ⟦x<sup>2</sup>⟧ ले के देखाउँछ? || x² | x₂ | 2x
What does ⟦H<sub>2</sub>O⟧ show? ~ ⟦H<sub>2</sub>O⟧ ले के देखाउँछ? || H₂O | H²O | HO2
How many heading sizes does HTML have? ~ HTML मा शीर्षकका कति नाप हुन्छन्? || 6 | 3 | 10`}),
wk('Lists and tables ~ सूची र तालिका','⟦<ul>⟧ bullets, ⟦<ol>⟧ numbers, ⟦<li>⟧ each item. ~ ⟦<ul>⟧ बुँदा, ⟦<ol>⟧ अङ्क, ⟦<li>⟧ हरेक वस्तु।','clipboard',{m:[what([['⟦<ul>⟧','⟦<ul>⟧',['A list with bullets','बुँदाको सूची']],['⟦<ol>⟧','⟦<ol>⟧',['A list with numbers','अङ्कको सूची']],['⟦<li>⟧','⟦<li>⟧',['One item in a list','सूचीको एउटा वस्तु']],['⟦<table>⟧','⟦<table>⟧',['A table','तालिका']],['⟦<tr>⟧','⟦<tr>⟧',['A table row','तालिकाको पङ्क्ति']],['⟦<td>⟧','⟦<td>⟧',['A table cell','तालिकाको कोठा']],['⟦<th>⟧','⟦<th>⟧',['A bold heading cell','शीर्षकको गाढा कोठा']]].map(x=>[X(x[0]),X(x[1]),x[2]])),
 ()=>{const [r,d]=[R(2,6),R(2,5)];return c([`A table has ${r} ⟦<tr>⟧, each with ${d} ⟦<td>⟧. How many cells?`,`तालिकामा ${r} ⟦<tr>⟧ छन्, हरेकमा ${d} ⟦<td>⟧। कति कोठा?`],r*d,[r+d===r*d?5:r+d,r*d+1,r*d+d],[`${r} × ${d} = ${r*d}`])}],f:`
Which list fits the steps of a recipe? ~ परिकार बनाउने चरणका लागि कुन सूची मिल्छ? |pot-of-food| ⟦<ol>⟧ | ⟦<ul>⟧ | ⟦<br>⟧
Which list fits things in a bag, in any order? ~ झोलाका सामानको सूचीमा कुन मिल्छ? |backpack| ⟦<ul>⟧ | ⟦<ol>⟧ | ⟦<h1>⟧
What does ⟦colspan="2"⟧ do? ~ ⟦colspan="2"⟧ ले के गर्छ? || A cell covers 2 columns ~ एउटा कोठाले 2 स्तम्भ ओगट्छ | Makes 2 tables ~ 2 तालिका बनाउँछ | Deletes 2 rows ~ 2 पङ्क्ति मेट्छ
Which attribute draws lines round a table? ~ तालिकाको घेरा देखाउने एट्रिब्युट कुन हो? || ⟦border⟧ | ⟦src⟧ | ⟦href⟧`}),
wk('Images, forms and divs ~ चित्र, फारम र div','⟦<img src="cat.jpg" alt="A cat">⟧ ~ ⟦src⟧ चित्रको ठेगाना, ⟦alt⟧ चित्रको विवरण।','framed-picture',{m:[what([['⟦type="text"⟧','⟦type="text"⟧',['A box for typing','टाइप गर्ने कोठा']],['⟦type="password"⟧','⟦type="password"⟧',['Hides what you type','टाइप लुकाउने कोठा']],['⟦type="radio"⟧','⟦type="radio"⟧',['Choose only one','एउटा मात्र छान्ने']],['⟦type="checkbox"⟧','⟦type="checkbox"⟧',['Choose many','धेरै छान्न मिल्ने']],['⟦type="submit"⟧','⟦type="submit"⟧',['Sends the form','फारम पठाउने बटन']]].map(x=>[X(x[0]),X(x[1]),x[2]]))],f:`
Which tag shows a picture? ~ चित्र देखाउने ट्याग कुन हो? |framed-picture| ⟦<img>⟧ | ⟦<pic>⟧ | ⟦<photo>⟧
What does ⟦src⟧ tell the browser? ~ ⟦src⟧ ले ब्राउजरलाई के भन्छ? || Where the picture is ~ चित्र कहाँ छ | Its price ~ चित्रको मूल्य | Who drew it ~ कसले कोर्‍यो
Who is helped most by ⟦alt⟧ text? ~ ⟦alt⟧ ले सबैभन्दा बढी कसलाई सघाउँछ? |ear| People who cannot see the picture ~ चित्र देख्न नसक्नेलाई | Fast typists ~ छिटो टाइप गर्नेलाई | Printers ~ प्रिन्टरलाई
Which tag groups parts of a page together? ~ पेजका भाग समूहमा राख्ने ट्याग कुन हो? |package| ⟦<div>⟧ | ⟦<br>⟧ | ⟦<b>⟧
Which tag holds text boxes and buttons to send? ~ भर्ने कोठा र पठाउने बटन राख्ने ट्याग कुन हो? |memo| ⟦<form>⟧ | ⟦<ol>⟧ | ⟦<img>⟧
“Boy, Girl, Other: choose one.” Which input fits? ~ “केटा, केटी, अन्य: एउटा छान।” कुन इनपुट मिल्छ? || ⟦radio⟧ | ⟦checkbox⟧ | ⟦password⟧
“Which fruits do you like?” Which input fits? ~ “कुन कुन फल मन पर्छ?” कुन इनपुट मिल्छ? |red-apple| ⟦checkbox⟧ | ⟦radio⟧ | ⟦submit⟧
Which one makes a drop-down list? ~ ड्रपडाउन सूची बनाउने ट्याग कुन हो? || ⟦<select>⟧ | ⟦<down>⟧ | ⟦<tr>⟧`}),
wk('CSS: colours and looks ~ CSS: रङ र रूप','⟦h1 { color: red; }⟧ selector, property, value. ~ ⟦h1 { color: red; }⟧ सेलेक्टर, प्रोपर्टी, भ्यालु।','artist-palette',{m:[what([['⟦color⟧','⟦color⟧',['Colour of the letters','अक्षरको रङ']],['⟦background-color⟧','⟦background-color⟧',['Colour behind','पछाडिको रङ']],['⟦font-size⟧','⟦font-size⟧',['Size of the letters','अक्षरको नाप']],['⟦text-align⟧','⟦text-align⟧',['Left, middle or right','बायाँ, बिच वा दायाँ']],['⟦margin⟧','⟦margin⟧',['Space outside a box','बाकस बाहिरको ठाउँ']],['⟦padding⟧','⟦padding⟧',['Space inside a box','बाकसभित्रको ठाउँ']]].map(x=>[X(x[0]),X(x[1]),x[2]]),'artist-palette')],f:`
What does CSS stand for? ~ CSS को पूरा रूप कुन हो? || Cascading Style Sheets ~ क्यास्केडिङ स्टाइल सिट | Colour Screen Setup ~ कलर स्क्रिन सेटअप | Copy Save Send ~ कपी सेभ सेन्ड
HTML builds the page. What does CSS do? ~ HTML ले पेज बनाउँछ। CSS ले के गर्छ? || Makes it look good ~ रूप र रङ दिन्छ | Prints it ~ छाप्छ | Deletes it ~ मेट्छ
In ⟦p { color: blue; }⟧, what is ⟦p⟧? ~ ⟦p { color: blue; }⟧ मा ⟦p⟧ के हो? || The selector ~ सेलेक्टर | The value ~ भ्यालु | The property ~ प्रोपर्टी
In ⟦p { color: blue; }⟧, what is ⟦blue⟧? ~ ⟦p { color: blue; }⟧ मा ⟦blue⟧ के हो? || The value ~ भ्यालु | The selector ~ सेलेक्टर | The tag ~ ट्याग
Which one is written correctly? ~ सही लेखिएको कुन हो? || ⟦h1 { color: red; }⟧ | ⟦h1 ( color = red )⟧ | ⟦color h1 : red⟧
Which one puts text in the middle? ~ अक्षरलाई बिचमा राख्ने कुन हो? || ⟦text-align: center;⟧ | ⟦text-color: middle;⟧ | ⟦align: up;⟧
Which colour is ⟦#FF0000⟧? ~ ⟦#FF0000⟧ कुन रङ हो? |red-circle| Red ~ रातो | Green ~ हरियो | Blue ~ निलो
Which colour is ⟦#000000⟧? ~ ⟦#000000⟧ कुन रङ हो? |black-circle| Black ~ कालो | White ~ सेतो | Red ~ रातो`}),
wk('Three places for CSS ~ CSS राख्ने तीन ठाउँ','Inline: in the tag. Internal: in the head. External: in its own file. ~ इनलाइन ट्यागमा, इन्टर्नल हेडमा, एक्सटर्नल छुट्टै फाइलमा।','open-file-folder',{m:[what([['Inline CSS','इनलाइन CSS',['Inside one tag','एउटा ट्यागभित्र']],['Internal CSS','इन्टर्नल CSS',['In the head of one page','एउटा पेजको हेडमा']],['External CSS','एक्सटर्नल CSS',['In its own .css file','छुट्टै फाइलमा']]]),
 ()=>{const L=[[['Inline','इनलाइन'],'<p style="color:red">'],[['Internal','इन्टर्नल'],'<style> p {color:red} </style>'],[['External','एक्सटर्नल'],'<link href="my.css">']],[a,x,y]=shuf(L);return R(0,1)?q([`Which kind of CSS is ⟦${a[1]}⟧?`,`⟦${a[1]}⟧ कुन प्रकारको CSS हो?`],a[0],[x[0],y[0]],[`⟦${a[1]}⟧`]):q([`Which one is ${a[0][0].toLowerCase()} CSS?`,`${a[0][1]} CSS कुन हो?`],K(a[1]),[K(x[1]),K(y[1])],[`⟦${a[1]}⟧`])}],f:`
A site has 50 pages with one look. Which CSS saves most work? ~ 50 पेज भएको साइटको रूप एउटै राख्न कुन CSS राम्रो? || External ~ एक्सटर्नल | Inline ~ इनलाइन | None ~ कुनै पनि होइन
Which file ending does external CSS have? ~ एक्सटर्नल CSS फाइलको अन्त्यमा के हुन्छ? || ⟦.css⟧ | ⟦.html⟧ | ⟦.png⟧
Which selector finds ⟦class="note"⟧? ~ ⟦class="note"⟧ लाई कुन सेलेक्टरले समात्छ? || ⟦.note⟧ | ⟦#note⟧ | ⟦note()⟧
Which selector finds ⟦id="top"⟧? ~ ⟦id="top"⟧ लाई कुन सेलेक्टरले समात्छ? || ⟦#top⟧ | ⟦.top⟧ | ⟦@top⟧
Which one wins if all three set a colour? ~ तीनैले रङ तोकेमा कुन लागु हुन्छ? |trophy| Inline ~ इनलाइन | External ~ एक्सटर्नल | Browser’s own ~ ब्राउजरको आफ्नै
Which tag holds internal CSS? ~ इन्टर्नल CSS कुन ट्यागभित्र लेखिन्छ? || ⟦<style>⟧ | ⟦<body>⟧ | ⟦<img>⟧`}),
wk('The web, browsers and search ~ वेब, ब्राउजर र खोज','A URL is the address of a page. ~ URL भनेको पेजको ठेगाना हो।','magnifying-glass-tilted-left',{s:`
Which one is a web browser? ~ वेब ब्राउजर कुन हो? | Chrome ~ क्रोम, Firefox ~ फायरफक्स, Safari ~ सफारी | It opens web pages. ~ यसले वेब पेज खोल्छ।
Which one is a search engine? ~ सर्च इन्जिन कुन हो? | Google ~ गुगल, Bing ~ बिङ, DuckDuckGo ~ डकडकगो | It finds pages for you. ~ यसले पेज खोजिदिन्छ।`,m:[what([['https','⟦https⟧',['The safe way to send pages','पेज पठाउने सुरक्षित नियम']],['.np','⟦.np⟧',['An address in Nepal','नेपालको ठेगाना']],['.edu','⟦.edu⟧',['A school or college','शिक्षण संस्था']],['.gov','⟦.gov⟧',['A government office','सरकारी निकाय']],['.org','⟦.org⟧',['An organisation','सङ्घसंस्था']]].map(x=>[x[0],X(x[1]),x[2]]))],f:`
What does WWW stand for? ~ WWW को पूरा रूप कुन हो? || World Wide Web ~ वर्ल्ड वाइड वेब | World Water Week ~ वर्ल्ड वाटर विक | Wide Wire Way ~ वाइड वायर वे
What does the S in HTTPS mean? ~ HTTPS मा S ले के जनाउँछ? |locked| Secure ~ सेक्युर (सुरक्षित) | Slow ~ स्लो | School ~ स्कुल
Who invented the World Wide Web? ~ वर्ल्ड वाइड वेब कसले बनाए? || Tim Berners-Lee ~ टिम बर्नर्स ली | Isaac Newton ~ आइज्याक न्युटन | Marie Curie ~ मेरी क्युरी
How do you search for an exact phrase? ~ ठ्याक्कै उही वाक्यांश कसरी खोज्ने? || Put it in “quotes” ~ “ ” भित्र राखेर | Type in red ~ रातोमा टाइप गरेर | Shout ~ चिच्याएर
The internet and the web are... ~ इन्टरनेट र वेब के हुन्? || Different: the web runs on it ~ फरक: वेब इन्टरनेटमाथि चल्छ | The same thing ~ एउटै कुरा | Two cables ~ दुई तार`}),
back('Second term look back ~ दोस्रो त्रैमासिक दोहोर्‍याऔँ',12,21,'star'),
/* ---- third term ---- */
wk('Email and video meetings ~ इमेल र भिडियो बैठक','To, Cc, Bcc, Subject. Check before you press send. ~ To, Cc, Bcc, विषय। पठाउनुअघि जाँच।','e-mail',{m:[what([['To','To',['The main reader','मुख्य पाउने व्यक्ति']],['Cc','Cc',['Others who can see a copy','प्रतिलिपि देख्ने अरू']],['Bcc','Bcc',['Others whose names are hidden','नाम लुकाइएका पाउने']],['Subject','विषय',['What the mail is about','इमेल केबारे हो']],['Attachment','एट्याचमेन्ट',['A file sent with the mail','साथमा पठाइने फाइल']],['Spam','स्प्याम',['Junk mail you did not ask for','नमागेको बेकामे इमेल']]],'e-mail')],f:`
Which one is a correct email address? ~ सही इमेल ठेगाना कुन हो? |e-mail| ⟦maya@school.edu.np⟧ | ⟦maya.school.np@⟧ | ⟦@maya school⟧
Which subject line is the best? ~ सबैभन्दा राम्रो विषय कुन हो? || Class 9 science report ~ कक्षा 9 विज्ञान प्रतिवेदन | hi ~ ए | (empty) ~ (खाली)
What does remote login let you do? ~ रिमोट लगइनले के गर्न दिन्छ? |laptop| Use a computer from far away ~ टाढैबाट अर्को कम्प्युटर चलाउन | Fly a plane ~ विमान उडाउन | Print money ~ पैसा छाप्न
When should your microphone be off in a video class? ~ भिडियो कक्षामा माइक कहिले बन्द राख्ने? |studio-microphone| When you are not speaking ~ आफू नबोल्दा | When you answer ~ उत्तर दिँदा | Never ~ कहिल्यै होइन
Which one is a video meeting tool? ~ भिडियो बैठकको साधन कुन हो? || Zoom ~ जुम | Scratch ~ स्क्र्याच | Paint ~ पेन्ट`}),
wk('Social media and blogs ~ सामाजिक सञ्जाल र ब्लग','Stop and think: is it true, kind and private? ~ रोक र सोच: साँचो, राम्रो र गोप्य छ?','mobile-phone',{s:`
Which one is safe to share in public? ~ सबैलाई देखाउन सुरक्षित कुन हो? | A drawing you made ~ आफूले बनाएको चित्र, A book review ~ पुस्तक समीक्षा, A poem you wrote ~ आफ्नो कविता | It gives away nothing private. ~ यसले गोप्य कुरा बताउँदैन।
Which one should stay private? ~ गोप्य राख्नुपर्ने कुन हो? | Your home address ~ घरको ठेगाना, Your password ~ पासवर्ड, Your live location ~ अहिले भएको ठाउँ | Strangers could misuse it. ~ नचिनेकाले दुरुपयोग गर्न सक्छन्।`,f:`
A web page where someone writes posts often is a... ~ कसैले बारम्बार लेख राख्ने वेब पेज के हो? |writing-hand| Blog ~ ब्लग | Port ~ पोर्ट | Byte ~ बाइट
Most social media apps need you to be at least... ~ धेरै सामाजिक सञ्जाल चलाउन कम्तीमा कति वर्ष चाहिन्छ? || 13 years ~ 13 वर्ष | 3 years ~ 3 वर्ष | 40 years ~ 40 वर्ष
A person you have never met asks to meet alone. You... ~ नचिनेको अनलाइन साथीले एक्लै भेट्न बोलायो। के गर्ने? |warning| Say no and tell an adult ~ नाइँ भन्ने र ठुलालाई भन्ने | Go in secret ~ लुकेर जाने | Send your address ~ ठेगाना पठाउने
You post a photo of a friend. First you should... ~ साथीको फोटो राख्नुअघि के गर्ने? |camera| Ask your friend ~ साथीलाई सोध्ने | Hide it from them ~ नभनी राख्ने | Add a joke about them ~ खिसी थप्ने
Which one is a good use of social media? ~ सामाजिक सञ्जालको राम्रो प्रयोग कुन हो? || Sharing blood donor news ~ रक्तदाताको सूचना बाँड्नु | Spreading rumours ~ हल्ला फैलाउनु | Using it all night ~ रातभर चलाउनु
Once a photo is online, it... ~ एक पटक अनलाइन राखिएको फोटो के हुन्छ? || May stay for ever ~ सधैँ रहन सक्छ | Goes after an hour ~ एक घण्टामा हट्छ | Is seen by nobody ~ कसैले देख्दैन
What is a vlog? ~ भ्लग भनेको के हो? |video-camera| A blog made with video ~ भिडियोमा बनाइएको ब्लग | A computer virus ~ कम्प्युटर भाइरस | A wooden log ~ काठको मुढो`}),
wk('Cyber crime and protection ~ साइबर अपराध र सुरक्षा','Long password, two-step login, updates, backup. ~ लामो पासवर्ड, दुई चरणको प्रवेश, अद्यावधिक, ब्याकअप।','locked',{m:[what([['Phishing','फिसिङ',['Fake messages that steal passwords','पासवर्ड चोर्ने नक्कली सन्देश']],['Ransomware','र्‍यानसमवेयर',['Locks files and asks for money','फाइल थुनी पैसा माग्ने']],['Virus','भाइरस',['Code that copies itself and harms','आफैँ फैलिई हानि गर्ने कोड']],['Hacking','ह्याकिङ',['Breaking in without permission','अनुमतिविना भित्र पस्नु']],['Firewall','फायरवाल',['Blocks unsafe traffic','असुरक्षित जडान रोक्ने']],['Encryption','इन्क्रिप्सन',['Scrambles data so others cannot read','अरूले नबुझ्ने गरी डाटा बदल्नु']]],'locked'),
 ()=>{const g=pick(['T1ger!Rice_82','Blue7*Kite?Hill','9Momo#Rain%Lake']),w=shuf(['12345678','PASSWORD','QWERTY','ABCD1234']);return q(['Which password is the strongest?','सबैभन्दा बलियो पासवर्ड कुन हो?'],K(g.toUpperCase()),[K(w[0]),K(w[1])],[['Long, with letters, numbers and signs.','लामो, अक्षर, अङ्क र चिह्न मिसिएको।']],'key')}],f:`
“Your account closes today! Click now.” What is it probably? ~ “तपाईँको खाता आज बन्द हुँदैछ! क्लिक गर्नुहोस्।” यो सम्भवतः के हो? |warning| Phishing ~ फिसिङ | Homework ~ गृहकार्य | A gift ~ उपहार
How does two-step login help? ~ दुई चरणको प्रवेशले कसरी सघाउँछ? |mobile-phone| A thief needs your phone too ~ चोरलाई फोन पनि चाहिन्छ | It is faster ~ छिटो हुन्छ | It removes passwords ~ पासवर्ड हट्छ
Where do you report cyber crime in Nepal? ~ नेपालमा साइबर अपराधको उजुरी कहाँ दिने? || Cyber Bureau of Nepal Police ~ नेपाल प्रहरीको साइबर ब्युरो | A phone shop ~ फोन पसल | A cinema ~ सिनेमा हल
Why install updates? ~ अद्यावधिक किन गर्ने? || They close security holes ~ सुरक्षाका प्वाल टालिन्छन् | They fill the disk only ~ डिस्क भर्न मात्र | They slow the web ~ वेब ढिलो बनाउन`}),
wk('Digital citizenship ~ डिजिटल नागरिकता','Be the same good person online. ~ अनलाइनमा पनि उस्तै असल बन।','busts-in-silhouette',{m:[what([['Netiquette','नेटिकेट',['Good manners online','अनलाइनको शिष्टाचार']],['Digital footprint','डिजिटल पदचिह्न',['The traces you leave online','अनलाइनमा छोडिने चिनो']],['Privacy','गोपनीयता',['Control over your own data','आफ्नो डाटामाथि आफ्नै नियन्त्रण']],['Copyright','प्रतिलिपि अधिकार',['The maker’s right over their work','आफ्नो सिर्जनामाथि स्रष्टाको हक']],['Plagiarism','साहित्यिक चोरी',['Showing others’ work as your own','अर्काको काम आफ्नो भन्नु']]])],s:`
Which one is good online manners? ~ अनलाइनको राम्रो व्यवहार कुन हो? | Reading before replying ~ पढेर मात्र जवाफ दिनु, Thanking helpers ~ सघाउनेलाई धन्यवाद, Giving credit ~ स्रोत उल्लेख गर्नु | It respects others. ~ यसले अरूलाई सम्मान गर्छ।
Which one is bad online manners? ~ अनलाइनको नराम्रो व्यवहार कुन हो? | TYPING IN CAPITALS TO SHOUT ~ ठुला अक्षरमा चिच्याउनु, Posting insults ~ गाली लेख्नु, Sharing secrets ~ अर्काको गोप्य कुरा बाँड्नु | It hurts others. ~ यसले अरूको मन दुखाउँछ।`,f:`
You use a photo from the web in a report. What must you do? ~ वेबको फोटो प्रतिवेदनमा राख्दा के गर्नुपर्छ? |camera| Name where it came from ~ स्रोत लेख्ने | Say you took it ~ आफैँले खिचेको भन्ने | Nothing ~ केही नगर्ने
Someone bullies your classmate online. You should... ~ कसैले साथीलाई अनलाइनमा सताउँछ। के गर्ने? || Support them and report it ~ साथ दिने र उजुरी गर्ने | Join in ~ आफू पनि मिल्ने | Save it as a joke ~ ठट्टा भनी राख्ने
Which thing adds to your digital footprint? ~ डिजिटल पदचिह्नमा के थपिन्छ? |footprints| Posts, searches and likes ~ पोस्ट, खोज र लाइक | Your shoe size ~ जुत्ताको नाप | Your dreams ~ सपना
How do we use shared school computers well? ~ विद्यालयको साझा कम्प्युटर कसरी चलाउने? |school| Log out when you finish ~ सकेपछि लगआउट गर्ने | Leave your account open ~ खाता खुलै छोड्ने | Change others’ files ~ अरूको फाइल फेर्ने`}),
wk('Programs, languages and bugs ~ प्रोग्राम, भाषा र त्रुटि','Find the bug, fix it, run it again. ~ त्रुटि खोज, सुधार, फेरि चलाऊ।','lady-beetle',{m:[what([['Compiler','कम्पाइलर',['Changes the whole program at once','पूरा प्रोग्राम एकै पटक उल्था गर्ने']],['Interpreter','इन्टरप्रेटर',['Changes and runs line by line','एक एक लाइन उल्था गरी चलाउने']],['Assembler','एसेम्बलर',['Changes assembly code','एसेम्बली कोड उल्था गर्ने']]]),what([['Syntax error','सिन्ट्याक्स त्रुटि',['The code breaks the writing rules','लेखाइको नियम नमिलेको']],['Logic error','लजिक त्रुटि',['It runs but the answer is wrong','चल्छ, तर नतिजा गलत']],['Runtime error','रनटाइम त्रुटि',['It stops while running','चल्दाचल्दै रोकिने']]],'lady-beetle')],s:`
Which one is a high-level language? ~ उच्चस्तरीय भाषा कुन हो? | Python ~ पाइथन, Java ~ जाभा, C++ | It looks like human words. ~ यो मान्छेको भाषासँग मिल्छ।
Which one is a low-level language? ~ निम्नस्तरीय भाषा कुन हो? | Machine code ~ मेसिन कोड, Assembly ~ एसेम्बली | It is close to the machine. ~ यो मेसिनको नजिक हुन्छ।`,f:`
Finding and fixing mistakes in code is... ~ कोडका गल्ती खोजी सुधार्नु के हो? |lady-beetle| Debugging ~ डिबगिङ | Printing ~ प्रिन्टिङ | Painting ~ पेन्टिङ
What does machine code use? ~ मेसिन कोडमा के के हुन्छ? || 0, 1 | A, B | +, −
Which language does Python use to run your code: compiler or interpreter? ~ पाइथनको कोड प्रायः केले चलाउँछ? |snake| Interpreter ~ इन्टरप्रेटर | Assembler ~ एसेम्बलर | Printer ~ प्रिन्टर
Which one has a syntax error? ~ सिन्ट्याक्स त्रुटि भएको कुन हो? || ⟦print("Hi"⟧ | ⟦print("Hi")⟧ | ⟦print(5)⟧`}),
wk('Algorithms and flowcharts ~ एल्गोरिदम र फ्लोचार्ट','Oval: start, stop. Diamond: a question. Box: do it. ~ अण्डाकार: सुरु, अन्त्य। हीरा आकार: प्रश्न। बाकस: काम।','clipboard',{m:[what([['Oval','अण्डाकार',['Start or stop','सुरु वा अन्त्य']],['Rectangle','आयत',['A process','प्रोसेस (काम)']],['Diamond','हीरा आकार',['A yes or no choice','हो वा होइनको निर्णय']],['Slanted box','छड्के बाकस',['Input or output','इनपुट वा आउटपुट']],['Arrow','तीर',['The way to go next','अब जाने बाटो']]]),
 ()=>{const [x,k,d]=[R(2,12),R(2,5),R(1,9)];return c([`Start with ${x}. Multiply by ${k}. Take away ${d}. What comes out?`,`${x} बाट सुरु गर। ${k} ले गुणन गर। ${d} घटाऊ। कति आउँछ?`],x*k-d,[x*k+d,x*k,x+k-d>0&&x+k-d!==x*k-d?x+k-d:x*k-d+3],[`${x} × ${k} − ${d} = ${x*k-d}`])},
 ()=>{const a=R(1,60);return c([`If marks are 40 or more, print Pass, else print Fail. Marks are ${a}.`,`अङ्क 40 वा बढी भए “पास”, नभए “फेल” देखाऊ। अङ्क ${a} छ।`],a>=40?['Pass','पास']:['Fail','फेल'],[a>=40?['Fail','फेल']:['Pass','पास'],['Nothing','केही होइन']],[a>=40?`${a} ≥ 40`:`${a} < 40`],'hundred-points')}],f:`
What is an algorithm? ~ एल्गोरिदम भनेको के हो? || Clear steps to solve a problem ~ समस्या हल गर्ने स्पष्ट चरण | A kind of fish ~ एक थरी माछा | A computer brand ~ कम्प्युटरको ब्रान्ड
Put tea making in order. ~ चिया बनाउने सही क्रम कुन हो? |teapot| Boil, add tea, pour ~ उमाल्ने, चियापत्ती हाल्ने, खन्याउने | Pour, boil, add tea ~ खन्याउने, उमाल्ने, हाल्ने | Drink, boil, pour ~ पिउने, उमाल्ने, खन्याउने
A picture that shows the steps of a program is a... ~ प्रोग्रामका चरण देखाउने चित्र के हो? || Flowchart ~ फ्लोचार्ट | Pie chart ~ वृत्तचित्र | Portrait ~ व्यक्तिचित्र
An algorithm must always... ~ एल्गोरिदम सधैँ के हुनुपर्छ? || Come to an end ~ अन्त्य हुने | Be in English ~ अङ्ग्रेजीमा हुने | Be secret ~ गोप्य हुने`}),
wk('Python: print, input and data types ~ पाइथन: देखाउने, लिने र डाटा प्रकार','⟦int 7, float 7.5, str "7", bool True⟧ ~ ⟦int 7, float 7.5, str "7", bool True⟧','snake',{m:[
 ()=>{const [t,v]=pick([['int',R(1,99)],['float',R(1,99)+.5],['str',`"${pick(['Ram','42','blue','7.5'])}"`],['bool',pick(['True','False'])]]);return c([`What type is ⟦${v}⟧?`,`⟦${v}⟧ कुन प्रकारको डाटा हो?`],K(t),shuf(['int','float','str','bool'].filter(x=>x!==t)).map(K),[`⟦type(${v})⟧ → ⟦${t}⟧`],'snake')},
 ()=>{const [a,b]=[R(2,20),R(2,20)];return run(`print(${a} + ${b})`,`${a+b}`,[`${a}${b}`,`${a} + ${b}`])},
 ()=>{const [a,b]=[R(2,9),R(2,9)];return run(`print("${a}" + "${b}")`,`${a}${b}`,[`${a+b}`,`"${a}"+"${b}"`],[['Text is joined, not added.','टेक्स्ट जोडिएर बस्छ, हिसाब हुँदैन।']])},
 ()=>{const [a,b]=[R(2,30),R(2,30)];return run(`x = ${a}; x = x + ${b}; print(x)`,`${a+b}`,[`${a}`,`${b}`])},
 ()=>{const v=pick(['Asha','Bibek','Maya','Pemba']);return run(`n = "${v}"; print(f"Hi {n}")`,`Hi ${v}`,['Hi n','Hi {n}'])},
 ()=>{const v=R(2,9)+pick([.2,.5,.9]);return run(`print(int(${v}))`,`${Math.floor(v)}`,[`${v}`,`${Math.floor(v)+1}`],[['int cuts off the part after the point.','⟦int⟧ ले दशमलवपछिको भाग हटाउँछ।']])}],f:`
What does ⟦input()⟧ do? ~ ⟦input()⟧ ले के गर्छ? |keyboard| Waits for the user to type ~ प्रयोगकर्ताले टाइप गरेको लिन्छ | Prints a page ~ पेज छाप्छ | Ends the code ~ कोड सक्छ
What type does ⟦input()⟧ always give? ~ ⟦input()⟧ ले सधैँ कुन प्रकारको डाटा दिन्छ? || ⟦str⟧ | ⟦int⟧ | ⟦bool⟧
Which variable name is allowed? ~ कुन चल नाम मिल्छ? || ⟦my_age⟧ | ⟦2age⟧ | ⟦my age⟧
Which sign starts a comment in Python? ~ पाइथनमा कमेन्ट कुन चिह्नले सुरु हुन्छ? || ⟦#⟧ | ⟦//⟧ | ⟦<!--⟧`}),
wk('Python: operators and if ~ पाइथन: अपरेटर र if','⟦//⟧ whole part, ⟦%⟧ remainder, ⟦**⟧ power, ⟦==⟧ is equal? ~ ⟦//⟧ भागफल, ⟦%⟧ शेष, ⟦**⟧ घात, ⟦==⟧ बराबर हो?','thinking-face',{m:[
 ()=>{const b=R(2,9),a=b*R(2,9)+R(1,b-1);return run(`print(${a} % ${b})`,`${a%b}`,[`${Math.floor(a/b)===a%b?a%b+1:Math.floor(a/b)}`,`${a%b+2}`],[`${a} = ${b} × ${Math.floor(a/b)} + ${a%b}`])},
 ()=>{const b=R(2,9),a=b*R(2,9)+R(1,b-1),f=Math.floor(a/b);return run(`print(${a} // ${b})`,`${f}`,[`${a%b===f?f+2:a%b}`,`${f+1}`],[`${a} = ${b} × ${f} + ${a%b}`])},
 ()=>{const [a,b]=[R(2,6),R(2,3)];return run(`print(${a} ** ${b})`,`${a**b}`,[`${a*b===a**b?a*b+2:a*b}`,`${a**b+a}`],[Array(b).fill(a).join(' × ')+` = ${a**b}`])},
 ()=>{const [a,b,d]=[R(1,9),R(2,9),R(2,9)];return run(`print(${a} + ${b} * ${d})`,`${a+b*d}`,[`${(a+b)*d}`,`${a+b+d}`],[['Multiply first.','पहिले गुणन।'],`${a} + ${b*d} = ${a+b*d}`])},
 ()=>{const a=R(1,20),b=R(1,20),o=pick(['>','<','==','!=']),r={'>':a>b,'<':a<b,'==':a===b,'!=':a!==b}[o];return run(`print(${a} ${o} ${b})`,r?'True':'False',[r?'False':'True','Error'])},
 ()=>{const a=R(5,30);return run(`x = ${a}\nif x >= 18: print("Yes")\nelse: print("No")`,a>=18?'Yes':'No',[a>=18?'No':'Yes','x'],[a>=18?`${a} ≥ 18`:`${a} < 18`])}],f:`
Which one checks if x is equal to 5? ~ x बराबर 5 हो कि होइन कुनले जाँच्छ? || ⟦x == 5⟧ | ⟦x = 5⟧ | ⟦x => 5⟧
Which word means “or else, if”? ~ “नभए, यदि” भन्ने पाइथनको शब्द कुन हो? || ⟦elif⟧ | ⟦then⟧ | ⟦when⟧
What must end an ⟦if⟧ line? ~ ⟦if⟧ लाइनको अन्त्यमा के चाहिन्छ? || ⟦:⟧ | ⟦;⟧ | ⟦.⟧
⟦True and False⟧ gives... ~ ⟦True and False⟧ ले के दिन्छ? || ⟦False⟧ | ⟦True⟧ | ⟦0.5⟧
⟦True or False⟧ gives... ~ ⟦True or False⟧ ले के दिन्छ? || ⟦True⟧ | ⟦False⟧ | ⟦None⟧`}),
wk('Python: loops ~ पाइथन: लुप','⟦range(3)⟧ gives 0, 1, 2. It stops before the end. ~ ⟦range(3)⟧ ले ⟦0, 1, 2⟧ दिन्छ। अन्तिम अङ्क आउँदैन।','repeat-button',{m:[
 ()=>{const k=R(2,9);return c([`How many times does ⟦for i in range(${k}):⟧ run?`,`⟦for i in range(${k}):⟧ कति पटक चल्छ?`],k,[k+1,k-1,k+2],[[`From 0 to ${k-1}: ${k} times.`,`0 देखि ${k-1} सम्म: ${k} पटक।`]])},
 ()=>{const k=R(3,9);return c([`What is the last number in ⟦range(${k})⟧?`,`⟦range(${k})⟧ को अन्तिम अङ्क कति हो?`],k-1,[k,k+1,0],[`${k} − 1 = ${k-1}`])},
 ()=>{const a=R(1,5),b=a+R(2,7);return c([`How many numbers are in ⟦range(${a}, ${b})⟧?`,`⟦range(${a}, ${b})⟧ मा कति अङ्क छन्?`],b-a,[b-a+1,b,a+b],[`${b} − ${a} = ${b-a}`])},
 ()=>{const k=R(3,6),s=k*(k-1)/2;return run(`t = 0\nfor i in range(${k}): t = t + i\nprint(t)`,`${s}`,[`${s+k}`,`${s===k?s+1:k}`],[Array.from({length:k},(_,i)=>i).join(' + ')+` = ${s}`])},
 ()=>{const [d,e]=[R(2,5),R(6,20)],v=Math.ceil(e/d)*d;return run(`x = 0\nwhile x < ${e}: x = x + ${d}\nprint(x)`,`${v}`,[`${v-d}`,`${v+d}`],[Array.from({length:v/d+1},(_,i)=>i*d).join(', ')])}],f:`
Which loop is best when you know how many times? ~ कति पटक गर्ने थाहा हुँदा कुन लुप राम्रो? || ⟦for⟧ | ⟦while⟧ | ⟦if⟧
Which loop runs while something is true? ~ सर्त ठिक रहुन्जेल चल्ने लुप कुन हो? || ⟦while⟧ | ⟦for⟧ | ⟦else⟧
Which word jumps out of a loop? ~ लुपबाट बाहिर निस्कने शब्द कुन हो? |door| ⟦break⟧ | ⟦stop⟧ | ⟦print⟧
A loop that never ends is an... ~ कहिल्यै नरोकिने लुपलाई के भनिन्छ? || Infinite loop ~ अनन्त लुप | Empty loop ~ खाली लुप | Lost loop ~ हराएको लुप`}),
wk('Python: lists, dictionaries and functions ~ पाइथन: सूची, शब्दकोश र फङ्सन','Counting starts at 0. ⟦a[0]⟧ is the first one. ~ गन्ती 0 बाट सुरु हुन्छ। ⟦a[0]⟧ पहिलो हो।','books',{m:[
 ()=>{const L=shuf(['tea','momo','rice','dal','corn','milk']).slice(0,4),i=R(0,3);return run(`a = ${JSON.stringify(L).replace(/,/g,', ')}\nprint(a[${i}])`,L[i],[L[(i+1)%4],L[(i+3)%4]],[['The first one has number 0.','पहिलोको नम्बर 0 हुन्छ।']])},
 ()=>{const L=Array.from({length:R(3,6)},()=>R(1,20));return run(`print(len([${L.join(', ')}]))`,`${L.length}`,[`${L.length+1}`,`${L.length-1}`],[['len counts the items.','⟦len⟧ ले वस्तु गन्छ।']])},
 ()=>{const L=shuf(Array.from({length:20},(_,i)=>i+1)).slice(0,4),f=pick(['max','min','sum']),v={max:Math.max(...L),min:Math.min(...L),sum:L.reduce((x,y)=>x+y)}[f];return run(`print(${f}([${L.join(', ')}]))`,`${v}`,[f==='max'?Math.min(...L):Math.max(...L),L.length===v||L.length===(f==='max'?Math.min(...L):Math.max(...L))?v+50:L.length].map(String))},
 ()=>{const L=[R(1,9),R(10,19)],x=R(20,29);return run(`a = [${L.join(', ')}]\na.append(${x})\nprint(a)`,`[${[...L,x].join(', ')}]`,[`[${[x,...L].join(', ')}]`,`[${L.join(', ')}]`],[['append adds at the end.','⟦append⟧ ले अन्त्यमा थप्छ।']])},
 ()=>{const w=pick(['nepal','python','computer','school']);return pick([()=>run(`print(len("${w}"))`,`${w.length}`,[`${w.length+1}`,w]),()=>run(`print("${w}".upper())`,w.toUpperCase(),[w,w[0].toUpperCase()+w.slice(1)]),()=>run(`print("${w}"[0])`,w[0],[w[1],w.at(-1)])])()},
 ()=>{const [a,b]=[R(10,18),R(19,60)];return run(`d = {"Asha": ${a}, "Ram": ${b}}\nprint(d["Ram"])`,`${b}`,[`${a}`,'Ram'],[['A dictionary finds a value by its key.','शब्दकोशले कुन्जीबाट मान खोज्छ।']])}],f:`
Which brackets make a list? ~ सूची कुन कोष्ठकले बनाइन्छ? || ⟦[ ]⟧ | ⟦{ }⟧ | ⟦< >⟧
Which brackets make a dictionary? ~ शब्दकोश कुन कोष्ठकले बनाइन्छ? || ⟦{ }⟧ | ⟦[ ]⟧ | ⟦( )⟧
What does ⟦math.sqrt(49)⟧ give? ~ ⟦math.sqrt(49)⟧ ले के दिन्छ? || ⟦7.0⟧ | ⟦49⟧ | ⟦24.5⟧
What does ⟦round(3.7)⟧ give? ~ ⟦round(3.7)⟧ ले के दिन्छ? || ⟦4⟧ | ⟦3⟧ | ⟦37⟧`}),
];
}
