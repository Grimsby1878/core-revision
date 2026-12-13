{id:'eq4',name:'Equations 4',sub:'Simplifying products of algebraic fractions',gen(){
  let a1,a2,a3,a7;do{a1=R(7)+3;a2=R(7)+3;a3=R(7)+3;a7=R(7)+3}while(!(a1!==a2&&a1!==a3&&a1!==a7&&a2!==a3&&a2!==a7&&a3!==a7));
  const a4=R(3)+2,a6=R(3)+2,a5=R(5)+1,b1=a1**2,b2=a2-a1,b3=a2*a1,b4=a2**2,b5=a6*a4,b6=a7*a4-a5*a6,b7=a5*a7,b8=a1*a4-a5,b9=a5*a1;
  const c1=a6*a3+a7,c2=a7*a3;
  const F=(n,d)=>`\\frac{${n}}{${d}}`;
  return{q:['Given that',`$$${F(`x^2 - ${b1}`,poly([[1,'x^2'],[b2,'x'],[-b3,'']]))}\\times ${F(`${b4} - x^2`,'Ax^2 + Bx + C')}\\times ${F(poly([[b5,'x^2'],[b6,'x'],[-b7,'']]),poly([[a4,'x^2'],[b8,'x'],[-b9,'']]))} = ${F(`${a2} - x`,`x + ${a3}`)}$$`,
    {t:'find the values of the constants $A$, $B$ and $C$, where $A$, $B$ and $C$ are integers.',m:5}],
  p:[['A','A, B and C',['Factorise everything:',
    `$$${F(`(x + ${a1})(x - ${a1})`,`(x + ${a2})(x - ${a1})`)}\\times ${F(`(${a2} - x)(x + ${a2})`,'Ax^2 + Bx + C')}\\times ${F(`(${a6}x + ${a7})(${a4}x - ${a5})`,`(${a4}x - ${a5})(x + ${a1})`)} = ${F(`${a2} - x`,`x + ${a3}`)}$$`,
    'Cancel the common factors:',`$$${F(`(${a2} - x)(${a6}x + ${a7})`,'Ax^2 + Bx + C')} = ${F(`${a2} - x`,`x + ${a3}`)}$$`,
    `$$Ax^2 + Bx + C = (${a6}x + ${a7})(x + ${a3})$$`,`$$Ax^2 + Bx + C = ${a6}x^2 + ${c1}x + ${c2}$$`,`$$A = ${a6},\\quad B = ${c1},\\quad C = ${c2}$$`]]]};
}}
