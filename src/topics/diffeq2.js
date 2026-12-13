{id:'diffeq2',name:'Differential Equations 2',sub:'Particular solution by separating variables',gen(){
  const a1=R(5)+2,a2=a1*a1,b2=a1-1;let b1=R(4)+2;if(b1===b2)b1++;
  return{q:[`Find the particular solution to the differential equation, with boundary condition $y = ${b1}$ at $x = ${b2}$, giving your answer in the form $y = f(x)$.`,{t:`$$(${a2} - x^2)\\frac{dy}{dx} = y(x + ${a1})$$`,m:8}],
  p:[['A','Particular solution',[`$$\\frac{1}{y}\\,dy = \\frac{x + ${a1}}{${a2} - x^2}\\,dx$$`,`$$\\frac{1}{y}\\,dy = \\frac{x + ${a1}}{(x + ${a1})(${a1} - x)}\\,dx$$`,`$$\\int \\frac{1}{y}\\,dy = \\int \\frac{1}{${a1} - x}\\,dx$$`,
    `$$\\ln y = -\\ln(${a1} - x) + c$$`,`$$\\ln ${b1} = -\\ln(${a1} - ${b2}) + c = -\\ln 1 + c$$`,`$$c = \\ln ${b1}$$`,`$$\\ln y = -\\ln(${a1} - x) + \\ln ${b1} = \\ln\\frac{${b1}}{${a1} - x}$$`,`$$y = \\frac{${b1}}{${a1} - x}$$`]]]};
}}
