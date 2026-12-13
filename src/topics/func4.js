{id:'func4',name:'Functions 4',sub:'Where a point maps under transformations',gen(){
  const a1=R(4)+5,a2=-(R(4)+5),a3=R(4)+2,a4=R(3)+2,a5=R(7)+3,b1=a1-a3,b2=-a2,b3=b2*a4,b4=b3-a5;
  return{q:[`The point $P(${a1}, ${a2})$ lies on a curve with equation $y = f(x)$.`,'Find the point to which $P$ is mapped when the curve with equation $y = f(x)$ is transformed to the curve with equation:',
    {t:`a) $y = f(x + ${a3})$`,m:1},{t:'b) $y = f^{-1}(x)$',m:1},{t:`c) $y = ${a4}|f(x)| - ${a5}$`,m:2}],
  p:[['A','f(x + a)',[`$y = f(x + ${a3})$ is a translation of $-${a3}$ in the $x$ direction`,`$$P = (${b1}, ${a2})$$`]],
   ['B','Inverse',['$y = f^{-1}(x)$ is a reflection in $y = x$, so swap the coordinates',`$$P = (${a2}, ${a1})$$`]],
   ['C','Combined',[`Complete $y = ${a4}|f(x)| - ${a5}$ in steps:`,`$y = |f(x)| \\to P = (${a1}, ${b2})$`,`$y = ${a4}|f(x)| \\to P = (${a1}, ${b3})$`,`$y = ${a4}|f(x)| - ${a5} \\to P = (${a1}, ${b4})$`]]]};
}}
