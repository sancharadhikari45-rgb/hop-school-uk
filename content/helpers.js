/* Helpers for writing content: question lines, number questions and drawn pictures. */
/* every course: COURSE[school year][subject] is a list of weeks */
const COURSE = {2:{},3:{}};
const KIT = (() => {
const T = s => { s = String(s).trim(); const i = s.indexOf('~'); return i < 0 ? s : [s.slice(0,i).trim(), s.slice(i+1).trim()] };
const bank = s => s.trim().split('\n').map(l => { const f = l.split('|').map(x=>x.trim()), h = f.find(x=>x.length>1&&x[0]==='!'), [q,p,a,...w] = f.filter(x=>x!==h); return {q:T(q), pic:p||null, a:T(a), w:w.map(T), how:h?[T(h.slice(1))]:null} });
const pairs = s => s.trim().split(',').map(l => { const [p,...w] = l.trim().split(':'); return [p, T(w.join(':'))] });
const textPairs = s => s.trim().split(',').map(l => { const [a,b] = l.trim().split(':'); return [{text:a}, b] });
const R = (a,b) => a + Math.floor(Math.random()*(b-a+1)), pick = a => a[R(0,a.length-1)], shuf = a => { a=[...a]; for (let i=a.length-1;i>0;i--) { const j=R(0,i); [a[i],a[j]]=[a[j],a[i]] } return a };
/* the right number and two close, different, never negative ones */
const num = (q,a,steps=[1,2,10],pic,f=x=>x) => { const w=[]; let g=0; while (w.length<2 && g++<99) { const v=a+pick(steps)*pick([-1,1]); if (v>=0 && v!==a && !w.includes(v)) w.push(v) } let k=1; while (w.length<2) { if (!w.includes(a+k)) w.push(a+k); k++ } return {q,pic,a:f(a),w:w.map(f)} };
const how = (q,steps,pic) => ({...q, how:steps, hpic:pic});
const ND = n => String(n).replace(/\d/g, d => '०१२३४५६७८९'[d]);

/* ---- drawn pictures ---- */
const S = (w,h,b) => ({svg:`<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${b}</svg>`, wide:w/h}), I = '#3b1d4a';
const blocks = n => { const h=Math.floor(n/100), t=Math.floor(n/10)%10, o=n%10; let x=4, b=''; const cell=(X,Y,c)=>`<rect x="${X}" y="${Y}" width="9" height="9" rx="1.5" fill="${c}" stroke="#fff" stroke-width="1"/>`;
  for(let i=0;i<h;i++){ for(let r=0;r<10;r++)for(let k=0;k<10;k++) b+=cell(x+k*9,4+r*9,'#ff8a3d'); x+=98 } for(let i=0;i<t;i++){ for(let r=0;r<10;r++) b+=cell(x,4+r*9,'#23a9d8'); x+=14 }
  x+=4; for(let i=0;i<o;i++) b+=cell(x+Math.floor(i/5)*13,4+(i%5)*18,'#e8476f'); x+=o>5?28:o?14:0; return S(Math.max(x,60),100,b) };
const dots = (rows,cols) => { let b=''; for(let r=0;r<rows;r++)for(let k=0;k<cols;k++) b+=`<circle cx="${14+k*24}" cy="${14+r*24}" r="9.5" fill="${r%2?'#23a9d8':'#ff8a3d'}"/>`; return S(cols*24+4,rows*24+4,b) };
const groups = (g,n) => { let b=''; for(let i=0;i<g;i++){ b+=`<rect x="${4+i*66}" y="4" width="60" height="98" rx="14" fill="#ffe3b8"/>`; for(let k=0;k<n;k++) b+=`<circle cx="${20+i*66+(k%2)*28}" cy="${17+Math.floor(k/2)*17}" r="7" fill="#e8476f"/>` } return S(g*66+4,106,b) };
const clock = (h,m) => { let b=`<circle cx="60" cy="60" r="55" fill="#fff" stroke="${I}" stroke-width="6"/>`; for(let i=1;i<=12;i++){ const a=i*Math.PI/6; b+=`<text x="${60+Math.sin(a)*42}" y="${65-Math.cos(a)*42}" font-size="14" font-weight="800" text-anchor="middle" fill="${I}">${i}</text>` }
  const hand=(a,l,w,c)=>`<line x1="60" y1="60" x2="${60+Math.sin(a)*l}" y2="${60-Math.cos(a)*l}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; return S(120,120,b+hand((h%12+m/60)*Math.PI/6,23,7,'#e8476f')+hand(m*Math.PI/30,36,4.5,I)+`<circle cx="60" cy="60" r="5" fill="${I}"/>`) };
const shape = (k,corners) => { const c = corners ? ({triangle:[[60,8],[112,92],[8,92]],square:[[18,8],[102,8],[102,92],[18,92]],rectangle:[[4,22],[116,22],[116,80],[4,80]]}[k]||[]).map(([x,y],i)=>`<circle cx="${Math.min(110,Math.max(10,x))}" cy="${Math.min(90,Math.max(10,y))}" r="10" fill="#fff" stroke="${I}" stroke-width="3"/><text x="${Math.min(110,Math.max(10,x))}" y="${Math.min(90,Math.max(10,y))+5}" font-size="14" font-weight="800" text-anchor="middle" fill="${I}">${i+1}</text>`).join('') : ''; return S(120,100,{triangle:'<path d="M60 8 L112 92 L8 92Z" fill="#ff8a3d"/>',square:'<rect x="18" y="8" width="84" height="84" fill="#23a9d8"/>',rectangle:'<rect x="4" y="22" width="112" height="58" fill="#43b35a"/>',circle:'<circle cx="60" cy="50" r="44" fill="#e8476f"/>'}[k]+c) };
const pie = (n,of) => { let b=''; for(let i=0;i<of;i++){ const a=i/of*2*Math.PI,z=(i+1)/of*2*Math.PI; b+=`<path d="M55 55 L${55+Math.sin(a)*48} ${55-Math.cos(a)*48} A48 48 0 0 1 ${55+Math.sin(z)*48} ${55-Math.cos(z)*48}Z" fill="${i<n?'#ff8a3d':'#fff'}" stroke="${I}" stroke-width="3"/>` } return S(110,110,b) };
const ruler = n => { let b=`<path d="M10 14 h${n*20-14} l14 8 l-14 8 h-${n*20-14}z" fill="#ffc21a"/><path d="M${n*20-4} 14 l14 8 l-14 8z" fill="#ffe3b8"/><rect x="4" y="38" width="212" height="34" rx="4" fill="#ffe08a" stroke="#d98a00" stroke-width="2"/>`; for(let i=0;i<=10;i++) b+=`<line x1="${10+i*20}" y1="38" x2="${10+i*20}" y2="50" stroke="${I}" stroke-width="2"/><text x="${10+i*20}" y="65" font-size="12" font-weight="800" text-anchor="middle" fill="${I}">${i}</text>`; return S(220,76,b) };
const graph = v => { let b=''; ['mango','banana','red-apple'].forEach((p,i)=>{ for(let k=0;k<v[i];k++) b+=`<rect x="${14+i*56}" y="${92-k*13}" width="36" height="12" rx="2" fill="${['#ff8a3d','#e0b400','#e8476f'][i]}"/>`; b+=`<g transform="translate(${18+i*56} 108) scale(.9)">${PIC[p]}</g>` }); return S(176,138,b+`<path d="M6 105 h164" stroke="${I}" stroke-width="3" stroke-linecap="round"/>`) };
/* a sum written in columns, with its answer */
const column = (a,b,op,r) => { const n=Math.max(...[a,b,r].map(x=>String(x).length)), row=(v,y,c)=>[...String(v)].reverse().map((d,i)=>`<text x="${36+(n-1-i)*34}" y="${y}" font-size="30" font-weight="800" text-anchor="middle" fill="${c}">${d}</text>`).join(''), W=n*34+24; return S(W,122,row(a,30,I)+row(b,66,I)+`<text x="10" y="66" font-size="28" font-weight="800" text-anchor="middle" fill="#d9366a">${op}</text><path d="M6 78H${W-4}" stroke="${I}" stroke-width="4" stroke-linecap="round"/>`+row(r,112,'#2f9148')) };
/* hops along a number line */
const hops = (from,step,n) => { let b=`<path d="M8 60H${n*46+30}" stroke="${I}" stroke-width="4" stroke-linecap="round"/>`; for(let i=0;i<=n;i++){ const x=18+i*46; b+=`<circle cx="${x}" cy="60" r="5" fill="${I}"/><text x="${x}" y="84" font-size="16" font-weight="800" text-anchor="middle" fill="${i===n?'#2f9148':I}">${from+step*i}</text>`; if(i<n) b+=`<path d="M${x} 52 Q${x+23} 12 ${x+46} 52" fill="none" stroke="#ff8a3d" stroke-width="4"/>` } return S(n*46+38,92,b) };

/* ---- worked steps ---- */
const COL=[['Ones','एक'],['Tens','दश'],['Hundreds','सय'],['Thousands','हजार']];
const addHow = (a,b) => { const s=[]; let c=0; for(let i=0;i<4&&(i<String(Math.max(a,b)).length);i++){ const x=Math.floor(a/10**i)%10,y=Math.floor(b/10**i)%10,t=x+y+c,sum=`${x} + ${y}${c?` + ${c}`:''} = ${t}`,last=i===String(Math.max(a,b)).length-1; s.push(t>9&&!last?[`${COL[i][0]}: ${sum}. Write ${t%10} and carry 1 over.`,`${COL[i][1]}: ${sum}। ${t%10} लेख, 1 हातमा राख।`]:[`${COL[i][0]}: ${sum}.`,`${COL[i][1]}: ${sum}।`]); c=t>9?1:0 } return s };
const subHow = (a,b) => { const s=[]; let c=0; for(let i=0;i<String(a).length;i++){ const x0=Math.floor(a/10**i)%10,y=Math.floor(b/10**i)%10; let x=x0-c; if(!y&&!c&&i>=String(b).length){ s.push([`${COL[i][0]}: ${x} stays ${x}.`,`${COL[i][1]}: ${x} जस्ताको तस्तै।`]); continue } const lent=c?[`${x0} gave 1 away. `,`${x0} बाट 1 गयो। `]:['','']; if(x<y){ x+=10; s.push([`${COL[i][0]}: ${lent[0]}Not enough, so swap 1 from the next place for 10: ${x} − ${y} = ${x-y}.`,`${COL[i][1]}: ${lent[1]}पुगेन, त्यसैले छेउबाट 1 सापटी लिऊ: ${x} − ${y} = ${x-y}।`]); c=1 } else { s.push([`${COL[i][0]}: ${lent[0]}${x} − ${y} = ${x-y}.`,`${COL[i][1]}: ${lent[1]}${x} − ${y} = ${x-y}।`]); c=0 } } return s };
const mulHow = (a,b) => [[`${a} × ${b} means ${b} lots of ${a}. Count in ${a}s.`,`${a} × ${b} भनेको ${a} लाई ${b} पटक जोड्नु हो।`],[Array.from({length:b},(_,i)=>a*(i+1)).join(', '),Array.from({length:b},(_,i)=>a*(i+1)).join(', ')]];
const divHow = (t,g,n) => [[`Ask: ${g} times what makes ${t}?`,`सोच: ${g} लाई कतिले गुणन गर्दा ${t} हुन्छ?`],[`${g} × ${n} = ${t}, so ${t} ÷ ${g} = ${n}.`,`${g} × ${n} = ${t}, त्यसैले ${t} ÷ ${g} = ${n}।`]];
return {T,bank,pairs,textPairs,R,pick,shuf,num,how,ND,S,I,blocks,dots,groups,clock,shape,pie,ruler,graph,column,hops,addHow,subHow,mulHow,divHow};
})();

/* COURSE WEEKS FROM PLAIN LINES, used by the science and history courses
   wk(title, tip, picture, SORT, WORDS, FACTS, practice level)  any of the three lists can be null
   SORT  one group a line:  is living | a worm, a daisy | why        asks "Which one is living?" and takes wrong answers from the other groups
   WORDS one word a line:   habitat = the place where something lives
   FACTS one question a line:  question | right | wrong | wrong | how to work it out */
KIT.weeks=(subject,year)=>{
const {R,pick,shuf,how} = KIT;
const rows=s=>s.trim().split('\n').map(l=>l.split('|').map(x=>x.trim()));
/* code keeps its small letters: color: red, move(), def */
const code=/^[a-z_.-]+(\(|: |$)/, words=/^(def|return|for|while|range|print|int|str|bool|if|else|elif|import|let)$/;
const up=s=>subject==='computing'&&(/[(:_]/.test(s)&&code.test(s)||words.test(s))?s:s[0].toUpperCase()+s.slice(1);
const c=(q,a,w,h)=>how({q,a:up(a),w:w.map(up)},[].concat(h));
const wk=(t,tip,pic,sort,words,facts,level)=>{
  const G=sort?rows(sort).map(([k,l,h])=>({k,l:l.split(',').map(x=>x.trim()),h})):null, W=words?words.trim().split('\n').map(l=>l.split('=').map(x=>x.trim())):null, F=facts?rows(facts):null, m=[];
  if(G)m.push(...Array(2).fill(()=>{const g=pick(G),a=pick(g.l),o=shuf([...new Set(G.filter(x=>x!==g).flatMap(x=>x.l))].filter(x=>!g.l.includes(x))).slice(0,2);return c(`Which one ${g.k}?`,a,o,[g.h,`So the answer is ${a}.`])}));
  if(W)m.push(()=>{const [a,x,y]=shuf(W);return R(0,1)?c(`What does ${a[0]} mean?`,a[1],[x[1],y[1]],`${up(a[0])} means ${a[1]}.`):c(`Which word means ${a[1]}?`,a[0],[x[0],y[0]],`${up(a[0])} means ${a[1]}.`)});
  if(F)m.push(...Array(2).fill(()=>{const [q,a,x,y,h]=pick(F);return c(q,a,[x,y],h)}));
  /* practice questions join in only when they have their own explanation */
  const old=level?GRADE_LEVELS[year][subject].find(l=>l.t===level).q.filter(q=>q.how):[];if(old.length)m.push(()=>pick(old));
  const make=()=>pick(m)();
  /* in a later week, a question such as What did she open? also names its topic */
  return{t,tip,pic,make,again:()=>{const q=make();return/\b(he|she|her|his|him|they|them|their|it|its|this|the (fire|wall|furniture|plotters|ship|tomb|blocks|body|twins|test|stones|crew|bus boycott))\b/i.test(q.q)&&!/^(Which (one|word)|What does)/.test(q.q)?{...q,q:`${t.split(':')[0]}: ${q.q}`}:q}}};
const back=(t,a,b,pic,tip)=>({t,tip:tip||'You have seen all of these before. Take your time.',pic,make:()=>{const l=COURSE[year][subject][R(a,b)-1];return(l.again||l.make)()}});
return{wk,back}};
