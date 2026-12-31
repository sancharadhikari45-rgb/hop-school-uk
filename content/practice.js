/* PRACTICE LEVELS for the years that have no hand-written ones: one level a term, made from that term's weeks.
   The practice screen, races, missions and the year test all use them. */
function practiceLevels(g){if(GRADE_LEVELS[g])return;GRADE_LEVELS[g]={};for(const s of GRADES[g])GRADE_LEVELS[g][s]=termsOf(g).map(([name,a,b],i)=>{
  const W=COURSE[g][s];return{t:`${name} practice`,tip:`Questions from weeks ${a} to ${b}. Your score here does not change your lessons.`,pic:['fallen-leaf','tulip','sun'][i],game:['pop','river','run'][i],
    make:()=>{const l=W[KIT.R(a,b)-1];return(l.again||l.make)()}}})}
