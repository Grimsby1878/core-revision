{id:'fact4',name:'Factor Theorem 4',sub:'Unknown constant in a factor',gen(){
  let a1,a2,a3,a4,b1;
  do{a1=R(7)+2;a2=R(7)+2;a3=R(7)+2;a4=R(7)+2;b1=a3-a4}while(!(a1!==a2&&a1!==a3&&a1!==a4&&a2!==a3&&a2!==a4&&a3>a4+1));
  const b3=Math.sqrt(a2**2+4*a1*b1),b4=rd((-a2+b3)/(2*a1),2),b5=rd((-a2-b3)/(2*a1),2),b6=rd(a4*b4,4);
  const c1=a2**2+4*a1*a3,c2=2*a1,r1=rd((-a2+Math.sqrt(c1))/c2,2),r2=rd((-a2-Math.sqrt(c1))/c2,2);
  return{q:[`$$f(x) = ${a1}x^3 + ${a2}x^2 - ${a3}x + ${a4}a$$`,'where $a$ is a positive constant.','Given that $(x - a)$ is a factor of $f(x)$,',
    {t:`a) show that $${a1}a^2 + ${a2}a - ${b1} = 0$`,m:2},{t:'b) Find the value of $a$.',m:2},
    {t:`c) Use algebra to find the solutions of the equation $f(x) = ${b6}$.`,m:2}],
  p:[['A','Show that',['$f(a) = 0$:',`$$${a1}a^3 + ${a2}a^2 - ${a3}a + ${a4}a = 0$$`,`$$${a1}a^3 + ${a2}a^2 - ${b1}a = 0$$`,`$$a(${a1}a^2 + ${a2}a - ${b1}) = 0$$`,
    '$$a \\ne 0$$',`$$${a1}a^2 + ${a2}a - ${b1} = 0$$`]],
   ['B','Value of a',[`$$${a1}a^2 + ${a2}a - ${b1} = 0$$`,`$$a = ${b4},\\quad a \\ne ${b5}$$`,'(since $a$ is positive)']],
   ['C','Solve',[`$$f(x) = ${a1}x^3 + ${a2}x^2 - ${a3}x + ${b6}$$`,`$$${a1}x^3 + ${a2}x^2 - ${a3}x + ${b6} = ${b6}$$`,`$$${a1}x^3 + ${a2}x^2 - ${a3}x = 0$$`,
    `$$x(${a1}x^2 + ${a2}x - ${a3}) = 0$$`,`$$x = 0 \\text{ or } ${a1}x^2 + ${a2}x - ${a3} = 0$$`,`$$x = \\frac{-${a2} \\pm \\sqrt{${c1}}}{${c2}}$$`,`$$x = 0,\\quad x = ${r1},\\quad x = ${r2}$$`]]]};
}}
