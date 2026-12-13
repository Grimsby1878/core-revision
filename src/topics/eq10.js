{id:'eq10',name:'Equations 10',sub:'Line and quadratic: sketch and intersect',gen(){
  let a1,a2;do{a1=R(5)+2;a2=R(7)+2}while(!(a1<a2));
  const a3=a1+a2,a4=a1*a2,a5=a3-1,a6=a4-a5,p=x=>x+a4,q=x=>(x+a1)*(x+a2);
  const xm=-a3/2,fig=graph({x:[-a4-1.5,2.5],y:[q(xm)-3,a4*1.4],fns:[p,q],
    pts:[[-a4,0,`−${a4}`,0,16,'middle'],[-a2,0,`−${a2}`,-2,-8,'end'],[-a1,0,`−${a1}`,2,-8,'start'],[0,a4,`${a4}`,8,4]]});
  return{q:[`$$p(x) = x + ${a4} \\quad\\text{and}\\quad q(x) = x^2 + ${a3}x + ${a4}$$`,{t:'a) Solve the equation $q(x) = 0$.',m:2},
    {t:'b) Sketch the graphs of $y = p(x)$ and $y = q(x)$ on the same set of axes. Label all points where the graphs meet the coordinate axes.',m:4},
    {t:'c) Use an algebraic method to find the coordinates of any points of intersection of the graphs $y = p(x)$ and $y = q(x)$.',m:4},
    {t:'d) Write down the set of values of $x$ for which $p(x) < q(x)$.',m:2}],
  p:[['A','Solve q(x) = 0',[`$$x^2 + ${a3}x + ${a4} = 0$$`,`$$(x + ${a1})(x + ${a2}) = 0$$`,`$$x = -${a1} \\text{ or } x = -${a2}$$`]],
   ['B','Sketch',[{html:fig},`Line through $(-${a4},\\,0)$ and $(0,\\,${a4})$. U-shaped curve through $(-${a2},\\,0)$, $(-${a1},\\,0)$ and $(0,\\,${a4})$.`]],
   ['C','Intersections',[`$$x^2 + ${a3}x + ${a4} = x + ${a4}$$`,`$$x^2 + ${a5}x = 0$$`,`$$x(x + ${a5}) = 0$$`,`$$x = 0,\\quad x = -${a5}$$`,
    `When $x = 0$, $y = ${a4}$`,`When $x = -${a5}$, $y = ${a6}$`,`Points of intersection: $(0,\\,${a4})$ and $(-${a5},\\,${a6})$`]],
   ['D','p(x) < q(x)',[`$$x < -${a5} \\quad\\text{or}\\quad x > 0$$`]]]};
}}
