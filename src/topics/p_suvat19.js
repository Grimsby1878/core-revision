{id:'p_suvat19',subj:'phys',name:'SUVAT 19',sub:'Cyclist freewheels to rest: average resistive force',gen(){
  const aa1=(R(50)+40)/10,aa2=(R(15)+20)/10,aa3=R(30)+60,b1=rd(0.5*aa1*aa1,3),b2=rd(aa2/b1,4),b3=rd(b2*aa3,2);
  return{q:['Mr Allen is riding his bike to work.',`He stops pedalling and comes to rest in a time of ${aa1} s.`,`During this time, Mr Allen travels ${aa2} m.`,'The mass of Mr Allen and the bike is '+aa3+' kg.',{t:'Calculate the average resistive force on Mr Allen and his bike.',m:4}],
  p:[['A','Resistive force',['First find the deceleration.',suv(aa2,'\\text{not needed}',0,'?',aa1),'$$s = vt - \\tfrac{1}{2}at^2$$',`$$${aa2} = 0 - \\tfrac{1}{2}a \\times ${aa1}^2$$`,`$$a = \\frac{${aa2}}{-${b1}} = -${b2}\\text{ m s}^{-2}$$`,
      'Then use $F = ma$. He has stopped pedalling, so there is no forward force, only the resistance $R$.',`$$0 - R = ${aa3} \\times (-${b2})$$`,`$$R = ${b3}\\text{ N}$$`]]]};
}}
