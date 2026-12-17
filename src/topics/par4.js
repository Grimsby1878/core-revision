{id:'par4',name:'Parametric Equations 4',sub:'Trig parameters: Cartesian equation and gradient',gen(){
  const a=RI(2,6),b=R(2)?a:RI(2,6),h=RI(-4,4),k=RI(-4,4);
  const T=[['\\frac{\\pi}{6}','\\sqrt{3}',1,1,'\\sqrt{3}'],['\\frac{\\pi}{4}','1',1,1,''],['\\frac{\\pi}{3}','\\frac{\\sqrt{3}}{3}',1,3,'\\sqrt{3}']][R(3)];
  const xs=`${a}\\cos t${h?(h<0?' - ':' + ')+ab(h):''}`,ys=`${b}\\sin t${k?(k<0?' - ':' + ')+ab(k):''}`,xh=poly([[1,'x'],[-h,'']]),yk=poly([[1,'y'],[-k,'']]),gr=frc(-b,a);
  const cart=a===b?`(${xh})^2 + (${yk})^2 = ${a*a}`:`\\frac{(${xh})^2}{${a*a}} + \\frac{(${yk})^2}{${b*b}} = 1`;
  return{q:['A curve has parametric equations',`$$x = ${xs},\\quad y = ${ys},\\quad 0 \\le t < 2\\pi$$`,{t:'a) Find a Cartesian equation of the curve.',m:3},{t:'b) Find $\\frac{dy}{dx}$ in terms of $t$.',m:2},
    {t:`c) Find the exact gradient of the curve at the point where $t = ${T[0]}$.`,m:2}],
  p:[['A','Cartesian',[`$$\\cos t = \\frac{${xh}}{${a}},\\quad \\sin t = \\frac{${yk}}{${b}}$$`,'Use $\\cos^2 t + \\sin^2 t = 1$:',`$$\\left(\\frac{${xh}}{${a}}\\right)^2 + \\left(\\frac{${yk}}{${b}}\\right)^2 = 1$$`,`$$${cart}$$`,
    ...(a===b?[`This is a circle, centre $(${h}, ${k})$, radius ${a}.`]:[])]],
   ['B','dy/dx',[`$$\\frac{dx}{dt} = -${a}\\sin t,\\quad \\frac{dy}{dt} = ${b}\\cos t$$`,`$$\\frac{dy}{dx} = \\frac{${b}\\cos t}{-${a}\\sin t} = ${poly([[gr,'\\cot t']])}$$`]],
   ['C','Gradient',[`$$\\cot ${T[0]} = \\frac{\\cos ${T[0]}}{\\sin ${T[0]}} = ${T[1]}$$`,`$$\\frac{dy}{dx} = ${fTx(gr)} \\times ${T[1]} = ${T[4]?poly([[fMul(gr,[T[2],T[3]]),T[4]]]):fTx(gr)}$$`]]]};
}}
