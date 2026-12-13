{id:'int19',name:'Integration 19',sub:'Tangent and area under a root curve',gen(){
  const a1=2,a2=R(5)+2,a0=1,a3=4,b4=16-12+3*a2,b7=13,b8=6,b10=2*b4,b11=-52,b12=b11+b10,b14=rd(ab(b12/b7),2),b16=rd((a3-b14)/2*(b4/3),2);
  const c4=rd(64/9-32/3+4*a2,2),c5=rd(c4-b16,2);
  const C=x=>x*x/3-2*Math.sqrt(x)+a2,L=x=>(13*x+b12)/6,yP=b4/3;
  const fig=graph({x:[-0.8,5.5],y:[-1.2,Math.max(a2,C(5.5))+1],fns:[x=>x<0?NaN:C(x),L],shade:[x=>x<b14?0:L(x),x=>x<0?a2:C(x),0,a3],pts:[[a3,yP,'P',6,10]],txt:[[1.4,C(1.4)*0.45,'R']]});
  return{q:['The figure shows a sketch of the curve $C$ with equation',`$$y = \\tfrac{1}{3}x^2 - ${a1}\\sqrt{x} + ${a2},\\quad x \\ge 0$$`,{html:fig},
    `The point $P$ lies on $C$ and has $x$-coordinate ${a3}. The line $l$ is the tangent to $C$ at $P$.`,
    {t:`a) Show that $l$ has equation $${b8}y = ${b7}x - ${ab(b12)}$`,m:5},'The region $R$, shown shaded, is bounded by the $y$-axis, the curve $C$, the line $l$ and the $x$-axis.',{t:'b) Find the area of $R$.',m:5}],
  p:[['A','Equation of l',[`The $y$-coordinate at $P$: $y = \\tfrac{1}{3}(${a3})^2 - ${a1}\\sqrt{${a3}} + ${a2} = \\frac{${b4}}{3}$`,'Find $\\dfrac{dy}{dx}$ for the gradient at $P$:',
    '$$\\frac{dy}{dx} = \\tfrac{2}{3}x - \\frac{1}{\\sqrt{x}}$$',`When $x = ${a3}$, $\\dfrac{dy}{dx} = \\frac{${b7}}{${b8}}$`,'$$y - y_1 = m(x - x_1)$$',
    `$$y - \\frac{${b4}}{3} = \\frac{${b7}}{${b8}}(x - ${a3})$$`,`$$${b8}y - ${b10} = ${b7}x - 52$$`,`$$${b8}y = ${b7}x - ${ab(b12)}$$`]],
   ['B','Area of R',[`Area of $R$ = area under the curve from $x = 0$ to $x = ${a3}$, minus the triangle under $l$.`,'Find where $l$ meets the $x$-axis ($y = 0$):',`$$0 = ${b7}x - ${ab(b12)}$$`,`$$x = ${b14}$$`,
    `$$\\text{Triangle} = \\tfrac{1}{2}(${a3} - ${b14})\\times \\frac{${b4}}{3} = ${b16}$$`,`$$\\int_0^{${a3}} \\left(\\tfrac{1}{3}x^2 - 2x^{\\frac{1}{2}} + ${a2}\\right)dx = \\left[\\tfrac{1}{9}x^3 - \\tfrac{4}{3}x^{\\frac{3}{2}} + ${a2}x\\right]_0^{${a3}}$$`,
    `$$= \\tfrac{1}{9}(${a3})^3 - \\tfrac{4}{3}(${a3})^{\\frac{3}{2}} + ${a2}\\times ${a3} - 0 = ${c4}$$`,`$$\\text{Area of } R = ${c4} - ${b16} = ${c5}$$`]]]};
}}
