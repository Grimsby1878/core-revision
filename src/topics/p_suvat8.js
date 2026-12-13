{id:'p_suvat8',subj:'phys',name:'SUVAT 8',sub:'Two pebbles from a tower land together',gen(){
  const aa1=R(10)+25,b2=rd(Math.sqrt(aa1/4.9),2),b3=nf(b2-1),b4=4.9*b3*b3,b5=rd(aa1-b4,3),b6=rd(b5/b3,1);
  return{q:[`Pebble A is dropped from a tower ${aa1} m high.`,'One second later, pebble B is thrown downwards from the same tower with initial velocity $u$ m s⁻¹.','The two pebbles hit the ground at the same time.',{t:'Find the value of $u$.',m:5}],
  p:[['A','Value of u',['Pebble A:',suv(aa1,0,'\\text{not needed}',9.8,'?'),'$$s = ut + \\tfrac{1}{2}at^2$$',`$$${aa1} = 0 + 4.9t^2$$`,`$$t = ${b2}\\text{ s}$$`,
      'Pebble B takes 1 second less than pebble A:',suv(aa1,'u','\\text{not needed}',9.8,b3),'$$s = ut + \\tfrac{1}{2}at^2$$',`$$${aa1} = ${b3}u + 4.9 \\times ${b3}^2$$`,`$$${b3}u = ${b5}$$`,`$$u = ${b6}\\text{ m s}^{-1}$$`]]]};
}}
