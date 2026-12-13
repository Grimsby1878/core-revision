{id:'quad7',name:'Quadratics 7',sub:'Discriminant in terms of k',gen(){
  let a1,a2,a3,a4,b1,b2,b3,b4,b5,b6,b7,b11,b12,b13,b14;
  do{a1=(R(5)+2)*2;a2=(R(5)+5)*2;a3=R(7)+1;a4=(R(4)+3)*2;b1=a1*2;b2=a1**2;b3=4*a2;b4=4*a3;b5=b1-b3;b6=b2-b4;b7=b5**2-4*b6;
    b11=a4+a1;b12=a2*a4+a3;b13=b11/2;b14=b12-b13**2}while(!(b7>0&&b14>0));
  const b8=Math.sqrt(b7),b9=rd((-b5+b8)/2,2),b10=rd((-b5-b8)/2,2),dk=poly([[1,'k^2'],[b5,'k'],[b6,'']]);
  return{q:[`$$f(x) = x^2 - (k + ${a1})x + (${a2}k + ${a3})$$`,
    {t:'a) Find the discriminant of $f(x)$ in terms of $k$, giving your answer as a simplified quadratic.',m:3},
    {t:'b) If the equation $f(x) = 0$ has two equal roots, find the possible values of $k$.',m:2},
    {t:`c) Show that when $k = ${a4}$, $f(x) > 0$ for all values of $x$.`,m:3}],
  p:[['A','Discriminant',['Discriminant $= b^2 - 4ac$',`$$a = 1,\\ b = -(k + ${a1}),\\ c = ${a2}k + ${a3}$$`,
    `$$b^2 - 4ac = \\left[-(k + ${a1})\\right]^2 - 4\\times 1\\times (${a2}k + ${a3})$$`,`$$b^2 - 4ac = k^2 + ${b1}k + ${b2} - ${b3}k - ${b4}$$`,`$$b^2 - 4ac = ${dk}$$`]],
   ['B','Equal roots',['$$b^2 - 4ac = 0$$',`$$${dk} = 0$$`,`$$k = ${b9},\\quad k = ${b10}$$`]],
   ['C',`k = ${a4}`,[`When $k = ${a4}$`,`$$f(x) = x^2 - ${b11}x + ${b12}$$`,`$$f(x) = (x - ${b13})^2 + ${b14}$$`,
    `Minimum point $= (${b13},\\,${b14})$`,'The minimum point is above the $x$-axis, so $f(x) > 0$ for all values of $x$.']]]};
}}
