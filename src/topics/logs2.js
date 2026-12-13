{id:'logs2',name:'Logs 2',sub:'Car value model with e',gen(){
  const a1=(R(15)+25)*1000,a2=R(8)+11,a3=(R(5)+2)*1000,a4=(R(8)+8)*1000,b1=a1+a3,b3=a1*a2/100,k=`0.${a2}`;
  const c1=a4-a3,c2=gcd(c1,a1),d1=c1/c2,d2=a1/c2,d5=rd(-Math.log(d1/d2)/(a2/100),1),f=`\\frac{${d1}}{${d2}}`;
  return{q:['The value $V$, in £, of a car $t$ years after purchase can be modelled by the equation',
    `$$V = ${a1}e^{-${k}t} + ${a3},\\quad t \\ge 0$$`,
    {t:'a) State the initial value of the car.',m:1},{t:`b) Interpret the meaning of the ${a3} in the model.`,m:1},
    {t:'c) Find $\\dfrac{dV}{dt}$ and state how it shows that the value of the car decreases over time.',m:2},
    {t:`d) Work out how many years it takes until the value of the car is £${a4}.`,m:3}],
  p:[['A','Initial value',[`$$V = ${a1}e^{0} + ${a3}$$`,`$V = £${b1}$ initially`]],
   ['B','Meaning of '+a3,[`£${a3} is the minimum value of the car. It won't fall below this value.`]],
   ['C','dV/dt',[`$$\\frac{dV}{dt} = -${b3}e^{-${k}t}$$`,'$\\dfrac{dV}{dt}$ is always negative (a decreasing function), so the value of the car is always decreasing.']],
   ['D','Time to reach £'+a4,[`$$${a1}e^{-${k}t} + ${a3} = ${a4}$$`,`$$e^{-${k}t} = ${f}$$`,`$$\\ln e^{-${k}t} = \\ln\\left(${f}\\right)$$`,
    `$$-${k}t = \\ln\\left(${f}\\right)$$`,`$$t = \\ln\\left(${f}\\right) \\div (-${k})$$`,`$$t = ${d5}\\text{ years}$$`]]]};
}}
