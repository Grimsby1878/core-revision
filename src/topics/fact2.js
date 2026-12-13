{id:'fact2',name:'Factor Theorem 2',sub:'Write as (x + a)Q(x) and prove one root',gen(){
  let a1,a2,a3,a4;do{a1=R(7)+2;a2=R(3)+3;a3=R(4)+2;a4=R(6)+4}while(!(a3**2-4*a2*a4<0));
  const b2=a3-a1*a2,b3=a4-a1*a3,b4=-a1*a4,d4=a3**2-4*a2*a4,c5=a2*a1**3+b2*a1**2+b3*a1+b4;
  const fx=poly([[a2,'x^3'],[b2,'x^2'],[b3,'x'],[b4,'']]),qd=poly([[a2,'x^2'],[a3,'x'],[a4,'']]);
  return{q:[`$$f(x) = ${fx}$$`,`$$f(${a1}) = 0$$`,{t:'a) Write $f(x)$ in the form $(x + a)Q(x)$, where $a$ is a constant and $Q(x)$ is a quadratic expression.',m:3},
    {t:`b) Hence prove that ${a1} is the only root of the equation $f(x) = 0$.`,m:2}],
  p:[['A','(x + a)Q(x)',[`$f(${a1}) = ${c5}$, hence $(x - ${a1})$ is a factor of $f(x)$.`,
    {html:gridHtml([['\\times',`${a2}x^2`,`+${a3}x`,`+${a4}`],['x',`${a2}x^3`,`+${a3}x^2`,`+${a4}x`],[`-${a1}`,`-${a1*a2}x^2`,`-${a1*a3}x`,`-${a1*a4}`]])},
    `$$f(x) = (x - ${a1})(${qd})$$`]],
   ['B','Only root',[`Consider the discriminant of $${qd}$:`,`$$b^2 - 4ac = ${a3}^2 - 4\\times ${a2}\\times ${a4} = ${d4}$$`,
    'As the discriminant $< 0$, the quadratic factor has no real roots.',`Hence ${a1} is the only real root of $f(x) = 0$.`]]]};
}}
