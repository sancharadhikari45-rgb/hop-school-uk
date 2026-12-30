/* ONLINE ACCOUNTS AND CIRCLES, kept in the owner's own free Firebase project. The database rules are in firestore.rules.
   If FIREBASE is set to null everything here stays off and the game works on one device only.
   What is stored: a made-up sign-in name, the player's progress, and for circles a made-up name, an animal and this week's stars. */
const FIREBASE = {apiKey:'AIzaSyAWJzPfQtAfYSjO0NijK_Vug1KVzq-EDm4', projectId:'education-for-all-8da50'}; // from the Firebase web app settings. These two are public by design; the rules in firestore.rules guard the data.
const CLOUD=(()=>{
const AUTH='https://identitytoolkit.googleapis.com/v1/accounts:', inClaude=!!window.claude, on=!!FIREBASE&&!inClaude; /* a page inside Claude cannot reach Firebase */
const ROOT=on?`projects/${FIREBASE.projectId}/databases/(default)/documents`:'', DB='https://firestore.googleapis.com/v1/'+ROOT;
const loginKey=id=>slotKey(id)+'-login';
const login=(id=slot)=>{try{return JSON.parse(localStorage.getItem(loginKey(id)))}catch(e){return null}};
const setLogin=(l,id=slot)=>{try{l?localStorage.setItem(loginKey(id),JSON.stringify(l)):localStorage.removeItem(loginKey(id))}catch(e){}};
class Problem extends Error{constructor(code,status){super(code);this.code=code;this.status=status}}
async function call(url,opt={}){let r;try{r=await fetch(url,opt)}catch(e){throw new Problem('OFFLINE',0)}const j=await r.json().catch(()=>({}));if(!r.ok)throw new Problem(String(j.error?.message||j.error||'PROBLEM'),r.status);return j}
const post=(url,body)=>call(url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});

/* ---- signing in: the pass token lasts one hour, then a new one is fetched ---- */
let pass={};
const mail=user=>`${user}@players.example.com`;
const enter=(user,secret,r,id)=>{const l={user,secret,uid:r.localId,refresh:r.refreshToken};setLogin(l,id);pass[l.uid]={t:r.idToken,until:Date.now()+3e6};return l};
const create=async(user,secret)=>enter(user,secret,await post(`${AUTH}signUp?key=${FIREBASE.apiKey}`,{email:mail(user),password:secret,returnSecureToken:true}),slot);
const check=(user,secret)=>post(`${AUTH}signInWithPassword?key=${FIREBASE.apiKey}`,{email:mail(user),password:secret,returnSecureToken:true});
async function token(l){const p=pass[l.uid];if(p&&p.until>Date.now())return p.t;const r=await call(`https://securetoken.googleapis.com/v1/token?key=${FIREBASE.apiKey}`,{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'refresh_token',refresh_token:l.refresh})});pass[l.uid]={t:r.id_token,until:Date.now()+3e6};return r.id_token}

/* ---- reading and writing documents ---- */
const pack=o=>({fields:Object.fromEntries(Object.entries(o).map(([k,v])=>[k,typeof v==='string'?{stringValue:v}:{integerValue:String(v)}]))});
const unpack=d=>Object.fromEntries(Object.entries(d.fields||{}).map(([k,v])=>[k,'stringValue'in v?v.stringValue:Number(v.integerValue)]));
async function doc(l,method,path,data){return call(`${DB}/${path}`,{method,headers:{authorization:`Bearer ${await token(l)}`,...(data?{'content-type':'application/json'}:{})},body:data?JSON.stringify(pack(data)):undefined})}
const read=async(l,path)=>{try{return unpack(await doc(l,'GET',path))}catch(e){if(e.status===404)return null;throw e}};

/* ---- progress ---- */
/* joins two saves of one player. Nothing finished is ever lost; the bank of stars comes from the newer one */
function join(a,b){const [n,o]=(b.at||0)>(a.at||0)?[b,a]:[a,b],m={...o,...n},most=(x={},y={})=>{const r={...x};for(const k in y)r[k]=Math.max(r[k]||0,y[k]);return r};
 for(const k of['best','mis','exam'])m[k]=most(o[k],n[k]);m.owned=[...new Set([...(o.owned||[]),...(n.owned||[])])];m.course={...o.course};
 for(const k in n.course||{}){const x=m.course[k],y=n.course[k];m.course[k]=x?{n:Math.max(x.n,y.n),st:most(x.st,y.st),log:(x.n>y.n?x:y).log}:y}
 const x=o.week,y=n.week;m.week=x&&y?(x.m===y.m?{m:x.m,n:Math.max(x.n,y.n)}:x.m>y.m?x:y):x||y||null;return m}
const card=()=>({w:save.racer[0],a:save.racer[1],m:monday(today()),s:weekOf(save)});
let timer=0,busy=null;
/* a new score goes in only while the player is still a member, so a removed player does not come back by themselves */
const refresh=(l,code)=>doc(l,'PATCH',`circles/${code}/members/${l.uid}?currentDocument.exists=true`,card());
/* fetch, join, then store. Used at the start and after signing in */
async function sync(){const l=login(),id=slot;if(!on||!l)return;const d=await read(l,`players/${l.uid}`);if(slot!==id)return;
 if(d){let s=null;try{s=JSON.parse(d.save)}catch(e){}if(s&&typeof s==='object'){const at=Math.max(save.at||0,s.at||0);save={...JSON.parse(JSON.stringify(EMPTY)),...join(save,s)};save.at=at;keep.quiet()}}
 await store()}
async function store(){const l=login();if(!on||!l)return;const text=JSON.stringify(save);await doc(l,'PATCH',`players/${l.uid}`,{save:text,at:save.at||0});
 for(const c of save.circles||[]){try{await refresh(l,c.code)}catch(e){if(e.status===403||e.status===404){save.circles=save.circles.filter(x=>x.code!==c.code);keep()}else throw e}}}
/* called after every change; waits a little so that many changes go in one trip */
function soon(){if(!on||!login())return;clearTimeout(timer);timer=setTimeout(()=>{timer=0;busy=store().catch(()=>{})},6000)}
const flush=()=>{if(timer){clearTimeout(timer);timer=0;return store().catch(()=>{})}};
addEventListener('visibilitychange',()=>{if(document.hidden)flush()});

/* ---- circles ---- */
const LET='23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const addCircle=c=>{save.circles=[...(save.circles||[]).filter(x=>x.code!==c.code),c].slice(-10);keep()};
async function make(n){const l=login(),code=Array.from(crypto.getRandomValues(new Uint8Array(6)),x=>LET[x%32]).join('');await doc(l,'PATCH',`circles/${code}`,{n,by:l.uid});addCircle({code,n,mine:1});await doc(l,'PATCH',`circles/${code}/members/${l.uid}`,card());return code}
async function enterCircle(code){const l=login(),c=await read(l,`circles/${code}`);if(!c)throw new Problem('NO_CIRCLE',404);await doc(l,'PATCH',`circles/${code}/members/${l.uid}`,card());addCircle({code,n:c.n,mine:c.by===l.uid?1:0})}
async function members(code){const l=login();await flush();await refresh(l,code);const r=await doc(l,'GET',`circles/${code}/members?pageSize=60`),now=monday(today()),near=m=>Math.abs(m-now)<2*864e5;
 return(r.documents||[]).map(d=>({...unpack(d),uid:d.name.split('/').pop()})).filter(p=>RACE_WORDS[p.w]&&RACE_ANIMALS[p.a]).map(p=>({...p,me:p.uid===l.uid,s:near(p.m)?p.s:0})).sort((x,y)=>y.s-x.s)}
const kick=(code,uid)=>doc(login(),'DELETE',`circles/${code}/members/${uid}`);
async function leave(c){const l=login();if(c.mine){for(const p of await members(c.code))if(!p.me)await kick(c.code,p.uid);await doc(l,'DELETE',`circles/${c.code}/members/${l.uid}`);await doc(l,'DELETE',`circles/${c.code}`)}else await doc(l,'DELETE',`circles/${c.code}/members/${l.uid}`);save.circles=(save.circles||[]).filter(x=>x.code!==c.code);keep()}
/* removes everything stored online for this player */
async function erase(){const l=login();for(const c of[...(save.circles||[])])await leave(c);clearTimeout(timer);timer=0;await doc(l,'DELETE',`players/${l.uid}`);await post(`${AUTH}delete?key=${FIREBASE.apiKey}`,{idToken:await token(l)});setLogin(null)}
return{on,inClaude,login,setLogin,enter,create,check,sync,soon,flush,make,enterCircle,members,kick,leave,erase,join}})();
