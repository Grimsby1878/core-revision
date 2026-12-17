{id:'diffeq6',name:'Differential Equations 6',sub:'Draining tank: dV/dt = −k√V',gen(){
  const s0=RI(8,20),s1=RI(3,s0-3),t1=RI(2,12),V0=s0*s0,V1=s1*s1,k=frc(2*(s0-s1),t1),T=frc(s0*t1,s0-s1);
  return{q:[`Water drains from a tank. The volume of water, $V$ m³, at time $t$ hours is modelled by`,'$$\\frac{dV}{dt} = -k\\sqrt{V}$$',`where $k$ is a positive constant. Initially $V = ${V0}$, and after ${t1} hours $V = ${V1}$.`,
    {t:'a) Solve the differential equation to show that $2\\sqrt{V} = '+(2*s0)+' - kt$',m:4},{t:'b) Find the value of $k$.',m:2},{t:'c) Find how long it takes for the tank to empty, according to the model.',m:2}],
  p:[['A','Solve',['Separate the variables:','$$\\int V^{-\\frac{1}{2}}\\,dV = \\int -k\\,dt$$','$$2V^{\\frac{1}{2}} = -kt + c$$',`When $t = 0$, $V = ${V0}$: $2 \\times ${s0} = c$, so $c = ${2*s0}$`,`$$2\\sqrt{V} = ${2*s0} - kt$$`]],
   ['B','Find k',[`$$2\\sqrt{${V1}} = ${2*s0} - ${t1}k$$`,`$$${2*s1} = ${2*s0} - ${t1}k \\;\\Rightarrow\\; k = ${fTx(k)}$$`]],
   ['C','Empty',['Empty when $V = 0$:',`$$0 = ${2*s0} - ${fTx(k)}t$$`,`$$t = ${fTx(T)}${T[1]===1?'':` = ${fmtD(T[0]/T[1],2)}`}\\text{ hours}$$`]]]};
}}
