{id:'int18',name:'Integration 18',sub:'Indefinite integral with a root term',gen(){
  let a1,a2;do{a1=R(2)+2;a2=R(8)+2}while(a1===a2);
  const a5=a1*4,a3=a2+1,a4=R(7)+3,k=fr(2*a3,a2);
  return{q:['Find',`$$\\int \\left(${a5}x^3 - \\frac{${a3}}{${a2}\\sqrt{x}} + ${a4}\\right)dx$$`,{t:'giving your answer in its simplest form.',m:4}],
  p:[['A','Integral',[`$$\\int ${a5}x^3\\,dx = ${a1}x^4$$`,`$$\\int \\frac{${a3}}{${a2}}x^{-\\frac{1}{2}}\\,dx = ${k}\\sqrt{x}$$`,`$$\\int ${a4}\\,dx = ${a4}x$$`,
    `$$\\int \\left(${a5}x^3 - \\frac{${a3}}{${a2}\\sqrt{x}} + ${a4}\\right)dx = ${a1}x^4 - ${k}\\sqrt{x} + ${a4}x + c$$`]]]};
}}
