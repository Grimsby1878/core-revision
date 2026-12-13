{id:'int2',name:'Integration 2',sub:'Definite integral with an unknown limit',gen(){
  let a1,a2,a3;do{a1=R(6)+3;a2=R(6)+3;a3=R(6)+3}while(!(a1!==a2&&a1!==a3&&a2!==a3));
  const a4=a1+a2,a5=a4+a3,b1=a1**2+4*a2*a5,b2=(-a1+Math.sqrt(b1))/(2*a2),b3=(-a1-Math.sqrt(b1))/(2*a2);
  const b4=rd(b2,2),b5=rd(b3,2),b6=rd(b2**2,2);
  return{q:['Given that $k$ is a positive constant and',`$$\\int_1^k \\left(\\frac{${a1}}{2\\sqrt{x}} + ${a2}\\right)dx = ${a3}$$`,
    {t:`a) show that $${a1}\\sqrt{k} + ${a2}k - ${a5} = 0$`,m:4},{t:'b) Hence, using algebra, find any values of $k$.',m:4}],
  p:[['A','Show that',[`$$\\int_1^k \\left(\\frac{${a1}}{2}x^{-\\frac{1}{2}} + ${a2}\\right)dx = \\left[${a1}\\sqrt{x} + ${a2}x\\right]_1^k$$`,
    `$$(${a1}\\sqrt{k} + ${a2}k) - (${a1} + ${a2}) = ${a3}$$`,`$$${a1}\\sqrt{k} + ${a2}k - ${a4} = ${a3}$$`,`$$${a1}\\sqrt{k} + ${a2}k - ${a5} = 0$$`]],
   ['B','Values of k',['Let $u = \\sqrt{k}$',`$$${a2}u^2 + ${a1}u - ${a5} = 0$$`,
    `$$u = \\frac{-${a1} \\pm \\sqrt{${a1}^2 - 4\\times ${a2}\\times (-${a5})}}{2\\times ${a2}}$$`,`$$u = ${b4},\\quad u = ${b5}$$`,
    `$$\\sqrt{k} = ${b4},\\quad \\sqrt{k} \\ne ${b5}$$`,`$$k = ${b6}$$`]]]};
}}
