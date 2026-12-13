{id:'diff14',name:'Differentiation 14',sub:'Implicit differentiation and a normal',gen(){
  let a1=0,a2=0,x=0,y=0,a3,b1,c1=0,c2=0;
  while(!(a1!==a2&&x!==y&&gcd(c1,c2)===1&&c1>0&&c2>0)){a1=R(7)+2;a2=R(7)+2;x=-(R(4)+2);y=R(4)+2;a3=x**3+a1*x*y-a2*y*y;b1=a2*2;c1=3*x*x+a1*y;c2=b1*y-a1*x}
  const c4=y*c1,c5=ab(x)*c2,c6=c5-c4,D='\\frac{dy}{dx}';
  return{q:['A curve has equation',`$$x^3 + ${a1}xy - ${a2}y^2 = ${a3}$$`,{t:`a) Find $${D}$ in terms of $x$ and $y$.`,m:4},`The point $P(${x}, ${y})$ lies on the curve.`,
    {t:'b) Find the equation of the normal to the curve at $P$, giving your answer in the form $ax + by + c = 0$.',m:3}],
  p:[['A','dy/dx',['Differentiate each term:','$x^3 \\to 3x^2$',`$${a1}xy \\to$ product rule: $u = ${a1}x,\\ u' = ${a1},\\ v = y,\\ v' = ${D}$`,`$$${a1}x${D} + ${a1}y$$`,
    `$-${a2}y^2 \\to -${b1}y${D}$`,`$${a3} \\to 0$`,`$$3x^2 + ${a1}x${D} + ${a1}y - ${b1}y${D} = 0$$`,`$$3x^2 + ${a1}y = (${b1}y - ${a1}x)${D}$$`,`$$${D} = \\frac{3x^2 + ${a1}y}{${b1}y - ${a1}x}$$`]],
   ['B','Normal',[`Gradient when $x = ${x}$ and $y = ${y}$:`,`$$${D} = \\frac{${c1}}{${c2}}$$`,`Normal gradient $m = -\\dfrac{${c2}}{${c1}}$`,'$$y - y_1 = m(x - x_1)$$',
    `$$y - ${y} = -\\frac{${c2}}{${c1}}(x + ${ab(x)})$$`,`$$${c1}y - ${c4} = -${c2}x - ${c5}$$`,`$$${poly([[c2,'x'],[c1,'y'],[c6,'']])} = 0$$`]]]};
}}
