{id:'int6',name:'Integration 6',sub:'Integration by substitution (linear u)',gen(){
  let a1=0,a2=0,a3=0;while(!(a1!==a2&&a1!==a3&&a2!==a3)){a1=R(5)+2;a2=R(5)+3;a3=R(3)+2}
  const K=fr(a3,a1*a1),U=`${a1}x + ${a2}`;
  return{q:[`Use the substitution $u = ${U}$ to find`,{t:`$$\\int \\frac{${a3}x}{(${U})^3}\\,dx$$`,m:5}],
  p:[['A','Substitution',[`$$\\frac{du}{dx} = ${a1}\\qquad dx = \\frac{1}{${a1}}\\,du$$`,`$$u = ${U}\\qquad x = \\frac{1}{${a1}}(u - ${a2})$$`,`$$${a3}x = ${fr(a3,a1)}(u - ${a2})$$`,
    `$$\\int ${fr(a3,a1)} \\times \\frac{u - ${a2}}{u^3} \\times \\frac{1}{${a1}}\\,du$$`,`$$= ${K==="1"||K===1?"":K}\\int (u^{-2} - ${a2}u^{-3})\\,du$$`,
    `$$= ${K==="1"||K===1?"":K}\\left(-\\frac{1}{u} + \\frac{${a2}}{2u^2}\\right) + c$$`,`$$= ${K==="1"||K===1?"":K}\\left(-\\frac{1}{${U}} + \\frac{${a2}}{2(${U})^2}\\right) + c$$`]]]};
}}
