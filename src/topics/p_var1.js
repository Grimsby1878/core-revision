{id:'p_var1',subj:'phys',name:'Variable Acceleration 1',sub:'v as a quadratic in t: at rest, acceleration, total distance',gen(){
  let a1,a2,a3,a4,b1=0,b4=0;
  while(!(b1>0&&b4<a4)){a1=(R(3)+1)*3;a2=(R(4)+3)*2;a3=R(8)+1;a4=R(3)+3;b1=a2*a2-4*a1*a3;if(b1>0)b4=rd((a2+Math.sqrt(b1))/(2*a1),2)}
  const a5=a1*2,a6=a1/3,a7=a2/2,b5=rd((a2-Math.sqrt(b1))/(2*a1),2),b6=rd(a5*a4-a2,1),S=t=>a6*t**3-a7*t*t+a3*t;
  const b7=rd(S(b5),3),b8=rd(S(b4),3),b9=rd(b8-b7,3),b10=Math.abs(b9),b11=rd(S(a4),3),b12=rd(b11-b8,3),b13=rd(b7+b10+b12,3);
  const pb=x=>x<0?`(${x})`:x,sv=t=>`${a6===1?'':a6} \\times ${t}^3 - ${a7} \\times ${t}^2 + ${a3} \\times ${t}`;
  return{q:['A body moves in a straight line. Its velocity $v$ m s⁻¹ at time $t$ seconds is given by',`$$v = ${a1}t^2 - ${a2}t + ${a3}$$`,'Find:',{t:'a) the values of $t$ when the body is instantaneously at rest',m:3},{t:`b) the acceleration of the body when $t = ${a4}$`,m:3},{t:`c) the total distance travelled by the body in the interval $0 \\le t \\le ${a4}$.`,m:4}],
  p:[['A','At rest',['At rest, $v = 0$:',`$$${a1}t^2 - ${a2}t + ${a3} = 0$$`,`$$t = ${b5},\\quad t = ${b4}$$`]],
     ['B','Acceleration',['Acceleration: differentiate the velocity.',`$$a = \\frac{dv}{dt} = ${a5}t - ${a2}$$`,`$$t = ${a4}:\\quad a = ${a5} \\times ${a4} - ${a2} = ${b6}\\text{ m s}^{-2}$$`]],
     ['C','Total distance',['Displacement: integrate the velocity (with $s = 0$ at $t = 0$).',`$$s = \\int (${a1}t^2 - ${a2}t + ${a3})\\,dt = ${a6===1?'':a6}t^3 - ${a7}t^2 + ${a3}t$$`,`The body changes direction at $t = ${b5}$ and $t = ${b4}$, so find each stage separately.`,
      `From $t = 0$ to $t = ${b5}$: $s = ${sv(b5)} = ${b7}$ m`,`From $t = ${b5}$ to $t = ${b4}$: $s = ${b8} - ${pb(b7)} = ${b9}$, a distance of ${b10} m`,`From $t = ${b4}$ to $t = ${a4}$: $s = ${b11} - ${pb(b8)} = ${b12}$ m`,`$$\\text{Total distance} = ${b7} + ${b10} + ${b12} = ${b13}\\text{ m}$$`]]]};
}}
