{id:'trig6',name:'Trigonometry 6',sub:'Simplify (1 + cot x)/(1 + tan x) and solve',gen(){
  const a1=R(12)+3,b3=rd(Math.atan(1/a1)*180/Math.PI,1),F=(n,d)=>`\\frac{${n}}{${d}}`;
  return{q:['Solve, in the interval $0^\\circ \\le x \\le 360^\\circ$,',{t:`$$\\frac{1 + \\cot x}{1 + \\tan x} = ${a1}$$`,m:8}],
  p:[['A','Solutions',[`$$${F(`1 + ${F('\\cos x','\\sin x')}`,`1 + ${F('\\sin x','\\cos x')}`)} = ${a1}$$`,`$$${F(F('\\sin x + \\cos x','\\sin x'),F('\\cos x + \\sin x','\\cos x'))} = ${a1}$$`,
    `$$${F('\\sin x + \\cos x','\\sin x')} \\times ${F('\\cos x','\\cos x + \\sin x')} = ${a1}$$`,`$$${F('\\cos x','\\sin x')} = ${a1}$$`,`$$\\cot x = ${a1}$$`,`$$\\tan x = ${F(1,a1)}$$`,
    `$$x = ${b3}^\\circ,\\quad x = ${rd(b3+180,1)}^\\circ$$`]]]};
}}
