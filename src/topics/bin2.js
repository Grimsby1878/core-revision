{id:'bin2',name:'Binomial 2',sub:'Expansion and estimation',gen(){
  const a1=R(4)+6,a2=R(3)+2,a5=(R(7)+2)/1000,a3=rd(a2-a5,3),a6=rd(a5*2,3);
  const b1=a2**a1,b2=a2**(a1-1)*0.5*a1,b3=a2**(a1-2)*0.25*(a1*(a1-1)/2),c2=rd(b1-b2*a6+b3*a6**2,3);
  return{q:[{t:`a) Find the first three terms, in ascending powers of $x$, of the binomial expansion of $\\left(${a2} - \\dfrac{x}{2}\\right)^{${a1}}$, giving each term in its simplest form.`,m:4},
    {t:`b) Use your answer to part a) to find an estimate for the value of $${a3}^{${a1}}$. Give your answer to 3 decimal places.`,m:3}],
  p:[['A','First three terms',[{html:'<div class="terms">'+[0,1,2].map(r=>math(`$\\dbinom{${a1}}{${r}}${a2}^{${a1-r}}\\left(-\\dfrac{x}{2}\\right)^{${r}}$`)).join('<span>+</span>')+'</div>'},
    `$$${b1} - ${b2}x + ${b3}x^2 + \\dots$$`]],
   ['B','Estimate',[`$$\\left(${a2} - \\frac{x}{2}\\right)^{${a1}} = ${a3}^{${a1}}$$`,`$$${a2} - \\frac{x}{2} = ${a3}$$`,`$$\\frac{x}{2} = ${a5}$$`,`$$x = ${a6}$$`,
    `$$\\text{Estimate} = ${b1} - ${b2}\\times ${a6} + ${b3}\\times ${a6}^2$$`,`$$\\text{Estimate} = ${c2}$$`]]]};
}}
