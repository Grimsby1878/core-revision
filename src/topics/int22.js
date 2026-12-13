{id:'int22',name:'Integration 22',sub:'Expand then integrate with fractional powers',gen(){
  let a1,a2,a3;do{a1=R(6)+2;a2=R(6)+2;a3=R(6)+2}while(!(a1!==a2&&a1!==a3&&a2!==a3&&gcd(a1,a3)===1&&gcd(a2,a3)===1));
  const p=fr(a1*2,5*a3),q=fr(a2*2,3*a3);
  return{q:['Find',`$$\\int \\frac{x^{\\frac{1}{2}}(${a1}x - ${a2})}{${a3}}\\,dx$$`,{t:'writing each term in its simplest form.',m:4}],
  p:[['A','Integral',[`$$= \\frac{1}{${a3}}\\int \\left(${a1}x^{\\frac{3}{2}} - ${a2}x^{\\frac{1}{2}}\\right)dx$$`,
    `$$= \\frac{1}{${a3}}\\left(\\frac{${a1*2}}{5}x^{\\frac{5}{2}} - \\frac{${a2*2}}{3}x^{\\frac{3}{2}}\\right) + c$$`,
    `$$= ${p}x^{\\frac{5}{2}} - ${q}x^{\\frac{3}{2}} + c$$`]]]};
}}
