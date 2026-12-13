{id:'eq7',name:'Equations 7',sub:'Modelling the height of a sea bird',gen(){
  const b1=R(10)+15,b2=(R(5)+2)/10,a2=4,a4=9,a1=rd(b1-b2*8,1),a3=rd(b1-b2*27,1),a5=8,a6=27,b3=rd(a1-a3,2),b4=19;
  const c2=rd((b1/b2)**(2/3),1);
  return{q:['A scientist is monitoring the flight of sea birds after they leave their nests on a cliff.','The height above the sea, $h$ metres, of one of the birds is modelled by the equation',
    '$$h = A - Bt^{1.5},\\quad h \\ge 0,\\quad 0 \\le t \\le T$$','where $t$ seconds is the time after the bird leaves its nest and $A$, $B$ and $T$ are positive constants.','Given that',
    `• the bird was ${a1} m above the sea exactly ${a2} seconds after leaving its nest`,`• the bird was ${a3} m above the sea exactly ${a4} seconds after leaving its nest`,
    {t:'a) find a complete equation for the model.',m:4},'Find, according to the model,',{t:"b) the height of the bird's nest above the sea",m:1},{t:'c) the limitation on the value of $T$.',m:2}],
  p:[['A','Equation of the model',[`$$${a1} = A - B\\times ${a2}^{1.5}$$`,`$$${a3} = A - B\\times ${a4}^{1.5}$$`,`$$${a1} = A - ${a5}B$$`,`$$${a3} = A - ${a6}B$$`,
    'Solving simultaneously (subtract):',`$$${b3} = ${b4}B \\text{ therefore } B = ${b2}$$`,`$$A = ${b1}$$`,`$$h = ${b1} - ${b2}t^{1.5}$$`]],
   ['B','Height of nest',[`When $t = 0$, $h = ${b1}$`,`Height of the nest $= ${b1}$ metres`]],
   ['C','Limit on T',['$$h \\ge 0$$',`$$${b1} - ${b2}t^{1.5} \\ge 0$$`,`$$t^{1.5} \\le \\frac{${b1}}{${b2}}$$`,`$$t \\le ${c2}$$`,`$$T \\le ${c2}$$`]]]};
}}
