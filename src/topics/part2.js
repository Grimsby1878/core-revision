{id:'part2',name:'Partial Fractions 2',sub:'Repeated linear factor',gen(){
  let a1,a2,a3,a4,a5;
  do{a1=R(5)+1;a2=R(5)+1}while(a1===a2);
  do{a3=R(8)+1;a4=R(8)+1;a5=R(8)+1}while(!(a3!==a4&&a3!==a5&&a4!==a5));
  const b1=a3+a5,b2=a3*(a1-a2)+a4+a5*2*a1,b3=-a3*a1*a2-a4*a2+a5*a1*a1;
  const c3=-(a1*a2),c4=a1**2,d1=-a1-a2,d2=b1*a1**2-b2*a1+b3,d3=(a2+a1)**2,d4=b1*a2**2+b2*a2+b3,d5=-a2*a4,d6=c4*a5;
  const N=poly([[b1,'x^2'],[b2,'x'],[b3,'']]);
  return{q:[`$$\\frac{${N}}{(x + ${a1})^2(x - ${a2})} \\equiv \\frac{A}{x + ${a1}} + \\frac{B}{(x + ${a1})^2} + \\frac{C}{x - ${a2}}$$`,
    {t:'Find the values of the constants $A$, $B$ and $C$.',m:4}],
  p:[['A','Find A, B and C',[`$$A(x + ${a1})(x - ${a2}) + B(x - ${a2}) + C(x + ${a1})^2 \\equiv ${N}$$`,
    `Let $x = -${a1}$`,`$$${d1}B = ${d2}$$`,`$$B = ${a4}$$`,
    `Let $x = ${a2}$`,`$$${d3}C = ${d4}$$`,`$$C = ${a5}$$`,
    'Let $x = 0$',`$$${c3}A - ${a2}B + ${c4}C = ${b3}$$`,`$$${c3}A ${d5<0?'-':'+'} ${ab(d5)} ${d6<0?'-':'+'} ${ab(d6)} = ${b3}$$`,`$$A = ${a3}$$`]]]};
}}
