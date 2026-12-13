{id:'diff9',name:'Differentiation 9',sub:'Implicit differentiation',gen(){
  const r1=R(2)+1,F=(n,d)=>`\\frac{${n}}{${d}}`,D='\\frac{dy}{dx}';let E,pr,L,w;
  if(r1===2){const a1=R(6)+3,a2=R(7)+2,e=`e^{-${a1}x}`;E=`y${e} - ${a2}x = y^2`;pr=`y${e}`;L=[['u = y',`u' = ${D}`],[`v = ${e}`,`v' = -${a1}${e}`]];
    w=[`${e}${D} - ${a1}y${e} - ${a2} = 2y${D}`,`(${e} - 2y)${D} = ${a1}y${e} + ${a2}`,`${D} = ${F(`${a1}y${e} + ${a2}`,`${e} - 2y`)}`]}
  else{const a1=R(5)+2,a2=R(5)+2,a3=R(5)+2,a4=R(10)+2,b1=a2*2,b2=a1*3;E=`${a1}x^3 + ${a2}xy^2 - ${a3}y = ${a4}`;pr=`${a2}xy^2`;L=[[`u = ${a2}x`,`u' = ${a2}`],['v = y^2',`v' = 2y${D}`]];
    w=[`${b2}x^2 + ${b1}xy${D} + ${a2}y^2 - ${a3}${D} = 0`,`(${a3} - ${b1}xy)${D} = ${b2}x^2 + ${a2}y^2`,`${D} = ${F(`${b2}x^2 + ${a2}y^2`,`${a3} - ${b1}xy`)}`]}
  return{q:[`Find $${D}$ in terms of $x$ and $y$, where`,{t:`$$${E}$$`,m:4}],
  p:[['A','Implicit differentiation',[`Consider $${pr}$ using the product rule:`,gridHtml(L),...w.map(s=>`$$${s}$$`)]]]};
}}
