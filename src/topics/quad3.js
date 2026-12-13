{id:'quad3',name:'Quadratics 3',sub:'Completing the square with a > 1',gen(){
  const a3=R(2)+2;let a1=(R(3)+2)*a3,a2=R(10)+2;if(R(2)===0)a1=-a1;if(R(2)===0)a2=-a2;
  const b1=rd(a1/2/a3,1),b2=rd(b1**2,4),b3=rd(a2-a3*b2,4),c1=-b1,b4=a1**2-4*a3*a2;
  const fx=poly([[a3,'x^2'],[a1,'x'],[a2,'']]),sq=`(${poly([[1,'x'],[b1,'']])})^2`;
  let roots=[],nr,D,E=['1 mark for a U-shaped curve'];
  const formula=`$$x = \\frac{${-a1} \\pm \\sqrt{(${a1})^2 - 4\\times ${a3}\\times ${neg(a2)}}}{2\\times ${a3}}$$`;
  if(b4>0){const d1=Math.sqrt(b4),d2=rd((-a1+d1)/(2*a3),2),d3=rd((-a1-d1)/(2*a3),2);roots=[d2,d3];nr='Discriminant $> 0$, so two roots.';
    D=['Using the quadratic formula',formula,`$$x = ${d2},\\quad x = ${d3}$$`];E.push(`1 mark for crossing the $x$-axis at $(${d2},\\,0)$ and $(${d3},\\,0)$`);
  }else if(b4===0){const d2=rd(-a1/(2*a3),2);roots=[d2];nr='Discriminant $= 0$, so one (repeated) root.';
    D=['Using the quadratic formula',formula,`$$x = ${d2}$$`];E.push(`1 mark for touching the $x$-axis at $(${d2},\\,0)$`);
  }else{nr='Discriminant $< 0$, so no real roots.';D=['There are no real solutions, as there are no roots.'];E.push('1 mark for not crossing the $x$-axis');}
  E.push(`1 mark for crossing the $y$-axis at $(0,\\,${a2})$`);
  if(b4!==0)E.push(`1 mark for the minimum point in the ${b3<0?'bottom':'top'} ${c1<0?'left':'right'} quadrant at $(${c1},\\,${b3})$`);
  return{q:[`$$f(x) = ${fx}$$`,
    {t:'a) Express $f(x)$ in the form $a(x + b)^2 + c$.',m:3},
    {t:'b) Hence or otherwise determine the number of roots of $f(x)$.',m:2},
    {t:'c) What is the minimum point of $f(x)$?',m:1},
    {t:`d) Solve the equation $${fx} = 0$.`,m:2},
    {t:'e) Sketch the graph of $y = f(x)$, showing clearly where the graph meets the axes.',m:4},
    {t:'f) Describe the transformations that map the graph of $y = f(x)$ onto the graph of $y = x^2$.',m:2}],
  p:[['A','Completed square',[`$$f(x) = ${a3}\\left[${poly([[1,'x^2'],[a1/a3,'x']])}\\right] ${a2<0?'-':'+'} ${ab(a2)}$$`,
    `$$f(x) = ${a3}\\left[${sq} - ${b2}\\right] ${a2<0?'-':'+'} ${ab(a2)}$$`,`$$f(x) = ${a3}${sq} ${b3<0?'-':'+'} ${ab(b3)}$$`]],
   ['B','Number of roots',[`$$a = ${a3},\\ b = ${a1},\\ c = ${a2}$$`,`$$b^2 - 4ac = (${a1})^2 - 4\\times ${a3}\\times ${neg(a2)} = ${b4}$$`,nr]],
   ['C','Minimum point',[`Minimum point $= (${c1},\\,${b3})$`]],
   ['D','Solve f(x) = 0',D],
   ['E','Sketch',[{html:quadSvg(a1,a2,c1,b3,roots,a3)},...E]],
   ['F','Transformations',[`$$\\text{Translation by } \\begin{pmatrix} ${b1} \\\\ ${rd(-b3,4)} \\end{pmatrix}$$`,
    `then a stretch parallel to the $y$-axis, scale factor $\\tfrac{1}{${a3}}$.`,
    `(Going the other way, $y = x^2$ maps onto $y = f(x)$ by a stretch, scale factor ${a3}, parallel to the $y$-axis, then the opposite translation.)`]]]};
}}
