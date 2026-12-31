/* NEPAL: tools for the courses. A school year in Nepal has 32 working weeks.
   Text is 'English ~ नेपाली', or one language when the subject is a language.
   wk(title, tip, picture, parts). Any of these parts can be left out:
     lv  number of a practice level in the same subject. Its questions join in.
     v   words, one a line:      picture | word | meaning
     s   sorting, one group a line:  question | thing, thing, thing | why     wrong answers come from the other lines
     f   questions, one a line:  question | picture | right | wrong | wrong | ! how to work it out
     m   a list of question makers */
KIT.NP = (g, subject) => {
const {T,R,pick,shuf,bank} = KIT, both = x => Array.isArray(x) ? x : [x,x];
const lines = s => s.trim().split('\n').map(l => l.split('|').map(x => x.trim()));
const vowels = 'aeiou', others = 'bcdfghklmnprstw';
/* questions about words: English words with Nepali meanings, or the other way round */
const words = s => { const V = lines(s).map(([p,w,m]) => ({p,w,m})), two = (x,k) => shuf(V.filter(y => y !== x)).slice(0,2).map(y => y[k]), seen = V.filter(x => x.p), en = subject === 'english';
  const how = x => [en ? `${x.w} means ${x.m}.` : `${x.w} भनेको ${x.m} हो।`];
  const list = [
    () => { const x = pick(V); return {q:en ? `Which word means ${x.m}?` : `${x.m} लाई नेपालीमा के भन्छन्?`, a:x.w, w:two(x,'w'), how:how(x)} },
    () => { const x = pick(V); return {q:en ? `What does ${x.w} mean?` : `${x.w} भनेको के हो?`, a:x.m, w:two(x,'m'), how:how(x)} }];
  if (seen.length > 2) list.push(...Array(2).fill(() => { const x = pick(seen); return {q:en ? 'What is this?' : 'यो के हो?', pic:x.p, a:x.w, w:shuf(seen.filter(y => y !== x)).slice(0,2).map(y => y.w), how:how(x)} }));
  if (en) list.push(() => { const x = pick(V.filter(y => /^[a-z]{3,}$/i.test(y.w))), i = R(1,x.w.length-1), l = x.w[i], set = vowels.includes(l) ? vowels : others;
    return {q:`Which letter is missing? ${x.w.slice(0,i)}_${x.w.slice(i+1)} (${x.m})`, pic:x.p, a:l, w:shuf([...set].filter(y => y !== l)).slice(0,2), how:[`${x.w.split('').join('-')} spells ${x.w}.`]} });
  return list };
const sort = s => { const G = lines(s).map(([q,l,h]) => ({q:T(q), l:l.split(',').map(T), h:T(h)}));
  return () => { const x = pick(G), a = pick(x.l), has = x.l.map(String); return {q:x.q, a, w:shuf(G.filter(y => y !== x).flatMap(y => y.l).filter((y,i,all) => !has.includes(String(y)) && all.findIndex(z => String(z) === String(y)) === i)).slice(0,2), how:[x.h]} } };
const wk = (t,tip,pic,{lv,v,s,f,m=[]}) => { t = T(t); tip = T(tip); const all = [...m], own = q => ({...q, how:q.how || [tip]});
  if (v) all.push(...words(v)); if (s) { const k = sort(s); all.push(k,k) }
  /* questions from a list come out one after another, so none is asked twice before all have been asked */
  /* KIT.same is on in a race: every phone must draw the same questions, whatever was played before */
  let deck = []; const F = [...(f ? bank(f) : []), ...(lv === undefined ? [] : GRADE_LEVELS[g][subject][lv].q || [])];
  if (F.length) { const next = () => { if (KIT.same) return own(pick(F)); if (!deck.length) deck = shuf(F); return own(deck.pop()) }; all.push(...Array(Math.max(1,Math.round(F.length/5))).fill(next)) }
  return {t,tip,pic,make:() => own(pick(all)())} };
/* a week that looks back at weeks a to b */
const back = (t,a,b,pic) => ({t:T(t), tip:T('You have seen all of these before. Take your time. ~ यी सबै तिमीले पढिसक्यौ। हतार नगर।'), pic, make:() => COURSE[g][subject][R(a,b)-1].make()});
return {wk,back,both} };
