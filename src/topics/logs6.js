{id:'logs6',name:'Logs 6',sub:'Chimney smoke: log-linear model',gen(){
  const a1=(R(8)+31)/10,a2=R(4)+5,a3=(R(8)+16)/10,b1=Math.round(10**a1),b2=rd((a3-a1)/a2,3),b3=rd(10**b2,3);
  const fig=graph({x:[-1,a2+2],y:[-0.5,a1+0.8],fns:[x=>x>=0?a1+(a3-a1)/a2*x:NaN],pts:[[0,a1,`(0, ${a1})`,8,-6],[a2,a3,`(${a2}, ${a3})`,6,-8]],yl:'log₁₀P'});
  return{q:['A chimney emits smoke particles.','On a particular day, the concentration of smoke particles in the air emitted by this chimney, $P$ parts per million, is measured at various distances $x$ km from the chimney.',
    'The graph shows a sketch of the linear relationship between $\\log_{10}P$ and $x$ that is used to model this situation.',{html:fig},
    `The line passes through $(0, ${a1})$ and the point $(${a2}, ${a3})$.`,'Find a complete model for the equation in the form',
    '$$P = ab^x$$',{t:'where $a$ and $b$ are constants, giving your value of $b$ to 3 decimal places.',m:3}],
  p:[['A','Model',['$$\\log_{10}P = \\log_{10}ab^x$$','$$\\log_{10}P = \\log_{10}a + x\\log_{10}b$$','Given that this is a linear model:','$\\log_{10}a = y$ intercept',
    `$$\\log_{10}a = ${a1}$$`,`$$a = 10^{${a1}} = ${b1}$$`,'$\\log_{10}b =$ gradient',`$$\\log_{10}b = \\frac{${a3} - ${a1}}{${a2} - 0} = ${b2}$$`,
    `$$b = 10^{${b2}} = ${b3}$$`,`$$P = ${b1} \\times ${b3}^x$$`]]]};
}}
