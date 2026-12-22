{id:'trig4',name:'Trigonometry 4',sub:'Quadratic in sin x, radians',gen(){
  let a1,a2,a3,a4,b1,b2=-1,b5,b6=2;
  while(!(b2>0&&ab(b6)<1)){a1=R(4)+6;a2=R(3)+4;a3=R(3)+4;a4=R(3)+1;b1=a4-a1-a3;b2=a2*a2-4*a1*b1;if(b2<0)continue;b5=rd((a2+Math.sqrt(b2))/(2*a1),2);b6=rd((a2-Math.sqrt(b2))/(2*a1),2)}
  const c2=Math.asin((a2-Math.sqrt(b2))/(2*a1)),c3=rd(Math.PI-c2,1),c4=rd(2*Math.PI+c2,1);
  return{q:['Find all the solutions in the interval $0 \\le x \\le 2\\pi$ to the equation',`$$${a1}\\cos^2 x + ${a2}\\sin x + ${a3} = ${a4}$$`,{t:'Give each solution to one decimal place.',m:6}],
  p:[['A','Solutions',[`$$${a1}(1 - \\sin^2 x) + ${a2}\\sin x + ${a3} = ${a4}$$`,`$$${a1} - ${a1}\\sin^2 x + ${a2}\\sin x + ${a3} = ${a4}$$`,`$$${a1}\\sin^2 x - ${a2}\\sin x - ${ab(b1)} = 0$$`,
    'Let $u = \\sin x$',`$$${a1}u^2 - ${a2}u - ${ab(b1)} = 0$$`,`$$u = \\frac{${a2} \\pm \\sqrt{(-${a2})^2 - 4 \\times ${a1} \\times (${b1})}}{2 \\times ${a1}}$$`,`$$u = ${b5},\\quad u = ${b6}$$`,
    `$\\sin x \\ne ${b5}$ (greater than 1), so $\\sin x = ${b6}$`,`$$\\sin^{-1}(${b6}) = ${rd(c2,2)}\\text{ (not in the interval)}$$`,`$$x = \\pi - (${rd(c2,2)}) = ${c3},\\quad x = 2\\pi + (${rd(c2,2)}) = ${c4}$$`]]]};
}}
