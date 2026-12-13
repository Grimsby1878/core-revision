{id:'p_var2',subj:'phys',name:'Variable Acceleration 2',sub:'Acceleration proportional to (a − t²): find the displacement',gen(){
  let a1,a2,n;do{a1=R(5)+5;a2=R(4)+3;n=3*a1*a2-a2**3}while(n<=0);
  const a3=R(8)+5,k=3*a3/n,kf=fr(3*a3,n),b2=rd(k,2),b3=nf(a1/2);
  return{q:['A particle P moves along a straight line. Initially, P is at rest at a point O on the line.',`At time $t$ seconds (where $t \\ge 0$), the acceleration of P is proportional to $(${a1} - t^2)$ and the displacement of P from O is $s$ metres.`,`When $t = ${a2}$, the velocity of P is ${a3} m s⁻¹.`,{t:'Find an expression for the displacement in terms of $t$.',m:7}],
  p:[['A','Displacement',[`$$a = k(${a1} - t^2)$$`,`$$v = \\int k(${a1} - t^2)\\,dt = k\\left(${a1}t - \\tfrac{1}{3}t^3\\right) + c$$`,'When $t = 0$, $v = 0$ (initially at rest), so $c = 0$.',
      `When $t = ${a2}$, $v = ${a3}$:`,`$$k\\left(${a1} \\times ${a2} - \\tfrac{1}{3} \\times ${a2}^3\\right) = ${a3}$$`,`$$k = ${kf}${Number.isInteger(k)?'':` \\approx ${b2}`}$$`,
      `$$s = \\int ${kf}\\left(${a1}t - \\tfrac{1}{3}t^3\\right)dt = ${kf}\\left(${b3}t^2 - \\tfrac{1}{12}t^4\\right) + c$$`,'When $t = 0$, $s = 0$ (initially at O), so $c = 0$.',`$$s = ${kf}\\left(${b3}t^2 - \\tfrac{1}{12}t^4\\right)$$`]]]};
}}
