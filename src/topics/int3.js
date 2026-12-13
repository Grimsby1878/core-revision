{id:'int3',name:'Integration 3',sub:'Area between a line and a curve',gen(){
  let a1,a2,a3,b1,b2,b3,b4,c1,c2,c3,c4;
  do{a1=R(4)+2;a2=R(3)+5;a3=R(5)+4;b1=a1+a2;b2=a1*a2;b3=b2-a3;b4=b1-1;c1=rd(b4/2,1);
    const F=x=>-(x**3)/3+c1*x**2-b3*x;c4=rd(F(a2)-F(a1),2);c2=rd(F(a2),2);c3=rd(F(a1),2)}while(!(a1!==a2&&b3>1&&a3>a2));
  const y1=a3-a1,y2=a3-a2,y3=a2-a1,e1=rd(0.5*(y1+y2)*y3,2),e2=rd(c4-e1,2);
  const C=x=>-x*x+b4*x-b3,L=x=>a3-x,top=C(b4/2);
  const fig=graph({x:[-1,a2+2],y:[Math.min(-2,C(a2+2)),Math.max(top,a3)+2],fns:[C,L],shade:[L,C,a1,a2],pts:[[a1,y1,`(${a1}, ${y1})`,-6,-8,'end'],[a2,y2,`(${a2}, ${y2})`,6,14]],txt:[[(a1+a2)/2,(C((a1+a2)/2)+L((a1+a2)/2))/2,'R']]});
  const q=poly([[-1,'x^2'],[b4,'x'],[-b3,'']]);
  return{q:[`The graph shows the line with equation $x + y = ${a3}$.`,`It intersects the curve with equation $y = ${q}$.`,{html:fig},
    {t:'Find the area of the finite region $R$ which is bounded by the line and the curve.',m:8}],
  p:[['A','Intersections',[`$$y = ${a3} - x$$`,`$$${a3} - x = ${q}$$`,`$$x^2 - ${b1}x + ${b2} = 0$$`,`$$(x - ${a1})(x - ${a2}) = 0$$`,`$$x = ${a1},\\quad x = ${a2}$$`,`$$y = ${y1},\\quad y = ${y2}$$`]],
   ['B','Area',[`$$I = \\int_{${a1}}^{${a2}} \\left(${q}\\right)dx = \\left[${poly([[[-1,3],'x^3'],[c1,'x^2'],[-b3,'x']])}\\right]_{${a1}}^{${a2}}$$`,
    `$$I = ${neg(c2)} - ${neg(c3)} = ${c4}$$`,'Subtract the trapezium under the line:',`$$\\text{Trapezium} = \\tfrac{1}{2}(${y1} + ${y2})\\times ${y3} = ${e1}$$`,
    `$$\\text{Area of } R = ${c4} - ${e1} = ${e2}$$`]]]};
}}
