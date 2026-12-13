{id:'eq12',name:'Equations 12',sub:'Line meets a curve: simultaneous equations',gen(){
  const RI=(lo,hi)=>R(hi-lo+1)+lo;let al,be,k,y1,y2,b,aA,nN;
  for(;;){al=RI(1,2);be=RI(1,3);k=RI(-3,3);y1=RI(-4,4);b=RI(-8,8);aA=al*k*k+be;
    if(k!==0){const t=2*al*b*k/aA;if(Number.isInteger(t)){y2=t-y1;nN=al*b*b-aA*y1*y2;if(y2!==y1&&nN>0&&ab(y2)<=9)break}}}
  const x1=b-k*y1,x2=b-k*y2,bq=-2*al*b*k,cq=al*b*b-nN,xS=poly([[-k,'y'],[b,'']]),quad=poly([[aA,'y^2'],[bq,'y'],[cq,'']])+' = 0';
  const fac=r=>r===0?'y':`(${poly([[1,'y'],[-r,'']])})`,dx=x2-x1,dy=y2-y1,d2=dx*dx+dy*dy;
  const B=[];if(aA!==1)B.push(`Divide by ${aA}:`,`$$${poly([[1,'y^2'],[-(y1+y2),'y'],[y1*y2,'']])} = 0$$`);
  B.push(`$$${y2===0?fac(y2)+fac(y1):fac(y1)+fac(y2)} = 0$$`,`$$y = ${y1} \\text{ or } y = ${y2}$$`,`$$x = ${xS}$$`,`When $y = ${y1}$, $x = ${x1}$`,`When $y = ${y2}$, $x = ${x2}$`,
    `$$x = ${x1},\\ y = ${y1} \\quad\\text{and}\\quad x = ${x2},\\ y = ${y2}$$`);
  return{q:['The line $l$ and the curve $C$ have equations',`$$l:\\ ${poly([[1,'x'],[k,'y']])} = ${b}$$`,`$$C:\\ ${poly([[al,'x^2'],[be,'y^2']])} = ${nN}$$`,
    {t:`a) Show that the $y$-coordinates of the points where $l$ meets $C$ satisfy $$${quad}$$`,m:3},{t:'b) Hence solve the simultaneous equations.',m:4},
    {t:'c) $l$ meets $C$ at the points $P$ and $Q$. Find the exact length of $PQ$, giving your answer as a simplified surd.',m:3}],
  p:[['A','Show that',['Make $x$ the subject of the line:',`$$x = ${xS}$$`,'Substitute into $C$:',`$$${al===1?'':al}(${xS})^2 + ${be===1?'':be}y^2 = ${nN}$$`,
    `$$(${xS})^2 = ${poly([[k*k,'y^2'],[-2*b*k,'y'],[b*b,'']])}$$`,`$$${poly([[al*k*k,'y^2'],[-2*al*b*k,'y'],[al*b*b,''],[be,'y^2']])} = ${nN}$$`,`$$${quad}$$`]],
   ['B','Solve',B],
   ['C','Length of PQ',[`$P(${x1},\\,${y1})$, $Q(${x2},\\,${y2})$`,`$$PQ^2 = (${x2} - ${neg(x1)})^2 + (${y2} - ${neg(y1)})^2$$`,`$$PQ^2 = ${neg(dx)}^2 + ${neg(dy)}^2 = ${dx*dx} + ${dy*dy} = ${d2}$$`,
    `$$PQ = \\sqrt{${d2}}${surd(d2)!==`\\sqrt{${d2}}`?' = '+surd(d2):''}$$`]]]};
}}
