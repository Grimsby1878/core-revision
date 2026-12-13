{id:'diff12',name:'Differentiation 12',sub:'Minimising the cost of a drinks can',gen(){
  const a1=R(10)+350,a2=R(3)+3,a3=R(3)+7,b1=a1*2,b2=rd((a2+a3)/100,2),b3=rd(b1*(a2/100),2),b4=rd(b2*2,2);
  const b7=rd((b3/(b4*Math.PI))**(1/3),2),b8=rd(b3*2,2),b11=rd(b4*Math.PI+b8/b7**3,2),c3=rd(b2*Math.PI*b7**2+b3/b7,2);
  return{q:['A company makes drinks containers out of metal.',`The containers are modelled as closed cylinders with base radius $r$ cm and height $h$ cm, and the capacity of each container is ${a1} cm³.`,
    'The metal used',`• for the circular base and curved side costs 0.0${a2} pence per cm²`,`• for the circular top costs 0.0${a3} pence per cm²`,'Both metals are of negligible thickness.',
    {t:`a) Show that the total cost, $C$ pence, of the metal for one container is given by $$C = ${b2}\\pi r^2 + \\frac{${b3}}{r}$$`,m:4},
    {t:'b) Use calculus to find the value of $r$ for which $C$ is a minimum.',m:4},{t:'c) Using the second derivative, prove that the cost is minimised for the value of $r$ found in part b).',m:2},
    {t:'d) Hence find the minimum value of $C$.',m:2}],
  p:[['A','Cost',['$$V = \\pi r^2h$$',`$$\\pi r^2h = ${a1}$$`,`$$h = \\frac{${a1}}{\\pi r^2}$$`,'$$\\text{Surface area} = \\pi r^2 + 2\\pi rh + \\pi r^2$$',
    `$$= \\pi r^2 + 2\\pi r\\times \\frac{${a1}}{\\pi r^2} + \\pi r^2 = \\pi r^2 + \\frac{${b1}}{r} + \\pi r^2$$`,
    `$$C = \\pi r^2\\times 0.0${a3} + \\frac{${b1}}{r}\\times 0.0${a2} + \\pi r^2\\times 0.0${a2}$$`,`$$C = ${b2}\\pi r^2 + \\frac{${b3}}{r}$$`]],
   ['B','Minimum',[`$$\\frac{dC}{dr} = ${b4}\\pi r - \\frac{${b3}}{r^2}$$`,`$$${b4}\\pi r - \\frac{${b3}}{r^2} = 0$$`,`$$${b4}\\pi r^3 - ${b3} = 0$$`,`$$r^3 = \\frac{${b3}}{${b4}\\pi}$$`,`$$r = ${b7}$$`]],
   ['C','Second derivative',[`$$\\frac{d^2C}{dr^2} = ${b4}\\pi + \\frac{${b8}}{r^3}$$`,`When $r = ${b7}$, $\\dfrac{d^2C}{dr^2} = ${b11}$`,'As $\\dfrac{d^2C}{dr^2} > 0$, this value of $r$ gives the minimum cost.']],
   ['D','Minimum cost',[`When $r = ${b7}$:`,`$$C = ${b2}\\pi (${b7})^2 + \\frac{${b3}}{${b7}}$$`,`$$C = ${c3}\\text{ pence}$$`]]]};
}}
