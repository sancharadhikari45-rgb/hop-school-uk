/* COUNTRIES on the first screen, in the order they are added. open: it has years to play. next: it is the one being made now.
   both: a child can read it in English or in Nepali. word and terms: what a school year and its parts are called. more: some years are still being made.
   Each flag is drawn in a 60 x 40 box. */
const COUNTRIES=[
 {id:'uk',n:'United Kingdom',open:1},
 {id:'nepal',n:'Nepal',open:1,more:1,both:1,word:['Class','कक्षा'],terms:[[['First term','पहिलो त्रैमासिक'],1,11],[['Second term','दोस्रो त्रैमासिक'],12,22],[['Third term','तेस्रो त्रैमासिक'],23,32]]},
 {id:'india',n:'India',next:1},
 {id:'japan',n:'Japan'},
 {id:'usa',n:'USA'},
 {id:'australia',n:'Australia'},
 {id:'europe',n:'Europe'}
];
const flag=(()=>{
const star=(x,y,r,k,c,inner=.45)=>{let d='';for(let i=0;i<k*2;i++){const a=i*Math.PI/k-Math.PI/2,q=i%2?r*inner:r;d+=`${i?'L':'M'}${(x+Math.cos(a)*q).toFixed(1)} ${(y+Math.sin(a)*q).toFixed(1)}`}return`<path d="${d}Z" fill="${c}"/>`};
const box=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
const jack=`<path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0L60 40M60 0L0 40" stroke="#c8102e" stroke-width="3"/><path d="M30 0V40M0 20H60" stroke="#fff" stroke-width="13"/><path d="M30 0V40M0 20H60" stroke="#c8102e" stroke-width="8"/>`;
const F={
 uk:box(0,0,60,40,'#012169')+jack,
 nepal:box(0,0,60,40,'#dcebf7')+`<path d="M17 3L43 19H27L43 37H17Z" fill="#dc143c" stroke="#003893" stroke-width="2.4" stroke-linejoin="round"/><path d="M20 13a4.500 4.500 0 0 0 9 0a4.700 3.200 0 0 1-9 0Z" fill="#fff"/>`+star(24.5,14,2.6,8,'#fff')+star(24.5,29.5,4.8,12,'#fff',.6),
 india:box(0,0,60,13.4,'#ff9933')+box(0,13.4,60,13.3,'#fff')+box(0,26.7,60,13.3,'#138808')+`<circle cx="30" cy="20" r="5.200" fill="none" stroke="#000080" stroke-width="1.200"/>`+Array.from({length:12},(_,i)=>`<path d="M30 20L${(30+Math.cos(i*Math.PI/6)*5).toFixed(1)} ${(20+Math.sin(i*Math.PI/6)*5).toFixed(1)}" stroke="#000080" stroke-width=".6"/>`).join(''),
 japan:box(0,0,60,40,'#fff')+'<circle cx="30" cy="20" r="12" fill="#bc002d"/>',
 usa:box(0,0,60,40,'#fff')+Array.from({length:7},(_,i)=>box(0,i*6.154,60,3.08,'#b22234')).join('')+box(0,0,25,21.5,'#3c3b6e')+Array.from({length:20},(_,i)=>star(3.500+(i%5)*4.500,3.500+Math.floor(i/5)*4.800,1.500,5,'#fff')).join(''),
 australia:box(0,0,60,40,'#012169')+`<svg width="30" height="20" viewBox="0 0 60 40">${jack}</svg>`+star(15,30,5,7,'#fff')+[[45,7,2.6],[38,17,2.6],[52,15,2.6],[45,33,2.6],[48,21,1.500]].map(s=>star(...s,7,'#fff')).join(''),
 europe:box(0,0,60,40,'#003399')+Array.from({length:12},(_,i)=>star(30+Math.sin(i*Math.PI/6)*12,20-Math.cos(i*Math.PI/6)*12,2.4,5,'#fc0')).join('')
};
return id=>`<svg viewBox="0 0 60 40" aria-hidden="true">${F[id]}</svg>`})();
