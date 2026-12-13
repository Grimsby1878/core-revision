{id:'trig5',name:'Trigonometry 5',sub:'Small angle approximations',gen(){
  let a1,a2,a3,a4,a5,b1,b2,b3,b4,c1,c2,c3,d1=0,d3,d4;
  while(!(d1>0)){a1=(R(10)+15)*2;a2=R(4)+3;a3=R(40)+180;a4=R(5)+8;a5=R(40)+120;b1=a1/2*a2*a2;b2=a3*a4;b3=a5-a1;if(b3<=0)continue;b4=gcd(gcd(b1,b2),b3);c1=b1/b4;c2=b2/b4;c3=b3/b4;d1=c2*c2-4*c1*c3;
    if(d1>0){d3=rd((c2+Math.sqrt(d1))/(2*c1),2);d4=rd((c2-Math.sqrt(d1))/(2*c1),2)}}
  const t='\\theta',E=`${a1}\\cos ${a2}${t} + ${a3}\\tan ${a4}${t} = ${a5}`,Q=`${c1}${t}^2 - ${c2}${t} + ${c3} = 0`,v=d=>`$${t} = ${d}$ is ${ab(d)<1?'valid as it is small':'not valid as it is not small'}`;
  return{q:[`a) When $${t}$ is small, show that the equation`,`$$${E}$$`,'can be written as',{t:`$$${Q}$$`,m:4},'b) Hence find the solutions of the equation',{t:`$$${E}$$`,m:3},{t:'c) Comment on the validity of your results.',m:1}],
  p:[['A','Show that',[`Using $\\cos ${t} \\approx 1 - \\dfrac{${t}^2}{2}$ and $\\tan ${t} \\approx ${t}$:`,`$$${a1}\\left(1 - \\frac{(${a2}${t})^2}{2}\\right) + ${a3}(${a4}${t}) = ${a5}$$`,`$$${a1} - ${b1}${t}^2 + ${b2}${t} = ${a5}$$`,
    `$$${b1}${t}^2 - ${b2}${t} + ${b3} = 0$$`,...(b4>1?[`$$${Q}$$`]:[])]],
   ['B','Solutions',[`$$${t} = \\frac{${c2} \\pm \\sqrt{(-${c2})^2 - 4 \\times ${c1} \\times ${c3}}}{2 \\times ${c1}}$$`,`$$${t} = ${d3},\\quad ${t} = ${d4}$$`]],
   ['C','Validity',[v(d3),v(d4)]]]};
}}
