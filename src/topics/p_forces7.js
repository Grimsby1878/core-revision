{id:'p_forces7',subj:'phys',name:'Forces 7',sub:'Lift accelerating up or down: tension in the cable',gen(){
  const aa1=(R(4)+5)*100,aa2=(R(10)+18)*10,aa3=R(3)+2,aa4=R(3)+4,aa5=aa1+aa2,b1=rd(aa3*aa3/(2*aa4),1),b2=rd(aa5*9.8-aa5*b1,1),b3=rd(aa5*9.8+aa5*b1,1);
  return{q:[`A lift of mass ${aa1} kg is lowered or raised by means of a metal cable attached to its top.`,`The lift contains passengers whose total mass is ${aa2} kg.`,`The lift starts from rest and accelerates at a constant rate, reaching a speed of ${aa3} m s⁻¹ after moving a distance of ${aa4} m. Find:`,
    {t:'a) the acceleration of the lift',m:3},{t:'b) the tension in the cable if the lift is moving vertically downwards',m:2},{t:'c) the tension in the cable if the lift is moving vertically upwards.',m:2}],
  p:[['A','Acceleration',[suv(aa4,0,aa3,'?','\\text{not needed}'),'$$v^2 = u^2 + 2as \\;\\Rightarrow\\; a = \\frac{v^2 - u^2}{2s}$$',`$$a = \\frac{${aa3}^2 - 0}{2 \\times ${aa4}} = ${b1}\\text{ m s}^{-2}$$`]],
     ['B','Tension, moving down',[`Total mass $= ${aa1} + ${aa2} = ${aa5}$ kg`,'$$F = ma:\\quad mg - T = ma$$',`$$${aa5} \\times 9.8 - T = ${aa5} \\times ${b1}$$`,`$$T = ${b2}\\text{ N}$$`]],
     ['C','Tension, moving up',['$$F = ma:\\quad T - mg = ma$$',`$$T - ${aa5} \\times 9.8 = ${aa5} \\times ${b1}$$`,`$$T = ${b3}\\text{ N}$$`]]]};
}}
