{id:'bin10',name:'Binomial 10',sub:'Find k from a coefficient in (1 + kx)ⁿ',gen(){
  const [nN,nD]=[[-2,1],[-3,1],[1,2],[-1,2],[3,2],[-3,2],[1,3],[-1,3]][R(8)],k=RI(2,6),typ=R(2);
  const nS=nD===1?`${nN}`:`${nN<0?'-':''}\\frac{${ab(nN)}}{${nD}}`,h2=frc(nN*(nN-nD),2*nD*nD),M=fMul(h2,[k*k,1]),h1=[nN,nD],lam=frc(nN-nD,2*nD).map((v,i)=>i?v:v*k);
  const L=frc(lam[0],lam[1]),c3=fMul(frc(nN*(nN-nD)*(nN-2*nD),6*nD**3),[k**3,1]),c1=fMul(h1,[k,1]);
  const n1=nD===1?`${nN-1}`:fr(nN-nD,nD),n2=nD===1?`${nN-2}`:fr(nN-2*nD,nD),bk=t=>t.replace(/^-.*/,'($&)');
  return{q:[`In the binomial expansion of $(1 + kx)^{${nS}}$, where $k$ is a positive constant,`,typ?(L[0]===1&&L[1]===1?'the coefficient of $x^2$ is equal to the coefficient of $x$.':`the coefficient of $x^2$ is $${fTx(L)}$ times the coefficient of $x$.`):`the coefficient of $x^2$ is $${fTx(M)}$.`,
    {t:'a) Find the value of $k$.',m:3},{t:'b) Find the coefficient of $x^3$.',m:2},{t:'c) State the values of $x$ for which the expansion is valid.',m:1}],
  p:[['A','Find k',[`$$(1 + kx)^{${nS}} = 1 + \\left(${nS}\\right)kx + \\frac{\\left(${nS}\\right)\\left(${n1}\\right)}{2}k^2x^2 + \\dots$$`,`Coefficient of $x$: $${fTx(h1)}k$, coefficient of $x^2$: $${fTx(h2)}k^2$`,
    ...(typ?[`$$${fTx(h2)}k^2 = ${bk(fTx(L))} \\times ${fTx(h1)}k$$`,`$$k = \\frac{${bk(fTx(L))} \\times ${bk(fTx(h1))}}{${bk(fTx(h2))}} = ${k}$$`]:[`$$${fTx(h2)}k^2 = ${fTx(M)}$$`,`$$k^2 = ${k*k} \\;\\Rightarrow\\; k = ${k}\\quad(k > 0)$$`])]],
   ['B','Coefficient of x³',[`$$\\frac{\\left(${nS}\\right)\\left(${n1}\\right)\\left(${n2}\\right)}{3!}k^3 = ${bk(fTx(frc(nN*(nN-nD)*(nN-2*nD),6*nD**3)))} \\times ${k}^3 = ${fTx(c3)}$$`]],
   ['C','Validity',[`$$|${k}x| < 1 \\;\\Rightarrow\\; |x| < \\frac{1}{${k}}$$`]]]};
}}
