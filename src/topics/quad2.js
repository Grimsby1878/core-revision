{id:'quad2',name:'Quadratics 2',sub:'Completing the square, roots and sketch',gen(){
  let a1=R(7)+2,a2=R(10)+2;const a3=1;if(R(2)===0)a1=-a1;if(R(2)===0)a2=-a2;
  const b1=rd(a1/2,1),b2=rd(b1**2,4),b3=rd(a2-b2,4),c1=-b1,b4=a1**2-4*a3*a2;
  const fx=poly([[1,'x^2'],[a1,'x'],[a2,'']]),sq=`(${poly([[1,'x'],[b1,'']])})^2`;
  let roots=[],nr,D,E=['1 mark for a U-shaped curve'];
  const formula=`$$x = \\frac{${-a1} \\pm \\sqrt{(${a1})^2 - 4\\times ${a3}\\times ${neg(a2)}}}{2\\times ${a3}}$$`;
  if(b4>0){const d1=Math.sqrt(b4),d2=rd((-a1+d1)/2,2),d3=rd((-a1-d1)/2,2);roots=[d2,d3];nr='Discriminant $> 0$, so two roots.';
    D=['Using the quadratic formula',formula,`$$x = ${d2},\\quad x = ${d3}$$`];
    E.push(`1 mark for crossing the $x$-axis at $(${d2},\\,0)$ and $(${d3},\\,0)$`);
  }else if(b4===0){const d2=rd(-a1/2,2);roots=[d2];nr='Discriminant $= 0$, so one (repeated) root.';
    D=['Using the quadratic formula',formula,`$$x = ${d2}$$`];E.push(`1 mark for touching the $x$-axis at $(${d2},\\,0)$`);
  }else{nr='Discriminant $< 0$, so no real roots.';D=['There are no real solutions, as there are no roots.'];E.push('1 mark for not crossing the $x$-axis');}
  E.push(`1 mark for crossing the $y$-axis at $(0,\\,${a2})$`);
  if(b4!==0)E.push(`1 mark for the minimum point in the ${b3<0?'bottom':'top'} ${c1<0?'left':'right'} quadrant at $(${c1},\\,${b3})$`);
  return{q:[`$$f(x) = ${fx}$$`,
    {t:'a) Express $f(x)$ in the form $(x + a)^2 + b$.',m:2},
    {t:'b) Hence or otherwise determine the number of roots of $f(x)$.',m:2},
    {t:'c) What is the minimum point of $f(x)$?',m:1},
    {t:`d) Solve the equation $${fx} = 0$.`,m:2},
    {t:'e) Sketch the graph of $y = f(x)$, showing clearly where the graph meets the axes.',m:4},
    {t:'f) Describe the transformation that maps the graph of $y = f(x)$ onto the graph of $y = x^2$.',m:2}],
  p:[['A','Completed square',[`$$f(x) = ${sq} - ${b2} ${a2<0?'-':'+'} ${ab(a2)}$$`,`$$f(x) = ${poly([[1,sq],[b3,'']]).replace(/^1/,'')}$$`]],
   ['B','Number of roots',[`$$a = ${a3},\\ b = ${a1},\\ c = ${a2}$$`,`$$b^2 - 4ac = (${a1})^2 - 4\\times ${a3}\\times ${neg(a2)} = ${b4}$$`,nr]],
   ['C','Minimum point',[`Minimum point $= (${c1},\\,${b3})$`]],
   ['D','Solve f(x) = 0',D],
   ['E','Sketch',[{html:quadSvg(a1,a2,c1,b3,roots)},...E]],
   ['F','Transformation',[`$$\\text{Translation by } \\begin{pmatrix} ${b1} \\\\ ${rd(-b3,4)} \\end{pmatrix}$$`]]]};
}}
