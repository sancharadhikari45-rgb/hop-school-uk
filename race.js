/* RACE FRIENDS. Everyone who types the same race code gets the same 10 questions on their own device.
   Names are picked from two lists, so a player never types a real name. Only that name and the score are shared. */
const RACE_N=10, RACE_WORDS=['Happy','Speedy','Brave','Clever','Jolly','Sunny','Lucky','Super'], RACE_ANIMALS=[['bunny','Bunny'],['cat','Kitty'],['puppy','Puppy'],['fox','Fox'],['panda','Panda'],['duck','Duck'],['turtle','Turtle'],['penguin','Penguin']];
const RC={step:'start',code:'',round:0,score:0,k:0,done:0,missed:[],room:null,others:[],typed:[],msg:''};
if(!Array.isArray(save.racer)||!RACE_WORDS[save.racer[0]]||!RACE_ANIMALS[save.racer[1]])save.racer=[R(0,7),R(0,7)];
const racerName=(w,a)=>`${RACE_WORDS[w]} ${RACE_ANIMALS[a][1]}`;

/* ---- the same questions for the same code and round ---- */
function seeded(text,f){let h=2166136261;for(const ch of text)h=Math.imul(h^ch.charCodeAt(0),16777619);const old=Math.random;KIT.same=1;Math.random=()=>{h=h+0x6D2B79F5|0;let x=Math.imul(h^h>>>15,1|h);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296};try{return f()}finally{Math.random=old;KIT.same=0}}
/* a code with five numbers starts with the number of the country: 1 is Nepal. Then the rest is the same as for the United Kingdom.
   There the first number of a race code is the year. A code that starts with 0 is Year 10 when its second number is 0 to 4, and Year 11 when it is 5 to 9.
   In a country with a Class 12, Class 11 has 5 to 7 and Class 12 has 8 or 9 */
const RACE_YEARS=Object.keys(GRADES);
const raceYear=c=>{const far=c.length>4,a=far?c.slice(1):c;return String((far?c[0]*100:0)+(a[0]!=='0'?+a[0]:+a[1]<5?10:far&&+a[1]>7?12:11))};
function raceQuestions(code,round){const g=+raceYear(code);return seeded(`${code}-${round}`,()=>{const more=GRADES[g].filter(s=>s!=='maths'&&s!=='english'),rest=mix(more.length<3?[...more,...more]:more).slice(0,3),seen=new Set;return mix(['maths','maths','maths','maths','english','english','english',...rest]).map(s=>{let q;for(let i=0;i<9;i++){const L=GRADE_LEVELS[g][s];q=questions(L[R(0,L.length-1)],1,s==='nepali'?'ne':'en')[0];if(!seen.has(q.text+q.ans))break}seen.add(q.text+q.ans);return q})})}

/* ---- score codes, for races without a live connection: 4 letters hold the name, the score and a check ---- */
const ABC='23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const checkBits=v=>{let h=7;for(const ch of `${RC.code}/${RC.round}/${v}`)h=(h*31+ch.charCodeAt(0))%9973;return h%64};
const scoreCode=(w,a,s)=>{const v=w<<11|a<<8|Math.min(255,Math.round(s/10));let x=v*64+checkBits(v),o='';for(let i=0;i<4;i++){o=ABC[x%32]+o;x=Math.floor(x/32)}return o};
function readCode(t){let x=0;for(const ch of t){const i=ABC.indexOf(ch);if(i<0)return null;x=x*32+i}const v=Math.floor(x/64);if(t.length!==4||x%64!==checkBits(v))return null;return{w:v>>11&7,a:v>>8&7,s:(v&255)*10}}

/* ---- room ---- */
const whole=(x,lo,hi)=>Number.isInteger(x)&&x>=lo&&x<=hi;
const myInfo=()=>({w:save.racer[0],a:save.racer[1],s:RC.score,k:RC.k,d:RC.done,go:RC.round});
const tellRoom=()=>RC.room?.send(myInfo());
async function enterRoom(){const code=RC.code;if(!code||RC.room||RC.joining)return;RC.joining=1;const r=await NET.join(code);RC.joining=0;if(!r)return raceDraw();if(RC.code!==code){r.leave();return enterRoom()}RC.room=r;tellRoom();r.watch(list=>{if(RC.room!==r)return;if(!list){RC.room=null;return raceDraw()}
  const seen=list.filter(p=>!p.me).filter(p=>{const i=p.info||{};return whole(i.w,0,7)&&whole(i.a,0,7)&&whole(i.s,0,1500)&&whole(i.k,0,RACE_N)&&whole(i.go,0,999)}).slice(0,40).map(p=>({id:p.id,w:p.info.w,a:p.info.a,s:p.info.s,k:p.info.k,d:!!p.info.d,go:p.info.go}));
  const gone=RC.others.filter(o=>o.go===RC.round&&RC.round&&!seen.some(p=>p.id===o.id)).map(o=>({...o,left:1}));RC.others=[...seen,...gone];
  const top=Math.max(0,...seen.map(p=>p.go));if(top>RC.round&&shown==='race'&&(RC.step==='lobby'||RC.step==='done'))return startRace(top);if(RC.step!=='play')raceDraw()})}
function leaveRace(){RC.room?.leave();Object.assign(RC,{room:null,others:[],typed:[],code:'',round:0,score:0,k:0,done:0,step:'start',msg:''});Z.ended=1}
const racers=()=>[{me:1,w:save.racer[0],a:save.racer[1],s:RC.score,k:RC.k,d:!!RC.done},...RC.others.filter(o=>o.go===RC.round)];

/* ---- playing ---- */
function startRace(round){const code=RC.code,g=+raceYear(code);if(!LOAD.ready(g))return LOAD.wait(g,()=>{if(RC.code===code&&shown==='race')startRace(round)});Object.assign(RC,{round,score:0,k:0,done:0,missed:[],typed:[],step:'play',msg:''});RC.others=RC.others.filter(o=>!o.left);
 Z={qs:raceQuestions(RC.code,round),s:'race',g:+raceYear(RC.code),k:0,asked:-1,res:[],got:0,ended:0,lang:'en',world:(+RC.code[3]+round)%6,friend:'unicorn'};Z.w=WORLDS[Z.world];mode='race';paused=false;parts=[];$('field').innerHTML='';$('ask').classList.remove('on');hud();show('hud');document.activeElement?.blur?.();tellRoom();
 const z=Z;RC.count=3;sfx.tap();const step=()=>{if(z!==Z||mode!=='race')return;if(--RC.count>0){sfx.tap();setTimeout(step,800)}else{sfx.yes();raceAsk()}};setTimeout(step,800)}
function raceAsk(){const z=Z,q=Z.qs[Z.k];ask();RC.t0=performance.now();$('tiles').innerHTML=q.opts.map(o=>`<button>${esc(o.s)}</button>`).join('');$('tiles').className=q.opts.every(o=>o.s.length<8)?'short':'';
 [...$('tiles').children].forEach((b,i)=>b.onclick=()=>{if(Z.lock||paused)return;Z.lock=1;const ok=!!q.opts[i].ok;Z.res[Z.k]=ok;if(ok){RC.score+=100+Math.max(0,5-Math.floor((performance.now()-RC.t0)/3000))*10;b.className='yes';sfx.yes()}else{b.className='no';$('tiles').children[q.opts.findIndex(o=>o.ok)].className='yes';RC.missed.push(q);sfx.oops()}
  Z.got=RC.score;hud();RC.k=Z.k+1;tellRoom();setTimeout(()=>{if(z!==Z||mode!=='race')return;Z.k++;Z.k<RACE_N?raceAsk():raceEnd()},ok?650:1700)})}
function raceEnd(){RC.done=1;Z.ended=1;tellRoom();earn(Z.res.filter(Boolean).length*4);keep();RC.step='done';mode='home';paused=false;$('ask').classList.remove('on');sfx.win();show('race');raceDraw();$('race').scrollTop=0}
function paintRace(){const top=$('ask').classList.contains('on')?askBottom()/cs+8:VH*.16,all=racers(),H=VH-top-10,n=Math.min(all.length,Math.max(1,Math.floor(H/46))),lane=Math.min(110,H/n),y0=VH-lane*n,L=all.slice(0,n),sc=Math.min(.95,lane/112),x0=46,x1=VW-60;
 scenery(Z.w,120,VW,VH,y0,T);ground(Z.w,120,VW,VH,y0);for(let i=0;i<8;i++)for(let j=0;j<n*2;j++){const s=lane/2;c.fillStyle=(i+j)%2?'#fff':INK;if(i<2)c.fillRect(x1+20+i*12,y0+j*s,12,s)}
 L.forEach((p,i)=>{const y=y0+lane*(i+.86);if(i)rr(0,y0+lane*i-2,VW,4,2,'rgba(255,255,255,.45)');const k=`${p.id||'me'}`,goal=x0+(x1-x0)*p.k/RACE_N;RC.xs??={};const was=RC.xs[k]??x0,x=RC.xs[k]=p.k?was+(goal-was)*.08:x0,run=Math.abs(goal-x)>3;
  el(x,y+2,26*sc,5*sc,'rgba(59,29,74,.25)');if(p.me)el(x,y-34*sc,54*sc,50*sc,'rgba(255,255,255,.4)');animal(RACE_ANIMALS[p.a][0],x,y,sc,{t:T+i,run,happy:p.d,off:i});if(lane>40)label(`${p.me?'You':racerName(p.w,p.a)}  ${p.s}`,clamp(x,90,VW-100),y-Math.min(lane*.72,96*sc),Math.min(20,lane*.26))});
 if(RC.count>0)label(String(RC.count),VW/2,VH*.36,130);paintParts(x=>x,y=>y)}

/* ---- screens ---- */
const liveNote=()=>NET.state==='on'?(RC.room?'Live: you will see each other race.':'Joining the live race...'):NET.state==='checking'?'Checking for a live connection...':'Not live on this device. Say “Go!” together, then swap score codes at the end.';
function raceUI(){if(RC.step==='play')RC.step='start';raceDraw()}
function raceDraw(){if(shown!=='race'&&mode==='home'&&$('race').className.includes('on')===false&&RC.step!=='start')return;const B=$('rBox'),[w,a]=save.racer,typing=document.activeElement?.id,keepIn=$('rIn')?.value;
 const chip=p=>`<li><canvas data-a="${p.a}" width="96" height="96"></canvas><span>${racerName(p.w,p.a)}${p.me?' (you)':''}</span></li>`;
 if(RC.step==='start')B.innerHTML=`<div class="rcol mid2"><canvas id="rPic" width="440" height="250"></canvas><button class="big" data-make="${curG}">Make a race</button><form class="joinf" id="rJoin"><label for="rIn">Or type your friend’s race code</label><input id="rIn" inputmode="numeric" maxlength="5" autocomplete="off" placeholder="2468"><button class="mid">Join</button></form><p role="status" class="warn">${RC.msg}</p></div>
  <div class="rcol mid2"><h3>You are ${racerName(w,a)}</h3><div class="pick" id="rA">${RACE_ANIMALS.map((x,i)=>`<button data-a="${i}" aria-pressed="${i===a}"><canvas data-a="${i}" width="96" height="96"></canvas>${x[1]}</button>`).join('')}</div><div class="row chips" id="rW">${RACE_WORDS.map((x,i)=>`<button data-w="${i}" aria-pressed="${i===w}">${x}</button>`).join('')}</div></div>`;
 if($('rPic'))act($('rPic'),n=>[RACE_ANIMALS[a][0],a===7?'turtle':'penguin'].forEach((k,i)=>{const x=110+i*180+Math.sin(n*1.3+i*2)*26;el(x+8,226,50,8,'rgba(59,29,74,.2)');animal(k,x,226,1.700,{t:n,run:1,happy:1})}));
 if(RC.step==='lobby')B.innerHTML=`<div class="rcol mid2"><h3>${gradeName(+raceYear(RC.code))} race</h3><p class="code">${[...RC.code].map(x=>`<b>${x}</b>`).join('')}</p><p>Tell your friends this code. They tap Friends, then Race a friend.</p><ul class="who2">${racers0().map(chip).join('')}</ul><p>${liveNote()}</p><button class="big" id="rGo">Go!</button></div>`;
 if(RC.step==='done'){const all=[...racers(),...RC.typed].sort((x,y)=>y.s-x.s),busy=RC.others.some(o=>o.go===RC.round&&!o.d&&!o.left),mine=all.findIndex(p=>p.me);
  B.innerHTML=`<div class="rcol mid2"><h3>${busy?'Some friends are still racing...':all.length>1?(mine===0?'You won the race!':`You came number ${mine+1}!`):`You scored ${RC.score}!`}</h3><ol class="table">${all.map((p,i)=>`<li class="${p.me?'me2':''}"><b>${i+1}</b><canvas data-a="${p.a}" width="96" height="96"></canvas><span>${racerName(p.w,p.a)}${p.me?' (you)':''}${p.left?'<small>left</small>':p.me||p.typed||p.d?'':`<small>question ${p.k+1}</small>`}</span><strong>${p.s}</strong></li>`).join('')}</ol>
   <p>${Z.res.filter(Boolean).length} of ${RACE_N} right. Quick answers score more.</p>
   ${RC.room?'':`<div class="swap"><p>Your score code is <b class="sc">${scoreCode(w,a,RC.score)}</b></p><p>Tell it to your friends, and type theirs here.</p><form class="row" id="rAdd"><input id="rIn" maxlength="4" autocomplete="off" autocapitalize="characters" aria-label="Friend’s score code" placeholder="AB12"><button class="mid">Add</button></form><p role="status" class="warn">${RC.msg}</p></div>`}
   <div class="row">${RC.missed.length?'<button class="big" id="rSee">See how to do the ones you missed</button>':''}<button class="${RC.missed.length?'mid':'big'}" id="rGo" ${busy?'disabled':''}>Race again</button></div></div>`}
 B.querySelectorAll('canvas[data-a]').forEach(k=>on(k,()=>animal(RACE_ANIMALS[+k.dataset.a][0],44,90,.86,{t:.5,happy:1})));if(typing==='rIn'&&$('rIn')){$('rIn').value=keepIn||'';$('rIn').focus({preventScroll:true})}
 B.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;wake();if(d.a!==undefined){save.racer=[w,+d.a];keep();sfx.tap();raceDraw()}else if(d.w!==undefined){save.racer=[+d.w,a];keep();sfx.tap();raceDraw()}else if(d.make){const m=d.make%100,k=Math.floor(d.make/100);lobby((k||'')+(m<10?`${m}${R(0,9)}`:'0'+(m<11?R(0,4):m>11?R(8,9):R(5,k?7:9)))+String(R(0,99)).padStart(2,'0'))}else if(b.id==='rGo')startRace(RC.round+1);else if(b.id==='rSee')review(0)};
 B.onsubmit=e=>{e.preventDefault();const v=$('rIn').value.trim().toUpperCase();if(RC.step==='start'){if(/^\d{4,5}$/.test(v)&&RACE_YEARS.includes(raceYear(v)))return lobby(v);RC.msg='That is not a race code. Check each number.'}else{const p=readCode(v);if(!p)RC.msg='That code does not fit this race. Check each letter.';else if(v===scoreCode(w,a,RC.score))RC.msg='That is your own code.';else if(RC.typed.some(x=>x.code===v))RC.msg='You already added that friend.';else{RC.typed.push({...p,typed:1,code:v});RC.msg='';$('rIn').value='';sfx.yes()}}if(RC.msg)sfx.oops();raceDraw()}}
const racers0=()=>[{me:1,w:save.racer[0],a:save.racer[1]},...RC.others.filter(o=>!o.left)];
function lobby(code){Object.assign(RC,{code,round:0,score:0,k:0,done:0,step:'lobby',others:[],typed:[],msg:''});sfx.tap();raceDraw();$('race').scrollTop=0;LOAD.get(+raceYear(code)).catch(()=>{});enterRoom()}
function review(i){const q=RC.missed[i];if(!q){show('race');return raceDraw()}explain(q,()=>review(i+1))}
NET.onState(()=>{if(NET.state==='on')enterRoom();if(shown==='race'&&RC.step==='lobby')raceDraw()});NET.connect();
boot();
