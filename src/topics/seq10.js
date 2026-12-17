{id:'seq10',name:'Sequences 10',sub:'Savings plan: geometric growth',gen(){
  const P=50*RI(10,60),pc=RI(3,8),r=1+pc/100,N=RI(8,15),T=Math.round(P*RI(12,16)/10/10)*10;
  const yN=P*r**(N-1),SN=P*(r**N-1)/(r-1),k=Math.ceil(1+Math.log(T/P)/Math.log(r));
  return{q:[`Amir saves £${P} in the first year. Each year after that he saves ${pc}% more than in the previous year.`,{t:`a) Find how much he saves in year ${N}.`,m:2},{t:`b) Find the total amount he saves over the first ${N} years.`,m:2},
    {t:`c) Find the first year in which he saves more than £${T}.`,m:3}],
  p:[['A',`Year ${N}`,[`Geometric with $a = ${P}$, $r = ${r}$`,`$$u_{${N}} = ar^{${N-1}} = ${P} \\times ${r}^{${N-1}} = £${fmtD(yN,2)}$$`]],
   ['B','Total',[`$$S_{${N}} = \\frac{a(r^n - 1)}{r - 1} = \\frac{${P}(${r}^{${N}} - 1)}{${r} - 1} = £${fmtD(SN,2)}$$`]],
   ['C','First year above',[`$$${P} \\times ${r}^{n-1} > ${T}$$`,`$$${r}^{n-1} > ${fTx(frc(T,P))}$$`,`$$n - 1 > \\frac{\\ln\\left(${fTx(frc(T,P))}\\right)}{\\ln ${r}} = ${fmtD(Math.log(T/P)/Math.log(r),2)}$$`,`$$n = ${k}$$`,`So year ${k}.`]]]};
}}
