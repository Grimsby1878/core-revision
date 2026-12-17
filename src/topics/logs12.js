{id:'logs12',name:'Logs 12',sub:'y = axⁿ from a log-log straight line',gen(){
  const a=[2,3,4,5,6,8,12,20][R(8)],n=[0.5,1.5,2,2.5,-0.5,-1,3][R(7)],c=rd(Math.log10(a),3),X1=RI(1,4)/2,Y1=rd(c+n*X1,3),xv=RI(2,30),yv=a*xv**n;
  return{q:['The variables $x$ and $y$ satisfy $y = ax^n$, where $a$ and $n$ are constants.','A graph of $\\log_{10} y$ against $\\log_{10} x$ is a straight line.',`It passes through the points $(0, ${c})$ and $(${X1}, ${Y1})$.`,
    {t:'a) Show that $\\log_{10} y = \\log_{10} a + n\\log_{10} x$',m:2},{t:'b) Find the values of $a$ and $n$.',m:3},{t:`c) Use the model to find $y$ when $x = ${xv}$.`,m:1}],
  p:[['A','Take logs',['$$\\log_{10} y = \\log_{10}(ax^n) = \\log_{10} a + \\log_{10} x^n$$','$$= \\log_{10} a + n\\log_{10} x$$','This has the form $Y = c + mX$, a straight line.']],
   ['B','Find a and n',[`Gradient: $n = \\frac{${Y1} - ${c}}{${X1} - 0} = ${n}$`,`Intercept: $\\log_{10} a = ${c} \\;\\Rightarrow\\; a = 10^{${c}} = ${fmtD(10**c,2)} \\approx ${a}$`]],
   ['C','Use the model',[`$$y = ${a} \\times ${xv}^{${n}} = ${Number(yv.toPrecision(4))}$$`]]]};
}}
