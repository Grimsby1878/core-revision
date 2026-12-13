{id:'proof2',name:'Proof 2',sub:'Proof by contradiction',gen(){
  const nv=4*RI(0,24)+2,a=[2,4,6,8,10,12][R(6)],b=[3,5,7,9,11,13,15][R(7)],d=[2,3,5,7,11,13][R(6)],lg=`\\log_{${a}}${b}`;
  return{q:[{t:`a) Prove by contradiction that there are no integers $x$ and $y$ such that $x^2 - y^2 = ${nv}$`,m:4},
    {t:`b) Prove by contradiction that $${lg}$ is irrational.`,m:4},{t:`c) Prove by contradiction that $\\sqrt{${d}}$ is irrational.`,m:5}],
  p:[['A','No integer solutions',[`Assume there ARE integers $x, y$ with $x^2 - y^2 = ${nv}$`,`$$(x + y)(x - y) = ${nv}$$`,
    '$(x + y)$ and $(x - y)$ differ by $2y$, so they are both odd or both even.',`Both odd: the product is odd, but ${nv} is even.`,
    `Both even: the product is a multiple of 4, but $${nv} = 4 \\times ${(nv-2)/4} + 2$ is not.`,'Contradiction, so no such integers exist.']],
   ['B','Irrational log',[`Assume $${lg}$ is rational:`,`$$${lg} = \\frac{p}{q},\\quad p, q\\text{ positive integers}$$`,`$$${a}^{p/q} = ${b}$$`,`$$${a}^p = ${b}^q$$`,
    `$${a}^p$ is even (${a} is even)`,`$${b}^q$ is odd (${b} is odd)`,'An even number cannot equal an odd number.',`Contradiction, so $${lg}$ is irrational.`]],
   ['C','Irrational root',[`Assume $\\sqrt{${d}}$ is rational:`,`$\\sqrt{${d}} = \\dfrac{p}{q}$, where $p$ and $q$ are integers with no common factors`,
    `$$${d} = \\frac{p^2}{q^2}$$`,`$$p^2 = ${d}q^2$$`,`So $p^2$ is a multiple of ${d}, so $p$ is a multiple of ${d} (${d} is prime).`,`Let $p = ${d}k$:`,
    `$$${d*d}k^2 = ${d}q^2$$`,`$$q^2 = ${d}k^2$$`,`So $q$ is also a multiple of ${d}.`,`$p$ and $q$ have a common factor of ${d}.`,`Contradiction, so $\\sqrt{${d}}$ is irrational.`]]]};
}}
