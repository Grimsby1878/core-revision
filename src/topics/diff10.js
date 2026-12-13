{id:'diff10',name:'Differentiation 10',sub:'Where is the curve decreasing?',gen(){
  let a1,a2,a3;do{a1=R(4)+2;a2=R(7)+2;a3=R(4)+1}while(!(a1!==a2&&a1!==a3&&a2!==a3));a1=a1*2+1;
  const b1=a1**2+8*a2,b2=Math.sqrt(b1),b3=rd((a1+b2)/4,3),b4=rd((a1-b2)/4,3);
  return{q:['A curve has equation',`$$y = \\frac{2}{3}x^3 - \\frac{${a1}}{2}x^2 - ${a2}x + ${a3}$$`,{t:'a) Find $\\dfrac{dy}{dx}$, writing your answer in its simplest form.',m:2},
    {t:'b) Hence find the range of values of $x$ for which $y$ is decreasing.',m:4}],
  p:[['A','dy/dx',[`$$\\frac{dy}{dx} = 2x^2 - ${a1}x - ${a2}$$`]],
   ['B','Decreasing',['Decreasing when $\\dfrac{dy}{dx} < 0$',`$$2x^2 - ${a1}x - ${a2} < 0$$`,'Solve using the quadratic formula:',`$$a = 2,\\quad b = -${a1},\\quad c = -${a2}$$`,
    `$$x = \\frac{${a1} \\pm \\sqrt{${b1}}}{4}$$`,`$$x = ${b4},\\quad x = ${b3}$$`,`$$${b4} < x < ${b3}$$`]]]};
}}
