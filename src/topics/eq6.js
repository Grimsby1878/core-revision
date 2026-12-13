{id:'eq6',name:'Equations 6',sub:'Cubic sketch and a horizontal line',gen(){
  const a1=R(6)+4,a2=a1**2,xs=a1/Math.sqrt(3),b5=rd(a2*xs-xs**3,1);
  const rt=a1%3===0?`\\sqrt{${a2/3}}`:`\\frac{${a1}}{\\sqrt{3}}`;
  const C=x=>a2*x-x**3,ym=a2*xs-xs**3;
  const fig=graph({x:[-a1*1.35,a1*1.35],y:[-ym*1.4,ym*1.4],fns:[C],pts:[[-a1,0,`(−${a1}, 0)`,0,-10,'middle'],[0,0,'O',-6,16,'end'],[a1,0,`(${a1}, 0)`,0,18,'middle']]});
  return{q:[{t:`a) Factorise completely $${a2}x - x^3$.`,m:2},`The curve $C$ has equation $y = ${a2}x - x^3$.`,
    {t:'b) Sketch $C$, showing the coordinates of the points at which the curve cuts the $x$-axis.',m:2},
    'The line $l$ has equation $y = k$, where $k$ is a constant.','Given that $C$ and $l$ intersect at 3 distinct points,',{t:'c) find the range of values for $k$.',m:3}],
  p:[['A','Factorise',[`$$${a2}x - x^3 = x(${a2} - x^2)$$`,`$$= x(${a1} + x)(${a1} - x)$$`]],
   ['B','Sketch',[{html:fig},`Negative cubic through $(-${a1},\\,0)$, $(0,\\,0)$ and $(${a1},\\,0)$.`]],
   ['C','Range of k','Need the $y$-coordinates of the maximum and minimum points.|Differentiate to find them.'.split('|').concat([
    `$$\\frac{dy}{dx} = ${a2} - 3x^2$$`,`$$\\frac{dy}{dx} = 0 \\text{ therefore } ${a2} - 3x^2 = 0$$`,`$$x = \\pm ${rt}$$`,
    `When $x = ${rt}$, $y = ${b5}$`,`When $x = -${rt}$, $y = -${b5}$`,`$$-${b5} < k < ${b5}$$`])]]};
}}
