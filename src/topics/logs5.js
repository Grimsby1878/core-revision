{id:'logs5',name:'Logs 5',sub:'Plant height model with a limit',gen(){
  let a1=10,a2=10,a3;while(a1%10===0||a2%10===0){a1=R(30)+20;a2=R(10)+10;a3=R(4)+2}
  a1/=10;a2/=10;a3/=10;const a4=R(4)+3,b1=rd(a1-a2,1),b2=rd(a2*a3,2),b3=rd(a3*a4,1),b4=rd(Math.exp(-b3)*b2,4),c1=rd(b4*100,2);
  return{q:['The height $h$ metres of a plant, $t$ years after it was first measured, is modelled by the equation',
    `$$h = ${a1} - ${a2}e^{-${a3}t},\\quad t > 0$$`,'Using the model:',
    {t:'a) Find the height of the plant when it was first measured.',m:2},
    {t:`b) Show that, exactly ${a4} years after it was measured, the plant was growing at ${c1} cm per year.`,m:4},
    'According to the model, there is a limit to the height that this plant can grow.',{t:'c) Deduce the value of this limit.',m:1}],
  p:[['A','Initial height',['When first measured, $t = 0$, therefore $e^0 = 1$',`Initial height $= ${a1} - ${a2} = ${b1}$ m`]],
   ['B','Rate of growth',['The plant was growing, hence find the rate of change $\\dfrac{dh}{dt}$',`$$\\frac{dh}{dt} = ${b2}e^{-${a3}t}$$`,`$t = ${a4}$`,
    `$$\\frac{dh}{dt} = ${b2}e^{-${b3}}$$`,`$$\\frac{dh}{dt} = ${b4}\\text{ m} = ${c1}\\text{ cm per year}$$`]],
   ['C','Limit',[`The second part of the equation will never go below zero, nor will it ever be greater than ${a2}.`,`So the greatest height will be ${a1} m.`]]]};
}}
