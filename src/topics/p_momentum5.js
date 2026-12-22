{id:'p_momentum5',subj:'phys',name:'Momentum 5',sub:'Skid marks: speed after and before a collision',gen(){
  const aa1=(R(4)+14)*100,aa2=(R(4)+9)*100,aa3=(R(20)+60)/10,aa4=(R(10)+50)/10,aa5=aa1+aa2,b1=rd(2*aa3*aa4,2),b2=rd(Math.sqrt(b1),2),b4=rd(aa5*Math.sqrt(2*aa3*aa4)/aa1,2);
  return{q:['A vehicle that skids can leave a mark on the road surface. This skid mark can be used to calculate the velocity of the vehicle at the start of the skid.',`At a test track, a car of mass ${aa1} kg crashed into the back of a stationary car of mass ${aa2} kg. The two cars skidded along the road together, leaving skid marks of length ${aa3} m.`,`The cars decelerated at ${aa4} m s⁻² and stopped at the end of the skid.`,
    {t:'a) What was the velocity of the two cars at the start of the skid?',m:3},{t:`b) Calculate the velocity at which the car of mass ${aa1} kg hit the stationary car.`,m:3},{t:'c) In practice, the velocity of the car is not exactly the same as calculated in b). Explain why.',m:2}],
  p:[['A','Velocity at the start of the skid',[suv(aa3,'?',0,'-'+aa4,'\\text{not needed}'),'$$v^2 = u^2 + 2as$$',`$$0 = u^2 + 2 \\times (-${aa4}) \\times ${aa3}$$`,`$$u^2 = ${b1}$$`,`$$u = ${b2}\\text{ m s}^{-1}$$`]],
     ['B','Velocity before the collision',['Conservation of momentum:',`$$${aa1}u + ${aa2} \\times 0 = (${aa1} + ${aa2}) \\times ${b2}$$`,`$$${aa1}u = ${aa5} \\times ${b2}$$`,`$$u = ${b4}\\text{ m s}^{-1}$$`]],
     ['C','Why it differs',['Momentum is not exactly conserved, because external forces act during the collision, e.g. friction from the road.']]]};
}}
