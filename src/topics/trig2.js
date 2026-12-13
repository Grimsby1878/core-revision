{id:'trig2',name:'Trigonometry 2',sub:'Quadratic in cos x',gen(){
  let a1,a2,a3,a4,b1,b2,b4,b5,b4r;
  do{a1=R(5)+7;a2=R(6)+9;a3=R(6)+13;a4=R(4)+2;b1=a3-a4;b2=a1-a4;const b3=a2**2+4*b2*b1;
    b4r=(-a2+Math.sqrt(b3))/(2*b2);b4=rd(b4r,3);b5=rd((-a2-Math.sqrt(b3))/(2*b2),3);
  }while(!(ab(b4)<1&&ab(b5)>1));
  const b7=rd(Math.acos(b4r)*180/Math.PI,1);
  return{q:['Solve, for $-180^\\circ \\le x < 180^\\circ$,',`$$${a1}\\cos^2 x + ${a2}\\cos x = ${a3} - ${a4}\\sin^2 x$$`,{t:'Give your answers to one decimal place.',m:5}],
  p:[['A','Worked solution',['Replace $\\sin^2 x$ with $1 - \\cos^2 x$',
    `$$${a1}\\cos^2 x + ${a2}\\cos x = ${a3} - ${a4}(1 - \\cos^2 x)$$`,`$$${a1}\\cos^2 x + ${a2}\\cos x = ${b1} + ${a4}\\cos^2 x$$`,
    `$$${b2===1?'':b2}\\cos^2 x + ${a2}\\cos x - ${b1} = 0$$`,'Let $u = \\cos x$',`$$${b2===1?'':b2}u^2 + ${a2}u - ${b1} = 0$$`,
    `$$u = \\frac{-${a2} \\pm \\sqrt{${a2}^2 - 4\\times ${b2}\\times (-${b1})}}{2\\times ${b2}}$$`,`$$u = ${b4},\\quad u = ${b5}$$`,
    `$$\\cos x = ${b4},\\quad \\cos x \\ne ${b5}$$`,`$$x = -${b7}^\\circ,\\quad x = ${b7}^\\circ$$`]]]};
}}
