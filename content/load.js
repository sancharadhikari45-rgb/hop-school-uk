/* LOADING. The game opens with only its small files. The lessons of a school year arrive when that year is chosen.
   A new year needs a line in FILES below. */
const LOAD = (() => {
const REST = ['science','humanities','making','music-pe-re','french'];
/* every year needs these: pictures, the maths, English and French makers, and the hand-written levels for Years 2 and 3 */
const BASE = ['pics','year2-maths','year2-words','year3','course-maths','course-english','course-french'];
const OLD = ['science','history','geography','computing','art','dt','music','pe','re'].map(s => 'course-' + s);
const year = (g, list) => list.map(s => `year${g}-${s}`);
/* other countries: the files of each school year, in order */
const NEW = {101:['pics','nepal-kit','nepal1-maths','nepal1-english','nepal1-nepali','nepal1-sero'],
  102:['pics','nepal-kit','nepal2-practice','nepal2-maths','nepal2-english','nepal2-nepali','nepal2-sero'],
  103:['pics','nepal-kit','nepal3-maths','nepal3-english','nepal3-nepali','nepal3-sero'],
  104:['pics','nepal-kit','nepal4-maths','nepal4-english','nepal4-nepali','nepal4-science','nepal4-social','nepal4-health'],
  105:['pics','nepal-kit','nepal5-maths','nepal5-english','nepal5-nepali','nepal5-science','nepal5-social','nepal5-health'],
  106:['pics','nepal-kit','nepal6-maths','nepal6-english','nepal6-nepali','nepal6-science','nepal6-social','nepal6-health'],
  107:['pics','nepal-kit','nepal7-maths','nepal7-english','nepal7-nepali','nepal7-science','nepal7-social','nepal7-health'],108:['pics','nepal-kit','nepal8-maths','nepal8-english','nepal8-nepali','nepal8-science','nepal8-social','nepal8-health'],109:['pics','nepal-kit','nepal9-maths','nepal9-english','nepal9-nepali','nepal9-science','nepal9-social','nepal9-computing'],110:['pics','nepal-kit','nepal10-maths','nepal10-english','nepal10-nepali','nepal10-science','nepal10-social','nepal10-computing'],
  111:['pics','nepal-kit','nepal11-maths','nepal11-english','nepal11-nepali','nepal11-social','nepal11-physics','nepal11-chemistry','nepal11-biology','nepal11-computing'],
  112:['pics','nepal-kit','nepal12-maths','nepal12-english','nepal12-nepali','nepal12-social','nepal12-physics','nepal12-chemistry','nepal12-biology','nepal12-computing']};
/* from Year 4, maths and English reuse the question makers of the years before */
const files = g => {
  if (g >= 100) return NEW[g];
  if (g === 1) return [...BASE, ...year(1, ['maths','english','science','humanities','making','music-pe-re'])];
  if (g < 4) return [...BASE, ...OLD];
  const list = [...BASE];
  for (let y = 4; y <= g; y++) list.push(...year(y, ['maths','english']));
  return [...list, ...year(g, REST)];
};
const version = (document.currentScript?.src.match(/\?.*$/) || [''])[0]; // the same ?v= as this file, so old and new files never mix
const have = new Set(), coming = {}, done = new Set(), src = f => `content/${f}.js${version}`;
const early = f => { if (have.has(f) || coming[f]) return; const l = document.createElement('link'); l.rel = 'preload'; l.as = 'script'; l.href = src(f); document.head.append(l); coming[f] = 1 };
const add = f => new Promise((yes, no) => { const s = document.createElement('script'); s.src = src(f); s.onload = () => { have.add(f); yes() }; s.onerror = () => { s.remove(); coming[f] = 0; no(new Error(f)) }; document.head.append(s) });
/* files download together and run one at a time, in order */
let line = Promise.resolve();
function get(g, tell = () => {}) {
  const job = line.then(async () => {
    if (done.has(g)) return;
    const list = files(g).filter(f => !have.has(f)); list.forEach(early);
    for (const [i, f] of list.entries()) { tell(i / list.length); await add(f).catch(() => new Promise(r => setTimeout(r, 1200)).then(() => add(f))) }
    practiceLevels(g); done.add(g);
  });
  line = job.catch(() => {});
  return job;
}
const box = document.getElementById('loading'), text = box.querySelector('p'), bar = box.querySelector('i'), again = document.getElementById('ldGo'), leave = document.getElementById('ldBack');
let turn = 0;
const hide = () => { turn++; box.hidden = true };
/* runs then() when the year is here, and shows the loading screen until it is */
function wait(g, then) {
  if (done.has(g)) return then();
  const me = ++turn; box.hidden = again.hidden = true; box.className = ''; box.hidden = leave.hidden = false;
  text.textContent = `Getting ${gradeName(g)} ready...`; bar.style.setProperty('--p', 0);
  leave.onclick = hide;
  get(g, p => me === turn && bar.style.setProperty('--p', p)).then(() => { if (me === turn) { hide(); then() } }, () => {
    if (me !== turn) return;
    text.textContent = `${gradeName(g)} did not load. Check the internet, then try again.`; box.className = 'stuck'; again.hidden = false; again.onclick = () => wait(g, then);
  });
}
return { ready: g => done.has(g), get, wait, hide };
})();
