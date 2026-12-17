{id:'ineq4',name:'Inequalities 4',sub:'Where is the curve below the line?',gen(){
  let r1,r2,m,n;do{r1=RI(-5,3);r2=RI(-2,6);m=RI(-3,3);n=RI(-6,8)}while(!(r2-r1>=2&&m!==0));
  const p=m-(r1+r2),q=n+r1*r2,C=x=>x*x+p*x+q,Ln=x=>m*x+n,cv=poly([[1,'x^2'],[p,'x'],[q,'']]),ln=poly([[m,'x'],[n,'']]),x0=r1-2,x1=r2+2,ys=[C(x0),C(x1),C((r1+r2)/2),Ln(x0),Ln(x1),0];
  const fig=graph({x:[Math.min(x0,-1),Math.max(x1,1)],y:[Math.min(...ys)-1,Math.max(...ys)+1],fns:[C,Ln],shade:[C,Ln,r1,r2],pts:[[r1,Ln(r1),`(${r1}, ${Ln(r1)})`,-6,-8,'end'],[r2,Ln(r2),`(${r2}, ${Ln(r2)})`,6,-8]]});
  return{q:['The curve $C$ has equation',`$$y = ${cv}$$`,'and the line $l$ has equation',`$$y = ${ln}$$`,{t:'a) Find the coordinates of the points where $l$ meets $C$.',m:3},
    {t:'b) Hence find the set of values of $x$ for which the curve is below the line.',m:2},{t:'c) Write down the inequalities that define the region between $C$ and $l$.',m:1}],
  p:[['A','Intersections',['Set the equations equal:',`$$${cv} = ${ln}$$`,`$$${poly([[1,'x^2'],[p-m,'x'],[q-n,'']])} = 0$$`,`$$(${poly([[1,'x'],[-r1,'']])})(${poly([[1,'x'],[-r2,'']])}) = 0$$`,
    `$x = ${r1}$ or $x = ${r2}$`,`Points: $(${r1}, ${Ln(r1)})$ and $(${r2}, ${Ln(r2)})$`]],
   ['B','Curve below line',[`$$${poly([[1,'x^2'],[p-m,'x'],[q-n,'']])} < 0$$`,'U-shaped, so negative between the roots:',`$$\\{x : ${r1} < x < ${r2}\\}$$`,{html:fig}]],
   ['C','Region',[`$$${cv} \\le y \\le ${ln}$$`,'(the shaded region)']]]};
}}
