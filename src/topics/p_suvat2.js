{id:'p_suvat2',subj:'phys',name:'SUVAT 2',sub:'Road train: braking distance and length',gen(){
  const a1=R(5)+13,a2=R(10)+65,a3=R(12)+22,b1=a1*a1,b2=2*a2,b4=rd(b1/b2,4),c1=a3*a3,c2=nf(rd(2*b4,4)),c4=rd(c1*a2/b1,2);
  const d1=(R(7)+32)/10,d2=R(8)+25,d3=R(15)+125,d5=rd(d3/3.6,3),e1=rd(d5*d5,1),e2=d2*d2,e3=nf(2*d1),e6=rd((e1-e2)/(2*d1),1);
  return{q:['Road trains are used in Australia to transport freight across large, flat areas of the country. They consist of at least three trailers connected to a cab unit that pulls them along.',
    `a) The braking distance of a road train travelling at ${a1} m s⁻¹ is ${a2} m. Assuming that the same braking force is applied at all speeds, find the braking distance of a road train travelling at ${a3} m s⁻¹.`,
    `b) A car accelerates uniformly at ${d1} m s⁻² as it passes a stationary road train. The initial speed of the car is ${d2} m s⁻¹ and it reaches the speed limit of ${d3} km h⁻¹ as it passes the front of the cab. Calculate the length of the road train.`],
  p:[['A','Braking distance',['$$v^2 = u^2 + 2as$$',`$$0^2 = ${a1}^2 + 2 \\times a \\times ${a2}$$`,`$$-${b1} = ${b2}a$$`,`$$a = -${b4}\\text{ m s}^{-2}$$`,
      '$$v^2 = u^2 + 2as$$',`$$0^2 = ${a3}^2 + 2 \\times (-${b4}) \\times s$$`,`$$-${c1} = -${c2}s$$`,`$$s = ${c4}\\text{ m}$$`]],
     ['B','Length of the road train',[`$$${d3}\\text{ km h}^{-1} = ${d5}\\text{ m s}^{-1}$$`,'$$v^2 = u^2 + 2as$$',`$$${d5}^2 = ${d2}^2 + 2 \\times ${d1} \\times s$$`,`$$${e1} - ${e2} = ${e3}s$$`,`$$s = ${e6}\\text{ m}$$`]]]};
}}
