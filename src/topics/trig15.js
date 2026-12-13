{id:'trig15',name:'Trigonometry 15',sub:'Double angle: a cos 2θ = b sin θ',gen(){
  let a1,a2,a3,b3=0,b4=1;while(!(ab(b3)>1&&ab(b4)<1)){a1=R(3)+2;a2=R(5)+4;a3=a1*2;const b2=Math.sqrt(a2*a2+4*a3*a1);b3=(a2+b2)/(2*a3);b4=(a2-b2)/(2*a3)}
  const b5=rd(b3,2),b6=rd(ab(b4),2),d1=Math.asin(ab(b4))*180/Math.PI,t='\\theta';
  return{q:['Solve, for $0 < \\theta \\le 360^\\circ$,',{t:`$$${a1}\\cos 2${t} = ${a2}\\sin${t}$$`,m:6}],
  p:[['A','Solutions',[`$$\\cos 2${t} = 1 - 2\\sin^2${t}$$`,`$$${a1}(1 - 2\\sin^2${t}) = ${a2}\\sin${t}$$`,`$$${a1} - ${a3}\\sin^2${t} = ${a2}\\sin${t}$$`,`$$${a3}\\sin^2${t} + ${a2}\\sin${t} - ${a1} = 0$$`,
    `$$\\sin${t} = \\frac{-${a2} \\pm \\sqrt{${a2}^2 - 4 \\times ${a3} \\times (-${a1})}}{2 \\times ${a3}}$$`,`$$\\sin${t} \\ne -${b5}\\text{ (less than }-1\\text{)},\\quad \\sin${t} = ${b6}$$`,`$$${t} = ${rd(d1,1)}^\\circ,\\ ${rd(180-d1,1)}^\\circ$$`]]]};
}}
