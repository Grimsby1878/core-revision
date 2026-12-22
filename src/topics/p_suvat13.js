{id:'p_suvat13',subj:'phys',name:'SUVAT 13',sub:'Time above a point B: find its height h',gen(){
  const aa1=R(10)+27,aa2=(R(10)+20)/10,aa3=nf(aa2/2),b1=rd(aa1/9.8,3),b2=rd(aa1/9.8-aa3,3),b3=rd(aa1*aa1/19.6-4.9*aa3*aa3,2);
  return{q:[`A particle is projected vertically upwards with a speed of ${aa1} m s⁻¹ from a point A.`,`The point B is $h$ metres above A. The particle moves freely under gravity and is above B for a time of ${aa2} s.`,{t:'Calculate the value of $h$.',m:5}],
  p:[['A','Value of h',['At the top of the flight:',suv('\\text{not needed}',aa1,0,-9.8,'?'),'$$v = u + at$$',`$$0 = ${aa1} - 9.8t$$`,`$$t = ${b1}\\text{ s}$$`,
      `The particle spends ${aa2} s above B, so by symmetry it takes ${aa3} s to rise from B to the top. It passes B ${aa3} s before the top:`,`$$${b1} - ${aa3} = ${b2}\\text{ s}$$`,
      'At B:',suv('h',aa1,'\\text{not needed}',-9.8,b2),'$$s = ut + \\tfrac{1}{2}at^2$$',`$$h = ${aa1} \\times ${b2} - 4.9 \\times ${b2}^2$$`,`$$h = ${b3}\\text{ m}$$`]]]};
}}
