{id:'bin8',name:'Binomial 8',sub:'Unknown constant from a given coefficient',gen(){
  const typ=R(4),[nN,nD]=[[-1,1],[-2,1],[-3,1],[-1,2]][typ];let r,p,q;do{r=(typ===3?2*RI(1,2):RI(1,4))*(R(2)?1:-1);p=RI(1,6);q=RI(-8,8)}while(!(q!==0));
  const g1=frc(nN*r,nD),g2=frc(nN*(nN-nD)*r*r,2*nD*nD),K=fAdd(fMul([p,1],g1),[q,1]),C2=fAdd(fMul([p,1],g2),fMul([q,1],g1));
  const b=poly([[1,''],[r,'x']]),den=typ===0?`${b}`:typ===3?`\\sqrt{${b}}`:`(${b})^{${-nN}}`,nS=nD===1?`${nN}`:'-\\frac{1}{2}',num=poly([[p,''],[1,'q x']]).replace('q x','qx');
  const ser=poly([[1,''],[g1,'x'],[g2,'x^2']]);
  return{q:['$$f(x) = \\frac{'+num+'}{'+den+'}$$','where $q$ is a constant.',`In the series expansion of $f(x)$ in ascending powers of $x$, the coefficient of $x$ is $${fTx(K)}$.`,
    {t:'a) Find the value of $q$.',m:4},{t:'b) Find the coefficient of $x^2$.',m:2},{t:'c) State the values of $x$ for which the expansion is valid.',m:1}],
  p:[['A','Find q',[`$$f(x) = (${num})(${b})^{${nS}}$$`,`Expand $(${b})^{${nS}}$ with $n = ${nS}$, $y = ${poly([[r,'x']])}$:`,`$$= 1 + \\left(${nS}\\right)(${poly([[r,'x']])}) + \\frac{\\left(${nS}\\right)\\left(${nD===1?nN-1:'-\\frac{3}{2}'}\\right)}{2}(${poly([[r,'x']])})^2 + \\dots$$`,
    `$$= ${ser} + \\dots$$`,`$$f(x) = (${num})(${ser} + \\dots)$$`,`Coefficient of $x$: $${p} \\times ${fTx(g1).replace(/^-.*/,'($&)')} + q$`,`$$${fTx(fMul([p,1],g1))} + q = ${fTx(K)}$$`,`$$q = ${q}$$`]],
   ['B','Coefficient of x²',[`$$${p} \\times ${fTx(g2).replace(/^-.*/,'($&)')} + ${neg(q)} \\times ${fTx(g1).replace(/^-.*/,'($&)')} = ${fTx(C2)}$$`]],
   ['C','Validity',[`$$|${poly([[r,'x']])}| < 1 \\;\\Rightarrow\\; |x| < \\frac{1}{${ab(r)}}$$`]]]};
}}
