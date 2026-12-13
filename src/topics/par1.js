{id:'par1',name:'Parametric Equations 1',sub:'Point, Cartesian equation and gradient',gen(){
  let a1,a2,a3,a4,a5,a6,b1,b2=1e9;
  while(!(new Set([a1,a2,a3,a4]).size===4&&ab(b2)<1000)){a1=R(6)+2;a2=R(6)+2;a3=R(6)+2;a4=R(6)+2;a5=R(6)+2;a6=R(5)+4;b1=a1-a5*a2;b2=a3*(b1+a4)**a6}
  const b3=a1+a4,b4=a6*a3,b5=a2*b4,b6=b3-a2*a5,b8=b5*b6**(a6-1);
  return{q:['The curve $C$ has parametric equations',`$$x = \\frac{t - ${a1}}{${a2}},\\quad y = ${a3}(t + ${a4})^{${a6}}$$`,`The point $P$ with $x$-coordinate $-${a5}$ lies on $C$.`,{t:'a) Find the $y$-coordinate of $P$.',m:2},
    {t:'b) Find a Cartesian equation for $C$, giving your answer in the form $y = f(x)$.',m:2},{t:'c) Hence, or otherwise, find the gradient of $C$ at the point $P$.',m:3}],
  p:[['A','y-coordinate',[`When $x = -${a5}$:`,`$$-${a5} = \\frac{t - ${a1}}{${a2}}$$`,`$$t = ${b1}$$`,`$$y = ${a3}(${neg(b1)} + ${a4})^{${a6}} = ${b2}$$`]],
   ['B','Cartesian equation',[`$$t = ${a2}x + ${a1}$$`,`$$y = ${a3}(${a2}x + ${a1} + ${a4})^{${a6}}$$`,`$$y = ${a3}(${a2}x + ${b3})^{${a6}}$$`]],
   ['C','Gradient at P',[`$u = ${a2}x + ${b3} \\to u' = ${a2}$`,`$y = ${a3}u^{${a6}} \\to y' = ${b4}u^{${a6-1}}$`,`$$\\frac{dy}{dx} = ${b5}(${a2}x + ${b3})^{${a6-1}}$$`,`When $x = -${a5}$:`,
    `$$\\frac{dy}{dx} = ${b5}(${a2} \\times (-${a5}) + ${b3})^{${a6-1}} = ${b5} \\times (${b6})^{${a6-1}} = ${b8}$$`]]]};
}}
