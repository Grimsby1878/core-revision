{id:'diff6',name:'Differentiation 6',sub:'Tangent to y = a^x + a^(−x)',gen(){
  const a1=R(5)+2,a2=R(2)+2,b1=a1**a2,b2=b1*b1-1,b0=b1*b1+1;
  return{q:['Find the equation of the tangent to the curve',`$$y = ${a1}^x + ${a1}^{-x}$$`,{t:`at the point where $x = ${a2}$.`,m:5}],
  p:[['A','Tangent',['If $y = a^{kx}$, then $\\dfrac{dy}{dx} = a^{kx}k\\ln a$',`$$\\frac{dy}{dx} = ${a1}^x\\ln ${a1} - ${a1}^{-x}\\ln ${a1}$$`,`When $x = ${a2}$:`,
    `$$y = ${a1}^{${a2}} + ${a1}^{-${a2}} = ${b1} + \\frac{1}{${b1}} = \\frac{${b0}}{${b1}}$$`,`$$\\frac{dy}{dx} = ${a1}^{${a2}}\\ln ${a1} - ${a1}^{-${a2}}\\ln ${a1} = ${b1}\\ln ${a1} - \\frac{1}{${b1}}\\ln ${a1} = \\frac{${b2}}{${b1}}\\ln ${a1}$$`,
    '$$y - y_1 = m(x - x_1)$$',`$$y - \\frac{${b0}}{${b1}} = \\frac{${b2}}{${b1}}\\ln ${a1}\\,(x - ${a2})$$`]]]};
}}
