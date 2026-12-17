{id:'diffeq4',name:'Differential Equations 4',sub:'Cooling: θ = A + Be^(−kt)',gen(){
  const A=RI(15,24),D0=RI(50,75),th0=A+D0,fr1=[0.8,0.75,0.6,0.5,0.4][R(5)],D1=Math.round(D0*fr1),th1=A+D1,t1=RI(4,12),k=Math.log(D0/D1)/t1,D2=Math.max(2,Math.round(D1*RI(2,6)/10)),th2=A+D2,t2=Math.log(D0/D2)/k;
  return{q:[`A cup of tea is placed in a room where the temperature is ${A}°C. The temperature of the tea, $\\theta$°C, $t$ minutes later satisfies`,`$$\\frac{d\\theta}{dt} = -k(\\theta - ${A})$$`,
    `where $k$ is a positive constant. Initially the tea is at ${th0}°C.`,{t:`a) Show that $\\theta = ${A} + ${D0}e^{-kt}$`,m:4},{t:`b) After ${t1} minutes the temperature is ${th1}°C. Find the value of $k$ to 4 decimal places.`,m:2},
    {t:`c) Find how long it takes for the tea to cool to ${th2}°C.`,m:2},{t:'d) State the temperature the tea approaches in the long term.',m:1}],
  p:[['A','Solve',['Separate the variables:',`$$\\int \\frac{1}{\\theta - ${A}}\\,d\\theta = \\int -k\\,dt$$`,`$$\\ln(\\theta - ${A}) = -kt + c$$`,`$$\\theta - ${A} = Be^{-kt}$$`,`When $t = 0$: $${th0} - ${A} = B$, so $B = ${D0}$`,`$$\\theta = ${A} + ${D0}e^{-kt}$$`]],
   ['B','Find k',[`$$${th1} = ${A} + ${D0}e^{-${t1}k}$$`,`$$e^{-${t1}k} = ${fr(D1,D0)}$$`,`$$k = \\frac{1}{${t1}}\\ln\\left(${fr(D0,D1)}\\right) = ${fmtD(k,4)}$$`]],
   ['C','Time',[`$$${A} + ${D0}e^{-kt} = ${th2} \\;\\Rightarrow\\; e^{-kt} = ${fr(D2,D0)}$$`,`$$t = \\frac{\\ln\\left(${fr(D0,D2)}\\right)}{k} = ${fmtD(t2,1)}\\text{ minutes}$$`]],
   ['D','Long term',[`As $t \\to \\infty$, $e^{-kt} \\to 0$, so $\\theta \\to ${A}$°C (room temperature).`]]]};
}}
