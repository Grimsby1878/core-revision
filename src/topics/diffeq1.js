{id:'diffeq1',name:'Differential Equations 1',sub:'General solution by separating variables',gen(){
  const a1=R(5)+2;
  return{q:['Find the general solution to the differential equation',`$$e^{x + y}\\frac{dy}{dx} = ${a1}x + xe^y$$`,{t:'giving your answer in the form $\\ln|g(y)| = f(x)$.',m:6}],
  p:[['A','General solution',[`$$e^x \\times e^y\\frac{dy}{dx} = x(${a1} + e^y)$$`,`$$\\frac{e^y}{${a1} + e^y}\\,dy = \\frac{x}{e^x}\\,dx$$`,`$$\\int \\frac{e^y}{${a1} + e^y}\\,dy = \\int xe^{-x}\\,dx$$`,
    "By parts: $\\displaystyle\\int uv' = uv - \\int vu'$",gridHtml([['u = x',"v' = e^{-x}"],["u' = 1",'v = -e^{-x}']]),'$$\\int xe^{-x}\\,dx = -xe^{-x} + \\int e^{-x}\\,dx = -xe^{-x} - e^{-x} = -e^{-x}(x + 1)$$',
    `$$\\ln(${a1} + e^y) = -e^{-x}(x + 1) + c$$`]]]};
}}
