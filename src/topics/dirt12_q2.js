{id:'dirt12_q2',subj:'maths',name:'Year 12 Test DIRT: Binomial expansion (Q2)',sub:'First three terms of (p ± x/q)ⁿ, then a coefficient in a product',gen(){
  const C=(n,r)=>{let x=1;for(let i=1;i<=r;i++)x=x*(n-r+i)/i;return x};
  let p,q,n,s,r,t1,t2,t0;
  do{p=R(2)+2;q=[2,3,4,5,6,8][R(6)];n=R(5)+5;s=R(2)?-1:1;r=(R(4)+1)*(R(2)?1:-1);
    t0=p**n;t1=C(n,1)*p**(n-1)*s/q;t2=C(n,2)*p**(n-2)/(q*q)}while(!Number.isInteger(t1)||!Number.isInteger(t2)||t0>20000||gcd(p,q)===p);
  const br=`\\left(${p} ${s<0?'-':'+'} \\frac{x}{${q}}\\right)^{${n}}`,c2=t2+r*t1;
  return{q:[{t:`a) Find the first three terms, in ascending powers of $x$, of the binomial expansion of $${br}$. Give each term in its simplest form.`,m:3},
    {t:`b) Hence find the coefficient of $x^2$ in the expansion of $(1 ${r<0?'-':'+'} ${ab(r)===1?'':ab(r)}x)${br}$.`,m:2}],
  p:[['A','First three terms',[
    `$$${p}^{${n}} + \\binom{${n}}{1}${p}^{${n-1}}\\left(${s<0?'-':''}\\frac{x}{${q}}\\right) + \\binom{${n}}{2}${p}^{${n-2}}\\left(${s<0?'-':''}\\frac{x}{${q}}\\right)^2$$`,
    `$$= ${t0} + ${n}\\times ${p**(n-1)}\\times\\left(${s<0?'-':''}\\frac{x}{${q}}\\right) + ${C(n,2)}\\times ${p**(n-2)}\\times\\frac{x^2}{${q*q}}$$`,
    `$$= ${poly([[t0,''],[t1,'x'],[t2,'x^2']])} + \\dots$$`]],
   ['B','Coefficient of x²',[
    `$x^2$ terms come from $1\\times ${t2}x^2$ and $${poly([[r,'x']])}\\times ${poly([[t1,'x']])}$:`,
    `$$${t2} + ${neg(r)}\\times ${neg(t1)} = ${t2} ${r*t1<0?'-':'+'} ${ab(r*t1)} = ${c2}$$`,
    `The coefficient of $x^2$ is $${c2}$`]]]};
}}
