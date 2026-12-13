{id:'trig9',name:'Trigonometry 9',sub:'Simplify (1 + cot x)/(1 + tan x), radians',gen(){
  const a1=R(17)+4,b1=Math.atan(1/a1),b3=rd(b1,2),b4=rd(b1+Math.PI,1),F=(n,d)=>`\\frac{${n}}{${d}}`;
  return{q:['Solve, in the interval $0 \\le x \\le 2\\pi$, the equation',{t:`$$\\frac{1 + \\cot x}{1 + \\tan x} = ${a1}$$`,m:8}],
  p:[['A','Solutions',[`$$${F(`1 + ${F('\\cos x','\\sin x')}`,`1 + ${F('\\sin x','\\cos x')}`)} = ${a1}$$`,`$$${F(F('\\sin x + \\cos x','\\sin x'),F('\\cos x + \\sin x','\\cos x'))} = ${a1}$$`,
    `$$${F('\\sin x + \\cos x','\\sin x')} \\times ${F('\\cos x','\\cos x + \\sin x')} = ${a1}$$`,`$$${F('\\cos x','\\sin x')} = ${a1}$$`,`$$\\cot x = ${a1}$$`,`$$\\tan x = ${F(1,a1)}$$`,
    `$$x = ${b3},\\quad x = ${b4}$$`]]]};
}}
