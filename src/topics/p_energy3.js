{id:'p_energy3',subj:'phys',name:'Energy 3',sub:'Force from the work–energy principle',gen(){
  const aa1=(R(30)+35)/100,aa2=(R(20)+20)/10,aa3=(R(20)+50)/10,aa4=(R(20)+25)/10,b1=rd(0.5*aa1*aa2*aa2,3),b2=rd(0.5*aa1*aa3*aa3,3),b3=+nf(b2-b1),b4=rd(b3/aa4,2);
  return{q:[`A constant force pulls a body of mass ${aa1} kg in a straight line across a smooth horizontal surface.`,`The body passes through point A with a speed of ${aa2} m s⁻¹, then through point B with a speed of ${aa3} m s⁻¹. B is ${aa4} m from A.`,'Find the magnitude of the force.'],
  p:[['A','Find the force',['Only the KE changes, as the GPE stays the same.',`$$\\text{KE at A} = \\tfrac12\\times${aa1}\\times${aa2}^2 = ${b1}\\text{ J}$$`,`$$\\text{KE at B} = \\tfrac12\\times${aa1}\\times${aa3}^2 = ${b2}\\text{ J}$$`,`$$\\text{Gain in KE} = ${b2} - ${b1} = ${b3}\\text{ J}$$`,'This gain comes from the work done by the force:',`$$F\\times${aa4} = ${b3}$$`,`$$F = ${b3}\\div${aa4} = ${b4}\\text{ N}$$`]]]};
}}
