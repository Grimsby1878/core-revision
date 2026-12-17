{id:'suvat3',name:'SUVAT 3',sub:'Catching up: one accelerates, one has constant speed',gen(){
  const a=[0.5,0.8,1,1.2,1.5,2,2.5][R(7)],V=RI(4,16),T=2*V/a,f=x=>String(+x.toFixed(2)),gap=V*V/(2*a);
  return{q:[`A car P is at rest at a point O on a straight road. At the instant that P starts to move with constant acceleration ${a} m s⁻², a lorry Q passes O moving at a constant speed of ${V} m s⁻¹ in the same direction.`,
    {t:'a) Find the time taken for P to catch up with Q.',m:3},{t:'b) Find the speed of P at that moment.',m:1},{t:'c) Find the distance from O when P catches Q.',m:1},
    {t:'d) Find the greatest distance between P and Q before P catches up.',m:3}],
  p:[['A','Catch up',['Both have travelled the same distance at time $t$:',`$$\\text{P: } s = \\tfrac{1}{2}(${a})t^2,\\quad \\text{Q: } s = ${V}t$$`,`$$${f(a/2)}t^2 = ${V}t$$`,`$$t(${f(a/2)}t - ${V}) = 0 \\;\\Rightarrow\\; t = \\frac{${V}}{${f(a/2)}} = ${f(T)}\\text{ s}$$`]],
   ['B','Speed of P',[`$$v = u + at = 0 + ${a} \\times ${f(T)} = ${f(a*T)}\\text{ m s}^{-1}$$`]],
   ['C','Distance',[`$$s = ${V} \\times ${f(T)} = ${f(V*T)}\\text{ m}$$`]],
   ['D','Greatest gap',['The gap grows while Q is faster than P, so it is greatest when the speeds are equal:',`$$${a}t = ${V} \\;\\Rightarrow\\; t = ${f(V/a)}\\text{ s}$$`,
    `$$\\text{Gap} = ${V}t - \\tfrac{1}{2}(${a})t^2 = ${V} \\times ${f(V/a)} - ${f(a/2)} \\times ${f(V/a)}^2 = ${f(gap)}\\text{ m}$$`]]]};
}}
