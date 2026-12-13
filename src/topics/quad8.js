{id:'quad8',name:'Quadratics 8',sub:'Equal roots with unknown p',gen(){
  let a1,a2;do{a1=R(4)+2;a2=R(6)+2}while(a1===a2);const b1=4*a1*a2;
  return{q:[`The equation $$${a1}x^2 + px + ${a2}p = 0,$$ where $p$ is a non-zero constant, has equal roots.`,{t:'Find the value of $p$.',m:3}],
  p:[['A','Value of p',['$$b^2 - 4ac = 0$$',`$$p^2 - 4\\times ${a1}\\times ${a2}p = 0$$`,`$$p^2 - ${b1}p = 0$$`,`$$p(p - ${b1}) = 0$$`,`$$p \\ne 0,\\quad p = ${b1}$$`]]]};
}}
