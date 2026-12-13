{id:'quad4',name:'Quadratics 4',sub:'Modelling a thrown spear',gen(){
  let a1,a2,a3,a4,b1,b2,b3,b4;
  do{a1=(R(20)+40)/10;a2=R(3)+3;a3=(R(400)+100)/10;a4=rd(a1*a2,2);b1=rd(a4**2+4*a1*a3,3);b2=Math.sqrt(a4**2+4*a1*a3);
    b3=rd((a4-b2)/(2*a1),2);b4=rd((a4+b2)/(2*a1),2)}while(!(b3<0&&b4>0));
  const c1=rd(a2/2,1),c2=rd(c1**2,4),c3=rd(a1*c2,4),c4=rd(c3+a3,4);
  return{q:['A spear is thrown over level ground from the top of a tower.','The height, in metres, of the spear above the ground after $t$ seconds is modelled by the function',
    `$$h(t) = ${a3} + ${a4}t - ${a1}t^2,\\quad t \\ge 0$$`,
    {t:`a) Interpret the meaning of the constant term ${a3} in the model.`,m:1},
    {t:'b) After how many seconds does the spear hit the ground?',m:3},
    {t:'c) Write $h(t)$ in the form $A - B(t - C)^2$, where $A$, $B$ and $C$ are constants to be found.',m:3},
    {t:'d) Hence, or otherwise, find the maximum height of the spear above the ground and the time at which this maximum height is reached.',m:2}],
  p:[['A','Constant term',[`The tower is ${a3} metres tall, as this is the height when $t = 0$.`]],
   ['B','Hits the ground',['Solve $h(t) = 0$',`$$${a3} + ${a4}t - ${a1}t^2 = 0$$`,
    `$$t = \\frac{-${a4} \\pm \\sqrt{${a4}^2 - 4\\times (-${a1})\\times ${a3}}}{2\\times (-${a1})}$$`,`$$t = \\frac{-${a4} \\pm \\sqrt{${b1}}}{-${rd(2*a1,1)}}$$`,
    `$$t \\ne ${b3},\\quad t = ${b4}\\text{ s}$$`]],
   ['C','Completed square',[`$$h(t) = -${a1}\\left[t^2 - ${a2}t\\right] + ${a3}$$`,`$$h(t) = -${a1}\\left[(t - ${c1})^2 - ${c2}\\right] + ${a3}$$`,
    `$$h(t) = -${a1}(t - ${c1})^2 + ${c3} + ${a3}$$`,`$$h(t) = -${a1}(t - ${c1})^2 + ${c4}$$`,`$$h(t) = ${c4} - ${a1}(t - ${c1})^2$$`]],
   ['D','Maximum height',[`Maximum height $= ${c4}$ m`,`reached at $t = ${c1}$ s`]]]};
}}
