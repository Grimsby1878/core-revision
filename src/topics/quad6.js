{id:'quad6',name:'Quadratics 6',sub:'Inequalities for a shaded region',gen(){
  const a1=R(3)+2,a2=R(4)+4,a3=R(4)+10,a4=R(5)+2,b1=a1*a3*(a3-a2),b2=b1-a4*a3;
  return{q:['The figure shows a sketch of a curve $C$ and a straight line $L$.',{html:regionSvg(a1,a2,a3,a4,b2,b1)},'Given that',
    '• $C$ has equation $y = f(x)$, where $f(x)$ is a quadratic expression in $x$',
    `• $C$ crosses the $x$-axis at $0$ and ${a2}`,
    `• $L$ cuts the $y$-axis at ${b2} and intersects $C$ at the point $(${a3},\\,${b1})$`,
    {t:'use inequalities to define the region $R$ shown shaded in the figure.',m:5}],
  p:[['A','Inequalities',[`$$C:\\ y = ax(x - ${a2})$$`,`$y = ${b1}$ when $x = ${a3}$`,`$$${b1} = ${a3}a(${a3} - ${a2})$$`,`$$a = ${a1}$$`,
    `$$C:\\ y = ${a1}x(x - ${a2})$$`,`$$L:\\ y = mx ${b2<0?'-':'+'} ${ab(b2)}$$`,
    `$$\\text{Gradient of } L = \\frac{${b1} - ${neg(b2)}}{${a3} - 0} = ${a4}$$`,`$$L:\\ y = ${poly([[a4,'x'],[b2,'']])}$$`,
    '$R$ lies below the line but above the curve, so',`$$${a1}x(x - ${a2}) \\le y \\le ${poly([[a4,'x'],[b2,'']])}$$`]]]};
}}
