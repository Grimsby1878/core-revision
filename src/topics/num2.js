{id:'num2',name:'Numerical 2',sub:'Racing car speed: iteration for maximum',gen(){
  const a1=R(9)+11,a2=(R(4)+2)/10,a3=R(4)+6,T=Math.log(a1)/a2,b1=rd(T,1),b2=a1*10,b3=a2*10,b4=gcd(b3,10),b6=b3/b4,b5=10/b4,k=`${a2}`;
  const K=b6===1?`${b5}`:`\\frac{${b5}}{${b6}}`,it=t=>b5/b6*Math.log(b2/(b3*t+10));let t=a3;const ts=[];for(let i=0;i<30;i++){t=it(t);ts.push(t)}
  const V=x=>a1*x-x*Math.exp(a2*x),tm=ts[29],fig=graph({x:[-T*0.08,T*1.12],y:[-V(tm)*0.1,V(tm)*1.2],fns:[x=>x>=0&&x<=T?V(x):NaN],xl:'t',yl:'V',pts:[[T,0,'T',0,-8,'middle']]});
  return{q:['A racing car is driven along a straight road.','The figure shows a graph of the speed of the car as it travels along the road.',{html:fig},'The car starts from rest and is driven for $T$ seconds before stopping.',
    'The speed of the car is modelled by the equation',`$$V = ${a1}t - te^{${k}t},\\quad 0 \\le t \\le T$$`,'where $t$ is the time after the car starts to move.','According to the model,',{t:'a) find the value of $T$.',m:2},
    'b) show that the maximum speed of the car occurs when',{t:`$$t = ${K}\\ln\\left[\\frac{${b2}}{${b3}t + 10}\\right]$$`,m:4},'Using the iterative formula',`$$t_{n+1} = ${K}\\ln\\left[\\frac{${b2}}{${b3}t_n + 10}\\right],\\quad t_1 = ${a3}$$`,
    {t:'c) find the value of $t_3$ to 3 decimal places and, by repeated iteration, the time taken for the car to reach maximum speed.',m:3}],
  p:[['A','Value of T',['$V = 0$:',`$$${a1}t - te^{${k}t} = 0$$`,`$$t(${a1} - e^{${k}t}) = 0$$`,'$t = 0$ (the start) or',`$$e^{${k}t} = ${a1}$$`,`$$${k}t = \\ln ${a1}$$`,`$$T = ${b1}$$`]],
   ['B','Show that',['Maximum when $\\dfrac{dV}{dt} = 0$','Using the product rule on $te^{'+k+'t}$:',gridHtml([["u = t","u' = 1"],[`v = e^{${k}t}`,`v' = ${k}e^{${k}t}`]]),
    `$$\\frac{dV}{dt} = ${a1} - (${k}te^{${k}t} + e^{${k}t})$$`,`$$${a1} - e^{${k}t}(${k}t + 1) = 0$$`,`$$e^{${k}t} = \\frac{${a1}}{${k}t + 1} = \\frac{${b2}}{${b3}t + 10}$$`,
    `$$${k}t = \\ln\\left[\\frac{${b2}}{${b3}t + 10}\\right]$$`,`$$t = ${K}\\ln\\left[\\frac{${b2}}{${b3}t + 10}\\right]$$`]],
   ['C','Iteration',[`$$t_2 = ${K}\\ln\\left[\\frac{${b2}}{${b3} \\times ${a3} + 10}\\right] = ${rd(ts[0],4)}$$`,`$$t_3 = ${rd(ts[1],3)}$$`,`Maximum speed after ${rd(tm,2)} seconds`]]]};
}}
