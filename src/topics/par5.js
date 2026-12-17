{id:'par5',name:'Parametric Equations 5',sub:'Where a parametric curve meets a line',gen(){
  let m,p,t1,t2,q,c;do{m=RI(1,3);p=RI(-4,4);t1=RI(-4,3);t2=RI(-2,5);q=m*(t1+t2);c=m*t1*t2-m*p}while(!(t1<t2&&t1&&t2&&q!==0));
  const P=t=>[t*t+p,q*t],line=poly([[m,'x'],[c,'']]),xt=poly([[1,'t^2'],[p,'']]);
  return{q:['A curve C has parametric equations',`$$x = ${xt},\\quad y = ${poly([[q,'t']])}$$`,{t:'a) Find a Cartesian equation of C.',m:2},
    {t:`b) The line $y = ${line}$ meets C at two points. Find their coordinates.`,m:5}],
  p:[['A','Cartesian',[`$$t = \\frac{y}{${q}}$$`,`$$x = ${joinT([`\\left(\\frac{y}{${q}}\\right)^2`,`${p}`])}$$`,`$$x = ${joinT([`\\frac{y^2}{${q*q}}`,`${p}`])}$$`]],
   ['B','Intersections',['Substitute the parametric equations into the line:',`$$${poly([[q,'t']])} = ${joinT([`${m===1?'':m}(${xt})`,`${c}`])}$$`,
    `$$${poly([[m,'t^2'],[-q,'t'],[m*t1*t2,'']])} = 0$$`,`$$${m===1?'':m}(${poly([[1,'t'],[-t1,'']])})(${poly([[1,'t'],[-t2,'']])}) = 0 \\;\\Rightarrow\\; t = ${t1}\\text{ or }t = ${t2}$$`,
    `$t = ${t1}$: $(${P(t1).join(', ')})$`,`$t = ${t2}$: $(${P(t2).join(', ')})$`]]]};
}}
