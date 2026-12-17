{id:'suvat2',name:'SUVAT 2',sub:'Accelerate then brake: time and distance',gen(){
  const u=RI(2,10),v=u+2*RI(2,8),a=[0.5,1,1.5,2,2.5][R(5)],s=(v*v-u*u)/(2*a),d=[2,2.5,4,5][R(4)],t1=(v-u)/a,t2=v/d,s2=v*v/(2*d);
  const f=x=>String(+x.toFixed(2));
  return{q:[`A car moves along a straight road with constant acceleration. It passes point A with speed ${u} m s⁻¹ and point B with speed ${v} m s⁻¹, where AB = ${f(s)} m.`,
    {t:'a) Find the acceleration of the car.',m:2},{t:'b) Find the time taken to travel from A to B.',m:2},
    `At B the driver brakes and the car decelerates uniformly at ${d} m s⁻², coming to rest at the point C.`,{t:'c) Find the distance BC.',m:2},{t:'d) Find the total time taken to travel from A to C.',m:2}],
  p:[['A','Acceleration',[`$u = ${u}$, $v = ${v}$, $s = ${f(s)}$`,'$$v^2 = u^2 + 2as$$',`$$${v}^2 = ${u}^2 + 2a(${f(s)})$$`,`$$a = \\frac{${v*v} - ${u*u}}{${f(2*s)}} = ${a}\\text{ m s}^{-2}$$`]],
   ['B','Time A to B',['$$v = u + at$$',`$$${v} = ${u} + ${a}t \\;\\Rightarrow\\; t = ${f(t1)}\\text{ s}$$`]],
   ['C','Distance BC',[`$u = ${v}$, $v = 0$, $a = -${d}$`,'$$v^2 = u^2 + 2as$$',`$$0 = ${v*v} - ${2*d}s \\;\\Rightarrow\\; s = ${f(s2)}\\text{ m}$$`]],
   ['D','Total time',[`$$0 = ${v} - ${d}t \\;\\Rightarrow\\; t = ${f(t2)}\\text{ s}$$`,`$$\\text{Total} = ${f(t1)} + ${f(t2)} = ${f(t1+t2)}\\text{ s}$$`]]]};
}}
