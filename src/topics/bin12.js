{id:'bin12',name:'Binomial 12',sub:'Find k from a ratio of coefficients in (a + kx)ⁿ',gen(){
  const a=RI(1,3),n=RI(5,8);let k;do{k=RI(1,4)*(R(2)?1:-1)}while(!k);const lam=frc((n-1)*k,2*a),C=(n,r)=>{let v=1;for(let i=1;i<=r;i++)v=v*(n-i+1)/i;return Math.round(v)};
  const c=r=>C(n,r)*a**(n-r)*k**r;
  return{q:[`In the binomial expansion of $(${a} + kx)^{${n}}$, where $k$ is a non-zero constant, the coefficient of $x^2$ is $${fTx(lam)}$ times the coefficient of $x$.`,
    {t:'a) Find the value of $k$.',m:4},{t:'b) Find the first four terms of the expansion, in ascending powers of $x$.',m:3}],
  p:[['A','Find k',[`Coefficient of $x$: $\\binom{${n}}{1}${a}^{${n-1}}k = ${C(n,1)*a**(n-1)}k$`,`Coefficient of $x^2$: $\\binom{${n}}{2}${a}^{${n-2}}k^2 = ${C(n,2)*a**(n-2)}k^2$`,
    `$$${C(n,2)*a**(n-2)}k^2 = ${fTx(lam).replace(/^-.*/,'($&)')} \\times ${C(n,1)*a**(n-1)}k$$`,'Divide by $k$ (as $k \\ne 0$):',`$$k = \\frac{${fTx(fMul(lam,[C(n,1)*a**(n-1),1]))}}{${C(n,2)*a**(n-2)}} = ${k}$$`]],
   ['B','First four terms',[`$$(${a} ${k<0?'-':'+'} ${ab(k)===1?'':ab(k)}x)^{${n}} = ${poly([[c(0),''],[c(1),'x'],[c(2),'x^2'],[c(3),'x^3']])} + \\dots$$`]]]};
}}
