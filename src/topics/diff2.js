{id:'diff2',name:'Differentiation 2',sub:'Proof from first principles',gen(){
  const a1=R(4)+3,a2=a1*3,dx='\\delta x';
  return{q:[{t:`Prove, from first principles, that the derivative of $${a1}x^3$ is $${a2}x^2$.`,m:4}],
  p:[['A','Proof',[`$P = (x,\\ ${a1}x^3)$ and $Q = (x + ${dx},\\ ${a1}(x + ${dx})^3)$`,
    `$$\\text{Gradient of } PQ = \\frac{\\delta y}{${dx}} = \\frac{${a1}(x + ${dx})^3 - ${a1}x^3}{(x + ${dx}) - x}$$`,
    `$$= \\frac{${a1}\\left(x^3 + 3x^2${dx} + 3x(${dx})^2 + (${dx})^3\\right) - ${a1}x^3}{${dx}}$$`,
    `$$= \\frac{${a1}x^3 + ${a2}x^2${dx} + ${a2}x(${dx})^2 + ${a1}(${dx})^3 - ${a1}x^3}{${dx}}$$`,
    `$$= \\frac{${a2}x^2${dx} + ${a2}x(${dx})^2 + ${a1}(${dx})^3}{${dx}}$$`,
    `$$= \\frac{${dx}\\left[${a2}x^2 + ${a2}x${dx} + ${a1}(${dx})^2\\right]}{${dx}}$$`,
    `$$= ${a2}x^2 + ${a2}x${dx} + ${a1}(${dx})^2$$`,
    `$$\\frac{dy}{dx} = \\lim_{${dx} \\to 0}\\left(${a2}x^2 + ${a2}x${dx} + ${a1}(${dx})^2\\right) = ${a2}x^2$$`]]]};
}}
