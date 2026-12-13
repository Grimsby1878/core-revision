{id:'int17',name:'Integration 17',sub:'Tangent to a cubic and the area enclosed',gen(){
  let a1,a2,a3,a4;do{a1=R(3)+1;a2=R(6)+2;a3=R(2)+2;a4=R(8)+2}while(!(a1!==a2&&a1!==a3&&a1!==a4&&a2!==a3&&a2!==a4&&a3!==a4));
  const b1=a2-a1*2,b2=a1**2-a2*a1*2,b3=a1**2*a2,b4=b2-a3,b5=b3+a4,b6=2*b1;
  const F=x=>x**4/4+b1/3*x**3+b2/2*x**2+b3*x,c1=rd(F(a1),4),c2=rd(F(-a2),4),c3=rd(F(a1)-F(-a2),2);
  const cv=poly([[1,'x^3'],[b1,'x^2'],[b4,'x'],[b5,'']]),df=poly([[1,'x^3'],[b1,'x^2'],[b2,'x'],[b3,'']]);
  const C=x=>x**3+b1*x*x+b4*x+b5,L=x=>-a3*x+a4,ys=[C(-a2),C(a1),C(0)];
  const fig=graph({x:[-a2-1.5,a1+1.8],y:[Math.min(...ys,C(-a2-1.5))-3,Math.max(...ys,C((b1>0?-1:1)*1))+Math.max(...ys.map(Math.abs))*0.6+5],fns:[C,L],shade:[L,C,-a2,a1],
    pts:[[a1,L(a1),'A',4,-8],[-a2,L(-a2),'B',-6,-6,'end']]});
  return{q:['The figure shows a sketch of the curve $C$ with equation',`$$y = ${cv}$$`,{html:fig},`The line $l$ is a tangent to $C$ at the point $A$, and $l$ has equation $y = -${a3}x + ${a4}$.`,
    {t:`a) Show, using calculus, that the $x$-coordinate of $A$ is ${a1}.`,m:3},'The line $l$ cuts $C$ again at the point $B$.',{t:`b) Verify that the $x$-coordinate of $B$ is $-${a2}$.`,m:2},
    'The finite region $R$, shown shaded, is bounded by $C$ and $l$.',{t:'c) Use algebraic integration to find the area of $R$.',m:5}],
  p:[['A','x-coordinate of A',['Subtract the line from the curve:',`$$${cv} - (-${a3}x + ${a4}) = ${df}$$`,
    'At the point of contact this has a repeated root, so its derivative is zero there:',`$$${poly([[3,'x^2'],[b6,'x'],[b2,'']])} = 0$$`,
    `$$(x - ${a1})(3x + ${ab(b2/a1)}) = 0$$`,`$x = ${a1}$ at the point $A$.`]],
   ['B','x-coordinate of B',[`Substitute $x = -${a2}$ into $${df}$:`,`$$(-${a2})^3 ${b1<0?'-':'+'} ${ab(b1)}(-${a2})^2 ${b2<0?'-':'+'} ${ab(b2)}(-${a2}) + ${b3} = 0$$`,`Hence the $x$-coordinate of $B$ is $-${a2}$.`]],
   ['C','Area of R',[`Use the difference between the curve and the line, between $-${a2}$ and ${a1}:`,
    `$$\\int_{-${a2}}^{${a1}} \\left(${df}\\right)dx = \\left[${poly([[[1,4],'x^4'],[[b1,3],'x^3'],[[b2,2],'x^2'],[b3,'x']])}\\right]_{-${a2}}^{${a1}}$$`,
    `$$= ${neg(c1)} - ${neg(c2)}$$`,`$$\\text{Area} = ${c3}$$`]]]};
}}
