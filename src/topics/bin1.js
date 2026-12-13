{id:'bin1',name:'Binomial 1',sub:'Expansion with unknown k',gen(){
  const a1=R(6)+10,a2=R(3)+1,a3=R(3)+2;
  const C=r=>{let x=1;for(let i=1;i<=r;i++)x=x*(a1-(r-i))/i;return x};
  const g=[0,1,2,3].map(r=>C(r)*a2**(a1-r));
  const h1=a3*g[1],h2=g[3],h3=rd(h1/h2,3),h4=rd(Math.sqrt(h1/h2),3);
  return{q:[{t:`a) Find the first four terms, in ascending powers of $x$, in the binomial expansion of $(${a2} + kx)^{${a1}}$, where $k$ is a non-zero constant. Write each coefficient as simply as possible.`,m:3},
    `Given that in the expansion of $(${a2} + kx)^{${a1}}$ the coefficient of $x^3$ is ${a3} times the coefficient of $x$,`,
    {t:'b) find the possible values of $k$.',m:3}],
  p:[['A','First four terms',[
    {html:'<div class="terms">'+[0,1,2,3].map(r=>math(`$\\dbinom{${a1}}{${r}}${a2}^{${a1-r}}(kx)^{${r}}$`)).join('<span>+</span>')+'</div>'},
    `$$${g[0]} + ${g[1]}kx + ${g[2]}k^2x^2 + ${g[3]}k^3x^3$$`]],
   ['B','Values of k',[
    `Coefficient of $x^3$ is ${a3} times the coefficient of $x$:`,
    `$$${h1}k = ${h2}k^3$$`,`$$${h2}k^3 - ${h1}k = 0$$`,`$$k(${h2}k^2 - ${h1}) = 0$$`,
    '$$k \\ne 0$$',`$$k^2 = ${h3}$$`,`$$k = \\pm ${h4}$$`]]]};
}}
