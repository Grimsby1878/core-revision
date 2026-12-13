{id:'eq9',name:'Equations 9',sub:'Factorising a cubic completely',gen(){
  let a1,a2,a3;do{a1=R(2)+2;a2=R(6)+2;a3=R(6)+2}while(!(a1!==a2&&a2!==a3&&a1!==a3));
  if(R(2)===0)a2=-a2;if(R(2)===0)a3=-a3;
  return{q:['Factorise completely',{t:`$$${poly([[a1,'x^3'],[(a2+a3)*a1,'x^2'],[a2*a3*a1,'x']])}$$`,m:3}],
  p:[['A','Factorised',[`$$${a1}x\\left(${poly([[1,'x^2'],[a2+a3,'x'],[a2*a3,'']])}\\right)$$`,`$$${a1}x(${poly([[1,'x'],[a2,'']])})(${poly([[1,'x'],[a3,'']])})$$`]]]};
}}
