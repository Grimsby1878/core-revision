{id:'surds1',name:'Surds 1',sub:'Rationalise the denominator: p√3 + q',gen(){
  let a1=0,a2=0,a3=0,b1=0,b2,b3,b4=0,c1,c2=0;
  while(!(a1!==a2&&a1!==a3&&a2!==a3&&b1>b4&&c2!==0)){a1=R(7)+2;a2=R(7)+2;a3=R(7)+2;b1=a1*a3;b2=a1*3;b3=a2*a3;b4=a2;c1=b1-b4;c2=b2-b3}
  const d1=a3*a3,d2=d1-3,e0=gcd(gcd(c1,c2),d2),e1=c1/e0,e2=c2/e0,e3=d2/e0,num=`${e1===1?'':e1}\\sqrt{3} ${c2<0?'-':'+'} ${ab(e2)}`;
  return{q:['Simplify',`$$\\frac{${a1}\\sqrt{3} - ${a2}}{${a3} - \\sqrt{3}}$$`,'giving your answer in the form $p\\sqrt{3} + q$, where $p$ and $q$ are rational numbers.',{t:'Show each step of your working.',m:4}],
  p:[['A','Simplify',[`$$\\frac{${a1}\\sqrt{3} - ${a2}}{${a3} - \\sqrt{3}} \\times \\frac{${a3} + \\sqrt{3}}{${a3} + \\sqrt{3}}$$`,
    `Numerator: $(${a1}\\sqrt{3} - ${a2})(${a3} + \\sqrt{3}) = ${b1}\\sqrt{3} + ${b2} - ${b3} - ${a2}\\sqrt{3} = ${poly([[c1,'\\sqrt{3}'],[c2,'']])}$`,
    `Denominator: $(${a3} - \\sqrt{3})(${a3} + \\sqrt{3}) = ${d1} + ${a3}\\sqrt{3} - ${a3}\\sqrt{3} - 3 = ${d2}$`,
    e3===1?`$$= ${num}$$`:`$$= \\frac{${poly([[c1,'\\sqrt{3}'],[c2,'']])}}{${d2}}${e0===1?'':` = \\frac{${num}}{${e3}}`}$$`,
    `$$= ${poly([[[c1,d2],'\\sqrt{3}'],[[c2,d2],'']])}$$`]]]};
}}
