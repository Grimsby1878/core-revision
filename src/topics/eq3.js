{id:'eq3',name:'Equations 3',sub:'Adding algebraic fractions',gen(){
  let a1,a2,a3,a4,a5,a6,c2,c3;
  do{a1=R(2)+2;a2=R(2)+2;a3=R(6)+2;a4=R(6)+2;a5=R(15)+10;a6=R(5)+2;c2=a4-a1*a6;c3=a5-a6*a4}while(!(c2!==0&&c3!==0));
  const b1=a1*a2,b2=a4*a1+a3*a2,b3=a3*a4,D=`(${a2}x + ${a3})(${a1}x + ${a4})`;
  return{q:['Express',`$$\\frac{${a5}}{${b1}x^2 + ${b2}x + ${b3}} + \\frac{x - ${a6}}{${a2}x + ${a3}}$$`,{t:'as a single fraction in its simplest form.',m:4}],
  p:[['A','Single fraction',['Factorise the first denominator:',`$$\\frac{${a5}}{${D}} + \\frac{x - ${a6}}{${a2}x + ${a3}}$$`,
    `$$= \\frac{${a5}}{${D}} + \\frac{(x - ${a6})(${a1}x + ${a4})}{${D}}$$`,`$$= \\frac{${a5} + (x - ${a6})(${a1}x + ${a4})}{${D}}$$`,
    `$$= \\frac{${poly([[a1,'x^2'],[c2,'x'],[c3,'']])}}{${D}}$$`]]]};
}}
