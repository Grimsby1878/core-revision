{id:'p_forces8',subj:'phys',name:'Forces 8',sub:'Van coasting to rest under a constant resistance',gen(){
  const aa1=(R(4)+3)*100,aa2=R(10)+12,aa3=(R(3)+2)*100,B1=aa3/aa1,B2=aa2/B1,b1=rd(B1,2),b2=rd(B2,1),b3=rd(aa2/2*B2,1);
  return{q:[`The engine of a van of mass ${aa1} kg cuts out when it is moving along a straight horizontal road with speed ${aa2} m s⁻¹.`,'The van comes to rest without the brakes being applied.',`In a model of the situation, it is assumed that the van is subject to a resistive force which has a constant magnitude of ${aa3} N.`,
    {t:'a) Find how long it takes for the van to stop.',m:3},{t:'b) Find how far the van travels before it stops.',m:2},{t:'c) Comment on the suitability of the modelling assumption.',m:1}],
  p:[['A','Time to stop',['There is not enough information for SUVAT alone, but $F = ma$ gives the acceleration:',`$$-${aa3} = ${aa1}a$$`,`$$a = -${b1}\\text{ m s}^{-2}$$`,'$$v = u + at$$',`$$0 = ${aa2} - ${b1}t$$`,`$$t = ${b2}\\text{ s}$$`]],
     ['B','Distance',['$$s = \\tfrac{1}{2}(u + v)t$$',`$$s = \\tfrac{1}{2}(${aa2} + 0) \\times ${b2}$$`,`$$s = ${b3}\\text{ m}$$`]],
     ['C','Modelling assumption',['The resistive force is unlikely to be constant (air resistance depends on speed).']]]};
}}
