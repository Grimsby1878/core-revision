{id:'p_impulse4',subj:'phys',name:'Impulse 4',sub:'Car crash: force on a driver wearing a seatbelt',gen(){
  const aa1=R(15)+20,aa2=(R(4)+5)/100,aa3=(R(4)+4)*10,b1=aa1*aa3,b3=rd(b1/aa2,2),b4=Math.floor(b3/1000+0.5);
  return{q:[`A car travelling at ${aa1} m s⁻¹ collides with a wall.`,`The driver, wearing a seatbelt, is brought to rest in ${aa2} seconds.`,`The driver has a mass of ${aa3} kg.`,'a) Calculate the momentum of the driver before the crash.','b) Calculate the average resultant force exerted on the driver during the impact.','c) Explain why the resultant force is not the same as the force exerted on the driver by the seatbelt.'],
  p:[['A','Momentum',['momentum = mass × velocity',`$$p = ${aa3} \\times ${aa1} = ${b1}\\text{ N s}$$`]],
     ['B','Average force',['force = change in momentum ÷ time',`$$F = ${b1} \\div ${aa2} = ${b3}\\text{ N}$$`,`$$F \\approx ${b4}\\text{ kN}$$`]],
     ['C','Seatbelt force',['Other forces also act on the driver during the impact, for example from the airbag, the seat and the steering wheel, so the seatbelt provides only part of the resultant force.']]]};
}}
