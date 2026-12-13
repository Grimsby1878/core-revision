{id:'eq5',name:'Equations 5',sub:'Perpendicular lines and a triangle',gen(){
  let a1,a2,a3,b1,b2,b3;
  do{a1=R(3)+2;a2=R(4)+5;a3=R(5)+6;if(a3===a2)a3++;b1=a3*5;b2=a2*5;b3=a3*a1+b2}while(Number.isInteger(b3/a1));
  const b4=rd(b1/a1,2),b5=rd(a1/5+5/a1,2),b6=rd(b1/a1-a2,2),b7=rd(b6/b5,2),b8=rd((a1/5)*b7+a2,2),b9=rd(0.5*(b3/a1)*b8,2);
  const xA=-b2/a1,L1=x=>a1/5*x+a2,L2=x=>(b1-5*x)/a1,xC=(b1/a1-a2)/(a1/5+5/a1),yC=L1(xC);
  const fig=graph({x:[xA-2,a3+3],y:[-2,yC*1.35],fns:[L1,L2],shade:[()=>0,x=>Math.min(L1(x),L2(x)),xA,a3],
    pts:[[xA,0,'A',-4,16,'end'],[a3,0,'B',4,16],[xC,yC,'C',0,-10,'middle']],txt:[[xA+1.2,L1(xA+1.2)+2.2,'L₁','end'],[a3+1.6,L2(a3+1.6)+1.5,'L₂','start']]});
  return{q:[`The line $L_1$ has equation $y = \\frac{${a1}}{5}x + ${a2}$.`,`The line $L_2$ is perpendicular to $L_1$ and passes through the point $B(${a3},\\,0)$, as shown in the sketch.`,{html:fig},
    {t:`a) Show that an equation for the line $L_2$ is $5x + ${a1}y = ${b1}$.`,m:3},
    'Given that lines $L_1$ and $L_2$ intersect at the point $C$, and line $L_1$ crosses the $x$-axis at $A$,',{t:'b) find the area of triangle $ABC$.',m:5}],
  p:[['A','Equation of L₂',[`$$\\text{Gradient of } L_2 = -\\frac{5}{${a1}}$$`,`$B = (${a3},\\,0)$`,'$$y - y_1 = m(x - x_1)$$',`$$y - 0 = -\\frac{5}{${a1}}(x - ${a3})$$`,
    `$$${a1}y = -5x + ${b1}$$`,`$$5x + ${a1}y = ${b1}$$`]],
   ['B','Area of ABC',['To find $A$:',`$$\\frac{${a1}}{5}x + ${a2} = 0$$`,`$$x = -\\frac{${b2}}{${a1}}$$`,`$$\\text{Length of base} = \\frac{${b2}}{${a1}} + ${a3} = \\frac{${b3}}{${a1}}$$`,
    'To find $C$:',`$5x + ${a1}y = ${b1}$ is the same as $y = -\\frac{5}{${a1}}x + ${b4}$`,`$$\\frac{${a1}}{5}x + ${a2} = -\\frac{5}{${a1}}x + ${b4}$$`,
    `$$${b5}x = ${b6} \\text{ therefore } x = ${b7}$$`,`When $x = ${b7}$, $y = \\frac{${a1}}{5}(${b7}) + ${a2} = ${b8}$`,'The $y$-coordinate of $C$ is the height of the triangle.',
    `$$\\text{Area of } ABC = \\tfrac{1}{2}\\times \\frac{${b3}}{${a1}}\\times ${b8} = ${b9}$$`]]]};
}}
