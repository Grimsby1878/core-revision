{id:'p_forces9',subj:'phys',name:'Forces 9',sub:'Block pushed on a rough floor: acceleration and friction',gen(){
  const aa1=(R(10)+4)/10,aa2=R(6)+5,aa3=R(3)+2,aa4=R(3)+6,aa5=(R(40)+40)/10,b1=aa4*aa4-aa3*aa3,b2=rd(b1/(2*aa5),2),b3=rd(aa2-aa1*b2,2);
  return{q:[`A block of mass ${aa1} kg is pushed along a rough horizontal floor by a constant horizontal force of magnitude ${aa2} N.`,`The speed of the block increases from ${aa3} m s⁻¹ to ${aa4} m s⁻¹ in a distance of ${aa5} m.`,'Calculate:',{t:'a) the magnitude of the acceleration of the block',m:3},{t:'b) the magnitude of the frictional force between the block and the floor.',m:3}],
  p:[['A','Acceleration',[suv(aa5,aa3,aa4,'?','\\text{not needed}'),'$$v^2 = u^2 + 2as \\;\\Rightarrow\\; a = \\frac{v^2 - u^2}{2s}$$',`$$a = \\frac{${aa4}^2 - ${aa3}^2}{2 \\times ${aa5}} = ${b2}\\text{ m s}^{-2}$$`]],
     ['B','Friction',['$$F = ma:\\quad P - F_r = ma$$',`$$${aa2} - F_r = ${aa1} \\times ${b2}$$`,`$$F_r = ${b3}\\text{ N}$$`]]]};
}}
