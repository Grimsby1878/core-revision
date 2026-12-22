{id:'p_project1',subj:'phys',name:'Projectiles 1',sub:'Long jump: time, distance and a lower landing',gen(){
  const aa1=(R(20)+70)/10,aa2=(R(10)+25)/10,aa3=(R(4)+3)*10,aa4=aa3/100,b2=rd(aa2/4.9,3),b4=rd(aa1*aa2/4.9,2);
  const c2=Math.sqrt(aa2*aa2+4*4.9*aa4),c5=rd((aa2+c2)/9.8,3),c6=rd((aa2-c2)/9.8,3),c8=rd(aa1*c5,3),c9=rd(aa1*(aa2+c2)/9.8-aa1*aa2/4.9,3);
  return{q:['An athlete performs a long jump.',`At take-off the athlete's horizontal speed is ${aa1} m s⁻¹ and vertical speed is ${aa2} m s⁻¹.`,"a) Find the total time the athlete spends in the air. Assume the centre of gravity is at the same height at take-off and landing.",'b) Calculate the horizontal distance jumped.',`c) In reality, on landing the centre of gravity is ${aa3} cm lower than at take-off. Calculate the extra horizontal distance this lets the athlete jump.`],
  p:[['A','Time in the air',['Vertically, s = 0 on landing:','$$s = ut + \\tfrac12at^2$$',`$$0 = ${aa2}t - 4.9t^2 = t(${aa2} - 4.9t)$$`,`$$t = 0 \\text{ or } t = ${aa2}\\div 4.9 = ${b2}\\text{ s}$$`]],
     ['B','Horizontal distance',[`$$s = ut = ${aa1}\\times${b2} = ${b4}\\text{ m}$$`]],
     ['C','Extra distance',[`Vertically, s = −${aa4} m:`,`$$-${aa4} = ${aa2}t - 4.9t^2$$`,`$$4.9t^2 - ${aa2}t - ${aa4} = 0$$`,`$$t = ${c5} \\text{ or } t = ${c6}$$`,`Take t = ${c5} s (t must be positive).`,`$$\\text{Total distance} = ${aa1}\\times${c5} = ${c8}\\text{ m}$$`,`$$\\text{Extra distance} = ${c8} - ${b4} = ${c9}\\text{ m}$$`]]]};
}}
