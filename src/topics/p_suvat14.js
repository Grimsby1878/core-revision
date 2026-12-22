{id:'p_suvat14',subj:'phys',name:'SUVAT 14',sub:'Two cars side by side: when does B overtake A?',gen(){
  const aa1=R(10)+27,aa2=R(6)+18,aa3=(R(10)+35)/10,aa4=R(20)+65,aa5=nf(aa3/2),aa6=aa1-aa2;
  const b1=rd(aa2*aa2+2*aa3*aa4,3),b2=rd(Math.sqrt(b1),2),b3=rd((Math.sqrt(b1)-aa2)/aa3,3),b4=rd(aa1*(Math.sqrt(b1)-aa2)/aa3,1),b5=rd(aa6/aa5,1);
  return{q:['Two cars, A and B, are moving in the same direction along a straight horizontal road. At time $t = 0$, they are side by side, passing a point O on the road.',`Car A travels at a constant speed of ${aa1} m s⁻¹.`,`Car B passes O with a speed of ${aa2} m s⁻¹ and has a constant acceleration of ${aa3} m s⁻². Find:`,
    {t:`a) the speed of B when it has travelled ${aa4} m from O`,m:2},{t:`b) the distance of A from O when B is ${aa4} m from O`,m:3},{t:'c) the time when B overtakes A.',m:4}],
  p:[['A','Speed of B',[suv(aa4,aa2,'?',aa3,'\\text{not needed}'),'$$v^2 = u^2 + 2as$$',`$$v^2 = ${aa2}^2 + 2 \\times ${aa3} \\times ${aa4} = ${b1}$$`,`$$v = ${b2}\\text{ m s}^{-1}$$`]],
     ['B','Distance of A',['Time for B to reach this point:','$$v = u + at \\;\\Rightarrow\\; t = \\frac{v - u}{a}$$',`$$t = \\frac{${b2} - ${aa2}}{${aa3}} = ${b3}\\text{ s}$$`,'Car A moves at constant speed:',`$$s = ${aa1} \\times ${b3} = ${b4}\\text{ m}$$`]],
     ['C','Overtaking time',['Car A: $s = '+aa1+'t$','Car B: $s = ut + \\tfrac{1}{2}at^2 = '+aa2+'t + '+aa5+'t^2$','Equating displacements:',`$$${aa2}t + ${aa5}t^2 = ${aa1}t$$`,`$$${aa5}t^2 - ${aa6}t = 0$$`,`$$t(${aa5}t - ${aa6}) = 0$$`,`$$t = 0 \\text{ or } t = ${b5}$$`,`B overtakes A at $t = ${b5}$ s.`]]]};
}}
