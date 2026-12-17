{id:'diffeq3',name:'Differential Equations 3',sub:'Exponential growth model: find k and predict',gen(){
  const ctx=[['bacteria','hours'],['rabbits','years'],['followers of a website','weeks'],['fish in a lake','months']][R(4)],P0=100*RI(2,50),ra=RI(12,25)/10,P1=Math.round(P0*ra),T1=RI(2,6),T2=T1+RI(2,6),k=Math.log(P1/P0)/T1;
  const M=RI(3,8)*P0,tm=Math.log(M/P0)/k,fq=fr(P1,P0),fm=fr(M,P0),it=T1===1?'':`\\frac{1}{${T1}}`;
  return{q:[`The number of ${ctx[0]}, $P$, at time $t$ ${ctx[1]} is modelled by`,'$$\\frac{dP}{dt} = kP$$',`where $k$ is a positive constant. Initially $P = ${P0}$.`,
    {t:`a) Solve the differential equation to show that $P = ${P0}e^{kt}$`,m:4},{t:`b) Given that $P = ${P1}$ when $t = ${T1}$, find the exact value of $k$.`,m:2},
    {t:`c) Use the model to predict the value of $P$ when $t = ${T2}$.`,m:1},{t:`d) Find the time when $P$ first reaches ${M}.`,m:2}],
  p:[['A','Solve',['Separate the variables:','$$\\int \\frac{1}{P}\\,dP = \\int k\\,dt$$','$$\\ln P = kt + c$$','$$P = e^{kt + c} = Ae^{kt}$$',`When $t = 0$, $P = ${P0}$ so $A = ${P0}$`,`$$P = ${P0}e^{kt}$$`]],
   ['B','Find k',[`$$${P1} = ${P0}e^{${T1}k}$$`,`$$e^{${T1}k} = ${fq}$$`,`$$k = ${it}\\ln ${fq.includes('frac')?`\\left(${fq}\\right)`:fq} = ${fmtD(k,4)}$$`]],
   ['C','Predict',[`$$P = ${P0}e^{${fmtD(k,4)} \\times ${T2}} = ${Math.round(P0*Math.exp(k*T2))}$$`,'(to the nearest whole number)']],
   ['D','Time',[`$$${P0}e^{kt} = ${M} \\;\\Rightarrow\\; e^{kt} = ${fm}$$`,`$$t = \\frac{\\ln ${fm}}{k} = ${fmtD(tm,2)}\\text{ ${ctx[1]}}$$`]]]};
}}
