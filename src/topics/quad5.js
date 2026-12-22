{id:'quad5',name:'Quadratics 5',sub:'Hidden quadratic in root x',gen(){
  let a1,a2,a3,c1,c3,c4;
  do{a1=R(7)+3;a2=R(7)+2;a3=R(4)+2;c1=a2**2+4*a1*a3;const c2=Math.sqrt(c1);c3=rd((a2-c2)/(2*a1),2);c4=rd((a2+c2)/(2*a1),2)}
  while(!(a1!==a2&&a1!==a3&&a2!==a3&&c3<0&&c4>0));
  const c5=rd(((a2+Math.sqrt(c1))/(2*a1))**2,2);
  return{q:['Using the substitution $u = \\sqrt{x}$, or otherwise, solve',{t:`$$${a1}x - ${a2}\\sqrt{x} - ${a3} = 0$$`,m:4}],
  p:[['A','Solution',['Let $u = \\sqrt{x}$',`$$${a1}u^2 - ${a2}u - ${a3} = 0$$`,`$$a = ${a1},\\ b = -${a2},\\ c = -${a3}$$`,
    `$$u = \\frac{${a2} \\pm \\sqrt{(-${a2})^2 - 4\\times ${a1}\\times (-${a3})}}{2\\times ${a1}}$$`,`$$u = ${c3},\\quad u = ${c4}$$`,
    `$$\\sqrt{x} \\ne ${c3}$$`,`$$\\sqrt{x} = ${c4}\\ldots \\text{ therefore } x = ${c5}$$`]]]};
}}
