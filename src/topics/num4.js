{id:'num4',name:'Numerical 4',sub:'Newton-Raphson: two iterations and a check',gen(){
  const typ=R(2);let a,b,f,fp,fs,fps,x0,r;
  for(;;){a=RI(1,6);b=RI(3,30);if(typ===0){f=x=>x**3+a*x-b;fp=x=>3*x*x+a;fs=`x^3 + ${a===1?'':a}x - ${b}`;fps=`3x^2 + ${a}`}else{f=x=>Math.exp(x)+a*x-b;fp=x=>Math.exp(x)+a;fs=`e^x + ${a===1?'':a}x - ${b}`;fps=`e^x + ${a}`}
    r=1;for(let i=0;i<60;i++)r=r-f(r)/fp(r);x0=Math.round(r*2)/2;if(r>0.6&&ab(x0-r)>0.05&&ab(x0-r)<0.4&&x0>0)break}
  const x1=x0-f(x0)/fp(x0),x1r=rd(x1,4),x2=x1r-f(x1r)/fp(x1r),r3=rd(r,3),lo=r3-0.0005,hi=r3+0.0005;
  return{q:['$$f(x) = '+fs+'$$',`The equation $f(x) = 0$ has a root $\\alpha$ near $x = ${x0}$.`,{t:`a) Taking $x_0 = ${x0}$, apply the Newton-Raphson method twice to find $x_1$ and $x_2$, giving answers to 4 decimal places.`,m:4},
    {t:`b) Show that $\\alpha = ${fmtD(r3,3)}$ correct to 3 decimal places.`,m:2}],
  p:[['A','Newton-Raphson',[`$$f'(x) = ${fps}$$`,"$$x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$$",`$$x_1 = ${x0} - \\frac{f(${x0})}{f'(${x0})} = ${x0} - \\frac{${fmtD(f(x0),4)}}{${fmtD(fp(x0),4)}} = ${fmtD(x1,4)}$$`,
    `$$x_2 = ${fmtD(x1r,4)} - \\frac{${fmtD(f(x1r),4)}}{${fmtD(fp(x1r),4)}} = ${fmtD(x2,4)}$$`]],
   ['B','Check by sign change',[`Choose an interval either side: $[${fmtD(lo,4)},\\ ${fmtD(hi,4)}]$`,`$$f(${fmtD(lo,4)}) = ${fmtD(f(lo),5)}$$`,`$$f(${fmtD(hi,4)}) = ${fmtD(f(hi),5)}$$`,
    `There is a change of sign and $f$ is continuous, so $\\alpha$ lies in the interval and $\\alpha = ${fmtD(r3,3)}$ (3 d.p.)`]]]};
}}
