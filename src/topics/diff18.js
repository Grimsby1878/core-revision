{id:'diff18',name:'Differentiation 18',sub:'Show a function is increasing; tangent',gen(){
  let b,c,d,x0;do{b=RI(-6,6);c=RI(1,20);d=RI(-9,9);x0=RI(-2,3)}while(!(b*b<3*c&&b!==0));
  const f=x=>x**3+b*x*x+c*x+d,fp=x=>3*x*x+2*b*x+c,h=frc(b,3),k=fAdd([c,1],frc(-b*b,3)),fx=poly([[1,'x^3'],[b,'x^2'],[c,'x'],[d,'']]),fps=poly([[3,'x^2'],[2*b,'x'],[c,'']]);
  const m=fp(x0),y0=f(x0),cc=y0-m*x0;
  return{q:[`$$f(x) = ${fx}$$`,{t:"a) Find $f'(x)$.",m:2},{t:'b) Show that $f$ is an increasing function for all real $x$.',m:3},{t:`c) Find the equation of the tangent to $y = f(x)$ at the point where $x = ${x0}$.`,m:3}],
  p:[['A',"f'(x)",[`$$f'(x) = ${fps}$$`]],
   ['B','Increasing',['Complete the square:',`$$f'(x) = 3\\left(x^2 ${2*b<0?'-':'+'} ${fTx(frc(ab(2*b),3))}x\\right) + ${c}$$`,`$$= 3\\left(${poly([[1,'x'],[h,'']])}\\right)^2 + ${fTx(k)}$$`,
    `$3\\left(${poly([[1,'x'],[h,'']])}\\right)^2 \\ge 0$ and $${fTx(k)} > 0$, so $f'(x) > 0$ for all $x$.`,'Hence $f$ is increasing. $\\blacksquare$']],
   ['C','Tangent',[`$f(${x0}) = ${y0}$, $f'(${x0}) = ${m}$`,`$$y - ${neg(y0)} = ${m}(x - ${neg(x0)})$$`,`$$y = ${poly([[m,'x'],[cc,'']])}$$`]]]};
}}
