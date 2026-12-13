{id:'eq1',name:'Equations 1',sub:'Line through two points',gen(){
  let a1,a2,a3,a4,b1,b2;
  do{a1=R(6)+2;a2=R(4)+5;a3=R(4)+5;a4=R(6)+2;b1=-a4-a2;b2=a3+a1}while(ab(b1)===ab(b2));
  const c3=gcd(b1,b2),d1=b1/c3,d2=b2/c3,d3=d2*a2,d4=ab(d1*a1),d5=d4-d3;
  const m=d2===1?`${d1}`:`-\\frac{${-d1}}{${d2}}`;
  const ls=[`$$m = \\frac{\\Delta y}{\\Delta x} = \\frac{-${a4} - ${a2}}{${a3} - (-${a1})} = \\frac{${b1}}{${b2}}${c3!==1?' = '+m:''}$$`,
    '$$y - y_1 = m(x - x_1)$$',`$$y - ${a2} = ${m}(x + ${a1})$$`];
  if(d2!==1)ls.push(`$$${d2}(y - ${a2}) = ${d1}(x + ${a1})$$`);
  ls.push(`$$${poly([[d2,'y'],[-d3,'']])} = ${poly([[d1,'x'],[-d4,'']])}$$`,`$$${poly([[-d1,'x'],[d2,'y'],[d5,'']])} = 0$$`);
  return{q:[`Find the equation of the line $l$ which passes through $P(-${a1},\\,${a2})$ and $Q(${a3},\\,-${a4})$.`,
    {t:'Give your answer in the form $ax + by + c = 0$, where $a$, $b$ and $c$ are integers.',m:3}],
  p:[['A','Equation of l',ls]]};
}}
