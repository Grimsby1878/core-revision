{id:'trig1',name:'Trigonometry 1',sub:'Equation via a quadratic in sin',gen(){
  let a1,a2,b1,b2,b3;
  do{do{a1=R(10)+3;a2=R(8)+5;if(a1===a2)a1++;b1=a2**2+4*a1*a1}while(!(b1>0));
    b1=Math.sqrt(b1);b2=rd((-a2+b1)/(2*a1),3);b3=rd((-a2-b1)/(2*a1),3);
  }while(!(ab(b2)<1&&ab(b3)>1));
  const b4=rd(Math.asin((-a2+b1)/(2*a1))*180/Math.PI,1),b5=rd(180-Math.asin((-a2+b1)/(2*a1))*180/Math.PI,1);
  return{q:['Solve, for $0^\\circ \\le \\theta < 360^\\circ$,',`$$${a1}\\cos\\theta = ${a2}\\tan\\theta$$`,{t:'Give your answers to 1 decimal place.',m:5}],
  p:[['A','Worked solution',[
    'Convert $\\tan\\theta$ to $\\dfrac{\\sin\\theta}{\\cos\\theta}$',
    `$$${a1}\\cos\\theta = ${a2}\\left(\\frac{\\sin\\theta}{\\cos\\theta}\\right)$$`,
    'Multiply both sides by $\\cos\\theta$',
    `$$${a1}\\cos^2\\theta = ${a2}\\sin\\theta$$`,
    'Change $\\cos^2\\theta$ to $1 - \\sin^2\\theta$',
    `$$${a1}(1 - \\sin^2\\theta) = ${a2}\\sin\\theta$$`,
    `$$${a1} - ${a1}\\sin^2\\theta = ${a2}\\sin\\theta$$`,
    `$$${a1}\\sin^2\\theta + ${a2}\\sin\\theta - ${a1} = 0$$`,
    'Let $u = \\sin\\theta$',
    `$$${a1}u^2 + ${a2}u - ${a1} = 0$$`,
    `$$u = \\frac{-${a2} \\pm \\sqrt{${a2}^2 - 4\\times ${a1}\\times (-${a1})}}{2\\times ${a1}}$$`,
    `$$u = ${b2}\\ \\text{ or }\\ u = ${b3}$$`,
    `$$\\sin\\theta = ${b2},\\quad \\sin\\theta \\ne ${b3}$$`,
    `$$\\theta = ${b4.toFixed(1)}^\\circ,\\ \\ \\theta = ${b5.toFixed(1)}^\\circ$$`]]]};
}}
