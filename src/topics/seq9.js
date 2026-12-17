{id:'seq9',name:'Sequences 9',sub:'Sigma notation: arithmetic and geometric sums',gen(){
  let a,b,N,c,qn,qd,S;do{a=RI(2,9);b=RI(-6,8);N=RI(15,40);c=RI(2,20);qd=RI(2,5);qn=RI(1,qd-1)*(R(3)?1:-1);S=RI(300,3000)}while(!(gcd(ab(qn),qd)===1&&a+b>0));
  const first=a+b,last=a*N+b,sum=N*(first+last)/2,q=frc(qn,qd),G=frc(c*qn,qd-qn);
  let n=1;while(a*n*(n+1)/2+b*n<=S)n++;const A2=frc(a,2),B2=fAdd(frc(a,2),[b,1]);
  return{q:[{t:`a) Find $\\displaystyle\\sum_{r=1}^{${N}} (${poly([[a,'r'],[b,'']])})$`,m:3},{t:`b) Find $\\displaystyle\\sum_{r=1}^{\\infty} ${c}\\left(${fTx(q)}\\right)^r$`,m:3},{t:`c) Find the smallest value of $n$ for which $\\displaystyle\\sum_{r=1}^{n} (${poly([[a,'r'],[b,'']])}) > ${S}$`,m:4}],
  p:[['A','Arithmetic sum',[`First term ($r = 1$): $${first}$; last term ($r = ${N}$): $${last}$`,'$$S_n = \\frac{n}{2}(\\text{first} + \\text{last})$$',`$$= \\frac{${N}}{2}(${first} + ${last}) = ${sum}$$`]],
   ['B','Geometric sum to infinity',[`First term ($r = 1$): $${c} \\times ${fTx(q)} = ${fTx(fMul([c,1],q))}$, ratio $${fTx(q)}$`,`$|r| < 1$, so it converges:`,`$$S_\\infty = \\frac{a}{1 - r} = \\frac{${fTx(fMul([c,1],q))}}{1 - ${fTx(q).replace(/^-.*/,'($&)')}} = ${fTx(G)}$$`]],
   ['C','Smallest n',[`$$S_n = \\frac{n}{2}(${first} + ${poly([[a,'n'],[b,'']])}) = ${poly([[A2,'n^2'],[B2,'n']])}$$`,`$$${poly([[A2,'n^2'],[B2,'n']])} > ${S}$$`,`Solve $${poly([[A2,'n^2'],[B2,'n'],[-S,'']])} = 0$: positive root $n = ${fmtD((-(B2[0]/B2[1])+Math.sqrt((B2[0]/B2[1])**2+4*(A2[0]/A2[1])*S))/(2*A2[0]/A2[1]),2)}$`,`$$n = ${n}$$`]]]};
}}
