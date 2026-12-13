{id:'p_momentum3',subj:'phys',name:'Momentum 3',sub:'Car crash: speed after impact and before impact',gen(){
  const a1=(R(6)+13)*100,a2=(R(5)+7)*100,a3=(R(20)+55)/10,a4=(R(15)+45)/10,b1=nf(2*a3*a4),b2=rd(Math.sqrt(b1),2),b3=a1+a2,b4=rd(b3*b2,2),b5=rd(b4/a1,2);
  return{q:[`A car of mass ${a1} kg, driven by a drunk driver, crashed into the back of a stationary car of mass ${a2} kg.`,`The two cars travelled together for ${a3} m, decelerating at a constant ${a4} m s⁻².`,'a) Work out the velocity of the two cars immediately after the impact.',`b) Calculate the velocity at which the car of mass ${a1} kg hit the stationary car.`,'c) In practice the velocity of the car is not as calculated. Explain why.'],
  p:[['A','Velocity after impact',['$$v^2 = u^2 + 2as$$',`$$0 = u^2 + 2 \\times (-${a4}) \\times ${a3}$$`,`$$u^2 = ${b1}$$`,`$$u = ${b2}\\text{ m s}^{-1}$$`]],
     ['B','Velocity before impact',['$$m_1u_1 + m_2u_2 = (m_1 + m_2)v$$',`$$${a1}u + 0 = (${a1} + ${a2}) \\times ${b2}$$`,`$$u = ${b4} \\div ${a1}$$`,`$$u = ${b5}\\text{ m s}^{-1}$$`]],
     ['C','Why it differs',['Momentum is not likely to be conserved because it is not a closed system. For example, friction from the road acts on the cars during the collision.']]]};
}}
