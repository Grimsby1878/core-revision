{id:'trig8',name:'Trigonometry 8',sub:'Small angles: show that, then a limit',gen(){
  const a1=R(10)+3,a2=a1-1,a3=a1*a1,t='\\theta',E=`\\frac{1 + \\sin ${t} + \\tan ${a2}${t}}{2\\cos ${a1}${t} - 1}`;
  return{q:[`a) When $${t}$ is small and measured in radians, show that`,{t:`$$${E} \\approx \\frac{1}{1 - ${a1}${t}}$$`,m:4},'b) Hence write down the value of',`$$${E}$$`,{t:`when $${t}$ is small.`,m:1}],
  p:[['A','Show that',[`$$\\frac{1 + ${t} + ${a2}${t}}{2\\left(1 - \\frac{(${a1}${t})^2}{2}\\right) - 1}$$`,`$$= \\frac{1 + ${a1}${t}}{2 - ${a3}${t}^2 - 1} = \\frac{1 + ${a1}${t}}{1 - ${a3}${t}^2}$$`,
    `$$= \\frac{1 + ${a1}${t}}{(1 + ${a1}${t})(1 - ${a1}${t})} = \\frac{1}{1 - ${a1}${t}}$$`]],
   ['B','Value',[`When $${t}$ is small, $${a1}${t}$ is small, so $1 - ${a1}${t} \\approx 1$`,'Hence the answer is 1']]]};
}}
