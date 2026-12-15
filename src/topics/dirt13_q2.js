{id:'dirt13_q2',subj:'maths',name:'Year 13 Test DIRT: Binomial expansion, fractional power (Q2)',sub:'Expand (c ± dx)ⁿ for a fractional or negative n and state when it is valid',gen(){
  const f=x=>x[1]===1?`${x[0]}`:`${x[0]<0?'-':''}\\frac{${ab(x[0])}}{${x[1]}}`,mul=(...xs)=>xs.reduce((p,q)=>frc(p[0]*q[0],p[1]*q[1]),[1,1]);
  let n,sg,k,c,d,s;
  do{n=R(2)+2;sg=R(3)?1:-1;k=R(2)+2;c=k**n;d=R(6)+1;s=R(2)?-1:1}while(gcd(d,c)!==1||c>27);
  const P=[sg,n],root=sg>0?(n===2?`\\sqrt{${c} ${s<0?'-':'+'} ${d===1?'':d}x}`:`\\sqrt[3]{${c} ${s<0?'-':'+'} ${d===1?'':d}x}`):(n===2?`\\frac{1}{\\sqrt{${c} ${s<0?'-':'+'} ${d===1?'':d}x}}`:`\\frac{1}{\\sqrt[3]{${c} ${s<0?'-':'+'} ${d===1?'':d}x}}`);
  const pre=sg>0?[k,1]:[1,k],u=[s*d,c]; // (c + s d x)^P = pre (1 + u x)^P
  const t1=mul(pre,P,u),t2=mul(pre,P,[P[0]-P[1],P[1]],[1,2],u,u);
  const pw=`${sg<0?'-':''}\\frac{1}{${n}}`;
  return{q:[{t:`a) Find the binomial expansion of $${root}$ in ascending powers of $x$, up to and including the term in $x^2$, giving each coefficient as a simplified fraction.`,m:4},
    {t:'b) State the range of values of $x$ for which the expansion is valid.',m:1}],
  p:[['A','Expansion',[
    `Write it as a power and take out $${c}^{${pw}} = ${f(pre)}$:`,
    `$$(${c} ${s<0?'-':'+'} ${d===1?'':d}x)^{${pw}} = ${f(pre)}\\left(1 ${s<0?'-':'+'} \\frac{${d===1?'':d}x}{${c}}\\right)^{${pw}}$$`,
    `$$= ${f(pre)}\\left[1 + \\left(${pw}\\right)\\left(${f(u)}x\\right) + \\frac{\\left(${pw}\\right)\\left(${f([P[0]-P[1],P[1]])}\\right)}{2!}\\left(${f(u)}x\\right)^2 + \\dots\\right]$$`,
    `$$= ${poly([[pre,''],[t1,'x'],[t2,'x^2']])} + \\dots$$`]],
   ['B','Validity',[
    `Valid when $\\left|${f(u)}x\\right| < 1$`,`$$|x| < ${f(frc(c,d))}$$`]]]};
}}
