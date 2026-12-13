{id:'logs9',name:'Logs 9',sub:'Car value model V = c + Ae^(-kt)',gen(){
  const a1=(R(8)+11)*100,a2=(R(4)+20)*1000,a4=R(3)+2,a5=(R(700)+2100)/10000,a6=a2-a1,a3=Math.round(a1+a6*Math.exp(-a5*a4)),b1=a3-a1,b2=rd(b1/a6,6),k=rd(-Math.log(b2)/a4,4),b3=rd(a6*k,2);
  return{q:['The value of a car, £$V$, is modelled by the equation',`$$V = ${a1} + Ae^{-kt}$$`,'Given that:',
    `• the initial value of the car was £${a2}`,`• the value of the car was £${a3} when it was ${a4} years old`,
    {t:'a) find a complete equation for the model.',m:4},{t:`b) Show that the rate of change in the value of the car can be expressed in the form $\\dfrac{dV}{dt} = -k(V - ${a1})$`,m:3},
    {t:'c) State a limitation of this model.',m:1}],
  p:[['A','Equation of the model',[`When $t = 0$, $V = ${a1} + A$`,`$$${a2} = ${a1} + A$$`,`$$A = ${a6}$$`,`When $t = ${a4}$:`,`$$${a3} = ${a1} + ${a6}e^{-${a4}k}$$`,
    `$$${a6}e^{-${a4}k} = ${b1}$$`,`$$e^{-${a4}k} = ${b2}$$`,`$$-${a4}k = \\ln(${b2})$$`,`$$k = ${k}$$`,`$$V = ${a1} + ${a6}e^{-${k}t}$$`]],
   ['B','Rate of change',['Rate of change $= \\dfrac{dV}{dt}$',`$$\\frac{dV}{dt} = -${k} \\times ${a6}e^{-${k}t} = -${b3}e^{-${k}t}$$`,`$$V - ${a1} = ${a6}e^{-${k}t}$$`,
    `$$\\frac{dV}{dt} = -${k}(V - ${a1})$$`]],
   ['C','Limitation',[`The model says the value of the car will never fall below £${a1}, which may not be realistic (for example if the car is damaged or scrapped).`]]]};
}}
