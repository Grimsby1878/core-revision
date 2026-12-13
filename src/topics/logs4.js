{id:'logs4',name:'Logs 4',sub:'Pond weed exponential growth model',gen(){
  let a1=0,a2=0;while(a1===a2){a1=R(8)+2;a2=R(8)+2}
  const a3=R(4)+4,a4=(R(6)+60)*10,b2=rd(a1*a2/100,2),b3=rd(b2*Math.exp(a2/10*a3),4),c1=rd(a4/(a1/10),4),c3=rd(Math.log(a4/(a1/10))/(a2/10),2),c4=Math.round(c3*24),k=`0.${a2}`;
  return{q:['The growth of pond weed on the surface of a pond is being investigated.','The surface area of the pond covered by the weed, $A$ m², can be modelled by the equation',
    `$$A = 0.${a1}e^{${k}t}$$`,'where $t$ is the number of days after the start of the investigation.',
    {t:'a) State the surface area of the pond covered by weed at the start of the investigation.',m:1},
    {t:`b) Find the rate of increase of the surface area of the pond covered by the weed exactly ${a3} days after the start of the investigation.`,m:2},
    `Given that the pond has a surface area of ${a4} m²,`,
    {t:'c) find, to the nearest hour, the time taken, according to the model, for the surface of the pond to be fully covered by the weed.',m:4}],
  p:[['A','Initial area',[`Initial area $= 0.${a1}$ m², since $e^{${k}t} = 1$ when $t = 0$`]],
   ['B','Rate of increase',['Rate of increase $= \\dfrac{dA}{dt}$',`$$\\frac{dA}{dt} = ${b2}e^{${k}t}$$`,`When $t = ${a3}$:`,`$$\\frac{dA}{dt} = ${b2}e^{${k} \\times ${a3}}$$`,`$$\\frac{dA}{dt} = ${b3}\\text{ m}^2\\text{ per day}$$`]],
   ['C','Time to cover the pond',[`$$0.${a1}e^{${k}t} = ${a4}$$`,`$$e^{${k}t} = ${c1}$$`,`$$${k}t = \\ln ${c1}$$`,`$$t = \\ln ${c1} \\div ${k}$$`,`$$t = ${c3}\\text{ days}$$`,`$$t = ${c4}\\text{ hours}$$`]]]};
}}
