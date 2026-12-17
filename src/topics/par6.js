{id:'par6',name:'Parametric Equations 6',sub:'Tangents parallel to the axes',gen(){
  let a,b;do{a=RI(-3,3);b=RI(1,3)}while(!(ab(a)!==b));
  const X=t=>t*t-2*a*t,Y=t=>t**3-3*b*b*t,xs=poly([[1,'t^2'],[-2*a,'t']]),ys=poly([[1,'t^3'],[-3*b*b,'t']]),dx=poly([[2,'t'],[-2*a,'']]),dy=poly([[3,'t^2'],[-3*b*b,'']]);
  return{q:['A curve has parametric equations',`$$x = ${xs},\\quad y = ${ys}$$`,{t:'a) Find $\\frac{dy}{dx}$ in terms of $t$.',m:3},{t:'b) Find the coordinates of the points where the tangent to the curve is parallel to the $x$-axis.',m:3},
    {t:'c) Find the coordinates of the point where the tangent is parallel to the $y$-axis.',m:2}],
  p:[['A','dy/dx',[`$$\\frac{dx}{dt} = ${dx},\\quad \\frac{dy}{dt} = ${dy}$$`,`$$\\frac{dy}{dx} = \\frac{${dy}}{${dx}}$$`]],
   ['B','Parallel to x-axis',['$\\frac{dy}{dt} = 0$ (and $\\frac{dx}{dt} \\ne 0$):',`$$3t^2 = ${3*b*b} \\;\\Rightarrow\\; t = \\pm ${b}$$`,`$t = ${b}$: $(${X(b)}, ${Y(b)})$`,`$t = ${-b}$: $(${X(-b)}, ${Y(-b)})$`]],
   ['C','Parallel to y-axis',['$\\frac{dx}{dt} = 0$:',`$$${dx} = 0 \\;\\Rightarrow\\; t = ${a}$$`,`Point: $(${X(a)}, ${Y(a)})$`]]]};
}}
