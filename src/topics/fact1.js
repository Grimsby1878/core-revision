{id:'fact1',name:'Factor Theorem 1',sub:'Show the only real root',gen(){
  let a1,a2,a3,a4;do{a1=R(7)+2;a2=R(3)+3;a3=R(4)+2;a4=R(6)+4}while(!(a3**2-4*a2*a4<0));
  const b2=a3-a1*a2,b3=a4-a1*a3,b4=-a1*a4,c=[a2*a1**3,b2*a1**2,b3*a1,b4],d4=a3**2-4*a2*a4;
  const fx=poly([[a2,'x^3'],[b2,'x^2'],[b3,'x'],[b4,'']]);
  const sub=[[a2,`\\times ${a1}^3`],[b2,`\\times ${a1}^2`],[b3,`\\times ${a1}`],[b4,'']].filter(t=>t[0]).map((t,i)=>(i?(t[0]<0?' - ':' + '):(t[0]<0?'-':''))+ab(t[0])+t[1]).join('');
  const val=c.filter(Boolean).map((v,i)=>(i?(v<0?' - ':' + '):(v<0?'-':''))+ab(v)).join('');
  const qd=poly([[a2,'x^2'],[a3,'x'],[a4,'']]);
  return{q:[`$$f(x) = ${fx}$$`,{t:`a) Use the factor theorem to show that $(x - ${a1})$ is a factor of $f(x)$.`,m:2},
    {t:`b) Hence show that ${a1} is the only real root of $f(x) = 0$.`,m:4}],
  p:[['A','Factor theorem',[`$$f(${a1}) = ${sub}$$`,`$$f(${a1}) = ${val} = 0$$`,`$f(${a1}) = 0$, hence $(x - ${a1})$ is a factor of $f(x)$.`]],
   ['B','Only real root',['Divide using the grid method:',{html:gridHtml([['\\times',`${a2}x^2`,`+${a3}x`,`+${a4}`],['x',`${a2}x^3`,`+${a3}x^2`,`+${a4}x`],[`-${a1}`,`-${a1*a2}x^2`,`-${a1*a3}x`,`-${a1*a4}`]])},
    `$$f(x) = (x - ${a1})(${qd})$$`,`Consider the discriminant of $${qd}$:`,`$$b^2 - 4ac = ${a3}^2 - 4\\times ${a2}\\times ${a4} = ${d4}$$`,
    'As the discriminant $< 0$, the quadratic factor has no real roots.',`Hence ${a1} is the only real root of $f(x) = 0$.`]]]};
}}
