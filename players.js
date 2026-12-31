/* ACCOUNTS. Each player on this device has their own name, stars, lessons and hats.
   A name is picked from the race words and animals, so nobody types a real name. The one-hour limit stays shared by the whole device.
   The table shows the stars each player won this week. It starts again every Monday. */
const MAX_PLAYERS=8;
const weekOf=s=>s&&s.week&&s.week.m===monday(today())?s.week.n:0;
const readPlayer=id=>{if(id===slot)return save;try{return JSON.parse(localStorage.getItem(slotKey(id)))||{}}catch(e){return{}}};
const okRacer=r=>Array.isArray(r)&&RACE_WORDS[r[0]]&&RACE_ANIMALS[r[1]];
const playerName=s=>okRacer(s.racer)?racerName(...s.racer):'New player';
function freeName(){const used=playerIds.map(id=>String(readPlayer(id).racer));for(let i=0;i<200;i++){const r=[R(0,7),R(0,7)];if(!used.includes(String(r)))return r}return[R(0,7),R(0,7)]}
function usePlayer(id){if(id!==slot)CLOUD.flush();keep();slot=id;save=loadSave(id);lastShape=shape();if(!okRacer(save.racer))save.racer=freeName();keepPlayers();keep();soundUI();curG=GRADES[save.year]?save.year:ED.open;
 if(CLOUD.on&&CLOUD.login()){const id=slot;CLOUD.sync().then(()=>{if(slot===id){curG=GRADES[save.year]?save.year:ED.open;if(shown==='players')playersUI();if(shown==='home')go('home')}}).catch(()=>{})}}
let askRemove=null;
/* ---- online account and circles ---- */
const CIRCLE_A=['Rocket','Rainbow','Star','Jungle','Ocean','Dragon','Magic','Thunder'],CIRCLE_B=['Team','Squad','Club','Crew','Gang','Family','Heroes','Friends'];
const circleName=n=>`${CIRCLE_A[n>>3&7]} ${CIRCLE_B[n&7]}`;
const SECRET='apple,banjo,beach,berry,bread,brick,brush,cabin,camel,candy,cedar,chalk,cloud,comet,coral,daisy,drum,eagle,fern,flute,frost,grape,honey,igloo,ivory,jelly,kayak,kite,koala,lemon,lilac,lotus,maple,melon,mint,moose,olive,onion,otter,pearl,piano,pilot,plum,poppy,prism,quilt,raven,robin,ruby,sail,seal,shell,snow,spoon,storm,straw,tiger,toast,tulip,velvet,violin,whale,wheat,zebra'.split(',');
const rnd=n=>crypto.getRandomValues(new Uint32Array(1))[0]%n;
const newSecret=()=>[0,1,2].map(()=>SECRET[rnd(SECRET.length)]).join('-')+'-'+(10+rnd(90));
const newUser=()=>`${RACE_WORDS[save.racer[0]]}-${RACE_ANIMALS[save.racer[1]][1]}-${1000+rnd(9000)}`.toLowerCase();
const ON={tab:'menu',invite:'',grown:0,panel:'',msg:'',busy:0,lists:{},ask:''};
const why=e=>{const c=e.code||'';return c==='FULL'?'This device already has 8 players. Remove one first.':c==='OFFLINE'?'There is no internet connection. Try again later.':c==='NO_CIRCLE'?'No circle has that code. Check each letter.':/TOO_MANY/.test(c)?'Too many tries. Wait a few minutes.':/INVALID|NOT_FOUND|WRONG|MISSING/.test(c)?'That name and secret words do not match.':'That did not work. Try again in a minute.'};
async function work(f){if(ON.busy)return;ON.busy=1;ON.msg='';playersUI();try{await f()}catch(e){ON.msg=why(e)}ON.busy=0;if(shown==='players')playersUI()}
const loadLists=()=>Promise.all((save.circles||[]).map(async c=>{try{ON.lists[c.code]=await CLOUD.members(c.code)}catch(e){if(e.status!==403&&e.status!==404)throw e;save.circles=save.circles.filter(x=>x.code!==c.code);keep()}}));
const CODE=/^[2-9A-HJ-NP-Z]{6}$/;
const tiles=c=>`<p class="code six" aria-label="${[...c].join(' ')}">${[...c].map(x=>`<b>${x}</b>`).join('')}</p>`;
const faceTag=(a,h='none')=>`<canvas width="112" height="112" data-a="${a}" data-h="${esc(h||'none')}"></canvas>`;
/* the friends screen has three big pictures: race, my circle, who is playing */
const menuHTML=()=>`<div class="three">${[['race','Race a friend'],['circle','My circle'],['who','Who is playing?']].map(([k,n])=>`<button class="card" data-tab="${k}"><canvas width="440" height="250"></canvas><span class="cap">${n}</span></button>`).join('')}</div>`;
const boardHTML=c=>{const L=ON.lists[c.code];if(!L)return`<p>${ON.busy?'Loading...':'Tap the round arrow to see the stars.'}</p>`;const top=Math.max(1,...L.map(p=>p.s));
 return`<ol class="board">${L.map((p,i)=>`<li class="${p.me?'me':''}"><b>${i===0&&p.s?picture('crown'):i+1}</b>${faceTag(p.a)}<span>${racerName(p.w,p.a)}<i class="bar"><i style="width:${p.s/top*100}%"></i></i></span><em>${ico.star}${p.s}</em></li>`).join('')}</ol>${L.length<2?'<p>Send the code to a friend. They will show up here!</p>':''}`};
function circleHTML(){
 if(!CLOUD.on)return`<div class="rcol mid2"><h3>Circles are on the game’s own website</h3><p>This copy keeps its stars on this device.</p></div>`;
 const note=`<p class="warn" role="status">${ON.msg}</p>`,C=save.circles||[];
 if(ON.busy&&!C.length)return'<div class="rcol mid2"><h3>One moment...</h3></div>';
 if(ON.invite)return`<div class="rcol mid2"><canvas id="cPic" width="440" height="250"></canvas><h3>Your friend wants to play with you!</h3><button class="big" id="cYes">Join the circle</button><button class="mid" id="cNo">Not now</button>${note}</div>${grownHTML()}`;
 const join=`<form id="cJoin" class="joinf"><label for="cCode">Type your friend’s code</label><input id="cCode" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABC234"><button class="big">Join</button></form>`;
 const two=`<div class="row"><button class="${C.length?'mid':'big'}" id="cNew">Make a circle</button><button class="mid" id="cHave">I have a code</button></div>`;
 return C.map(c=>`<div class="rcol mid2 circle"><h3>${circleName(c.n)}</h3>${boardHTML(c)}<p>Circle code</p>${tiles(c.code)}<div class="row"><button class="big" data-send="${c.code}">Send to a friend</button></div></div>`).join('')
 +`<div class="rcol mid2">${C.length?'':'<canvas id="cPic" width="440" height="250"></canvas><h3>Win stars with your friends!</h3>'}${ON.panel==='join'?join+'<button class="mid" id="cBack">Back</button>':two}${note}</div>${grownHTML()}`}
/* words to write down, signing in, removing: all kept away from small fingers */
function grownHTML(){const l=CLOUD.login();return`<details class="grown" ${ON.grown?'open':''}><summary>For grown-ups</summary>${l?`<p>Write these down to play on another device. They cannot be found again if they are lost.</p><p class="keys"><span>Account name</span><b>${esc(l.user)}</b><span>Secret words</span><b>${esc(l.secret)}</b></p>
 ${(save.circles||[]).map(c=>`<div class="mine"><b>${circleName(c.n)}</b>${c.mine?(ON.lists[c.code]||[]).filter(p=>!p.me).map(p=>`<button class="mid small" data-kick="${c.code} ${p.uid}">${ON.ask===`${c.code} ${p.uid}`?'Yes, remove':'Remove'} ${racerName(p.w,p.a)}</button>`).join(''):''}<button class="mid small" data-leave="${c.code}">${ON.ask===c.code?'Yes, I am sure':c.mine?'Close this circle':'Leave this circle'}</button></div>`).join('')}
 <div class="row"><button class="mid small" id="oOut">Sign out</button><button class="mid small" id="oErase">${ON.ask==='erase'?'Yes, delete it':'Delete online account'}</button></div>`
 :`<p>A circle makes an online account by itself. It never asks for a real name or an email. Friends see only a made-up name, an animal and this week’s stars.</p><p><b>Already have an account?</b></p><form id="oIn" class="stack"><label>Account name<input id="oUser" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="sunny-fox-1234"></label><label>Secret words<input id="oSecret" autocomplete="current-password" autocapitalize="none" spellcheck="false" placeholder="kite-lemon-snow-42"></label><div class="row"><button class="mid">Sign in</button></div></form>`}</details>`}
/* the first circle makes the online account at the same time */
const ready=async()=>{if(!CLOUD.login()){await CLOUD.create(newUser(),newSecret());await CLOUD.sync()}};
const joinCode=c=>work(async()=>{await ready();await CLOUD.enterCircle(c);ON.invite='';ON.panel='';await loadLists();sfx.win();cheer('You are in!')});
async function send(code){const url=location.origin+location.pathname+'?circle='+code,text=`Play Education for All with me! My circle code is ${code}`;
 try{if(navigator.share)return await navigator.share({title:'Education for All',text,url});await navigator.clipboard.writeText(`${text} ${url}`);toast('Copied! Now paste it in a message to your friend.')}catch(e){if(e.name!=='AbortError')toast(`Tell your friend this code: ${code}`)}}
function circleClicks(){const q=(id,f)=>{const e=$(id);if(e)e[e.tagName==='FORM'?'onsubmit':'onclick']=ev=>{ev.preventDefault?.();wake();sfx.tap();f()}},sure=(k,f)=>{if(ON.ask!==k){ON.ask=k;return playersUI()}ON.ask='';work(f)},all=(sel,f)=>$('pBox').querySelectorAll(sel).forEach(b=>b.onclick=()=>{wake();sfx.tap();f(b)});
 const g=$('pBox').querySelector('.grown');if(g)g.ontoggle=()=>ON.grown=g.open;
 q('cNew',()=>work(async()=>{await ready();await CLOUD.make(rnd(64));await loadLists();sfx.win();cheer('Your circle is ready!')}));
 q('cHave',()=>{ON.panel='join';ON.msg='';playersUI();$('cCode').focus()});q('cBack',()=>{ON.panel=ON.msg='';playersUI()});q('cNo',()=>{ON.invite='';playersUI()});q('cYes',()=>joinCode(ON.invite));
 q('cJoin',()=>{const c=$('cCode').value.trim().toUpperCase();if(!CODE.test(c)){ON.msg='A code has 6 letters and numbers.';return playersUI()}joinCode(c)});
 q('oIn',()=>{const u=$('oUser').value.trim().toLowerCase(),x=$('oSecret').value.trim().toLowerCase().replace(/\s+/g,'-');work(async()=>{const r=await CLOUD.check(u,x),old=playerIds.find(id=>CLOUD.login(id)?.uid===r.localId);
  /* an account that is new here gets its own player, so it never mixes with somebody else's */
  if(old===undefined&&playerIds.length>=MAX_PLAYERS)throw{code:'FULL'};const id=old??'p'+Date.now().toString(36);if(old===undefined)playerIds.push(id);CLOUD.enter(u,x,r,id);if(old===undefined){try{localStorage.setItem(slotKey(id),JSON.stringify({at:0,racer:[0,0]}))}catch(e){}}usePlayer(id);await CLOUD.sync();curG=GRADES[save.year]?save.year:ED.open;ON.lists={};await loadLists();sfx.yes()})});
 q('oOut',()=>work(async()=>{await CLOUD.flush();CLOUD.setLogin(null);ON.lists={};save.circles=[];keep.quiet()}));q('oErase',()=>sure('erase',async()=>{await CLOUD.erase();ON.lists={}}));
 all('[data-send]',b=>send(b.dataset.send));all('[data-leave]',b=>sure(b.dataset.leave,async()=>{const c=save.circles.find(x=>x.code===b.dataset.leave);if(c)await CLOUD.leave(c)}));all('[data-kick]',b=>sure(b.dataset.kick,async()=>{await CLOUD.kick(...b.dataset.kick.split(' '));await loadLists()}))}
function whoHTML(){const list=playerIds.map(id=>({id,s:readPlayer(id)}));list.sort((a,b)=>weekOf(b.s)-weekOf(a.s));
 return`<div class="rcol mid2"><ul class="players">${list.map(p=>`<li><button data-use="${p.id}" aria-pressed="${p.id===slot}">${faceTag(okRacer(p.s.racer)?p.s.racer[1]:0,p.s.hat)}<span>${playerName(p.s)}</span><em>${ico.star}${weekOf(p.s)}</em></button></li>`).join('')}</ul>
 <div class="row">${list.length<MAX_PLAYERS?'<button class="big" id="pNew">Add a player</button>':''}<button class="mid" id="pName">New name for me</button></div><p>Stars start again every Monday.</p></div>
 ${list.length>1?`<details class="grown" ${ON.grown?'open':''}><summary>For grown-ups</summary><p>Removing a player deletes all of their stars and lessons on this device.</p><div class="row">${list.filter(p=>p.id&&p.id!==slot).map(p=>`<button class="mid small" data-del="${p.id}">${askRemove===p.id?'Yes, remove':'Remove'} ${playerName(p.s)}</button>`).join('')}</div></details>`:''}`}
function playersUI(){const tab=ON.tab||'menu',B=$('pBox');$('pTitle').textContent={menu:'Friends',circle:'My circle',who:'Who is playing?'}[tab];$('pBack').innerHTML=ico.back;$('pBack').onclick=()=>{ON.msg=ON.ask=ON.panel='';ON.grown=0;ON.invite='';if(tab==='menu')return go('home');ON.tab='menu';sfx.tap();playersUI()};
 const see=$('cSee');see.hidden=tab!=='circle'||!CLOUD.on||!save.circles?.length;see.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="#3b1d4a" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12a7 7 0 1 1-2-5M18 3v4.500h-4.500"/></svg>';see.className=ON.busy?'round spin':'round';see.onclick=()=>{sfx.tap();work(loadLists)};
 B.innerHTML=tab==='menu'?menuHTML():tab==='circle'?circleHTML():whoHTML();
 B.querySelectorAll('canvas[data-a]').forEach((k,i)=>act(k,hopper(RACE_ANIMALS[+k.dataset.a][0],50,102,.95,{hat:k.dataset.h==='none'?0:k.dataset.h})));
 const trio=(k,L,run)=>act(k,n=>L.forEach((a,i)=>{const x=(run?90:80)+i*(run?170:130),h=Math.max(0,Math.sin(n*3+i*1.7)-.4)*30;el(x+8,226,50,8,'rgba(59,29,74,.2)');animal(a,x,226-(run?0:h),1.500,{t:n,run:run?1:0,happy:1,air:!run&&h>3})}));
 if($('cPic'))trio($('cPic'),['panda','bunny','fox']);
 if(tab==='menu')B.querySelectorAll('[data-tab]').forEach(b=>{const k=b.dataset.tab,v=b.firstChild;b.style.setProperty('--c',{race:'#ff8a3d',circle:'#8a5bd6',who:'#1fa79a'}[k]);k==='race'?trio(v,['turtle','penguin'],1):k==='circle'?trio(v,['panda','duck','fox']):act(v,hopper(save.who,212,232,2.100,{hat:save.hat}));b.onclick=()=>{wake();sfx.tap();if(k==='race')return go('race');ON.tab=k;playersUI();$('players').scrollTop=0;if(k==='circle'&&CLOUD.on&&save.circles?.length)work(loadLists)}});
 if(tab==='circle')circleClicks();
 if(tab==='who'){const g=B.querySelector('.grown');if(g)g.ontoggle=()=>ON.grown=g.open;
  B.querySelectorAll('[data-use]').forEach(b=>b.onclick=()=>{askRemove=null;ON.lists={};ON.ask=ON.msg=ON.panel='';sfx.hop();usePlayer(b.dataset.use);playersUI()});
  B.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const id=b.dataset.del;if(askRemove!==id){askRemove=id;sfx.oops();return playersUI()}try{localStorage.removeItem(slotKey(id));CLOUD.setLogin(null,id)}catch(e){}playerIds=playerIds.filter(x=>x!==id);askRemove=null;keepPlayers();playersUI()});
  $('pNew')&&($('pNew').onclick=()=>{askRemove=null;const id='p'+Date.now().toString(36);playerIds.push(id);usePlayer(id);sfx.yes();playersUI();toast(`Hello, ${playerName(save)}!`)});
  $('pName').onclick=()=>{askRemove=null;save.racer=freeName();keep();sfx.tap();playersUI()}}}
