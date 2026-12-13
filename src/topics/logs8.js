{id:'logs8',name:'Logs 8',sub:'Two precious metals: equal rates of change',gen(){
  const a1=(R(5)+10)*10,a2=(R(4)+2)*10;let a3=0,a4=0,a5=99;while(!(a3>a4&&a5<10)){a3=R(4)+3;a4=R(4)+3;a5=a3+a4}
  const b1=2*(a1+a2),b2=rd(a3/100*a2,3),b3=rd(a4/100*b1,3),b4=rd(b3/b2,3),b7=rd(Math.log(b4)/(a5/100),1),kA=`0.0${a3}`,kB=`0.0${a4}`,kC=`0.0${a5}`;
  return{q:['The prices of two precious metals are being monitored.','The price per gram of metal A, £$V_A$, is modelled by the equation',
    `$$V_A = ${a1} + ${a2}e^{${kA}t}$$`,'where $t$ is the number of months after monitoring began.','The price per gram of metal B, £$V_B$, is modelled by the equation',
    `$$V_B = pe^{-${kB}t}$$`,'where $p$ is a positive constant and $t$ is the number of months after monitoring began.',
    'Given that $V_B = 2V_A$ when $t = 0$,',{t:'a) find the value of $p$.',m:2},
    'When $t = T$, the rate of increase in the price per gram of metal A was equal to the rate of decrease in the price per gram of metal B.',
    {t:'b) Find the value of $T$, giving your answer to one decimal place.',m:4}],
  p:[['A','Value of p',['$t = 0$',`$$pe^0 = 2(${a1} + ${a2}e^0)$$`,`$$p = ${b1}$$`]],
   ['B','Value of T',[`For metal A, $\\dfrac{dV}{dt} = ${b2}e^{${kA}t}$`,`For metal B, $\\dfrac{dV}{dt} = -${b3}e^{-${kB}t}$`,'Rate of increase of A = rate of decrease of B',
    `$$${b2}e^{${kA}T} = ${b3}e^{-${kB}T}$$`,`$$\\frac{e^{${kA}T}}{e^{-${kB}T}} = ${b4}$$`,`$$e^{${kA}T} \\times e^{${kB}T} = ${b4}$$`,`$$e^{${kC}T} = ${b4}$$`,
    `$$${kC}T = \\ln(${b4})$$`,`$$T = \\ln(${b4}) \\div ${kC}$$`,`$$T = ${b7}\\text{ months}$$`]]]};
}}
