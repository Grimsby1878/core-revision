{id:'p_impulse2',subj:'phys',name:'Impulse 2',sub:'Railway trucks couple together: kinetic energy before and after',gen(){
  let a1,a2,a3,b1,b2,b3,b7,b4,b5,b6,c1,c2,c3,c4=0;
  while(!(c4>0)){a1=(R(5)+9)*1000;a2=(R(5)+15)*1000;a3=(R(8)+10)*1000;b1=a1+a2;b2=rd(a3/a1,3);b3=rd(0.5*a1*b2*b2,2);b7=Math.floor(b3+0.5);b4=a3*a3;b5=2*a1;b6=rd(b4/b5,2);c1=rd(a3/b1,3);c2=rd(0.5*b1*c1*c1,3);c3=Math.floor(c2+0.5);c4=b6-c3}
  return{q:[`A railway truck of mass ${a1} kg with momentum ${a3} kg m s⁻¹ collides with a stationary truck of mass ${a2} kg.`,'The trucks stay together after the collision.','a) Calculate the total kinetic energy before the collision.','b) Calculate the final velocity of the trucks.','c) State whether the collision is elastic or inelastic. Give a reason for your answer.'],
  p:[['A','Kinetic energy before',['Momentum $p = mv$, so $v = p \\div m$',`$$v = ${a3} \\div ${a1} = ${b2}\\text{ m s}^{-1}$$`,'$$E_k = \\tfrac{1}{2}mv^2$$',`$$E_k = \\tfrac{1}{2} \\times ${a1} \\times ${b2}^2 = ${b3}\\text{ J} \\approx ${b7}\\text{ J}$$`,'Or, using $E_k = \\dfrac{p^2}{2m}$:',`$$E_k = \\frac{${a3}^2}{2 \\times ${a1}} = \\frac{${b4}}{${b5}} = ${b6}\\text{ J}$$`]],
     ['B','Final velocity',[`$$${a3} + 0 = ${b1}v$$`,`$$v = ${c1}\\text{ m s}^{-1}$$`]],
     ['C','Elastic or inelastic',['Kinetic energy after the collision:',`$$E_k = \\tfrac{1}{2} \\times ${b1} \\times ${c1}^2 = ${c2}\\text{ J} \\approx ${c3}\\text{ J}$$`,'The collision is inelastic, because the total kinetic energy has decreased.']]]};
}}
