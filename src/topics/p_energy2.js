{id:'p_energy2',subj:'phys',name:'Energy 2',sub:'Speed after falling: conservation of energy',gen(){
  const aa1=(R(25)+30)/10,aa2=(R(8)+1)/10,aa3=(R(15)+25)/10,b1=rd(0.5*aa2*aa3*aa3,2),b2=rd(aa2*9.8*aa1,2),b3=+nf(b1+b2),b4=rd(aa2/2,2),b5=rd(b3/b4,2),b6=rd(Math.sqrt(b5),2);
  return{q:[`The point A is ${aa1} m vertically above the point B.`,`A body of mass ${aa2} kg is projected from A vertically downwards with speed ${aa3} m s⁻¹.`,'Find the speed of the body when it reaches B. (Take g = 9.8 m s⁻².)'],
  p:[['A','Speed at B',['Apart from gravity, no external forces act on the body, so use conservation of energy.','At A:',`$$\\text{KE} = \\tfrac12\\times${aa2}\\times${aa3}^2 = ${b1}\\text{ J}$$`,`$$\\text{GPE} = ${aa2}\\times 9.8\\times${aa1} = ${b2}\\text{ J}$$`,`$$\\text{Total at A} = ${b1} + ${b2} = ${b3}\\text{ J}$$`,'At B (GPE = 0):',`$$\\text{KE} = \\tfrac12\\times${aa2}\\times v^2 = ${b4}v^2$$`,`$$${b4}v^2 = ${b3}$$`,`$$v^2 = ${b5}$$`,`$$v = ${b6}\\text{ m s}^{-1}$$`]]]};
}}
