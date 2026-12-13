{id:'p_suvat6',subj:'phys',name:'SUVAT 6',sub:'Three points A, B, C: acceleration and speed at A',gen(){
  let aa1=0,aa2=0;while(aa1===aa2){aa1=R(5)+5;aa2=R(6)+4}
  const aa3=R(2)+3,aa4=R(4)+4,aa5=aa3+aa4,b1=nf(aa1*aa3+0.5*aa2*aa3*aa3),b2=nf(aa1*aa5+0.5*aa2*aa5*aa5-b1),b3=nf(aa3*aa3/2),b4=nf(aa4*aa4/2);
  const c1=nf(b1*aa4),c2=aa3*aa4,c3=nf(b3*aa4),c4=nf(b2*aa3),c6=nf(b4*aa3),c7=nf(c4-c1),c8=nf(+c3+ +c6);
  return{q:['Mr Allen is driving his sports car along a straight, horizontal road with constant acceleration.',`There are three points A, B and C, in that order, on the road, where AB = ${b1} m and BC = ${b2} m.`,`The car takes ${aa3} s to travel from A to B and ${aa4} s to travel from B to C.`,'a) Find the acceleration of the car.','b) Find the speed of the car at the instant it passes A.'],
  p:[['A','Acceleration',[`Let the speed at B be $v$. From A to B: $s = ${b1},\\ v = v,\\ t = ${aa3}$`,'$$s = vt - \\tfrac{1}{2}at^2$$',`$$${b1} = ${aa3}v - ${b3}a$$`,`From B to C: $s = ${b2},\\ u = v,\\ t = ${aa4}$`,'$$s = ut + \\tfrac{1}{2}at^2$$',`$$${b2} = ${aa4}v + ${b4}a$$`,
      `Solving simultaneously (multiply the first by ${aa4} and the second by ${aa3}):`,`$$${c4} = ${c2}v + ${c6}a$$`,`$$${c1} = ${c2}v - ${c3}a$$`,`$$${c7} = ${c8}a$$`,`$$a = ${aa2}\\text{ m s}^{-2}$$`]],
     ['B','Speed at A',['$$s = ut + \\tfrac{1}{2}at^2$$',`$$${b1} = ${aa3}u + \\tfrac{1}{2} \\times ${aa2} \\times ${aa3}^2$$`,`$$u = ${aa1}\\text{ m s}^{-1}$$`]]]};
}}
