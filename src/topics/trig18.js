{id:'trig18',name:'Trigonometry 18',sub:'Quadratic in tan, then a transformed equation',gen(){
  let a1=0,a2=0,a3=0;while(!(a1!==a2&&a1>a3+3)){a1=R(5)+7;a2=R(4)+2;a3=R(3)+2}
  const a4=R(3)+3,a5=a1-a3,b2=Math.sqrt(a2*a2+4*a5*a3),b3=rd((a2+b2)/(2*a5),2),b4=rd((a2-b2)/(2*a5),2);
  const e6=Math.atan((a2+b2)/(2*a5))*180/Math.PI,e9=Math.atan((a2-b2)/(2*a5))*180/Math.PI,b6=rd(e6,1),b7=rd(e6+180,1),b9=rd(e9,1),b10=rd(e9+180,1),b11=rd(e9+360,1),b12=rd(e6/a4,1);
  const th='\\theta',fq=(n,d)=>`\\frac{${n}}{${d}}`;
  return{q:['a) Show that the equation',`$$\\sin${th}(${a1}\\sin${th} - ${a2}\\cos${th}) = ${a3}$$`,'can be written as',{t:`$$${a5}\\tan^2${th} - ${a2}\\tan${th} - ${a3} = 0$$`,m:4},
    'b) Hence solve, for $0 < x < 360^\\circ$,',`$$\\sin x(${a1}\\sin x - ${a2}\\cos x) = ${a3}$$`,{t:'giving your answers to one decimal place.',m:4},
    'c) Hence find the smallest solution of the equation',`$$\\sin ${a4}\\alpha(${a1}\\sin ${a4}\\alpha - ${a2}\\cos ${a4}\\alpha) = ${a3}$$`,{t:'in the range $720^\\circ < \\alpha < 1080^\\circ$, giving your answer to one decimal place.',m:1}],
  p:[['A','Show that',[`$$\\sin${th}(${a1}\\sin${th} - ${a2}\\cos${th}) = ${a3}$$`,`$$${a1}\\sin^2${th} - ${a2}\\sin${th}\\cos${th} - ${a3} = 0\\quad(\\div\\cos^2${th})$$`,
    `$$${a1}\\tan^2${th} - ${a2}\\tan${th} - ${fq(a3,'\\cos^2'+th)} = 0$$`,`$$${a5}\\tan^2${th} + ${fq(a3+'\\sin^2'+th,'\\cos^2'+th)} - ${a2}\\tan${th} - ${fq(a3,'\\cos^2'+th)} = 0$$`,
    `$$${a5}\\tan^2${th} - ${a2}\\tan${th} - ${fq(a3+' - '+a3+'\\sin^2'+th,'\\cos^2'+th)} = 0$$`,`$$${a5}\\tan^2${th} - ${a2}\\tan${th} - ${fq(a3+'(1 - \\sin^2'+th+')','\\cos^2'+th)} = 0$$`,
    `$$${a5}\\tan^2${th} - ${a2}\\tan${th} - ${fq(a3+'\\cos^2'+th,'\\cos^2'+th)} = 0$$`,`$$${a5}\\tan^2${th} - ${a2}\\tan${th} - ${a3} = 0$$`]],
   ['B','Solve',[`$$${a5}\\tan^2x - ${a2}\\tan x - ${a3} = 0$$`,'Let $u = \\tan x$',`$$${a5}u^2 - ${a2}u - ${a3} = 0$$`,`$$u = ${b3},\\quad u = ${b4}$$`,
    `When $\\tan x = ${b3}$: $x = ${b6}^\\circ,\\ x = ${b7}^\\circ$`,`When $\\tan x = ${b4}$: $x \\ne ${b9}^\\circ$ (out of range), $x = ${b10}^\\circ,\\ x = ${b11}^\\circ$`]],
   ['C','Smallest solution',[`For $${a4}\\alpha$ the graph is stretched by scale factor $\\frac{1}{${a4}}$ parallel to the $x$-axis.`,`So the smallest value transforms from ${b6}° to ${b12}°`,
    'From the range $720^\\circ < \\alpha < 1080^\\circ$:',`Smallest value $= ${b12} + 720 = ${rd(b12+720,1)}^\\circ$`]]]};
}}
