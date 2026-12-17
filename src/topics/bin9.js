{id:'bin9',name:'Binomial 9',sub:'Expansion of (a + bx)ⁿ used to estimate a root',gen(){
  const T=[[1,2,4,2,1],[1,2,9,3,1],[1,2,16,4,1],[1,2,25,5,1],[1,3,8,2,1],[1,3,27,3,1],[-1,2,4,1,2],[-1,2,9,1,3],[-1,2,16,1,4]][R(9)],[nN,nD,c,Rn,Rd]=T;
  let d,h,v;do{d=RI(1,5)*(R(2)?1:-1);h=[0.1,0.2][R(2)];v=+(c+d*h).toFixed(2)}while(!(ab(d*h)<c*0.2&&ab(d)<c));
  const nS=`${nN<0?'-':''}\\frac{1}{${nD}}`,Rr=[Rn,Rd],dc=frc(d,c),c1=fMul(Rr,fMul([nN,nD],dc)),c2=fMul(Rr,fMul(frc(nN*(nN-nD),2*nD*nD),fMul(dc,dc)));
  const est=Rn/Rd+c1[0]/c1[1]*h+c2[0]/c2[1]*h*h,tru=(c+d*h)**(nN/nD),ex=poly([[Rr,''],[c1,'x'],[c2,'x^2']]),b=poly([[c,''],[d,'x']]);
  const tgt=nD===3?`\\sqrt[3]{${v}}`:nN<0?`\\frac{1}{\\sqrt{${v}}}`:`\\sqrt{${v}}`,pre=nD===3?`\\sqrt[3]{${c}}`:nN<0?`\\frac{1}{\\sqrt{${c}}}`:`\\sqrt{${c}}`;
  return{q:[{t:`a) Find the first three terms, in ascending powers of $x$, of the binomial expansion of $(${b})^{${nS}}$, giving each coefficient as a simplified fraction.`,m:5},
    {t:'b) State the values of $x$ for which the expansion is valid.',m:1},{t:`c) Use your expansion with $x = ${h}$ to find an estimate for $${tgt}$, giving your answer to 6 decimal places.`,m:2},
    {t:'d) Compare your estimate with the calculator value.',m:1}],
  p:[['A','Expansion',[`Take out a factor of ${c}:`,`$$(${b})^{${nS}} = ${c}^{${nS}}\\left(${poly([[1,''],[dc,'x']])}\\right)^{${nS}} = ${fTx(Rr)}\\left(${poly([[1,''],[dc,'x']])}\\right)^{${nS}}$$`,
    `Expand with $n = ${nS}$ and $y = ${poly([[dc,'x']])}$:`,`$$\\left(${poly([[1,''],[dc,'x']])}\\right)^{${nS}} = ${poly([[1,''],[fMul([nN,nD],dc),'x'],[fMul(frc(nN*(nN-nD),2*nD*nD),fMul(dc,dc)),'x^2']])} + \\dots$$`,
    `Multiply by $${fTx(Rr)}$:`,`$$(${b})^{${nS}} = ${ex} + \\dots$$`]],
   ['B','Validity',[`$$\\left|${poly([[dc,'x']])}\\right| < 1 \\;\\Rightarrow\\; |x| < ${fr(c,ab(d))}$$`]],
   ['C','Estimate',[`When $x = ${h}$: $${c} ${d<0?'-':'+'} ${ab(d)} \\times ${h} = ${v}$, so $(${b})^{${nS}} = ${tgt}$`,`$$${tgt} \\approx ${fTx(Rr)} ${c1[0]<0?'-':'+'} ${fTx([ab(c1[0]),c1[1]])}(${h}) ${c2[0]<0?'-':'+'} ${fTx([ab(c2[0]),c2[1]])}(${h})^2$$`,`$$${tgt} \\approx ${fmtD(est,6)}$$`]],
   ['D','Compare',[`Calculator: $${tgt} = ${fmtD(tru,8)}$`,`The estimate is accurate to about ${Math.max(1,Math.floor(-Math.log10(ab(est-tru)+1e-15)))} decimal places, because $x = ${h}$ is small so the $x^3$ and later terms are tiny.`]]]};
}}
