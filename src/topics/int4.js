{id:'int4',name:'Integration 4',sub:'Area to a maximum point of a cubic',gen(){
  const a1=R(7)+1,a2=R(7)+3,b1=a2-2*a1,b2=a1**2-2*a1*a2,b3=a1**2*a2,b4=2*b1;
  const c1=b4**2-12*b2,c5=(-b4+Math.sqrt(c1))/6,c6=(-b4-Math.sqrt(c1))/6,c3=rd(c5,2),c4=rd(c6,2);
  const F=x=>x**4/4+b1/3*x**3+b2/2*x**2+b3*x,f3=rd(F(c5),4),f4=rd(F(c6),4),f6=rd(F(c5)-F(c6),1);
  const y=x=>(x-a1)**2*(x+a2),ym=y(c6);
  const fig=graph({x:[-a2-1.5,a1+2],y:[-ym*0.3,ym*1.3],fns:[y],shade:[()=>0,y,c6,a1],pts:[[-a2,0,'A',-4,16,'end'],[c6,0,'B',0,16,'middle'],[a1,0,'C',4,16]],txt:[[(c6+a1)/2,y((c6+a1)/2)/3,'R']]});
  const cub=poly([[1,'x^3'],[b1,'x^2'],[b2,'x'],[b3,'']]);
  return{q:[`The figure shows a sketch of the curve $C$ with equation $y = (x - ${a1})^2(x + ${a2})$.`,{html:fig},
    'The region $R$, shown shaded, is bounded by $C$, the vertical line through the maximum turning point of $C$, and the $x$-axis.',{t:'Find the area of $R$.',m:9}],
  p:[['A','Find A, B and C',['First find the roots $A$ and $C$:',`$$A = -${a2},\\quad C = ${a1}$$`,'Differentiate to find $B$, the $x$-coordinate of the maximum point.',
    `$$y = ${cub}$$`,`$$\\frac{dy}{dx} = ${poly([[3,'x^2'],[b4,'x'],[b2,'']])}$$`,`$$${poly([[3,'x^2'],[b4,'x'],[b2,'']])} = 0$$`,`$$x = ${c3},\\quad x = ${c4}$$`,
    `We already know that $C = ${c3}$, so $B = ${c4}$.`]],
   ['B','Area of R',[`$$\\int_{${c4}}^{${c3}} \\left(${cub}\\right)dx = \\left[${poly([[[1,4],'x^4'],[[b1,3],'x^3'],[[b2,2],'x^2'],[b3,'x']])}\\right]_{${c4}}^{${c3}}$$`,
    `$$= (${f3}) - (${f4})$$`,`$$\\text{Area of } R = ${f6}$$`]]]};
}}
