{id:'indices1',name:'Indices 1',sub:'Hidden quadratic in a power',gen(){
  let r1=0,r2=0;while(r1===r2){r1=R(4)+1;r2=R(4)+1}
  const a1=2**(r1+1),a2=2**(r2+1),a3=a1+a2,a4=a1*a2,a5=(R(2)+1)*4,a6=R(5)+1,b1=a5===4?2:3,b2=b1*a6,b3=r1+1+b2,b4=r2+1+b2;
  const P=`${a5}^{x - ${a6}}`,sol=(e,b)=>[`$$${P} = ${e}$$`,`$$(2^{${b1}})^{x - ${a6}} = 2^{${Math.log2(e)}}$$`,`$$${b1}x - ${b2} = ${Math.log2(e)}$$`,`$$${b1}x = ${b}$$`,`$$x = ${fr(b,b1)}$$`];
  return{q:['Solve algebraically, showing each step of your working, the equation',`$$\\left(${P}\\right)^2 - ${a3}\\left(${P}\\right) + ${a4} = 0$$`,{t:'',m:5}],
  p:[['A','Solve',[`Let $u = ${P}$`,`$$u^2 - ${a3}u + ${a4} = 0$$`,`$$(u - ${a1})(u - ${a2}) = 0$$`,`$$u = ${a1},\\quad u = ${a2}$$`,...sol(a1,b3),...sol(a2,b4)]]]};
}}
