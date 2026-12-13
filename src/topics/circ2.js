{id:'circ2',name:'Circles 2',sub:'Equation of a circle and its tangent',gen(){
  const a1=R(5)+2,a2=R(5)+5,a3=R(4)+2,a4=R(3)+2,a5=R(4)+2;
  const b1=a1+a3,b2=a2-a4,b3=b1**2+b2**2,g=gcd(b1,b2),b5=b1/g,b6=b2/g,b7=b5*a3-a4*b6;
  const kn=-b5*a5-b7,b8=rd(kn/b6,2),kf=fr(kn,b6);
  return{q:[`A circle $C$ has centre $(${a1},\\,${a2})$. Given that the point $P(-${a3},\\,${a4})$ lies on $C$,`,
    {t:'a) find an equation for $C$.',m:3},
    `The line $l$ is a tangent to $C$ at $P$. The point $Q(${a5},\\,k)$ lies on $l$.`,
    {t:'b) Find the value of $k$.',m:5}],
  p:[['A','Equation of C',[{html:circSvg(a1,a2,Math.sqrt(b3),-a3,a4)},'Use the two points to find the radius of the circle.',
    `$$r^2 = ${b1}^2 + ${b2}^2$$`,`$$r^2 = ${b3}$$`,`$$(x - ${a1})^2 + (y - ${a2})^2 = ${b3}$$`]],
   ['B','Value of k',[`$$\\text{Gradient of radius} = ${fr(b2,b1)}$$`,`$$\\text{Gradient of tangent} = ${fr(-b1,b2)}$$`,
    `$$y - ${a4} = ${fr(-b1,b2)}(x + ${a3})$$`,`$$${poly([[b6,'y'],[b5,'x'],[b7,'']])} = 0$$`,
    `$Q = (${a5},\\,k)$`,`$$${b6===1?'':b6}k + ${b5}\\times ${a5} ${b7<0?'-':'+'} ${ab(b7)} = 0$$`,
    `$$k = ${kf}${kn/b6===b8||kf===String(b8)?'':' \\approx '+b8}$$`]]]};
}}
