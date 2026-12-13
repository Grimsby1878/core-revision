{id:'p_momentum2',subj:'phys',name:'Momentum 2',sub:'Stones on ice move apart with equal speeds',gen(){
  const a1=(R(6)+3)/100,a2=(R(4)+1)/10,a3=R(4)+1,b1=nf(a1*a3),b2=nf(a2-a1),b4=rd(b1/b2,3);
  return{q:[`A stone A of mass ${a1} kg is sliding in a straight line with speed ${a3} m s⁻¹ across a smooth frozen pond when it collides with a stationary stone B of mass ${a2} kg.`,'After the collision, A and B move directly away from each other, each with speed $v$ m s⁻¹.','Find the value of $v$.'],
  p:[['A','Value of v',['Take the original direction of A as positive; after the collision A moves backwards.',`$$${a1} \\times ${a3} + ${a2} \\times 0 = ${a1} \\times (-v) + ${a2} \\times v$$`,`$$${b1} = ${b2}v$$`,`$$v = ${b4}\\text{ m s}^{-1}$$`]]]};
}}
