{id:'bin6',name:'Binomial 6',sub:'Use an expansion to estimate a square root',gen(){
  const [N,s,t]=[[80,4,5],[84,2,21],[88,2,22],[90,3,10],[92,2,23],[96,4,6],[98,7,2],[99,3,11],[75,5,3],[76,2,19],[72,6,2],[63,3,7],[68,2,17],[60,2,15],[52,2,13]][R(15)],k=100-N,half=R(2)===0;
  const nN=half?1:-1,g1=frc(-nN*k,2),g2=frc(nN*(nN-2)*k*k,8),nS=half?'\\frac{1}{2}':'-\\frac{1}{2}',E=1+g1[0]/g1[1]/100+g2[0]/g2[1]/10000,est=half?10*E/s:10/(s*E),tr=Math.sqrt(t),pe=ab(est-tr)/tr*100;
  const ex=poly([[1,''],[g1,'x'],[g2,'x^2']]),bas=poly([[1,''],[-k,'x']]);
  return{q:[{t:`a) Find the first three terms, in ascending powers of $x$, of the binomial expansion of $(${bas})^{${nS}}$, giving each coefficient in its simplest form.`,m:3},
    {t:'b) State the values of $x$ for which the expansion is valid.',m:1},{t:`c) Substitute $x = \\frac{1}{100}$ into your expansion to find an estimate for $\\sqrt{${t}}$, giving your answer to 5 decimal places.`,m:3},
    {t:'d) Find the percentage error of this estimate.',m:1}],
  p:[['A','Expansion',['$$(1 + y)^n = 1 + ny + \\frac{n(n-1)}{2!}y^2 + \\dots$$',`$n = ${nS}$, $y = -${k}x$`,`$$= 1 + \\left(${nS}\\right)(-${k}x) + \\frac{\\left(${nS}\\right)\\left(${half?'-\\frac{1}{2}':'-\\frac{3}{2}'}\\right)}{2}(-${k}x)^2$$`,`$$(${bas})^{${nS}} = ${ex} + \\dots$$`]],
   ['B','Validity',[`$$|${k}x| < 1 \\;\\Rightarrow\\; |x| < \\frac{1}{${k}}$$`]],
   ['C','Estimate',['When $x = \\frac{1}{100}$:',`$$${bas.replace('x','\\times \\tfrac{1}{100}')} = \\frac{${N}}{100}$$`,
    half?`$$\\left(\\frac{${N}}{100}\\right)^{\\frac{1}{2}} = \\frac{\\sqrt{${N}}}{10} = \\frac{${s}\\sqrt{${t}}}{10}$$`:`$$\\left(\\frac{${N}}{100}\\right)^{-\\frac{1}{2}} = \\frac{10}{\\sqrt{${N}}} = \\frac{10}{${s}\\sqrt{${t}}}$$`,
    `Expansion: $${ex.replace(/x\^2/,'(0.01)^2').replace(/x/,'(0.01)')} = ${fmtD(E,6)}$`,half?`$$\\frac{${s}\\sqrt{${t}}}{10} \\approx ${fmtD(E,6)} \\;\\Rightarrow\\; \\sqrt{${t}} \\approx \\frac{10 \\times ${fmtD(E,6)}}{${s}}$$`:
    `$$\\frac{10}{${s}\\sqrt{${t}}} \\approx ${fmtD(E,6)} \\;\\Rightarrow\\; \\sqrt{${t}} \\approx \\frac{10}{${s} \\times ${fmtD(E,6)}}$$`,`$$\\sqrt{${t}} \\approx ${fmtD(est,5)}$$`]],
   ['D','Percentage error',[`Calculator: $\\sqrt{${t}} = ${fmtD(tr,7)}$`,`$$\\frac{|${fmtD(est,5)} - ${fmtD(tr,7)}|}{${fmtD(tr,7)}} \\times 100 = ${pe<0.001?pe.toExponential(2).replace(/e(.*)/,' \\times 10^{$1}'):fmtD(pe,4)}\\%$$`]]]};
}}
