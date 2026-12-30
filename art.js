/* Everything that is drawn: animals, hats and the six worlds. All drawing goes to the canvas in `c`. */
let c;
const TAU=Math.PI*2, INK='#3b1d4a';
const hash=n=>{const s=Math.sin(n*127.1+11.7)*43758.5453;return s-Math.floor(s)};
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const STAR='M12 1.8l3 6.5 7.1.8-5.3 4.8 1.5 7L12 17.4 5.700 20.900l1.500-7L1.900 9.100l7.100-.800z', HEART='M12 21C5 15.500 1.500 12 1.500 7.600 1.500 4.300 4 2.200 6.800 2.200c2.200 0 4.100 1.200 5.200 3.200 1.100-2 3-3.200 5.200-3.200 2.800 0 5.300 2.100 5.300 5.400C22.500 12 19 15.500 12 21z';

const WORLDS = [
 {name:'Sunny Meadow',speed:225,sky:['#2fa9d6','#ffe9b0'],far:'#8fd6a0',mid:'#56b873',top:'#6ccb4f',soil:'#8a5a3a',dot:'#74482d',tree:'round',leaf:['#2f8f57','#3da868'],rock:'#8d86a3',water:'#39a8dd',bits:'petal'},
 {name:'Splash Beach',speed:235,sky:['#1fb5c9','#ffe2a8'],far:'#1793b8',mid:'#2fc3c4',top:'#ffe0a0',soil:'#e5b062',dot:'#cf9447',tree:'palm',leaf:['#1f9a6b','#2fb57f'],rock:'#e8705a',water:'#1fa3cf',bits:'none'},
 {name:'Crunchy Woods',speed:245,sky:['#f98a4e','#ffe7a6'],far:'#e08a4d',mid:'#c4603c',top:'#e8a93a',soil:'#7a4426',dot:'#623419',tree:'round',leaf:['#d9472b','#f07a2f'],rock:'#8c5a3c',water:'#5b7fc4',bits:'leaf'},
 {name:'Snowy Slopes',speed:255,sky:['#4a6fd0','#ffd3de'],far:'#a9c0f0',mid:'#cfe0ff',top:'#ffffff',soil:'#8fb0e8',dot:'#7a9cd8',tree:'pine',leaf:['#23786f','#ffffff'],rock:'#6f86c9',water:'#58c3ee',bits:'snow'},
 {name:'Candy Hills',speed:265,sky:['#ff86b8','#fff0c2'],far:'#ffb7d4',mid:'#c98df0',top:'#fff3f7',soil:'#a8604a',dot:'#ffcf5a',tree:'lolly',leaf:['#ff4f86','#fff'],rock:'#7a3f9c',water:'#6a3626',bits:'petal'},
 {name:'Moonlight Valley',speed:275,sky:['#1d1650','#8a55b8'],far:'#43318c',mid:'#2f2372',top:'#3fae9c',soil:'#271c5a',dot:'#3b2c7c',tree:'glow',leaf:['#ff7fc2','#ffd6ee'],rock:'#6a58b8',water:'#5fd8f0',bits:'fly'}];

/* ---------- drawing helpers ---------- */
const el=(x,y,a,b,f,r=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,r,0,TAU);c.fill()};
const poly=(p,f)=>{c.fillStyle=f;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()};
const line=(w,s,f)=>{c.lineWidth=w;c.strokeStyle=s;c.lineCap=c.lineJoin='round';c.beginPath();f();c.stroke()};
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Math.min([].concat(r)[0],w/2,h/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()}; /* older iPhones */
const rr=(x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const P2={star:new Path2D(STAR),heart:new Path2D(HEART)};
function badge(k,x,y,s,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(s/24,s/24);c.translate(-12,-12);c.lineJoin='round';c.lineWidth=2.4;c.strokeStyle=k==='star'?'#d98a00':'#c72458';c.stroke(P2[k]);c.fillStyle=k==='star'?'#ffcc2e':'#ff4f7f';c.fill(P2[k]);c.restore();el(x-s*.12,y-s*.14,s*.08,s*.05,'rgba(255,255,255,.85)',-.6)}

/* ---------- animals ---------- */
const A={
 bunny:{c:'#fff4ee',d:'#eccfd2',b:'#fff',i:'#ff9db0',ear:'long',tail:'puff'},
 cat:{c:'#ffad47',d:'#e8872a',b:'#ffe6bf',i:'#ff9db0',ear:'point',tail:'long',stripe:1,whisk:1},
 puppy:{c:'#d49a68',d:'#8f5835',b:'#fbe6cc',i:'#8f5835',ear:'flop',tail:'short',spot:1},
 fox:{c:'#f36b3b',d:'#c8481f',b:'#fff3e6',i:'#5c2a2a',ear:'point',tail:'bush',limb:'#5c2a2a',cheek:1},
 panda:{c:'#fffdf8',d:'#3a3350',b:'#fffdf8',i:'#3a3350',ear:'round',tail:'none',limb:'#3a3350',patch:1},
 duck:{c:'#ffd84a',d:'#f0b01e',b:'#ffeb94',ear:'tuft',tail:'nub',beak:'#ff8a2a',limb:'#ff8a2a',wing:1},
 turtle:{c:'#9bd96a',d:'#6fb347',b:'#d8f2a8',ear:'none',tail:'nub',shell:'#2f9c7a'},
 hedgehog:{c:'#f7d5ac',d:'#8a5a44',b:'#ffe9cf',i:'#d99b7a',ear:'round',tail:'none',spike:'#8a5a44'},
 penguin:{c:'#3c4f8f',d:'#2b3a70',b:'#ffffff',ear:'none',tail:'nub',beak:'#ffa62b',limb:'#ffa62b',wing:1,mask:1},
 badger:{c:'#8b909e',d:'#4a4d5c',b:'#f4f1ea',i:'#4a4d5c',ear:'round',tail:'short',limb:'#4a4d5c',cheek:1},
 koala:{c:'#a9b4c6',d:'#7f8ca3',b:'#eef2f7',i:'#ffc2d0',ear:'round',tail:'none'},
 mouse:{c:'#d9cfe0',d:'#a895b5',b:'#fff',i:'#ffb7c9',ear:'round',tail:'long',whisk:1},
 unicorn:{c:'#fffafc',d:'#e6cfe6',b:'#fff',i:'#ffb7d4',ear:'point',tail:'mane',horn:1,mane:1},
 dragon:{c:'#a07ff0',d:'#7654cf',b:'#e2d4ff',i:'#7654cf',ear:'horns',tail:'dragon',bat:1}};

function hat(k){c.save();c.translate(6,-72);
 if(k==='bow'){poly([[0,0],[-20,-13],[-20,11]],'#ff3f7d');poly([[0,0],[20,-13],[20,11]],'#ff3f7d');el(0,-1,6,6,'#c72458')}
 if(k==='flower'){for(let i=0;i<6;i++)el(Math.cos(i*TAU/6)*10,-3+Math.sin(i*TAU/6)*10,7,7,'#fff');for(let i=0;i<6;i++)el(Math.cos(i*TAU/6)*10,-3+Math.sin(i*TAU/6)*10,5.5,5.5,'#ff8fd0');el(0,-3,6,6,'#ffd23f')}
 if(k==='party'){poly([[-15,5],[15,5],[2,-34]],'#23b5a8');poly([[-10,-5],[12,-5],[8,-16],[-5,-16]],'#ffd23f');el(2,-35,6,6,'#ff4f7f')}
 if(k==='crown'){poly([[-18,5],[-20,-18],[-9,-7],[0,-23],[9,-7],[20,-18],[18,5]],'#ffc21a');rr(-18,0,36,7,3,'#e39a12');el(0,-1,4,4,'#ff3f7d');el(0,-24,3.5,3.5,'#fff')}
 if(k==='wizard'){poly([[-17,3],[17,3],[8,-22],[-10,-42]],'#5a3fc0');el(0,4,27,6,'#432c9c');badge('star',2,-14,15)}
 if(k==='rainbow'){['#ff5d6c','#ffb02e','#ffe14a','#4fcf6f','#4aa8ff'].forEach((q,i)=>line(4,q,()=>c.arc(0,4,30-i*4,Math.PI,TAU)));el(-23,5,10,7,'#fff');el(23,5,10,7,'#fff')}
 c.restore();
 if(k==='shades'){for(const x of[10,28])badge('star',x,-53,21);line(3,'#d98a00',()=>{c.moveTo(-14,-55);c.lineTo(4,-54)})}}

/* origin is between the feet, facing right, about 80 units tall */
function animal(k,x,y,s,o={}){const a=A[k],t=o.t||0,run=o.run||0,air=o.air,sw=run?Math.sin(t*17):0,limb=a.limb||a.d;
 c.save();c.translate(x,y);if(o.flip)c.scale(-1,1);c.scale(s,s);
 const bob=run&&!air?Math.abs(Math.cos(t*17))*3.500:Math.sin(t*3)*1;
 if(o.rot){c.translate(0,-34);c.rotate(o.rot);c.translate(0,34)}
 if(o.sq)c.scale(1+o.sq*.6,1-o.sq);
 // tail
 c.save();c.translate(-24,-28-bob);const wag=Math.sin(t*(run?14:5))*.25;c.rotate(wag);
 if(a.tail==='puff')el(-3,2,10,10,'#fff');
 if(a.tail==='long')line(8,a.c,()=>{c.moveTo(4,4);c.quadraticCurveTo(-22,4,-18,-24)});
 if(a.tail==='short')line(9,a.c,()=>{c.moveTo(4,0);c.lineTo(-9,-14)});
 if(a.tail==='bush'){el(-14,-6,19,11,a.c,.5);el(-25,-13,8,7,'#fff',.5)}
 if(a.tail==='nub')poly([[6,-6],[-12,-6],[4,8]],a.d);
 if(a.tail==='mane'){el(-10,4,14,7,'#ff8fd0',-.7);el(-8,8,12,5,'#a07ff0',-.8)}
 if(a.tail==='dragon'){line(9,a.c,()=>{c.moveTo(6,6);c.quadraticCurveTo(-14,10,-20,-8)});poly([[-28,-6],[-12,-8],[-21,-22]],'#ff9a3d')}
 c.restore();
 // legs
 const leg=(lx,p,col)=>{const q=air?(lx<0?-9:9):p*9,l=air?4:Math.max(0,-p)*5;line(11,col,()=>{c.moveTo(lx,-16);c.lineTo(lx+q,-5-l)})};
 leg(-12,-sw,limb);leg(10,sw,limb);
 c.translate(0,-bob);
 // body
 if(a.spike)for(let i=0;i<9;i++){const r=2.2+i*.28;poly([[-4+Math.cos(r)*32,-28+Math.sin(r)*28*-1*-1],[-4+Math.cos(r-.2)*20,-28+Math.sin(r-.2)*18],[-4+Math.cos(r+.2)*20,-28+Math.sin(r+.2)*18]],a.spike)}
 if(a.bat){const f=Math.sin(t*(air?22:6))*.35;c.save();c.translate(-10,-38);c.rotate(-.3+f);poly([[0,0],[-34,-22],[-28,-4],[-20,-3],[-12,6]],'#ff9a3d');c.restore()}
 el(-3,-25,24,18.500,a.spike||a.c);el(4,-20,15,12.500,a.b);
 if(a.shell){el(-8,-31,25,19,a.shell);el(-8,-33,9,7,'#5cc79d');el(-23,-27,5,6,'#5cc79d');el(8,-29,5,6,'#5cc79d');el(-3,-14,24,5,'#e9d58a')}
 leg(-17,sw,limb);leg(15,-sw,limb);
 if(a.wing){c.save();c.translate(-8,-30);c.rotate(air?Math.sin(t*30)*.7:.15);el(-5,5,13,8,a.d,.5);c.restore()}
 // ears
 const lift=air?clamp(-(o.vy||0)/900,-.5,.5):Math.sin(t*(run?17:2))*.06;
 const ear=(ex,ey,back)=>{c.save();c.translate(ex,ey);c.rotate((back?-.28:.02)+lift);
  if(a.ear==='long'){el(0,-20,8.500,24,back?a.d:a.c);el(1,-18,4,16,a.i)}
  if(a.ear==='point'){poly([[-12,4],[12,4],[1,-22]],back?a.d:a.c);poly([[-6,3],[7,3],[1,-13]],a.i)}
  if(a.ear==='round'){el(0,-4,10,10,a.d);if(!a.patch)el(0,-3,5.500,5.500,a.i)}
  if(a.ear==='horns')poly([[-6,4],[6,4],[back?-7:3,-17]],'#ffd9a0');c.restore()};
 if(a.ear!=='flop'&&a.ear!=='none'&&a.ear!=='tuft'){ear(-6,-68,1);ear(19,-70,0)}
 if(a.ear==='tuft')line(5,a.c,()=>{c.moveTo(4,-70);c.quadraticCurveTo(0,-82,-7,-81);c.moveTo(6,-70);c.quadraticCurveTo(8,-84,3,-88)});
 if(a.mane){[[-12,-72],[-19,-60],[-20,-47],[-15,-36]].forEach(([p,q],i)=>el(p,q,11,10,i%2?'#a07ff0':'#ff8fd0'))}
 // head
 if(a.spike)for(let i=0;i<10;i++){const r=1.9+i*.32;poly([[4+Math.cos(r)*34,-53+Math.sin(r)*33],[4+Math.cos(r-.2)*20,-53+Math.sin(r-.2)*20],[4+Math.cos(r+.2)*20,-53+Math.sin(r+.2)*20]],a.spike)}
 el(8,-52,26,23.500,a.c);
 if(a.mask){el(11,-54,12,13,'#fff');el(25,-54,8.500,13,'#fff');el(18,-44,15,11,'#fff')}
 if(a.cheek){el(20,-42,15,10,'#fff3e6')}
 if(a.spot)el(27,-56,8,11,'#f9e2c5');
 if(a.stripe)for(const q of[-2,6,14])line(3.500,a.d,()=>{c.moveTo(q,-74);c.lineTo(q,-67)});
 if(a.patch){el(10,-53,8,9.500,'#3a3350',.4);el(28,-53,6.500,9.500,'#3a3350',-.4)}
 if(a.mane){el(10,-74,9,7,'#ff8fd0');el(0,-73,9,8,'#a07ff0')}
 if(a.horn){poly([[13,-73],[24,-71],[25,-99]],'#ffc93c');line(2,'#e39a12',()=>{c.moveTo(16,-80);c.lineTo(23,-77);c.moveTo(19,-88);c.lineTo(24,-85)})}
 if(a.ear==='flop'){c.save();c.translate(-10,-66);c.rotate(.15-lift);el(-4,12,9,18,a.d);c.restore();c.save();c.translate(29,-68);c.rotate(-.35+lift);el(3,7,6,12,a.d);c.restore()}
 // face
 const bl=(t+(o.off||0))%3.4<.13||o.dizzy, eyes=(ex,w)=>{if(a.patch&&!bl)el(ex,-53,4.200,5,'#fff');if(bl)line(3,a.patch||a.mask===2?'#fff':INK,()=>{c.moveTo(ex-4,-52);c.quadraticCurveTo(ex,-57,ex+4,-52)});else{el(ex,-53,a.patch?3:w,a.patch?3.800:w*1.350,INK);el(ex+1.300,-56,1.700,1.900,'#fff')}};
 eyes(11,4.600);eyes(27,4.200);
 el(4,-43,5,3.200,'rgba(255,90,120,.4)');el(31,-43,3,3,'rgba(255,90,120,.4)');
 if(a.beak){poly([[14,-47],[27,-48],[37,-42],[26,-37],[15,-40]],a.beak)}
 else{el(20.500,-46,3.200,2.300,a.shell||a.ear==='horns'?a.d:'#5c2a3a');line(2.200,'#5c2a3a',()=>{c.moveTo(15,-41);c.quadraticCurveTo(18,-37,20.500,-42);c.quadraticCurveTo(23,-37,26,-41)});if(o.happy)el(20.500,-38,4,3.500,'#d8375f')}
 if(a.whisk)line(1.500,a.d,()=>{c.moveTo(2,-46);c.lineTo(-10,-49);c.moveTo(2,-42);c.lineTo(-10,-41)});
 if(o.hat&&o.hat!=='none')hat(o.hat);
 c.restore()}

/* ---------- scenery ---------- */
function tree(w,x,y,s,h){const[l1,l2]=w.leaf;c.save();c.translate(x,y);c.scale(s,s);
 if(w.tree==='round'){rr(-8,-70,16,74,5,'#7a4a30');el(0,-100,46,44,l1);el(-22,-84,28,25,l1);el(24,-86,28,25,l1);el(-12,-113,24,20,l2);if(h>.6)for(const[p,q]of[[-24,-88],[10,-78],[22,-104]])el(p,q,5,5,w.bits==='leaf'?'#ffd23f':'#ff5d6c')}
 if(w.tree==='palm'){line(13,'#a8713f',()=>{c.moveTo(0,4);c.quadraticCurveTo(-6,-60,14,-122)});for(let i=0;i<6;i++){const a=-2.900+i*.5;c.save();c.translate(14,-122);c.rotate(a);c.fillStyle=i%2?l1:l2;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(34,-22,66,8);c.quadraticCurveTo(30,4,0,0);c.fill();c.restore()}el(9,-115,7,7,'#7a4a30');el(20,-114,7,7,'#7a4a30')}
 if(w.tree==='pine'){rr(-7,-20,14,24,3,'#6b4a5a');for(let i=0;i<3;i++){const q=-14-i*36,z=48-i*11;poly([[-z,q],[z,q],[0,q-58]],l1);poly([[-z*.45,q-32],[z*.45,q-32],[0,q-58]],l2)}}
 if(w.tree==='lolly'){rr(-5,-90,10,94,4,'#fff');const col=['#ff4f86','#23b5a8','#ffb02e'][h*3|0];el(0,-112,40,40,col);line(7,'rgba(255,255,255,.8)',()=>{for(let a=0;a<14;a+=.3){const r=a*2.5;c.lineTo(Math.cos(a)*r,-112+Math.sin(a)*r)}})}
 if(w.tree==='glow'){el(0,-88,84,70,'rgba(255,150,215,.13)');c.fillStyle='#cdb7f5';c.beginPath();c.moveTo(-9,4);c.quadraticCurveTo(-3,-40,-8,-80);c.lineTo(8,-80);c.quadraticCurveTo(4,-40,10,4);c.fill();c.fillStyle=l1;c.beginPath();c.moveTo(-50,-74);c.bezierCurveTo(-46,-140,46,-140,50,-74);c.quadraticCurveTo(0,-88,-50,-74);c.fill();for(const[p,q,r]of[[-22,-100,8],[8,-112,9],[28,-92,6]])el(p,q,r,r*.8,l2)}
 c.restore()}
function hills(col,cam,VW,y,amp,len,seed){c.fillStyle=col;c.beginPath();c.moveTo(0,y+400);for(let x=0;x<=VW+20;x+=20){const u=(x+cam)/len+seed;c.lineTo(x,y-(Math.sin(u)*.6+Math.sin(u*2.300+1)*.4)*amp)}c.lineTo(VW+20,y+400);c.fill()}
function cloud(x,y,s,f){el(x,y,40*s,17*s,f);el(x-16*s,y-11*s,20*s,17*s,f);el(x+13*s,y-15*s,25*s,22*s,f)}
function scenery(w,cam,VW,VH,gy,t){
 const g=c.createLinearGradient(0,0,0,gy);g.addColorStop(0,w.sky[0]);g.addColorStop(1,w.sky[1]);c.fillStyle=g;c.fillRect(0,0,VW,VH);
 const night=w.tree==='glow',sx=VW*.76,sy=Math.max(90,gy*.3);
 if(night)for(let i=0;i<60;i++)el(hash(i)*VW,hash(i+70)*gy*.8,1+hash(i+9)*1.6,1+hash(i+9)*1.6,`rgba(255,255,255,${.5+.4*Math.sin(t*2+i)})`);
 el(sx,sy,78,78,night?'rgba(255,244,205,.13)':'rgba(255,255,235,.28)');el(sx,sy,52,52,night?'#fff2c4':'#fffbe0');if(night){el(sx-14,sy-8,9,8,'#eed9a0');el(sx+16,sy+14,12,10,'#eed9a0')}
 for(let i=0,n=Math.ceil(VW/330)+2;i<n;i++){const sp=n*330,x=((i*330+hash(i)*160-cam*.08-t*5)%sp+sp)%sp-140;cloud(x,sy*.6+hash(i+5)*gy*.32,.8+hash(i+3)*.7,night?'rgba(180,150,235,.35)':'rgba(255,255,255,.82)')}
 if(w.tree==='palm'){c.fillStyle=w.far;c.fillRect(0,gy-105,VW,140);c.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<14;i++)c.fillRect(((hash(i)*1400-cam*.15)%1400+1400)%1400-60,gy-95+hash(i+4)*50,50,3);
   const bx=((900-cam*.12)%1500+1500)%1500-60;poly([[bx-26,gy-100],[bx+30,gy-100],[bx+20,gy-86],[bx-18,gy-86]],'#fff');poly([[bx,gy-104],[bx,gy-150],[bx+30,gy-108]],'#ff5d6c')}
 else hills(w.far,cam*.18,VW,gy-95,42,190,2);
 hills(w.mid,cam*.38,VW,gy-38,30,140,5);
 const draw=(gap,k,yy,s,sd)=>{for(let i=Math.floor((cam*k-200)/gap);i*gap<cam*k+VW+200;i++){const h=hash(i+sd);if(h<.2)continue;tree(w,i*gap+h*gap*.6-cam*k,yy,s*(.8+hash(i+sd+1)*.45),hash(i+sd+2))}};
 c.globalAlpha=.75;draw(190,.38,gy-22,.62,40);c.globalAlpha=1;draw(330,.72,gy+4,1.150,90)}
function ground(w,cam,VW,VH,gy){
 c.fillStyle=w.soil;c.fillRect(0,gy,VW,VH-gy);
 for(let i=Math.floor(cam/70)-1;i*70<cam+VW+70;i++)for(let j=0;j*52<VH-gy;j++){const h=hash(i*3+j*17);el(i*70+h*50-cam,gy+48+j*52+hash(i+j*5)*20,5+h*8,4+h*5,w.dot)}
 c.fillStyle=w.top;c.beginPath();c.moveTo(0,gy-4);c.lineTo(VW,gy-4);c.lineTo(VW,gy+18);const o=((cam%40)+40)%40;for(let x=VW+80-o-(VW%40);x>-60;x-=40)c.quadraticCurveTo(x+20,gy+34,x,gy+17);c.lineTo(0,gy);c.fill();
 c.fillStyle='rgba(255,255,255,.3)';c.fillRect(0,gy-4,VW,4);
 for(let i=Math.floor(cam/85)-1;i*85<cam+VW+85;i++){const h=hash(i+300),x=i*85+h*60-cam;if(w.bits==='snow'||w.tree==='palm'){if(h>.7)w.tree==='palm'?badge('star',x,gy+4,13,h*6):el(x,gy-3,16,7,'#fff');continue}
  if(w.tree==='lolly'){el(x,gy+5,4,4,['#ff4f86','#23b5a8','#ffb02e'][i*i%3]);continue}
  if(h>.45){line(2.500,w.leaf[0],()=>{c.moveTo(x,gy);c.lineTo(x,gy-13)});const q=['#ff5d8f','#fff','#ffd23f'][Math.abs(i)%3];for(let k=0;k<5;k++)el(x+Math.cos(k*TAU/5)*4.500,gy-16+Math.sin(k*TAU/5)*4.500,3.300,3.300,q);el(x,gy-16,2.600,2.600,'#e39a12')}
  else line(3,w.top,()=>{for(const d of[-5,0,5]){c.moveTo(x,gy);c.lineTo(x+d,gy-11)}})}}
function weather(w,VW,VH,t,cam){if(w.bits==='none'||calm)return;for(let i=0;i<26;i++){const sp=22+hash(i)*30,y=(hash(i+20)*VH+t*(w.bits==='fly'?-6:sp))%VH,yy=y<0?y+VH:y,x=((hash(i+50)*VW+Math.sin(t+i)*24-cam*.5)%VW+VW)%VW;
 if(w.bits==='snow')el(x,yy,2+hash(i)*3,2+hash(i)*3,'rgba(255,255,255,.9)');
 if(w.bits==='leaf')el(x,yy,7,3.500,i%2?'#d9472b':'#ffc22e',t*2+i);
 if(w.bits==='petal'&&i<12)el(x,yy,5,3,'rgba(255,240,248,.9)',t+i);
 if(w.bits==='fly'&&i<18){const q=.5+.5*Math.sin(t*3+i*2);el(x,yy,9,9,`rgba(255,240,130,${q*.25})`);el(x,yy,2.600,2.600,`rgba(255,250,190,${q})`)}}}


function house(x,y,s){c.save();c.translate(x,y);c.scale(s,s);rr(-80,-110,160,114,10,'#fff0d2');rr(48,-196,24,60,4,'#c9543f');poly([[-104,-102],[0,-196],[104,-102]],'#ff5d6c');poly([[-104,-102],[-92,-90],[92,-90],[104,-102]],'#d93c52');c.fillStyle='#8a4b3a';c.beginPath();c.roundRect(-22,-66,44,70,[22,22,0,0]);c.fill();el(12,-28,3.500,3.500,'#ffd23f');for(const q of[-52,52]){el(q,-58,16,16,'#8a4b3a');el(q,-58,12,12,'#8fe0ff');line(3,'#8a4b3a',()=>{c.moveTo(q-12,-58);c.lineTo(q+12,-58);c.moveTo(q,-70);c.lineTo(q,-46)})}el(0,-122,13,13,'#fff0d2');badge('heart',0,-121,17);c.restore()}
