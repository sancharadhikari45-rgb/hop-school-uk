/* ACCOUNTS. Each player on this device has their own name, stars, lessons and hats.
   A name is picked from the race words and animals, so nobody types a real name. The one-hour limit stays shared by the whole device.
   The table shows the stars each player won this week. It starts again every Monday. */
const MAX_PLAYERS=8;
const weekOf=s=>s&&s.week&&s.week.m===monday(today())?s.week.n:0;
const readPlayer=id=>{if(id===slot)return save;try{return JSON.parse(localStorage.getItem(slotKey(id)))||{}}catch(e){return{}}};
const okRacer=r=>Array.isArray(r)&&RACE_WORDS[r[0]]&&RACE_ANIMALS[r[1]];
const playerName=s=>okRacer(s.racer)?racerName(...s.racer):'New player';
function freeName(){const used=playerIds.map(id=>String(readPlayer(id).racer));for(let i=0;i<200;i++){const r=[R(0,7),R(0,7)];if(!used.includes(String(r)))return r}return[R(0,7),R(0,7)]}
function usePlayer(id){if(id!==slot)CLOUD.flush();keep();slot=id;save=loadSave(id);lastShape=shape();if(!okRacer(save.racer))save.racer=freeName();keepPlayers();keep();soundUI();curG=GRADES[save.year]?save.year:ED.open;$('hi').textContent=playerName(save);
 if(CLOUD.on&&CLOUD.login()){const id=slot;CLOUD.sync().then(()=>{if(slot===id){$('hi').textContent=playerName(save);if(shown==='players')playersUI()}}).catch(()=>{})}}
let askRemove=null;
/* ---- online account and circles ---- */
const CIRCLE_A=['Rocket','Rainbow','Star','Jungle','Ocean','Dragon','Magic','Thunder'],CIRCLE_B=['Team','Squad','Club','Crew','Gang','Family','Heroes','Friends'];
const circleName=n=>`${CIRCLE_A[n>>3&7]} ${CIRCLE_B[n&7]}`;
const SECRET='apple,banjo,beach,berry,bread,brick,brush,cabin,camel,candy,cedar,chalk,cloud,comet,coral,daisy,drum,eagle,fern,flute,frost,grape,honey,igloo,ivory,jelly,kayak,kite,koala,lemon,lilac,lotus,maple,melon,mint,moose,olive,onion,otter,pearl,piano,pilot,plum,poppy,prism,quilt,raven,robin,ruby,sail,seal,shell,snow,spoon,storm,straw,tiger,toast,tulip,velvet,violin,whale,wheat,zebra'.split(',');
const rnd=n=>crypto.getRandomValues(new Uint32Array(1))[0]%n;
const newSecret=()=>[0,1,2].map(()=>SECRET[rnd(SECRET.length)]).join('-')+'-'+(10+rnd(90));
const newUser=()=>`${RACE_WORDS[save.racer[0]]}-${RACE_ANIMALS[save.racer[1]][1]}-${1000+rnd(9000)}`.toLowerCase();
const ON={panel:'',msg:'',busy:0,lists:{},ask:''};
const why=e=>{const c=e.code||'';return c==='FULL'?'This device already has 8 players. Remove one first.':c==='OFFLINE'?'There is no internet connection. Try again later.':c==='NO_CIRCLE'?'No circle has that code. Check each letter.':/TOO_MANY/.test(c)?'Too many tries. Wait a few minutes.':/INVALID|NOT_FOUND|WRONG|MISSING/.test(c)?'That name and secret words do not match.':'That did not work. Try again in a minute.'};
async function work(f){if(ON.busy)return;ON.busy=1;ON.msg='';playersUI();try{await f()}catch(e){ON.msg=why(e)}ON.busy=0;if(shown==='players')playersUI()}
const loadLists=()=>Promise.all((save.circles||[]).map(async c=>{try{ON.lists[c.code]=await CLOUD.members(c.code)}catch(e){if(e.status!==403&&e.status!==404)throw e;save.circles=save.circles.filter(x=>x.code!==c.code);keep()}}));
const table=(rows,extra=()=>'')=>{const top=Math.max(1,...rows.map(r=>r.s));return`<ol class="board">${rows.map((p,i)=>`<li class="${p.me?'me':''}"><b>${i+1}</b><span>${p.n}<i class="bar"><i style="width:${p.s/top*100}%"></i></i></span><em>${ico.star}${p.s}</em>${extra(p)}</li>`).join('')}</ol>`};
function onlineHTML(){const l=CLOUD.login(),note=`<p class="warn" role="status">${ON.msg}</p>`;
 if(!l)return`<h3>Play on any device</h3><p>An online account keeps your lessons safe and lets you join circles with friends. It never asks for your real name.</p>${ON.panel==='in'?`<form id="oIn" class="stack"><label>Account name<input id="oUser" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="sunny-fox-1234"></label><label>Secret words<input id="oSecret" autocomplete="current-password" autocapitalize="none" spellcheck="false" placeholder="kite-lemon-snow-42"></label><div class="row"><button class="big">Sign in</button><button type="button" class="mid" id="oBack">Back</button></div></form>`:`<div class="row"><button class="big" id="oNew">Go online</button><button class="mid" id="oHave">I have an account</button></div>`}${note}`;
 return`<h3>My circles this week</h3>${(save.circles||[]).map(c=>`<div class="circle"><h4>${circleName(c.n)}</h4><p>Circle code <b class="ccode">${c.code}</b></p>${ON.lists[c.code]?table(ON.lists[c.code].map(p=>({...p,n:racerName(p.w,p.a)})),p=>c.mine&&!p.me?`<button class="mid small" data-kick="${c.code} ${p.uid}">${ON.ask===`${c.code} ${p.uid}`?'Yes, remove':'Remove'}</button>`:''):`<p>${ON.busy?'Loading...':'Press Refresh to see the stars.'}</p>`}<div class="row"><button class="mid small" data-leave="${c.code}">${ON.ask===c.code?'Yes, I am sure':c.mine?'Close this circle':'Leave'}</button></div></div>`).join('')||'<p>Make a circle and give its code to your friends. Only people with the code can join.</p>'}
 <div class="row"><button class="big" id="cNew">Make a circle</button>${save.circles?.length?'<button class="mid" id="cSee">Refresh</button>':''}</div><form id="cJoin" class="row"><input id="cCode" maxlength="6" autocomplete="off" autocapitalize="characters" aria-label="Circle code" placeholder="CODE"><button class="mid">Join</button></form>${note}
 <h3>My online account</h3><p>Write these down. You need both to sign in on another device. There is no way to get them back if they are lost.</p><p class="keys"><span>Account name</span><b>${esc(l.user)}</b><span>Secret words</span><b>${esc(l.secret)}</b></p><div class="row"><button class="mid small" id="oOut">Sign out</button><button class="mid small" id="oErase">${ON.ask==='erase'?'Yes, delete it':'Delete online account'}</button></div>`}
function onlineClicks(){const q=(id,f)=>{const e=$(id);if(e)e[e.tagName==='FORM'?'onsubmit':'onclick']=ev=>{ev.preventDefault?.();wake();sfx.tap();f()}},sure=(k,f)=>{if(ON.ask!==k){ON.ask=k;return playersUI()}ON.ask='';work(f)};
 q('oNew',()=>work(async()=>{await CLOUD.create(newUser(),newSecret());await CLOUD.sync();sfx.yes()}));q('oHave',()=>{ON.panel='in';ON.msg='';playersUI();$('oUser').focus()});q('oBack',()=>{ON.panel='';ON.msg='';playersUI()});
 q('oIn',()=>{const u=$('oUser').value.trim().toLowerCase(),s=$('oSecret').value.trim().toLowerCase().replace(/\s+/g,'-');work(async()=>{const r=await CLOUD.check(u,s),old=playerIds.find(id=>CLOUD.login(id)?.uid===r.localId);
  /* an account that is new here gets its own player, so it never mixes with somebody else's */
  if(old===undefined&&playerIds.length>=MAX_PLAYERS){ON.msg='';throw{code:'FULL'}}const id=old??'p'+Date.now().toString(36);if(old===undefined)playerIds.push(id);CLOUD.enter(u,s,r,id);if(old===undefined){try{localStorage.setItem(slotKey(id),JSON.stringify({at:0,racer:[0,0]}))}catch(e){}}usePlayer(id);await CLOUD.sync();$('hi').textContent=playerName(save);ON.panel='';ON.lists={};await loadLists();sfx.yes()})});
 q('cNew',()=>work(async()=>{await CLOUD.make(rnd(64));await loadLists();sfx.yes()}));q('cSee',()=>work(loadLists));
 q('cJoin',()=>{const c=$('cCode').value.trim().toUpperCase();if(!/^[2-9A-HJ-NP-Z]{6}$/.test(c)){ON.msg='A circle code has 6 letters and numbers.';return playersUI()}work(async()=>{await CLOUD.enterCircle(c);await loadLists();sfx.yes()})});
 q('oOut',()=>work(async()=>{await CLOUD.flush();CLOUD.setLogin(null);ON.lists={}}));q('oErase',()=>sure('erase',async()=>{await CLOUD.erase();ON.lists={}}));
 $('pBox').querySelectorAll('[data-leave]').forEach(b=>b.onclick=()=>sure(b.dataset.leave,async()=>{const c=save.circles.find(x=>x.code===b.dataset.leave);if(c)await CLOUD.leave(c)}));
 $('pBox').querySelectorAll('[data-kick]').forEach(b=>b.onclick=()=>sure(b.dataset.kick,async()=>{await CLOUD.kick(...b.dataset.kick.split(' '));await loadLists()}))}
function playersUI(){
 const list=playerIds.map(id=>({id,s:readPlayer(id)})), rank=[...list].sort((a,b)=>weekOf(b.s)-weekOf(a.s));
 const face=s=>`<canvas width="112" height="112" data-a="${okRacer(s.racer)?s.racer[1]:0}" data-h="${esc(s.hat||'none')}"></canvas>`;
 $('pBox').innerHTML=`<div class="rcol"><h3>Who is playing?</h3><ul class="players">${list.map(p=>`<li class="${p.id===slot?'me':''}"><button data-use="${p.id}" aria-pressed="${p.id===slot}">${face(p.s)}<span>${playerName(p.s)}<small>${p.id===slot?'Playing now':'Tap to play'}</small></span></button>${p.id&&p.id!==slot?`<button class="mid small" data-del="${p.id}">${askRemove===p.id?'Yes, remove':'Remove'}</button>`:''}</li>`).join('')}</ul>
 <p class="warn" role="status">${askRemove?'This deletes all of that player’s stars and lessons. Press again to remove.':''}</p>
 <div class="row">${list.length<MAX_PLAYERS?'<button class="big" id="pNew">Create an account</button>':''}<button class="mid" id="pName">New name for me</button></div><p>Each account keeps its own stars and lessons on this device.</p></div>
 <div class="rcol"><h3>On this device this week</h3>${list.length>1?`${table(rank.map(p=>({n:playerName(p.s),s:weekOf(p.s),me:p.id===slot})))}<p>Win stars in lessons, missions and races. A new week starts on Monday.</p>`:'<p>Create an account for a brother, a sister or a friend. Then you can see who wins the most stars each week.</p>'}
 <h3>Race friends</h3><p>Race friends on other devices, live or with a score code.</p><div class="row"><button class="mid" id="pRace">Race friends</button></div></div>${CLOUD.on?`<div class="rcol">${onlineHTML()}</div>`:''}`;onlineClicks();
 $('pBox').querySelectorAll('canvas').forEach(k=>on(k,()=>animal(RACE_ANIMALS[+k.dataset.a][0],56,102,.95,{t:.5,happy:1,hat:k.dataset.h==='none'?0:k.dataset.h})));
 $('pBox').querySelectorAll('[data-use]').forEach(b=>b.onclick=()=>{askRemove=null;ON.lists={};ON.ask=ON.msg=ON.panel='';sfx.hop();usePlayer(b.dataset.use);playersUI()});
 $('pBox').querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const id=b.dataset.del;if(askRemove!==id){askRemove=id;sfx.oops();return playersUI()}try{localStorage.removeItem(slotKey(id));CLOUD.setLogin(null,id)}catch(e){}playerIds=playerIds.filter(x=>x!==id);askRemove=null;keepPlayers();playersUI()});
 $('pNew')&&($('pNew').onclick=()=>{askRemove=null;const id='p'+Date.now().toString(36);playerIds.push(id);usePlayer(id);sfx.yes();playersUI();toast(`Hello, ${playerName(save)}! This is your account.`)});
 $('pName').onclick=()=>{askRemove=null;save.racer=freeName();keep();usePlayer(slot);sfx.tap();playersUI()};
 $('pRace').onclick=()=>go('race')}
