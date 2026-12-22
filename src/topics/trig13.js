{id:'trig13',name:'Trigonometry 13',sub:'Compound angle: cos(θ − a) = sin θ',gen(){
  const a1=R(30)+30,b4=rd(Math.sin(a1*Math.PI/180),4),b5=rd(Math.cos(a1*Math.PI/180),4),b6=rd(1-Math.sin(a1*Math.PI/180),4),b7=rd(Math.cos(a1*Math.PI/180)/(1-Math.sin(a1*Math.PI/180)),4),b9=rd((90+a1)/2,1),t='\\theta';
  return{q:['Solve, for $0 \\le \\theta \\le 360^\\circ$,',{t:`$$\\cos(${t} - ${a1}^\\circ) = \\sin${t}$$`,m:4}],
  p:[['A','Solutions',[`$$\\cos${t}\\cos ${a1}^\\circ + \\sin${t}\\sin ${a1}^\\circ = \\sin${t}$$`,`$$${b5}\\cos${t} + ${b4}\\sin${t} = \\sin${t}$$`,`$$${b5}\\cos${t} = ${b6}\\sin${t}$$`,
    `$$${b5} = ${b6}\\tan${t}$$`,`$$\\tan${t} = ${b7}$$`,`$$${t} = \\tan^{-1}(${b7})$$`,`$$${t} = ${b9}^\\circ,\\quad ${t} = ${rd(b9+180,1)}^\\circ$$`]]]};
}}
