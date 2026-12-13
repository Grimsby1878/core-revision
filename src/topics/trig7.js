{id:'trig7',name:'Trigonometry 7',sub:'Small angle approximation of a quotient',gen(){
  let a1,a2=0,a3=0;while(a2===a3){a1=(R(8)+2)*2;a2=R(12)+4;a3=R(12)+4}
  const b1=a1*a1/2,b2=a2*a3,t='\\theta';
  return{q:[`Given that $${t}$ is small and is measured in radians, use the small angle approximations to find an approximate value of`,{t:`$$\\frac{1 - \\cos ${a1}${t}}{${a2}${t}\\sin ${a3}${t}}$$`,m:3}],
  p:[['A','Approximation',[`Using $\\cos ${t} \\approx 1 - \\dfrac{${t}^2}{2}$ and $\\sin ${t} \\approx ${t}$:`,`$$\\frac{1 - 1 + \\frac{(${a1}${t})^2}{2}}{${a2}${t} \\times ${a3}${t}}$$`,`$$= \\frac{${b1}${t}^2}{${b2}${t}^2}$$`,`$$= ${fr(b1,b2)}$$`]]]};
}}
