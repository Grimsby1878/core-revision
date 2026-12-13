{id:'indices2',name:'Indices 2',sub:'Equal powers of 3: solve a quadratic',gen(){
  const a1=R(5)+2,a2=R(5)+3,b1=2*a1,b2=3*a2,b4=Math.sqrt(b1*b1+12*b2),b5=rd((b1-b4)/6,2),b6=rd((b1+b4)/6,2);
  return{q:['Given that',`$$9^{${a1}x} = 27^{x^2 - ${a2}}$$`,{t:'find the possible values of $x$.',m:6}],
  p:[['A','Solve',[`$$(3^2)^{${a1}x} = (3^3)^{x^2 - ${a2}}$$`,`$$3^{${b1}x} = 3^{3x^2 - ${b2}}$$`,`$$${b1}x = 3x^2 - ${b2}$$`,`$$3x^2 - ${b1}x - ${b2} = 0$$`,
    `$$x = \\frac{${b1} \\pm \\sqrt{${b1}^2 + 12 \\times ${b2}}}{6}$$`,`$$x = ${b5},\\quad x = ${b6}$$`]]]};
}}
