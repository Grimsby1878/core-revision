{id:'eq8',name:'Equations 8',sub:'Quartic from its turning points',gen(){
  const a1=-(R(4)+1),a2=R(4)+6,a3=R(4)+3,b2=(a1+a2)/2,b1=-a3*a1**2*a2**2,b3=a3*((b2-a1)*(b2-a2))**2;
  const f=x=>-a3*(x-a1)**2*(x-a2)**2,lo=Math.min(b1,-b3);
  const fig=graph({x:[a1-2,a2+2],y:[lo*1.25,-lo*0.25],fns:[f],pts:[[a1,0,`${a1}`,0,-10,'middle'],[a2,0,`${a2}`,0,-10,'middle'],[0,b1,`(0, ${b1})`,6,14],[b2,-b3,`x = ${b2}`,0,18,'middle']]});
  return{q:['The figure shows a sketch of a curve $C$ with equation $y = f(x)$, where $f(x)$ is a quartic expression in $x$.',{html:fig},'The curve',
    `• has maximum turning points at $(${a1},\\,0)$ and $(${a2},\\,0)$`,`• crosses the $y$-axis at $(0,\\,${b1})$`,`• has a minimum turning point at $x = ${b2}$`,
    {t:"a) Find the set of values of $x$ for which $f'(x) \\ge 0$.",m:2},{t:'b) Find the equation of $C$. You may leave your answer in factorised form.',m:3},
    'The curve $C_1$ has equation $y = f(x) + k$, where $k$ is a constant.','Given that the graph of $C_1$ meets the $x$-axis at exactly four places,',{t:'c) find the range of possible values for $k$.',m:2}],
  p:[['A','Increasing',['The gradient is positive or zero where the curve is increasing:',`$$x \\le ${a1} \\quad\\text{and}\\quad ${b2} \\le x \\le ${a2}$$`]],
   ['B','Equation of C',['Repeated roots at the maximum points on the $x$-axis:',`$$f(x) = a(x + ${-a1})^2(x - ${a2})^2$$`,`When $x = 0$, $f(x) = ${b1}$`,
    `$$a\\times ${-a1}^2\\times (-${a2})^2 = ${b1}$$`,`$$${a1**2*a2**2}a = ${b1}$$`,`$$a = -${a3}$$`,`$$f(x) = -${a3}(x + ${-a1})^2(x - ${a2})^2$$`]],
   ['C','Range of k',[`$C_1$ is a vertical translation of $C$. It meets the $x$-axis four times when the minimum point at $x = ${b2}$ is below the axis and the maxima are above it.`,
    `When $x = ${b2}$:`,`$$y = -${a3}(${b2} + ${-a1})^2(${b2} - ${a2})^2 = -${b3}$$`,`$$0 < k < ${b3}$$`]]]};
}}
