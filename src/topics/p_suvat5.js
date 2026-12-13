{id:'p_suvat5',subj:'phys',name:'SUVAT 5',sub:'Runner: speed from kinetic energy, then distance',gen(){
  const aa1=R(5)+2,aa2=(R(4)+5)*10,aa3=(R(4)+3)/10,aa4=R(5)+7,b1=nf(aa2*aa1*aa1/2),b3=rd((aa4*aa4-aa1*aa1)/(2*aa3),1);
  return{q:[`Mr Allen has a mass of ${aa2} kg.`,`Whilst out running, he has kinetic energy of ${b1} J.`,`He accelerates at ${aa3} m s⁻² until he has a speed of ${aa4} m s⁻¹. (He is a very fast runner.)`,'What distance did Mr Allen cover during this acceleration?'],
  p:[['A','Distance',['First find his speed before the acceleration, using kinetic energy.',`$$E_k = \\tfrac{1}{2}mv^2 \\;\\Rightarrow\\; v^2 = \\frac{2 \\times ${b1}}{${aa2}}$$`,`$$v = ${aa1}\\text{ m s}^{-1}$$`,'Now use SUVAT to find the distance.',suv('?',aa1,aa4,aa3,'\\text{not needed}'),
      '$$v^2 = u^2 + 2as \\;\\Rightarrow\\; s = \\frac{v^2 - u^2}{2a}$$',`$$s = \\frac{${aa4}^2 - ${aa1}^2}{2 \\times ${aa3}}$$`,`$$s = ${b3}\\text{ m}$$`]]]};
}}
