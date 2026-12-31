/* Education for All: screens, the four games, the grade test and saved progress. */
const SPEED = 1;   // hopping game speed: 0.8 = easier, 1.2 = faster
const PASS = .6;   // share of first-try right answers needed to pass
const DAILY_MINUTES = 60;             // how long one device can play each day
const NEW_A_DAY = 1, NEW_A_WEEK = 5;  // new course lessons: with 39 weeks, a course lasts a school year
const HEROES = [['bunny',['Bunny','खरायो']],['cat',['Kitty','बिरालो']],['puppy',['Puppy','कुकुर']],['fox',['Fox','फ्याउरो']],['panda',['Panda','पान्डा']],...MISSIONS.map((m,i)=>[m.friend,m.prize,i])]; // the last ones are mission prizes
const HATS = [['none',['No hat','टोपी छैन'],0],['bow',['Bow','रिबन'],20],['flower',['Flower','फूल'],30],['party',['Party','पार्टी'],50],['shades',['Glasses','चस्मा'],80],['crown',['Crown','मुकुट'],100],['wizard',['Wizard','जादुगर'],120],['rainbow',['Rainbow','इन्द्रेणी'],150]];
const U = {
 title:['Education for All','सबैका लागि शिक्षा'],play:['Play','खेलौँ'],dress:['Dress up','सजाऊ'],pickGrade:['Which grade?','कुन कक्षा?'],grade:['Grade','कक्षा'],soon:['Coming soon','चाँडै आउँदै'],ready:['Play now','अहिले खेल'],
 notyet:['This grade is still being made. These are the subjects it will have. Grade 2 is ready to play.','यो कक्षा बन्दै छ। यसमा यी विषय हुनेछन्। कक्षा 2 खेल्न तयार छ।'],start:['Go!','सुरु!'],back:['Back','पछाडि'],rest:['Little rest','एकछिन आराम'],keep:['Keep playing','खेलिरहूँ'],stop:['Stop','रोक'],again:['Again','फेरि'],gotit:['Got it!','बुझेँ!'],how:['Let’s work it out','यसरी गर'],answer:['Answer:','उत्तर:'],missions:['Missions','मिसन'],race:['Race friends','साथीसँग दौड'],upT:['That is all for today!','आजलाई यति नै!'],upP:['You have played for one hour. Everything is saved. Come back tomorrow!','तिमीले एक घण्टा खेल्यौ। सबै सेभ भयो। भोलि फेरि आऊ!'],more:['Games','खेलहरू'],next:['Next','अर्को'],done:['Done','भयो'],
 subs:['Subjects','विषय'],friends:['Friends','साथीहरू'],friendQ:['Pick a friend','एउटा साथी छान'],landQ:['Which country?','कुन देश?'],hiNew:['Hi! Tap Play!','नमस्ते! खेलौँ थिच!'],hiGo:['Next: ','अब: '],hiDone:['You did all your lessons! Let’s play a mission.','सबै पाठ सकियो! अब मिसन खेलौँ।'],
 lessonGo:['Play','खेलौँ'],ages:['Age','उमेर'],doneToday:['Done for now','अहिलेलाई सकियो'],playIt:['Play','खेलौँ'],
 cheer:[['Great!','Super!','You are on fire!','Wow!','Amazing!'],['गज्जब!','राम्रो!','क्या बात!','वाह!','धेरै राम्रो!']],row:['in a row!','लगातार!'],
 of:['of','/'],passed:['levels passed','तह पास'],locked:['Pass the one before','पहिले अघिल्लो पास गर'],test:['Grade test','कक्षा परीक्षा'],testLock:['Pass every subject first','पहिले सबै विषय पास गर'],testGo:['12 questions from all your subjects','सबै विषयका 12 प्रश्न'],cert:['See my certificate','मेरो प्रमाणपत्र हेर'],
 yes:['You passed!','पास भयौ!'],almost:['Almost there!','झन्डै भयो!'],tryb:['Try again. You can do it!','फेरि प्रयास गर। तिमी सक्छौ!'],right:['right the first time','पहिलो पटकमै सही'],help:['Help!','बचाऊ!'],oops:['Oops!','ओहो!'],bonk:['Bonk!','ठ्याक्क!'],splash:['Splash!','छ्याप्प!'],yay:['Yes!','सही!'],pick:['Pick a friend and a hat','साथी र टोपी छान'],mine:['Yay! It is yours!','वाह! यो तिम्रो भयो!'],needs:['More stars needed:','अझै चाहिने तारा:'],
 run:['Tap to hop. Answer to open the gates.','उफ्रन थिच। ढोका खोल्न उत्तर देऊ।'],popg:['Pop the balloon with the right answer.','सही उत्तर भएको बेलुन फुटाऊ।'],river:['Hop on the right leaf to cross the river.','सही पातमा उफ्रेर खोला तर।'],pairs:['Turn two cards. Find the pairs.','दुईवटा कार्ड पल्टाऊ। जोडी खोज।'],
 ct:['Grade 2 passed!','कक्षा 2 पास!'],cp:['Education for All gives this certificate to','सबैका लागि शिक्षा यो प्रमाणपत्र दिन्छ'],name:['Your name','तिम्रो नाम'],sig:['for finishing every subject in the game','खेलका सबै विषय पूरा गरेकोमा'],pairsRes:['All pairs found','सबै जोडी भेटियो']};

const $=i=>document.getElementById(i), R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const cv=$('stage'), main=cv.getContext('2d'); c=main;

/* ---------- saved progress (kept in this browser) ---------- */
if(typeof EDITION==='object')for(const k in EDITION.words)U[k]=EDITION.words[k];
const ED=typeof EDITION==='object'?EDITION:{key:'hop-school-v1',open:2};
const KEY=ED.key;
const EMPTY={course:{},mis:{},year:0,stars:0,best:{},exam:{},owned:['none'],hat:'none',who:'bunny',sound:true,lang:'en',name:'',week:null};
/* one save for each player. The first player has the empty id, so progress from before accounts stays theirs */
let playerIds=[''],slot='';
try{const p=JSON.parse(localStorage.getItem(KEY+'-players'));if(p&&Array.isArray(p.ids)&&p.ids.includes('')){playerIds=p.ids.filter(x=>typeof x==='string');slot=playerIds.includes(p.now)?p.now:''}}catch(e){}
const slotKey=id=>id?`${KEY}.${id}`:KEY;
const loadSave=id=>{const e=JSON.parse(JSON.stringify(EMPTY));try{const s=JSON.parse(localStorage.getItem(slotKey(id)));if(s&&typeof s==='object')return{...e,...s}}catch(x){}return e};
const keepPlayers=()=>{try{localStorage.setItem(KEY+'-players',JSON.stringify({ids:playerIds,now:slot}))}catch(e){}};
let save=loadSave(slot);
/* at is the time of the last real change, so two devices can tell which save is newer */
const shape=()=>JSON.stringify({...save,at:0});let lastShape=shape();
const keep=()=>{const s=shape();if(s!==lastShape){lastShape=s;save.at=Date.now();CLOUD.soon()}keep.quiet()};
keep.quiet=()=>{lastShape=shape();try{localStorage.setItem(slotKey(slot),JSON.stringify(save))}catch(e){}};
/* stars go to the bank, and to this week's total for the circle */
const earn=n=>{save.stars+=n;const m=monday(today());if(!save.week||save.week.m!==m)save.week={m,n:0};save.week.n+=n};
/* lessons in a week of a course: 5, or 1 for the smaller subjects */
const perWeek=(g,s)=>COURSE[g][s].days||5;
const nLessons=(g,s)=>COURSE[g][s].length*perWeek(g,s), courseN=(g,s)=>(save.course[`${g}.${s}`]||{n:0}).n;
const best=(g,s,i)=>save.best[`${g}.${s}.${i}`]||0, doneN=(g,s)=>GRADE_LEVELS[g][s].filter((_,i)=>best(g,s,i)).length, subDone=(g,s)=>LOAD.ready(g)&&doneN(g,s)===GRADE_LEVELS[g][s].length;

/* ---------- two languages ---------- */
/* code in a question stands between two invisible marks (U+2060) and keeps its own digits */
/* a country with two languages can be read in either one. The others are in English */
const twoTongues=()=>!!landOf(curG).both, tongue=()=>save.lang==='ne'&&twoTongues()?'ne':'en', T2=(en,ne)=>say2([en,ne]);
const DEV='०१२३४५६७८९';
const say2=(x,lang=tongue(),raw)=>{const s=String(Array.isArray(x)?x[lang==='ne'?1:0]:x);return lang==='ne'&&!raw?s.replace(/\u2060[^\u2060]*\u2060|\d/g,d=>DEV[d]||d):s};
const t=k=>say2(U[k]);
function words(){document.documentElement.lang=tongue();document.querySelectorAll('[data-u]').forEach(e=>e.textContent=t(e.dataset.u));}

/* ---------- icons and pictures ---------- */
const ico={star:`<svg viewBox="0 0 24 24"><path d="${STAR}" fill="#ffc21a" stroke="#d98a00" stroke-width="1.500" stroke-linejoin="round"/></svg>`,off:`<svg viewBox="0 0 24 24"><path d="${STAR}" fill="#ece0ee" stroke="#cdbad2" stroke-width="1.500" stroke-linejoin="round"/></svg>`,
 pause:'<svg viewBox="0 0 24 24" fill="#3b1d4a"><rect x="5" y="4" width="5" height="16" rx="2"/><rect x="14" y="4" width="5" height="16" rx="2"/></svg>',
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="#3b1d4a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
 sound:on=>`<svg viewBox="0 0 24 24" fill="#3b1d4a"><path d="M3 9h4l6-5v16l-6-5H3z"/><path d="${on?'M16 8q4 4 0 8M18.500 5q7 7 0 14':'M16 9l6 6M22 9l-6 6'}" fill="none" stroke="#3b1d4a" stroke-width="2.200" stroke-linecap="round"/></svg>`};
const three=n=>[1,2,3].map(k=>k<=n?ico.star:ico.off).join('');
const picture=p=>{if(typeof p==='function')p=p();if(!p)return'';if(p.svg)return p.svg;const b=typeof PIC==='object'&&PIC[p]||ICON[p];return b?`<svg viewBox="0 0 32 32" aria-hidden="true">${b}</svg>`:''};
document.querySelectorAll('[data-pic]').forEach(e=>e.innerHTML=picture(e.dataset.pic));
document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=ico[e.dataset.i]);
document.querySelectorAll('[data-go]').forEach(e=>{if(e.className==='round')e.innerHTML=ico.back;e.onclick=()=>go(e.dataset.go)});
$('bPause').innerHTML=ico.pause;$('bSay').innerHTML=$('bSay2').innerHTML=$('bSay3').innerHTML=ico.sound(true);

/* ---------- sound, music and reading aloud ---------- */
let ac,out,nextNote=0,beat=0;
function wake(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();out=ac.createGain();out.gain.value=.5;out.connect(ac.destination)}if(ac.state!=='running')ac.resume().catch(()=>{})}
function tone(f,d,v,type='sine',f2=f,at=0){if(!ac||!save.sound)return;const T0=at>ac.currentTime?at:ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,T0);o.frequency.exponentialRampToValueAtTime(f2,T0+d);g.gain.setValueAtTime(.0001,T0);g.gain.linearRampToValueAtTime(v,T0+.012);g.gain.exponentialRampToValueAtTime(.0001,T0+d);o.connect(g).connect(out);o.start(T0);o.stop(T0+d+.02)}
const N=n=>261.63*2**(n/12), SC=[0,2,4,7,9,12,14,16,19,21,24], seq=(a,gap,v=.2)=>a.forEach((n,i)=>tone(N(n+12),.32,v,'triangle',N(n+12),i*gap));
const sfx={hop:()=>tone(330,.16,.25,'sine',640),hop2:()=>tone(480,.18,.25,'sine',900),star:n=>tone(N(SC[n%11]+12),.22,.18,'triangle'),yes:()=>seq([0,4,7,12],.07),oops:()=>{tone(260,.2,.22,'triangle',140);tone(180,.2,.18,'triangle',110,.16)},boing:()=>tone(160,.4,.35,'sine',720),tap:()=>tone(520,.08,.15,'triangle'),pop:()=>tone(900,.09,.3,'square',200),win:()=>seq([0,4,7,12,7,12,16],.13)};
const TUNE=[0,-1,2,4,-1,4,3,-1,2,-1,3,2,1,-1,0,-1,0,-1,2,4,-1,5,4,-1,3,-1,2,1,0,-1,-1,-1], BASS=[0,-5,-3,-5];
function music(){if(!ac||!save.sound||ac.state!=='running')return;const root=mode==='home'?0:[0,3,-2,5,2,-4][Z.world];if(nextNote<ac.currentTime)nextNote=ac.currentTime+.05;while(nextNote<ac.currentTime+.15){const n=TUNE[beat%32];if(n>=0)tone(N(SC[n]+root),.32,.045,'triangle',N(SC[n]+root),nextNote);if(beat%4===0)tone(N(BASS[(beat>>3)%4]+root-12),.5,.07,'sine',N(BASS[(beat>>3)%4]+root-12),nextNote);nextNote+=.2;beat++}}
const synth=window.speechSynthesis; let voices=[];
if(synth){const f=()=>voices=synth.getVoices();f();synth.addEventListener?.('voiceschanged',()=>{f();sayUI()})}
const voice=l=>l==='fr'?voices.find(v=>/^fr.FR/i.test(v.lang))||voices.find(v=>/^fr/i.test(v.lang)):l==='ne'?voices.find(v=>/^ne/i.test(v.lang))||voices.find(v=>/^hi/i.test(v.lang)):voices.find(v=>/^en/i.test(v.lang)&&v.localService)||voices.find(v=>/^en/i.test(v.lang));
/* fr lists the French words inside the text: a French voice reads those and the usual voice reads the rest */
function speak(s,l,fr){
 if(!synth||!voice(l))return;synth.cancel();
 const say=(x,lang)=>{const v=voice(lang);if(!v||!/[\p{L}\p{N}]/u.test(x))return;const u=new SpeechSynthesisUtterance(x.replace(/_+/g,' ... ').replace(/−/g,l==='ne'?' घटाउ ':' minus ').replace(/×/g,l==='ne'?' गुणा ':' times ').replace(/÷/g,l==='ne'?' भाग ':' divided by '));u.voice=v;u.lang=v.lang;u.rate=.85;synth.speak(u)};
 if(l==='en'&&/[\u0900-\u097F]/.test(s))return s.split(/([\u0900-\u097F][\u0900-\u097F\s]*)/).forEach((x,i)=>say(x,i%2?'ne':l));
 if(!fr?.length||!voice('fr'))return say(s,l);
 const words=[...fr].sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
 let cut;try{cut=new RegExp(`(?<![\\p{L}])(${words})(?![\\p{L}])`,'iu')}catch(e){return say(s,l)} /* older iPhones */
 s.split(cut).forEach((x,i)=>say(x,i%2?'fr':l))}
function sayUI(){$('bSay').hidden=!voice(Z.qs?.[Z.k]?.lang||Z.lang);$('bSay2').hidden=!voice(Z.lang)}
function soundUI(){for(const b of[$('bSound'),$('bSound2')]){b.innerHTML=ico.sound(save.sound);b.setAttribute('aria-pressed',save.sound)}}
for(const b of[$('bSound'),$('bSound2')])b.onclick=()=>{save.sound=!save.sound;keep();soundUI();wake();sfx.tap()};

/* ---------- shared state ---------- */
let mode='home',paused=false,shown='home',T=0,VW=960,VH=540,gy=400,cs=1,scale=1,parts=[],curG=GRADES[save.year]?save.year:ED.open,curS='maths';
let Z={qs:[],world:0,lang:'en'}; // the level being played
const gradeName=g=>`${say2(landOf(g).word||U.grade)} ${say2(gradeNo(g))}`;
/* the youngest children hear every question without pressing anything */
const young=()=>save.sound&&gradeNo(curG)<=3;
const say3=k=>U[k][tongue()==='ne'?1:0], pickOf=a=>a[R(0,a.length-1)];
const langOf=s=>s==='english'?'en':s==='nepali'?'ne':tongue();

/* ---------- questions ---------- */
/* steps for a plain sum that came without its own */
function autoHow(q){let m=String(q.q).match(/^(\d+) ([+−×÷]) (\d+) = \?$/);if(m){const a=+m[1],b=+m[3],r=+q.a;return{'+':()=>KIT.addHow(a,b),'−':()=>KIT.subHow(a,b),'×':()=>KIT.mulHow(b,a),'÷':()=>KIT.divHow(a,b,r)}[m[2]]()}
 m=String(q.q).match(/^What comes next\? (\d+), (\d+), (\d+), \.\.\.$/);if(m){const d=m[2]-m[1];return[`Each jump is ${Math.abs(d)} ${d>0?'more':'less'}.`,`${m[3]} ${d>0?'+':'−'} ${Math.abs(d)} = ${q.a}`]}
 m=String(q.q).match(/^(\d+) \+ \? = (\d+)$/);if(m)return[`${m[2]} − ${m[1]} = ${q.a}`];m=String(q.q).match(/^\? × (\d+) = (\d+)$/);if(m)return[`Count in ${m[1]}s until you reach ${m[2]}. That takes ${q.a} jumps.`]}
const qCount=()=>Z.qs.filter(q=>!q.again).length;
/* after a wrong answer: stop the game, show the steps, then go on */
function explain(q,then){paused=true;Z.then=then;synth?.cancel();$('hq').textContent=q.text;$('hp').innerHTML=picture(q.hpic||q.pic);$('hs').innerHTML=q.how.map(h=>`<li>${esc(say2(h,q.lang))}</li>`).join('');$('ha').textContent=q.ans;Z.hq=q;$('bSay3').hidden=!voice(q.lang);show('how');$('how').firstElementChild.scrollTop=0;$('bGot').focus({preventScroll:true})}
/* a missed question comes back once at the end */
function comeBack(){const q=Z.qs[Z.k];if(q.again||Z.s==='exam'||q.sent)return;q.sent=1;Z.qs.push({...q,again:1,sent:0,opts:mix(q.opts)});
 if(mode==='run'){const x=G.end-250;for(let k=0;k<4;k++)G.stars.push({x:x-130+k*46,y:38});G.gates.push({x:x+90,open:0});G.end+=330}dots()}
function questions(lv,n,lang){const res=[],seen=new Set();let list=lv.make?null:mix(lv.q);for(let g=0;res.length<n&&g<120;g++){const q=lv.make?lv.make():list[g%list.length];const id=JSON.stringify([q.q,q.a,q.pic&&q.pic.svg]);if(seen.has(id)&&g<100)continue;seen.add(id);
 res.push({lang,fr:q.fr,raw:q.raw,how:q.how||autoHow(q)||[lv.tip],hpic:q.hpic,ans:say2(q.a,lang,q.raw),text:say2(q.q,lang,q.raw),pic:q.pic,opts:mix([{s:say2(q.a,lang,q.raw),ok:1},...q.w.map(w=>({s:say2(w,lang,q.raw)}))])})}return res}
function ask(){const q=Z.qs[Z.k];if(Z.asked!==Z.k){Z.asked=Z.k;Z.miss=0}Z.lock=0;$('qt').textContent=q.text;$('qt').lang=q.lang;$('qpic').innerHTML=picture(q.pic);$('tiles').innerHTML='';dots();sayUI();$('ask').classList.add('on');if(young()&&Z.s!=='race')speak(q.text,q.lang,q.fr)}
function dots(){$('dots').innerHTML=Z.qs.map((_,i)=>`<i class="${i<Z.k?(Z.res[i]?'r':'m'):i===Z.k?'n':''}${Z.qs[i].again?' a':''}"></i>`).join('')}
/* returns true when the answer is right */
function answer(o){if(!o.ok){Z.miss=1;Z.streak=0;sfx.oops();comeBack();return false}Z.res[Z.k]=!Z.miss;if(!Z.miss)Z.got+=3;Z.got++;hud();sfx.yes();if(!Z.miss&&(Z.streak=(Z.streak||0)+1)%3===0)cheer(`${pickOf(say3('cheer'))} ${say2(Z.streak)} ${t('row')}`);return true}
const hud=()=>$('got').textContent=Z.got;

/* ---------- starting and ending a level ---------- */
const BACK={exam:'subjects',mission:'missions',course:'weeks'}, backTo=()=>BACK[Z.s]||'levels';
const examSize=g=>GRADES[g].length*(g===2?2:g>=100?Math.ceil(12/GRADES[g].length):1);
const DAYS=[['Learn it','सिकौँ'],['Practise it','अभ्यास'],['Practise more','थप अभ्यास'],['Look back','दोहोर्‍याऔँ'],['Week quiz','हप्ताको प्रश्न']];
/* one lesson of a course: i counts lessons from 0. A one-lesson week mixes in a few older questions */
function lesson(g,s,i){const n=perWeek(g,s),w=Math.floor(i/n),d=i%n,W=COURSE[g][s],l=W[w],old=()=>{const o=W[R(Math.max(0,w-(d===3?5:12)),Math.max(0,w-1))];return(o.again||o.make)()},share=n===1?.2:[0,0,.1,.5,.3][d];
 return{t:n===1?l.t:[`${say2(l.t,'en')}: ${DAYS[d][0].toLowerCase()}`,`${say2(l.t,'ne')}: ${DAYS[d][1]}`],tip:l.tip,pic:l.pic||'light-bulb',game:d===4?'run':['pop','river','run'][(w+d)%3],make:()=>w&&Math.random()<share?old():l.make()}}
/* classes with fewer subjects: the subject that stands in for one they do not have */
const AS={history:'social',geography:'social',re:'social',computing:'science',dt:'science',art:'health',music:'health',pe:'health',health:'social',science:'physics'}, standIn=(g,s)=>GRADE_LEVELS[g][s]?s:AS[s]?standIn(g,AS[s]):'sero';
function missionPart(g,i){const m=MISSIONS[Math.floor(i/3)],p=m.parts[i%3],subs=[...new Set(p[1].map(s=>standIn(g,s)))].filter(s=>GRADE_LEVELS[g][s]);if(!subs.length)subs.push(...GRADES[g].slice(0,2));return{t:[`${say2(m.t,'en')}: part ${i%3+1}`,`${say2(m.t,'ne')}: भाग ${i%3+1}`],tip:p[2],pic:null,game:p[0],subs}}
function open(g,s,i){const own=!BACK[s];Z={qs:[],g,s,i,sub:s==='course'?curS:s,lv:s==='exam'?{game:'run',t:T2(`${gradeName(g)} test`,`${gradeName(g)} परीक्षा`),tip:T2(`${examSize(g)} questions from all your subjects`,`सबै विषयका ${examSize(g)} प्रश्न`),pic:'closed-book'}:s==='course'?lesson(g,curS,i):s==='mission'?missionPart(g,i):GRADE_LEVELS[g][s][i],lang:langOf(s),world:s==='exam'?5:(i+(own?SUBJECT[s].world:0))%6,friend:s==='exam'?'unicorn':s==='mission'?MISSIONS[Math.floor(i/3)].friend:SUBJECT[own?s:curS].friend};
 $('iT').textContent=say2(Z.lv.t,Z.lang);$('iTip').textContent=say2(Z.lv.tip,Z.lang);$('iPic').innerHTML=picture(Z.lv.pic);$('iHow').textContent=t({run:'run',pop:'popg',river:'river',pairs:'pairs'}[Z.lv.game]);sayUI();show('intro');if(young())$('bSay2').onclick()}
function begin(){wake();Object.assign(Z,{k:0,asked:-1,res:[],got:0,streak:0,ended:0,tries:0,round:1,used:[],w:WORLDS[Z.world]});parts=[];paused=false;$('field').innerHTML='';$('ask').classList.remove('on');$('cards').classList.remove('on');
 Z.qs=Z.s==='exam'?mix(GRADES[Z.g].flatMap(s=>mix(GRADE_LEVELS[Z.g][s]).slice(0,examSize(Z.g)/GRADES[Z.g].length).map(l=>questions(l,1,langOf(s))[0])))
  :Z.s==='mission'?Array.from({length:6},(_,k)=>{const ls=GRADE_LEVELS[Z.g][Z.lv.subs[k%Z.lv.subs.length]];return questions(ls[R(0,Math.min(ls.length,3+Math.floor(Z.i/3)*2)-1)],1,langOf(Z.lv.subs[k%Z.lv.subs.length]))[0]})
  :questions(Z.lv,Z.s==='course'||Z.g===2||Z.lv.make?10:6,Z.lang);
 mode=Z.lv.game;show('hud');hud();document.activeElement?.blur?.();({run:startRun,pop:startPop,river:startRiver,pairs:startPairs})[mode]()}
function finish(){if(Z.ended)return;Z.ended=1;synth?.cancel();$('ask').classList.remove('on');const r=Z.res.filter((x,i)=>x&&!Z.qs[i].again).length,exam=Z.s==='exam',p=r/qCount();
 Z.score=mode==='pairs'?(Z.tries<=5*Z.round?3:Z.tries<=10*Z.round?2:1):p<(exam?.66:PASS)?0:p<.8?1:p<1?2:3;Z.right=r;
 earn(Z.got);if(Z.score){if(exam)save.exam[Z.g]=Math.max(save.exam[Z.g]||0,Z.score);else if(Z.s==='mission'){const k=`${Z.g}.${Z.i}`;Z.prize=Z.i%3===2&&!missionDone(Math.floor(Z.i/3));save.mis[k]=Math.max(save.mis[k]||0,Z.score);if(Z.prize)earn(30)}else if(Z.s==='course')lessonDone();else{const k=`${Z.g}.${Z.s}.${Z.i}`;save.best[k]=Math.max(save.best[k]||0,Z.score)}}keep();Z.score?sfx.win():sfx.boing();
 if(Z.score)for(let i=0;i<60;i++)parts.push({x:VW*Math.random(),y:VH+Math.random()*80,vx:(Math.random()-.5)*80,vy:-60-Math.random()*120,l:2.5,c:['#ff4f7f','#ffd23f','#23b5a8','#a07ff0','#fff'][i%5],r:4+Math.random()*5,scr:1});
 const z=Z;setTimeout(()=>{if(z===Z&&mode!=='home')result()},1300)}
function result(){const ok=Z.score>0;$('wt').textContent=ok?t('yes'):t('almost');$('wh').innerHTML=three(Z.score);$('wGot').innerHTML=`+${say2(Z.got)} ${ico.star}`;[1,2,3].forEach(k=>k<=Z.score&&setTimeout(()=>shown==='win'&&sfx.star(k*2),k*350));$('wp').textContent=mode==='pairs'?t('pairsRes'):`${say2(Z.right)} / ${say2(qCount())} ${t('right')}${ok?'':'. '+t('tryb')}`;
 if(ok&&Z.s==='mission'&&Z.i%3===2){const p=MISSIONS[Math.floor(Z.i/3)].prize;$('wp').textContent=T2(`Mission complete! ${Z.prize?`${say2(p)} can now play as your hero.`:''}`,`मिसन पूरा भयो! ${Z.prize?`अब ${say2(p)} बनेर खेल्न मिल्छ।`:''}`)};if(ok&&Z.s==='course'&&(Z.i+1)%perWeek(Z.g,Z.sub)===0)$('wp').textContent+=T2(`. Week ${(Z.i+1)/perWeek(Z.g,Z.sub)} is finished!`,`। हप्ता ${(Z.i+1)/perWeek(Z.g,Z.sub)} सकियो!`);
 $('bNext').textContent=ok?t(Z.s==='exam'||Z.s==='course'||(Z.s==='mission'&&Z.i%3===2)?'done':'next'):t('again');$('bAgain').hidden=!ok;
 {const f=Z.friend;act($('winpic'),n=>{const a=ok&&n>.5?Math.max(0,Math.sin(n*6)):0,b=ok&&n>.5?Math.max(0,Math.sin(n*6+2)):0;animal(save.who,130,235-a*34,2,{t:n,happy:ok,hat:save.hat,air:a>.2});animal(f,285,235-b*28,1.700,{t:n,happy:1,flip:1,air:b>.2})})}$('field').innerHTML='';$('cards').classList.remove('on');show('win')}
$('bNext').onclick=()=>{if(!Z.score)return begin();if(Z.s==='exam'){mode='home';return cert()}mode='home';if(Z.s==='course')return go('weeks');if(Z.s==='mission'){go('missions');if(Z.i%3<2)open(Z.g,'mission',Z.i+1);return}const n=Z.i+1;if(n<GRADE_LEVELS[Z.g][Z.s].length){go('levels');open(Z.g,Z.s,n)}else go('subjects')};
$('bAgain').onclick=begin;$('bStart').onclick=begin;$('bNo').onclick=()=>go(backTo());
$('bGot').onclick=()=>{const f=Z.then;Z.then=null;synth?.cancel();resume();f?.()};$('bSay3').onclick=()=>{const q=Z.hq;speak([q.text,...q.how.map(h=>say2(h,q.lang)),`${t('answer')} ${q.ans}`].join('. '),q.lang,q.fr)};
$('bSay').onclick=()=>{const q=Z.qs[Z.k];if(q)speak(q.text,q.lang,q.fr)};$('bSay2').onclick=()=>speak(`${$('iT').textContent}. ${$('iTip').textContent}`,Z.lang);

/* ---------- game 1: hopping run with question gates ---------- */
const GR=1900,V1=720,V2=620,VB=1060,apex=v=>v*v/2/GR;
let G=null;
function startRun(){const w=Z.w,sp=w.speed*SPEED,L={w,sp,rocks:[],plats:[],shrooms:[],stars:[],hearts:[],signs:[],gates:[]};let x=560;
 const arc=(m,v,n,dt)=>{for(let k=0;k<n;k++){const d=(k-(n-1)/2)*dt;L.stars.push({x:m+d*sp,y:apex(v)-GR/2*d*d+38})}},row=(a,n,y=38)=>{for(let k=0;k<n;k++)L.stars.push({x:a+k*46,y})},heart=(a,y)=>L.hearts.push({x:a,y});
 const put={s(){row(x,4);x+=280},r(){L.rocks.push({x:x+120,w:46,h:40});arc(x+120,V1,5,.12);x+=400},w(){L.rocks.push({x:x+130,w:104,h:0});arc(x+130,V1,5,.12);x+=420},p(){L.plats.push({x:x+210,y:100,w:270});row(x+120,5,138);x+=520},
  m(){L.shrooms.push({x:x+60});const a=x+60+sp*VB/GR;arc(a,VB,5,.16);heart(a,apex(VB)+42);x+=sp*1.150+260},P(){L.plats.push({x:x+200,y:100,w:250},{x:x+520,y:200,w:250});row(x+130,4,138);heart(x+540,244);x+=860},D(){heart(x+170,268);row(x+90,4);x+=440}};
 const ex=Z.s==='exam';Z.qs.forEach((q,i)=>{if(i===0){L.signs.push({x:x-60});put.r()}else{const a=mix(['r','w','p','m','P','D']).slice(0,ex?1:2);a.forEach(k=>put[k]())}L.gates.push({x:x+90,open:0});x+=330});
 L.end=x+250;G={...L,x:120,y:0,vy:0,jumps:0,slow:0,safe:0,buf:0,combo:0,comboT:0,trail:[],won:0,sq:0,t:0,spin:0,dizzy:0,wait:0};
 G.pals=GRADES[Z.g].filter(s=>s!==Z.sub&&subDone(Z.g,s)).map(s=>SUBJECT[s].friend).slice(0,2)}
function puff(x,y,n,cols,v=160,scr){for(let i=0;i<n;i++){const a=Math.random()*TAU,s=v*(.4+Math.random());parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s+(scr?-80:80),l:.5+Math.random()*.6,c:cols[i%cols.length],r:3+Math.random()*4,scr})}}
const word=(s,x,y,scr)=>parts.push({x,y,vx:0,vy:scr?-60:60,l:1,s,scr});
function hop(){if(mode!=='run'||paused||G.won||G.wait)return;wake();G.buf=.14}
function gateAsk(){ask();const q=Z.qs[Z.k];$('tiles').innerHTML=q.opts.map(o=>`<button lang="${q.lang}">${esc(o.s)}</button>`).join('');$('tiles').className=q.opts.every(o=>[...o.s].length<8)?'short':'';[...$('tiles').children].forEach((b,i)=>b.onclick=()=>{if(Z.lock||b.className==='no'||paused)return;const o=q.opts[i];if(answer(o)){Z.lock=1;b.className='yes';word(t('yay'),G.x+20,130);G.cur.op=1;const k=++Z.k;setTimeout(()=>{if(Z.asked!==k)$('ask').classList.remove('on')},550)}else{b.className='no';G.dizzy=.5;Z.lock=1;const z=Z;setTimeout(()=>z===Z&&mode==='run'&&explain(q,()=>Z.lock=0),450)}})}
function stepRun(dt){const p=G;p.t+=dt;p.buf-=dt;p.slow-=dt;p.safe-=dt;p.dizzy-=dt;p.sq*=Math.exp(-dt*12);p.comboT-=dt;if(p.comboT<0)p.combo=0;if(p.spin>0)p.spin=Math.max(0,p.spin-dt*2.4);
 if(p.buf>0&&p.jumps<2){p.vy=p.jumps?V2:V1;p.jumps?sfx.hop2():sfx.hop();if(p.jumps)p.spin=1;p.jumps++;p.buf=0;p.on=0;p.sq=-.18;puff(p.x-8,p.y+4,5,['#fff'],70)}
 for(const g of p.gates){if(g.op&&g.open<1){g.open=Math.min(1,g.open+dt*2.5);if(g.open===1)p.wait=0}if(!g.open&&!g.op&&!p.wait&&p.x>=g.x-100){p.wait=1;p.cur=g}}
 if(p.wait===1&&p.on){p.wait=2;gateAsk()}
 if(!p.won&&!p.wait)p.x+=p.sp*(p.slow>0?.45:1)*dt;
 const was=p.y;p.vy-=GR*dt;p.y+=p.vy*dt;let fl=0;
 for(const q of p.plats)if(p.vy<=0&&was>=q.y-.01&&p.y<=q.y&&Math.abs(p.x-q.x)<q.w/2+16)fl=q.y;
 if(p.y<=fl&&p.vy<=0){if(!p.on&&p.vy<-200){p.sq=.22;puff(p.x,fl+3,4,['#fff'],60)}p.y=fl;p.vy=0;p.jumps=0;p.on=1}else{if(p.on)p.jumps=Math.max(p.jumps,p.vy<0?0:1);p.on=0}
 for(const m of p.shrooms)if(Math.abs(p.x-m.x)<34&&p.y<34&&p.vy<=0){p.vy=VB;p.jumps=1;p.on=0;p.sq=-.3;m.b=p.t;sfx.boing()}
 for(const r of p.rocks)if(p.safe<=0&&(r.h?Math.abs(p.x-r.x)<r.w/2+10&&p.y<r.h-10:Math.abs(p.x-r.x)<r.w/2-12&&p.y<3)){p.safe=1.300;p.slow=.7;p.dizzy=.7;p.vy=520;p.jumps=1;p.on=0;sfx.oops();word(t(r.h?'bonk':'splash'),p.x,p.y+110);puff(p.x,p.y+16,12,r.h?['#ffd23f','#fff']:[p.w.water,'#fff'],170)}
 const cy=p.y+38;
 for(const s of p.stars)if(!s.off){const dx=p.x-s.x,dy=cy-s.y,d=Math.hypot(dx,dy);if(d<92&&d>1){s.x+=dx/d*330*dt;s.y+=dy/d*330*dt}if(d<46){s.off=1;Z.got++;sfx.star(p.combo++);p.comboT=1;puff(s.x,s.y,5,['#ffd23f','#fff'],110);hud()}}
 for(const h of p.hearts)if(!h.off&&Math.hypot(p.x-h.x,cy-h.y)<62){h.off=1;Z.got+=5;sfx.yes();word('+'+say2(5),h.x,h.y+36);puff(h.x,h.y,18,['#ff4f7f','#fff','#ffd23f'],210);hud()}
 p.trail.unshift([p.x,p.y,p.on]);if(p.trail.length>90)p.trail.pop();
 if(!p.won&&p.x>p.end-74&&p.on){p.won=p.t;finish()}
 if(p.won&&p.on&&shown==='hud'){p.vy=380;p.on=0}}
function paintRun(){const p=G,px=clamp(VW*.27,118,300),cam=p.x-px,X=x=>x-cam,Y=y=>gy-y,vis=(x,m=160)=>x>cam-m&&x<cam+VW+m;
 scenery(p.w,cam,VW,VH,gy,T);ground(p.w,cam,VW,VH,gy);
 for(const s of p.signs)if(vis(s.x)){const a=tongue()==='ne'?['उफ्रन','थिच!']:['Tap','to hop!'];rr(X(s.x)-6,gy-80,12,84,4,'#8a5a3a');rr(X(s.x)-66,gy-142,132,72,16,'#8a5a3a');rr(X(s.x)-61,gy-137,122,62,12,'#fff3d6');c.fillStyle=INK;c.font='800 22px "Baloo 2","Noto Sans Devanagari",sans-serif';c.textAlign='center';c.fillText(a[0],X(s.x),gy-111);c.fillText(a[1],X(s.x),gy-86)}
 for(const g of p.gates)if(vis(g.x)){const x=X(g.x),e=g.open;rr(x-62,gy-150,16,154,5,'#8a4b3a');rr(x+46,gy-150,16,154,5,'#8a4b3a');for(const d of[-1,1]){const w=46*(1-e*.85);rr(d<0?x-46:x+46-w,gy-118,w,120,6,'#ffb02e');if(e<.5){rr(d<0?x-40:x+46-w+6,gy-108,w-12,46,5,'#e39a12');rr(d<0?x-40:x+46-w+6,gy-54,w-12,46,5,'#e39a12')}}poly([[x-84,gy-128],[x,gy-196],[x+84,gy-128]],'#e8476f');rr(x-84,gy-134,168,14,7,'#c72458');if(e<1){el(x,gy-60,24,24,'#fff');c.fillStyle=INK;c.font='800 34px "Baloo 2",sans-serif';c.textAlign='center';c.fillText('?',x,gy-48)}badge('star',x,gy-156,26)}
 for(const q of p.plats)if(vis(q.x,300)){const x=X(q.x),y=Y(q.y);el(x,gy+2,q.w*.4,5,'rgba(59,29,74,.12)');rr(x-q.w/2,y,q.w,30,15,p.w.soil);rr(x-q.w/2-3,y-4,q.w+6,17,9,p.w.top)}
 for(const m of p.shrooms)if(vis(m.x)){const b=m.b?Math.max(0,1-(p.t-m.b)*3)*Math.sin((p.t-m.b)*25):0;c.save();c.translate(X(m.x),gy);c.scale(1+b*.25,1-b*.3);rr(-13,-30,26,32,9,'#ffeed6');c.fillStyle='#ff4f6d';c.beginPath();c.moveTo(-42,-24);c.bezierCurveTo(-38,-68,38,-68,42,-24);c.quadraticCurveTo(0,-14,-42,-24);c.fill();el(-18,-39,7,6,'#fff');el(6,-46,8,6,'#fff');el(25,-33,5,5,'#fff');c.restore()}
 for(const r of p.rocks)if(vis(r.x)){const x=X(r.x);if(r.h){c.fillStyle=p.w.rock;c.beginPath();c.moveTo(x-30,gy+3);c.bezierCurveTo(x-34,gy-34,x-14,gy-46,x+4,gy-42);c.bezierCurveTo(x+28,gy-40,x+34,gy-14,x+30,gy+3);c.fill();el(x-9,gy-29,10,6,'rgba(255,255,255,.35)',-.5)}else{el(x,gy+5,r.w/2+5,14,'rgba(59,29,74,.22)');el(x,gy+5,r.w/2,11,p.w.water);el(x-16,gy+2,14,2.500,'rgba(255,255,255,.7)')}}
 for(const s of p.stars)if(!s.off&&vis(s.x))badge('star',X(s.x),Y(s.y)+Math.sin(T*4+s.x)*3,30,Math.sin(T*3+s.x)*.2);
 for(const h of p.hearts)if(!h.off&&vis(h.x)){el(X(h.x),Y(h.y),38,38,'rgba(255,255,255,.3)');badge('heart',X(h.x),Y(h.y),46+Math.sin(T*5)*4)}
 if(vis(p.end)){const x=X(p.end),j=p.won?Math.abs(Math.sin((p.t-p.won)*7))*36:Math.sin(T*2)*6+22;animal(Z.friend,x,gy-j,.82,{t:T,flip:1,air:p.won,happy:p.won});if(!p.won){line(4,'rgba(255,255,255,.9)',()=>c.arc(x-4,gy-j-32,56,0,TAU));el(x-4,gy-j-32,56,56,'rgba(190,235,255,.28)');label(t('help'),x,gy-j-100,24)}}
 p.pals.forEach((k,n)=>{const q=p.trail[Math.min(p.trail.length-1,Math.round((n+1)*52/(p.sp/60)))];if(q){const x=p.x-(n+1)*52;animal(k,X(p.wait||p.won?x:q[0]),Y(p.wait||p.won?0:q[1]),.56,{t:T+n*.3,run:!p.won&&!p.wait,air:!q[2]&&!p.wait,off:n})}});
 let sf=0;for(const q of p.plats)if(Math.abs(p.x-q.x)<q.w/2&&p.y>=q.y)sf=q.y;el(px,Y(sf)+3,24-Math.min(12,(p.y-sf)*.05),5,'rgba(59,29,74,.25)');
 c.globalAlpha=p.safe>0&&p.dizzy<=0&&Math.sin(p.t*30)>0?.55:1;
 animal(save.who,X(p.x),Y(p.y),1,{t:T,run:!p.won&&!p.wait,air:!p.on,vy:p.vy,hat:save.hat,rot:p.dizzy>0?Math.sin(p.dizzy*18)*.3:p.spin>0?(1-p.spin)*TAU:clamp(-p.vy/2600,-.28,.28),sq:p.sq,dizzy:p.dizzy>0,happy:p.won||!p.on});c.globalAlpha=1;
 paintParts(X,Y);weather(p.w,VW,VH,T,cam)}

/* ---------- game 2: balloons ---------- */
let B=[],hopT=-9;
const askBottom=()=>$('ask').getBoundingClientRect().bottom;
function startPop(){B=[];nextPop()}
function nextPop(){if(Z.k>=Z.qs.length){$('field').innerHTML='';B=[];return finish()}ask();const q=Z.qs[Z.k],W=innerWidth,H=innerHeight,bw=Math.min(158,W/3-12,Math.max(96,H*.29)),bh=bw*1.12,cols=mix(['#e8476f','#1e93c4','#8a5bd6','#e06a1a','#2f9148']);
 $('field').innerHTML=q.opts.map((o,i)=>`<button class="bal" lang="${q.lang}" style="width:${bw}px;height:${bh}px;background:${cols[i]};font-size:${size4(o.s,bw)}px">${esc(o.s)}</button>`).join('');
 const spread=Math.min(W/3,260);B=[...$('field').children].map((e,i)=>({e,o:q.opts[i],x:W/2+(i-1)*spread-bw/2,y:H*.62+[40,0,70][i]*(H/800),bh,bw,v:30+R(0,14),c:cols[i],off:0}));
 B.forEach(b=>b.e.onclick=()=>{if(Z.lock||b.off||paused)return;b.off=1;const px=(b.x+bw/2)/cs,py=(b.y+bh/2)/cs;b.e.classList.add('gone');sfx.pop();puff(px,py,22,[b.c,'#fff','#ffd23f'],260,1);if(answer(b.o)){Z.lock=1;hopT=T;word(t('yay'),px,py,1);Z.k++;dots();const z=Z;setTimeout(()=>z===Z&&mode==='pop'&&!Z.ended&&nextPop(),900)}else{word(t('oops'),px,py,1);Z.lock=1;const z=Z;setTimeout(()=>z===Z&&mode==='pop'&&explain(q,()=>Z.lock=0),600)}});placeB()}
const size4=(s,w)=>{const L=Math.max(...s.split(/\s+/).map(x=>[...x].length));return clamp(Math.min(w*1.55/L,w*4.600/Math.sqrt([...s].length*7)),14,40)};
function placeB(){for(const b of B)b.e.style.transform=`translate(${b.x+Math.sin(T*1.300+b.x)*8}px,${b.y}px)`}
function stepPop(dt){const top=askBottom()+6;for(const b of B){if(!Z.lock)b.y-=b.v*dt;if(b.y<top)b.y=top,b.v=-Math.abs(b.v);if(b.y>innerHeight-b.bh-20)b.v=Math.abs(b.v)}placeB()}
function paintSky(){const cam=T*14;scenery(Z.w,cam,VW,VH,gy,T);ground(Z.w,cam*.0+200,VW,VH,gy);const d=T-hopT,j=d<.6?Math.sin(d/.6*Math.PI)*90:Math.max(0,Math.sin(T*3))*8;el(VW*.5,gy+34,30-j*.1,6,'rgba(59,29,74,.22)');animal(save.who,VW*.5-6,gy+32-j,1.150,{t:T,hat:save.hat,air:j>9,happy:1});animal(Z.friend,VW*.5+(VW>700?210:120),gy+30-Math.max(0,Math.sin(T*3+1))*10,.8,{t:T,flip:1,off:1});paintParts(x=>x,y=>y);weather(Z.w,VW,VH,T,0)}

/* ---------- game 3: river crossing ---------- */
let V=null;
function startRiver(){V={slide:0,pads:[],a:null,off:0};newPads()}
function padSpots(){const top=askBottom()/cs+16,H=VH-top-14,wide=VW>700,rx=Math.min(wide?150:138,VW*.29),ry=Math.min(46,H/3*.44);V.home={x:wide?VW*.2:72,y:top+H*.5};V.rx=rx;V.ry=ry;V.top=top;V.pads.forEach((p,i)=>{p.x=wide?VW*(i===1?.68:.55):VW-rx-10;p.y=top+H*(i+.5)/3})}
function newPads(){if(Z.k>=Z.qs.length){$('field').innerHTML='';V.pads=[];return finish()}ask();const q=Z.qs[Z.k];V.pads=q.opts.map(o=>({o,sink:0,gone:0}));padSpots();
 $('field').innerHTML=q.opts.map(o=>`<button class="pad" lang="${q.lang}">${esc(o.s)}</button>`).join('');placePads();
 [...$('field').children].forEach((e,i)=>e.onclick=()=>{const p=V.pads[i];if(Z.lock||V.a||p.gone||paused)return;sfx.hop();V.a={p,t:0,back:0};e.classList.add('gone');Z.lock=1})}
function placePads(){[...$('field').children].forEach((e,i)=>{const p=V.pads[i];if(!p)return;Object.assign(e.style,{width:V.rx*2*cs+'px',height:Math.max(44,V.ry*2*cs)+'px',transform:`translate(${(p.x-V.rx+V.off)*cs}px,${p.y*cs-Math.max(22,V.ry*cs)}px)`,fontSize:clamp(V.rx*2*cs*1.500/Math.max(8,[...p.o.s].length),15,[...p.o.s].length<5?46:30)+'px'})})}
function stepRiver(dt){const a=V.a;if(a){a.t+=dt/.5;if(a.t>=1&&!a.back){const ok=answer(a.p.o);if(ok){word(t('yay'),a.p.x,Math.max(a.p.y-90,V.top+80),1);V.pads.forEach(p=>{if(p!==a.p)p.gone=1});[...$('field').children].forEach(e=>e.classList.add('gone'));a.back=2;a.t=0;Z.k++;dots()}else{a.p.gone=1;puff(a.p.x,a.p.y,18,[Z.w.water,'#fff'],220,1);word(t('splash'),a.p.x,a.p.y-60,1);a.back=1;a.t=0}}
  else if(a.back===1&&a.t>=1){V.a=null;explain(Z.qs[Z.k],()=>Z.lock=0)}
  else if(a.back===2&&a.t>=1.600){V.a=null;V.off=0;V.cam=(V.cam||0)+a.p.x-V.home.x;newPads();V.off=VW*.6}}
 if(V.off>0&&!V.a){V.off=Math.max(0,V.off-VW*1.600*dt)}for(const p of V.pads)if(p.gone)p.sink=Math.min(1,p.sink+dt*3);placePads()}
function pad(x,y,rx,ry,k){c.globalAlpha=1-k;const yy=y+k*14;el(x,yy+7,rx,ry,'rgba(0,40,60,.22)');el(x,yy,rx,ry,'#4fae4c');el(x,yy-3,rx-5,ry-5,'#86d86a');c.globalAlpha=1}
function paintRiver(){const w=Z.w,sh=clamp(V.top*.8,120,VH*.4),a=V.a,slide=a&&a.back===2?clamp((a.t-.5)/1.100,0,1):0,ease=slide*slide*(3-2*slide),dx=a?-(a.p.x-V.home.x)*ease:0,dy=a?-(a.p.y-V.home.y)*ease:0,cam=(V.cam||0)-dx;
 scenery(w,cam*.6,VW,VH,sh,T);const g=c.createLinearGradient(0,sh,0,VH);g.addColorStop(0,w.water);g.addColorStop(1,w.water);c.fillStyle=g;c.fillRect(0,sh,VW,VH-sh);const g2=c.createLinearGradient(0,sh,0,VH);g2.addColorStop(0,'rgba(20,20,90,0)');g2.addColorStop(1,'rgba(20,20,90,.32)');c.fillStyle=g2;c.fillRect(0,sh,VW,VH-sh);c.fillStyle=w.top;c.fillRect(0,sh-8,VW,12);
 for(let i=0;i<34;i++){const x=((hash(i)*1600-cam+T*12)%1600+1600)%1600-80;if(x<VW+60)rr(x,sh+16+hash(i+40)*(VH-sh-20),30+hash(i+7)*40,4,2,'rgba(255,255,255,.28)')}
 const h=V.home;pad(h.x+dx,h.y+dy,62,28,0);for(const p of V.pads)pad(p.x+dx+V.off,p.y+dy,V.rx,V.ry,p.sink);
 let x=h.x,y=h.y,air=0;if(a){const p=a.p;let k=clamp(a.t,0,1),f=h,to=p;if(a.back===1){f=p;to=h}if(a.back===2){k=1}x=f.x+(to.x-f.x)*k+dx;y=f.y+(to.y-f.y)*k+dy-(a.back===2?0:Math.sin(k*Math.PI)*110);air=a.back!==2}
 animal(save.who,x-6,y+8,1.050,{t:T,hat:save.hat,air,vy:0,happy:!a||a.back!==1,dizzy:a&&a.back===1});paintParts(q=>q,q=>q);weather(w,VW,VH,T,0)}

/* ---------- game 4: pairs ---------- */
function startPairs(){const all=Z.lv.pairs||[],ps=Z.lv.pairsMake?Z.lv.pairsMake():[...mix(all.filter(p=>!Z.used.includes(p))),...mix(Z.used)].slice(0,6),cards=mix(ps.flatMap(([a,b],i)=>[{i,h:a.text?esc(say2(a.text,Z.lang)):picture(a),n:'?'},{i,h:`<span lang="${Z.lang}">${esc(say2(b,Z.lang))}</span>`,w:say2(b,Z.lang)}]));let up=[],left=ps.length;Z.qs=[];Z.used=ps;
 const E=$('cards');E.innerHTML=cards.map((_,n)=>`<button aria-label="${n+1}">${ico.star}</button>`).join('');E.classList.add('on');
 [...E.children].forEach((e,n)=>e.onclick=()=>{const k=cards[n];if(k.ok||up.includes(n)||up.length===2||paused)return;sfx.tap();e.className='up';e.innerHTML=k.h;e.removeAttribute('aria-label');up.push(n);if(up.length<2)return;const[a,b]=up,A=cards[a],Bc=cards[b],z=Z;
  if(A.i===Bc.i){A.ok=Bc.ok=1;E.children[a].className=E.children[b].className='ok';up=[];Z.got+=4;hud();sfx.yes();speak(A.w||Bc.w||'',Z.lang);if(!--left){if(Z.g===2&&Z.round<2){Z.round=2;toast(T2('Well done! Here are six more pairs.','स्याबास! अझै छ जोडी खोज।'));setTimeout(()=>z===Z&&mode==='pairs'&&startPairs(),1100)}else finish()}}
  else{const F=cards.find(k=>k!==A&&k.i===A.i),pic=A.w?F:A,txt=A.w||F.w;toast(`${pic.n==='?'?`<b>${pic.h}</b> ${T2('goes with','को जोडी')} <b>${esc(txt)}</b>`:''}`,1);if(A.seen||Bc.seen)Z.tries++;A.seen=Bc.seen=1;setTimeout(()=>{if(z!==Z||mode!=='pairs'||!E.children[a])return;for(const q of[a,b]){E.children[q].className='';E.children[q].innerHTML=ico.star;E.children[q].setAttribute('aria-label',q+1)}up=[]},1100)}})}

/* ---------- particles ---------- */
function stepParts(dt){for(const q of parts){q.l-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(!q.s)q.vy+=(q.scr?1:-1)*(q.l>1.500?40:420)*dt*(q.r>4&&q.scr?.3:1)}parts=parts.filter(q=>q.l>0)}
function label(s,x,y,z){c.font=`800 ${z}px "Baloo 2","Noto Sans Devanagari",sans-serif`;c.textAlign='center';c.lineWidth=z*.28;c.lineJoin='round';c.strokeStyle=INK;c.strokeText(s,x,y);c.fillStyle='#fff';c.fillText(s,x,y)}
function paintParts(X,Y){for(const q of parts){c.globalAlpha=Math.min(1,q.l*2.500);const x=q.scr?q.x:X(q.x),y=q.scr?q.y:Y(q.y);q.s?label(q.s,x,y,36):el(x,y,q.r,q.r,q.c)}c.globalAlpha=1}

/* ---------- screens ---------- */
/* the friend stands just above the Play button, wherever that is on this screen */
let homeG=300;const homeSpot=()=>{const b=$('bPlay').getBoundingClientRect();if(b.height)homeG=b.top+b.height/2-$('bPlay').offsetHeight/2;else if(shown==='cert')homeG=innerHeight*.7};
function paintHome(){if(!(liveK%20))homeSpot();const w=WORLDS[0],m=VW/2,g=homeG/cs-46;scenery(w,300,VW,VH,g,T);house(m-Math.min(VW*.3,250),g+2,VW<600?.95:1.250);ground(w,300,VW,VH,g);
 const pals=GRADES[curG].filter(s=>subDone(curG,s)).map(s=>SUBJECT[s].friend).slice(-7);if(save.exam[curG])pals.push('unicorn');const sc=VW<600?.62:.85,gap=sc*78;
 pals.forEach((k,i)=>{const r=i%2,a=Math.sin(T*4+i*1.700);animal(k,m+(r?1:-1)*(((i>>1)+1)*gap+30),g+16+(i%3)*7-Math.max(0,a)*16,sc,{t:T+i,flip:r,off:i*.7,air:a>0})});
 const up=Math.min(1,(T-poke)*1.6),big=up<1?Math.sin(up*Math.PI)*130:0,j=big||Math.max(0,Math.sin(T*3))*20;el(m,g+38,46-Math.min(j,60)*.4,8,'rgba(59,29,74,.2)');animal(save.who,m-8,g+36-j,1.750,{t:T,hat:save.hat,air:j>2,happy:1,rot:big?up*TAU:0});weather(w,VW,VH,T,0);paintParts(x=>x,y=>y)}
/* tap the friend on the first screen and it does a flip */
let poke=-9;
function pokeHero(){if(T-poke<.7)return;poke=T;sfx.boing();for(let i=0;i<14;i++)parts.push({x:VW/2,y:homeG/cs-60,vx:(Math.random()-.5)*320,vy:-120-Math.random()*220,l:1.1,c:pickOf(['#ff4f7f','#ffd23f','#23b5a8','#a07ff0','#fff']),r:5+Math.random()*5,scr:1})}
/* pictures that move: act(canvas, draw) draws one now and keeps it moving while it can be seen */
let LIVE=[],liveK=0;
function act(k,f){LIVE=LIVE.filter(x=>x[0]!==k&&x[0].isConnected);on(k,()=>f(.5));if(!calm)LIVE.push([k,f])}
function moveLive(){liveK++;LIVE.forEach(([k,f],i)=>{if((i+liveK)%3)return;const b=k.getBoundingClientRect();if(b.width&&b.bottom>0&&b.top<innerHeight)on(k,()=>f(T+i*.7))})}
const hopper=(k,x,y,s,o={})=>n=>{const a=Math.max(0,Math.sin(n*2.2)-.55)*2.2;el(x+8,y,50*s*(1-a*.2),6*s,'rgba(59,29,74,.2)');animal(k,x,y-a*26*s,s,{t:n,happy:1,air:a>.1,...o})};
function show(id){if(timeUp()&&id!=='timeup'){id='timeup';mode='home';on($('upPic'),()=>{animal(save.who,130,235,2,{t:.5,hat:save.hat,happy:1});animal('unicorn',285,235,1.700,{t:.5,happy:1,flip:1})})}shown=id;for(const s of document.querySelectorAll('.screen'))s.classList.toggle('on',s.id===id||(s.id==='hud'&&(id==='pause'||id==='how'))||(id==='intro'&&s.id===backTo()));
 if($(id).classList.contains('sheet')){$(id).tabIndex=-1;$(id).focus({preventScroll:true})}} /* focus lets the arrow and Page Down keys scroll */
const LESSONS=['subjects','weeks','levels','missions'];
function go(id){if(LESSONS.includes(id)&&!LOAD.ready(curG)&&!timeUp())return LOAD.wait(curG,()=>go(id));sfx.tap();synth?.cancel();if(mode==='race'||id!=='race')leaveRace();mode='home';$('toast').className='';paused=false;$('field').innerHTML='';$('ask').classList.remove('on');$('cards').classList.remove('on');words();({home:homeUI,friend:friendUI,countries:countriesUI,grades:gradesUI,subjects:subjectsUI,levels:levelsUI,dress:dressUI,weeks:weeksUI,missions:missionsUI,race:raceUI,players:playersUI}[id]||(()=>{}))();document.querySelectorAll('.bank').forEach(b=>b.textContent=say2(save.stars));show(id);$(id).scrollTop=0;if(id==='home')homeSpot()}
function homeUI(){const f=`${flag(landOf(curG).id)}<span>${gradeName(curG)}</span>`;$('bYear').innerHTML=save.year?f:'';$('bYear').hidden=!save.year;$('bTongue').hidden=!save.year||!twoTongues();$('bTongue').textContent=tongue()==='ne'?'English':'नेपाली';const s=save.year&&LOAD.ready(curG)?nextUp():null;$('bubble').textContent=!save.year?t('hiNew'):!LOAD.ready(curG)?playerName(save):s?t('hiGo')+say2(SUBJECT[s].n):t('hiDone')}
/* the big Play button finds the next lesson, so a child never has to look for it */
function nextUp(){return GRADES[curG].find(s=>COURSE[curG][s]&&courseN(curG,s)<nLessons(curG,s)&&!canLearn(courseOf(curG,s),perWeek(curG,s)))}
function playNow(){if(!save.year)return go('countries');LOAD.wait(curG,()=>{const s=nextUp();if(s){curS=s;return open(curG,'course',courseN(curG,s))}
 for(let i=0;i<MISSIONS.length*3;i++)if(!partStars(curG,i))return open(curG,'mission',i);curS=pickOf(GRADES[curG]);open(curG,curS,R(0,GRADE_LEVELS[curG][curS].length-1))})}
/* a big cheer that pops up and flies away */
let cheerT=0;function cheer(s){const e=$('cheer');e.textContent=s;e.className='';void e.offsetWidth;e.className='on';clearTimeout(cheerT);cheerT=setTimeout(()=>e.className='',1600)}
/* little stars fly from every button that is pressed */
document.addEventListener('pointerdown',e=>{const b=e.target.closest?.('button');if(!b||calm)return;for(let i=0;i<6;i++){const k=document.createElement('i'),a=i/6*TAU+Math.random();k.className='spark';k.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;--x:${Math.cos(a)*46}px;--y:${Math.sin(a)*46}px;background:${['#ffd23f','#ff5d8f','#23a9d8'][i%3]}`;k.onanimationend=()=>k.remove();document.body.append(k)}},{passive:true});
function on(k,f){const o=c;c=k.getContext('2d');c.save();c.clearRect(0,0,k.width,k.height);f();c.restore();c=o}
/* the first choice: which country's school? Only an open country has years to play */
function countriesUI(){$('cGrid').innerHTML=COUNTRIES.map(c=>`<button class="card" aria-disabled="${!c.open}">${flag(c.id)}<span class="cap"><span>${c.n}</span>${c.open?'':`<small>${c.next?'Coming next':'Coming soon'}</small>`}</span></button>`).join('');
 [...$('cGrid').children].forEach((b,i)=>b.onclick=()=>{const c=COUNTRIES[i];wake();if(!c.open){toast(`${c.n} is not ready yet. A new country is added each week.`);return sfx.oops()}land=i;go('grades')})}
let land=Math.floor(curG/100);
function gradesUI(){const L=COUNTRIES[land],l=L.both?save.lang:'en',w=L.word||U.grade;$('gLang').hidden=!L.both;$('gLang').innerHTML=[['en','English'],['ne','नेपाली']].map(([k,n])=>`<button data-k="${k}" aria-pressed="${save.lang===k}">${n}</button>`).join('');$('gLang').onclick=e=>{const k=e.target.dataset.k;if(!k)return;sfx.tap();save.lang=k;keep();gradesUI()};$('grades').querySelector('h2').textContent=L.both?say2(['Which class?','कुन कक्षा?'],l):t('pickGrade');$('gNote').textContent=L.more?say2(['More classes are on the way.','अरू कक्षा चाँडै आउँदै छन्।'],save.lang):'';$('gGrid').innerHTML=yearsOf(land).map(g=>`<button class="card open" data-n="${g}"><span>${say2(w,l)}</span><b>${say2(gradeNo(g),l)}</b><small>${save.exam[g]?ico.star:`${say2(U.ages,l)} ${say2(gradeNo(g)+4,l)}-${say2(gradeNo(g)+5,l)}`}</small></button>`).join('');for(const b of $('gGrid').children)b.onclick=()=>{wake();const first=!save.year;setYear(+b.dataset.n);go(first?'friend':'subjects')}}
/* the first time: pick a friend, and the first lesson starts */
function friendUI(){const H=HEROES.filter(h=>h[2]===undefined);$('fGrid').innerHTML=H.map(h=>`<button class="card"><canvas width="300" height="260"></canvas><span class="cap">${say2(h[1])}</span></button>`).join('');
 [...$('fGrid').children].forEach((b,i)=>{act(b.firstChild,hopper(H[i][0],140,232,1.850));b.onclick=()=>{save.who=H[i][0];const a=RACE_ANIMALS.findIndex(x=>x[0]===save.who);if(a>=0)save.racer=[save.racer[0],a];keep();sfx.yes();go('home');playNow()}});LOAD.get(curG).catch(()=>{})}
const setYear=g=>{curG=g;save.year=g;keep()};
function subjectsUI(){$('sTitle').textContent=gradeName(curG);$('sNote').textContent='';const next=nextUp();
 $('sGrid').innerHTML=GRADES[curG].map(s=>{const co=COURSE[curG][s],n=co?courseN(curG,s):doneN(curG,s),m=co?nLessons(curG,s):GRADE_LEVELS[curG][s].length,can=co&&n<m&&!canLearn(courseOf(curG,s),perWeek(curG,s));return`<button class="card ${s===next?'next':''}" data-s="${s}" style="--c:${SUBJECT[s].col}"><canvas width="440" height="250"></canvas>${can?'':co?`<i class="tick" title="${t('doneToday')}">${picture('check-mark-button')}</i>`:''}<span class="cap"><span>${esc(say2(SUBJECT[s].n))}</span><span class="bar" role="img" aria-label="${n} of ${m} lessons done"><i style="width:${n?Math.max(4,n/m*100):0}%"></i></span></span></button>`}).join('')+`<button class="card" data-s="exam" style="--c:#8a5bd6" aria-disabled="${!examOpen()}"><canvas width="440" height="250"></canvas><span class="cap"><span>${T2(`${gradeName(curG)} test`,`${gradeName(curG)} परीक्षा`)}</span><small>${save.exam[curG]?t('cert'):examOpen()?T2(`${examSize(curG)} questions`,`${examSize(curG)} प्रश्न`):t('testLock')}</small></span></button>`;
 for(const b of $('sGrid').children){const s=b.dataset.s;act(b.firstChild,hopper(s==='exam'?'unicorn':SUBJECT[s].friend,212,232,2.100,{hat:s==='exam'?'crown':0}));b.onclick=()=>{wake();if(b.getAttribute('aria-disabled')==='true')return sfx.oops();if(s==='exam')return save.exam[curG]?cert():open(curG,'exam',0);curS=s;go(COURSE[curG][s]?'weeks':'levels')}}}
const examOpen=()=>GRADES[curG].every(s=>subDone(curG,s)&&(!COURSE[curG][s]||courseN(curG,s)>=nLessons(curG,s)));
/* ---------- the school year of one subject ---------- */
const today=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const monday=s=>{const[y,m,d]=s.split('-').map(Number),x=new Date(y,m-1,d,12);x.setDate(x.getDate()-(x.getDay()+6)%7);return x.getTime()};
const courseOf=(g,s)=>save.course[`${g}.${s}`]??={n:0,st:{},log:[]};
/* may a new lesson start today? log holds the dates of the newest lessons */
function canLearn(c,n){const week=log=>log.filter(x=>monday(x)>=monday(today())).length;if(n===1)return week(c.log)?T2('This week’s lesson is done. The next one opens on Monday.','यस हप्ताको पाठ सकियो। अर्को सोमबार खुल्छ।'):'';const d=today(),log=c.log;if(log.filter(x=>x>=d).length>=NEW_A_DAY)return T2('Today’s lesson is done. The next one opens tomorrow.','आजको पाठ सकियो। अर्को भोलि खुल्छ।');if(week(log)>=NEW_A_WEEK)return T2('You finished all five lessons this week. The next one opens on Monday.','यस हप्ताका पाँचै पाठ सकियो। अर्को सोमबार खुल्छ।');return''}
function lessonDone(){const c=courseOf(Z.g,Z.sub);c.st[Z.i]=Math.max(c.st[Z.i]||0,Z.score);if(Z.i===c.n){c.n++;c.log=[...c.log,today()].slice(-10);const old=c.log[c.log.length-2];if(old&&old>today())c.log[c.log.length-1]=old}}
/* the year as a path. The friend stands at the next lesson. A finished week opens to play its lessons again */
const BENDS=[0,58,84,58,0,-58,-84,-58];
function weeksUI(){const BEND=BENDS.map(x=>innerWidth<400?Math.round(x*.65):x);const c=courseOf(curG,curS),W=COURSE[curG][curS],per=perWeek(curG,curS),now=Math.min(W.length-1,Math.floor(c.n/per)),why=c.n>=W.length*per?T2('You finished the whole year!','वर्षभरिका सबै पाठ सकियो!'):canLearn(c,per),lg=langOf(curS);$('kTitle').textContent=say2(SUBJECT[curS].n);$('weeks').style.setProperty('--c',SUBJECT[curS].col);
 $('kNote').textContent=why?`${why} ${T2('Play a game or a mission now.','अब खेल वा मिसन खेल।')}`:'';$('kNote').hidden=!why;$('bLesson').hidden=!!why;$('bLesson').textContent=per===1?t('lessonGo'):`${t('lessonGo')} ${say2(c.n%per+1)} / ${say2(per)}`;
 const stars=w=>DAYS.slice(0,per).map((d,k)=>c.st[w*per+k]||0);
 $('kList').innerHTML=termsOf(curG).map(([n,a,b],ti)=>`<h3>${say2(n)}</h3>`+W.slice(a-1,b).map((l,j)=>{const w=a-1+j,x=BEND[w%8],nx=BEND[(w+1)%8],k=w===now?'now':w>now?'later':'done';
  return`<div class="stop ${k}" style="--x:${x}px">${j<b-a?`<svg class="trail" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true"><path d="M${150+x} 30C${150+x} 85 ${150+nx} 65 ${150+nx} 130"/></svg>`:''}<button class="node" data-w="${w}" aria-label="Week ${w+1}: ${esc(say2(l.t,lg))}${k==='later'?', not open yet':k==='done'?', finished':''}">${picture(l.pic||'light-bulb')}${k==='done'?`<i class="medal">${ico.star}</i>`:k==='later'?`<i class="medal">${picture('locked')}</i>`:''}</button>${k==='now'?'<canvas id="kHero" width="220" height="220"></canvas>':''}<span class="name" lang="${lg}">${esc(say2(l.t,lg))}</span>${per>1&&k!=='later'?`<div class="mini" ${k==='done'?'hidden':''}>${DAYS.slice(0,per).map((d,q)=>{const i=w*per+q,st=c.st[i];return`<button data-i="${i}" aria-label="Lesson ${q+1}: ${say2(d)}${st?`, ${st} stars`:i>c.n?', not open yet':''}" ${i>c.n||(i===c.n&&why)?'aria-disabled="true"':''} class="${st?'ok':i===c.n?'next':''}">${st?ico.star:say2(q+1)}</button>`}).join('')}</div>`:''}</div>`}).join('')).join('');
 if($('kHero'))act($('kHero'),hopper(save.who,100,205,1.450,{hat:save.hat}));
 const no=(e,s)=>{toast(s);sfx.oops();e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake')};
 $('kList').onclick=e=>{const b=e.target.closest('button');if(!b)return;wake();
  if(b.dataset.w){const w=+b.dataset.w;if(w>now)return no(b,T2('Finish the lessons before this one first.','पहिले अघिल्लो पाठ सक।'));if(w===now&&c.n<W.length*per){if(why)return no(b,why);sfx.tap();return open(curG,'course',c.n)}sfx.tap();if(per===1)return open(curG,'course',w);const m=b.parentElement.querySelector('.mini');m.hidden=!m.hidden;return}
  if(b.getAttribute('aria-disabled'))return no(b,+b.dataset.i===c.n?why:T2('Finish the lessons before this one first.','पहिले अघिल्लो पाठ सक।'));sfx.tap();open(curG,'course',+b.dataset.i)};
 $('bLesson').onclick=()=>{wake();open(curG,'course',c.n)};setTimeout(()=>shown==='weeks'&&now>1&&$('kList').querySelector('.now')?.scrollIntoView({block:'center'}),30)}
/* ---------- missions ---------- */
const partStars=(g,i)=>save.mis[`${g}.${i}`]||0, missionDone=(m,g)=>(g?[g]:Object.keys(GRADES)).some(y=>[0,1,2].every(k=>partStars(y,m*3+k)));
function missionsUI(){$('mGrid').innerHTML=MISSIONS.map((m,i)=>{const open=!i||missionDone(i-1,curG),n=[0,1,2].filter(k=>partStars(curG,i*3+k)).length;return`<button class="card" style="--c:#8a5bd6" aria-disabled="${!open}"><canvas width="440" height="250"></canvas><span class="cap"><span>${say2(i+1)}. ${esc(say2(m.t))}</span>${open?`<span class="hs">${[0,1,2].map(k=>partStars(curG,i*3+k)?ico.star:ico.off).join('')}</span><small>${n===3?T2('Complete','पूरा भयो'):T2(`Part ${n+1} of 3`,`3 मध्ये भाग ${n+1}`)}</small>`:`<small>${T2('Finish the one before','पहिले अघिल्लो सक')}</small>`}</span></button>`}).join('');
 [...$('mGrid').children].forEach((b,i)=>{act(b.firstChild,hopper(MISSIONS[i].friend,212,232,2.100));b.onclick=()=>{wake();if(b.getAttribute('aria-disabled')==='true')return sfx.oops();sfx.tap();const k=[0,1,2].find(k=>!partStars(curG,i*3+k))??0;open(curG,'mission',i*3+k)}})}
/* ---------- one hour a day ---------- */
let used=0,toastT=0;const TK=KEY+'-time';
function readTime(){try{const s=JSON.parse(localStorage.getItem(TK));if(s&&s.d>=today()&&s.s>=0)return s;}catch(e){}return{d:today(),s:0}}
let clockNow=readTime();used=clockNow.s;
const timeLeft=()=>Math.max(0,DAILY_MINUTES*60-used), timeUp=()=>timeLeft()<=0;
function tick(d){if(clockNow.d<today())clockNow={d:today(),s:0};else clockNow.s=Math.max(clockNow.s,readTime().s)+d;const was=used;used=clockNow.s;try{localStorage.setItem(TK,JSON.stringify(clockNow))}catch(e){}
 $('left').textContent=T2(`${Math.ceil(timeLeft()/60)} min left today`,`आज ${Math.ceil(timeLeft()/60)} मिनेट बाँकी`);for(const m of[5,1])if(was<(DAILY_MINUTES-m)*60&&used>=(DAILY_MINUTES-m)*60)toast(T2(`${m} minute${m>1?'s':''} left today.`,`आज ${m} मिनेट बाँकी छ।`));
 if(timeUp()&&shown!=='timeup'){if(mode!=='home'&&mode!=='race'&&!Z.ended)earn(Z.got||0);keep();go('home')}else if(!timeUp()&&shown==='timeup')show('home')}
setInterval(()=>{if(!document.hidden)tick(1)},1000);
function toast(s,html){const e=$('toast');if(!s)return;html?e.innerHTML=s:e.textContent=s;e.className='on';clearTimeout(toastT);toastT=setTimeout(()=>e.className='',html?2200:4000)}
function levelsUI(){const L=GRADE_LEVELS[curG][curS],lg=langOf(curS);$('lTitle').textContent=say2(SUBJECT[curS].n);
 $('lGrid').innerHTML=L.map((l,i)=>{const o=i===0||best(curG,curS,i-1)||best(curG,curS,i);return`<button class="card" style="--c:${SUBJECT[curS].col}" aria-disabled="${!o}"><span class="art">${picture(l.pic)}</span><span class="cap"><span lang="${lg}">${say2(i+1,lg)}. ${esc(say2(l.t,lg))}</span>${o?`<span class="hs">${three(best(curG,curS,i))}</span>`:`<small>${t('locked')}</small>`}</span></button>`}).join('');
 [...$('lGrid').children].forEach((b,i)=>b.onclick=()=>{wake();if(b.getAttribute('aria-disabled')==='true')return sfx.oops();sfx.tap();open(curG,curS,i)})}
function cert(){$('cT').textContent=T2(`${gradeName(curG)} passed!`,`${gradeName(curG)} पास!`);$('cP').textContent=t('cp');$('cName').value=save.name;$('cName').placeholder=t('name');$('cName').setAttribute('aria-label',t('name'));$('cD').textContent=t('sig');on($('cpic'),()=>['duck','penguin','unicorn','hedgehog','turtle'].forEach((k,i)=>animal(k,70+i*104,235,i===2?1.800:1.200,{t:.5,happy:1,flip:i>2,hat:i===2?'crown':0})));mode='home';show('cert');sfx.win()}
$('cName').oninput=e=>{save.name=e.target.value;keep()};
let msg='';
function dressUI(){document.querySelectorAll('.bank').forEach(b=>b.textContent=save.stars);$('say').textContent=msg||t('pick');msg='';
 $('who').innerHTML=HEROES.map(([k,n,m])=>`<button aria-pressed="${save.who===k}" ${m===undefined||missionDone(m)?'':'class="shut"'}><canvas width="128" height="128"></canvas>${m===undefined||missionDone(m)?say2(n):T2(`Mission ${m+1}`,`मिसन ${m+1}`)}</button>`).join('');
 $('hats').innerHTML=HATS.map(([k,n,p])=>`<button aria-pressed="${save.hat===k}" aria-label="${say2(n)}${save.owned.includes(k)?'':', '+p}"><canvas width="128" height="128"></canvas>${save.owned.includes(k)?say2(n):`<span class="cost">${ico.star}${p}</span>`}</button>`).join('');
 [...$('who').children].forEach((b,i)=>{const k=HEROES[i][0];on(b.firstChild,()=>animal(k,54,118,1.120,{t:.5}));b.onclick=()=>{if(b.className==='shut'){msg=T2(`Finish mission ${HEROES[i][2]+1} to play as ${say2(HEROES[i][1])}.`,`${say2(HEROES[i][1])} बन्न मिसन ${HEROES[i][2]+1} पूरा गर।`);sfx.oops();return dressUI()}save.who=k;keep();sfx.hop();dressUI();$('who').children[i].focus({preventScroll:true})}});
 [...$('hats').children].forEach((b,i)=>{const[k,n,p]=HATS[i];on(b.firstChild,()=>{if(k==='none')line(8,'#d9c3e6',()=>{c.arc(64,64,30,0,TAU);c.moveTo(43,43);c.lineTo(85,85)});else{const s=k==='shades'?2.300:1.600;c.translate(k==='shades'?22:54,k==='shades'||k==='bow'||k==='flower'?186:206);c.scale(s,s);hat(k)}});
  b.onclick=()=>{if(save.owned.includes(k)){save.hat=k;sfx.hop()}else if(save.stars>=p){save.stars-=p;save.owned.push(k);save.hat=k;sfx.yes();msg=t('mine')}else{msg=`${t('needs')} ${say2(p-save.stars)}`;sfx.oops()}keep();dressUI();$('hats').children[i].focus({preventScroll:true})}})}
$('bPlay').onclick=()=>{wake();sfx.tap();playNow()};$('bSubs').onclick=()=>{wake();go(save.year?'subjects':'countries')};$('bYear').onclick=()=>{wake();land=Math.floor(curG/100);go('grades')};$('bDress').onclick=()=>{wake();go('dress')};$('bMis').onclick=()=>{wake();go(save.year?'missions':'countries')};$('bTongue').onclick=()=>{wake();save.lang=tongue()==='ne'?'en':'ne';keep();go('home');tick(0)};$('bWho').onclick=()=>{wake();ON.tab='menu';go('players')};$('bMore').onclick=()=>go('levels');
const pause=()=>{if(mode!=='home'&&!paused&&!Z.ended&&shown==='hud'){paused=true;synth?.cancel();show('pause')}},resume=()=>{paused=false;show('hud');document.activeElement?.blur?.()};
$('bPause').onclick=pause;$('bGo').onclick=resume;$('bQuit').onclick=()=>{if(mode==='race')return go('race');earn(Z.got);keep();go(backTo())};
cv.addEventListener('pointerdown',e=>{e.preventDefault();if(shown==='home'){wake();return pokeHero()}hop()});$('home').addEventListener('pointerdown',e=>{if(e.target===$('home')){wake();pokeHero()}});
addEventListener('keydown',e=>{if(mode==='home'||shown==='win')return;if(shown==='how'){if(e.key==='Escape')$('bGot').click();return}if(e.key==='Escape')return paused?resume():pause();if(paused)return;
 if(/^[1-3]$/.test(e.key)){const b=(mode==='run'||mode==='race'?$('tiles'):$('field')).children[e.key-1];if(b)b.click();return}
 if(mode==='run'&&!G.wait&&[' ','ArrowUp','w','W','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)hop()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();ac?.suspend()}else ac?.resume()});
document.addEventListener('contextmenu',e=>e.preventDefault());

/* ---------- loop ---------- */
function size(){const w=innerWidth,h=innerHeight,d=Math.min(2,devicePixelRatio||1);cv.width=w*d;cv.height=h*d;cs=Math.min(h/540,w/480);VW=w/cs;VH=h/cs;gy=VH-Math.max(118,VH*.27);scale=cs*d;if(mode==='river'&&V){V.a||padSpots()}if(mode==='pop'&&!Z.lock&&!Z.ended)nextPop()}
function update(dt){if(mode==='run')stepRun(dt);if(mode==='pop')stepPop(dt);if(mode==='river')stepRiver(dt);stepParts(dt)}
function paint(){c=main;c.setTransform(scale,0,0,scale,0,0);
 if(mode==='run')paintRun();else if(mode==='pop')paintSky();else if(mode==='river')paintRiver();else if(mode==='race')paintRace();else if(mode==='pairs'){scenery(Z.w,200,VW,VH,gy,T);ground(Z.w,200,VW,VH,gy);paintParts(x=>x,y=>y)}else if(shown==='home'||shown==='cert')paintHome();
 if(shown==='dress')on($('mir'),()=>{const j=Math.max(0,Math.sin(T*4))*22;el(300,520,130,20,'rgba(59,29,74,.2)');animal(save.who,280,515-j,4.200,{t:T,hat:save.hat,happy:1,air:j>2})})}
let last=0,acc=0,auto=true;
function frame(n){requestAnimationFrame(frame);if(!auto)return;const d=Math.min(.1,(n-last)/1000);last=n;if(!paused){T+=d;music();if(mode!=='home'){acc+=d;while(acc>=1/60){update(1/60);acc-=1/60}}else if(parts.length)stepParts(d)}paint();moveLive()}
/* called at the end of race.js, when every file is loaded */
function boot(){liveK=0;usePlayer(slot);addEventListener('resize',size);size();soundUI();words();homeUI();document.querySelectorAll('.bank').forEach(b=>b.textContent=save.stars);show('home');tick(0);requestAnimationFrame(frame);window.booted=true;LOAD.hide();
 const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&display=swap';document.head.append(l);
 const inv=(new URLSearchParams(location.search).get('circle')||'').toUpperCase();if(CLOUD.on&&CODE.test(inv)&&!save.circles?.some(x=>x.code===inv)){ON.invite=inv;ON.tab='circle';go('players')}
 if(save.year)LOAD.get(curG).then(()=>{if(shown==='home')homeUI()},()=>{})} /* the player's own year starts to arrive while they are on the home screen */
