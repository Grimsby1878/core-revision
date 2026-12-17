{id:'bin5',name:'Binomial 5',sub:'Find n and k from two coefficients',gen(){
  const n=RI(4,12),k=RI(1,4)*(R(3)?1:-1),A=n*k,B=n*(n-1)*k*k/2,C=n*(n-1)*(n-2)/6*k**3;
  return{q:[`In the binomial expansion of $(1 + kx)^n$, where $n$ is a positive integer and $k$ is a constant,`,`the coefficient of $x$ is ${A} and the coefficient of $x^2$ is ${B}.`,
    {t:'a) Find the values of $n$ and $k$.',m:5},{t:'b) Find the coefficient of $x^3$.',m:2}],
  p:[['A','n and k',['$$(1 + kx)^n = 1 + nkx + \\frac{n(n-1)}{2}k^2x^2 + \\frac{n(n-1)(n-2)}{3!}k^3x^3 + \\dots$$',`$$nk = ${A}\\quad\\text{and}\\quad \\frac{n(n-1)}{2}k^2 = ${B}$$`,
    `From the first: $k = \\frac{${A}}{n}$. Substitute:`,`$$\\frac{n(n-1)}{2} \\times \\frac{${A*A}}{n^2} = ${B}$$`,`$$${A*A}(n - 1) = ${2*B}n$$`,`$$${A*A}n - ${A*A} = ${2*B}n$$`,`$$${A*A-2*B}n = ${A*A}$$`,
    `$$n = ${n}$$`,`$$k = \\frac{${A}}{${n}} = ${k}$$`]],
   ['B','Coefficient of x³',[`$$\\binom{${n}}{3}k^3 = ${n*(n-1)*(n-2)/6} \\times ${neg(k)}^3 = ${C}$$`]]]};
}}
