{id:'quad9',name:'Quadratics 9',sub:'Modelling a stone thrown from a cliff',gen(){
  const a1=R(20)+120,a5=R(3)+1,a4=a5*2;let a2=R(18)+41;if(a2===50)a2=39;a2/=10;
  const a3=rd(a2*a4,2),a6=a5**2,a7=rd(a6*a2,4),a8=rd(a1+a7,4);
  const b2=Math.sqrt(a3**2+4*a2*a1),b3=ab(rd((-a3+b2)/(2*a2),1)),b4=ab(rd((-a3-b2)/(2*a2),1)),c1=rd(b4**2+a1**2,4),c2=rd(Math.sqrt(c1),1);
  return{q:['A stone is thrown from the top of a cliff.',`The path of the stone can be modelled by the function $$h(x) = ${a1} + ${a3}x - ${a2}x^2,$$ where $x$ metres is the horizontal distance the stone travels and $h$ metres is the vertical height of the stone above ground level.`,
    {t:`a) Give a physical interpretation of the meaning of the constant term ${a1} in the model.`,m:1},
    {t:'b) Find, showing appropriate working, the maximum height of the stone above the ground.',m:3},
    {t:'c) Measured in a straight line, what is the distance from the point where the stone is thrown to the point where it lands on the ground?',m:2}],
  p:[['A','Constant term',[`The stone was thrown from a height of ${a1} metres.`]],
   ['B','Maximum height',[`$$h(x) = -${a2}(x^2 - ${a4}x) + ${a1}$$`,`$$h(x) = -${a2}\\left[(x - ${a5})^2 - ${a6}\\right] + ${a1}$$`,
    `$$h(x) = -${a2}(x - ${a5})^2 + ${a7} + ${a1}$$`,`$$h(x) = ${a8} - ${a2}(x - ${a5})^2$$`,`Maximum height $= ${a8}$ metres`]],
   ['C','Straight-line distance',['The stone hits the ground when $h(x) = 0$',`$$${a1} + ${a3}x - ${a2}x^2 = 0$$`,`$$x = ${b4},\\quad x \\ne -${b3}$$`,
    'Use Pythagoras to find the distance $d$ between where the stone is thrown and where it lands.',`$$d^2 = ${a1}^2 + ${b4}^2$$`,`$$d^2 = ${c1}$$`,`$$d = ${c2}\\text{ m}$$`]]]};
}}
