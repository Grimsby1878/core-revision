{id:'p_suvat3',subj:'phys',name:'SUVAT 3',sub:'Pebble catapulted upwards: greatest height and time',gen(){
  const a1=R(20)+10,a4=a1*a1,a7=rd(a4/19.62,2),b1=nf(2*a7),b3=rd(2*a7/a1,2);
  return{q:[`A pebble is catapulted vertically upwards with a speed of ${a1} m s⁻¹.`,'a) Find the greatest height above the point of projection reached by the pebble.','b) Find the time taken to reach this height.',suv('?',a1,0,-9.81,'?')],
  p:[['A','Greatest height',['$$v^2 = u^2 + 2as$$',`$$0^2 = ${a1}^2 + 2 \\times (-9.81) \\times s$$`,`$$s = \\frac{-${a4}}{-19.62}$$`,`$$s = ${a7}\\text{ m}$$`]],
     ['B','Time to reach it',['$$s = \\tfrac{1}{2}(u + v)t \\;\\Rightarrow\\; t = \\frac{2s}{u + v}$$',`$$t = \\frac{2 \\times ${a7}}{${a1} + 0} = \\frac{${b1}}{${a1}}$$`,`$$t = ${b3}\\text{ s}$$`]]]};
}}
