{id:'suvat4',name:'SUVAT 4',sub:'Speed-time graph: find the time at constant speed',gen(){
  const V=RI(6,25),t1=RI(4,15),t3=RI(3,12),T=RI(10,60),D=V*(t1/2+T+t3/2),f=x=>String(+x.toFixed(2)),tot=t1+T+t3;
  const fig=geo({x:[-tot*0.08,tot*1.08],y:[-V*0.25,V*1.3],segs:[[0,0,tot*1.05,0],[0,0,0,V*1.25],[0,0,t1,V],[t1,V,t1+T,V],[t1+T,V,tot,0],[0,V,t1,V,1]],
    pts:[],txt:[[-tot*0.02,V,`${V}`,'end'],[t1/2,-V*0.12,`${t1}`],[t1+T/2,-V*0.12,'T'],[t1+T+t3/2,-V*0.12,`${t3}`],[tot*1.05,-V*0.12,'t (s)','end'],[tot*0.02,V*1.2,'v (m/s)','start']]});
  return{q:[`A train starts from rest at station A. It accelerates uniformly for ${t1} s until its speed is ${V} m s⁻¹. It then travels at this constant speed for $T$ seconds, and then decelerates uniformly for ${t3} s, coming to rest at station B.`,
    {t:'a) Sketch a speed-time graph for the journey.',m:2},`The distance from A to B is ${f(D)} m.`,{t:'b) Find the value of $T$.',m:3},{t:'c) Find the deceleration of the train.',m:1},{t:'d) Find the average speed for the whole journey.',m:2}],
  p:[['A','Graph',['A trapezium shape: up, flat, down.',{html:fig}]],
   ['B','Find T',['Distance = area under the graph (a trapezium):',`$$\\tfrac{1}{2} \\times ${t1} \\times ${V} + ${V}T + \\tfrac{1}{2} \\times ${t3} \\times ${V} = ${f(D)}$$`,`$$${f(V*t1/2)} + ${V}T + ${f(V*t3/2)} = ${f(D)}$$`,
    `$$${V}T = ${f(V*T)} \\;\\Rightarrow\\; T = ${T}$$`]],
   ['C','Deceleration',[`$$\\text{Gradient} = \\frac{${V}}{${t3}} = ${f(V/t3)}\\text{ m s}^{-2}$$`]],
   ['D','Average speed',[`$$\\frac{\\text{total distance}}{\\text{total time}} = \\frac{${f(D)}}{${tot}} = ${f(D/tot)}\\text{ m s}^{-1}$$`]]]};
}}
