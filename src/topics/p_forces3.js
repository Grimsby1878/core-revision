{id:'p_forces3',subj:'phys',name:'Forces 3',sub:'Four forces on a particle: magnitude and direction of the resultant',gen(){
  let A,F,d,e,g1,g2=0;
  while(!(g2>0&&g1>0)){
    do{A=[R(20)+50,R(10)+5,R(15)+35,R(10)+30]}while(new Set(A).size<4);
    do{F=[R(10)+30,R(20)+60,R(10)+15,R(10)+10]}while(F[2]===F[3]);
    d=A.map((a,i)=>rd(F[i]*Math.cos(a*Math.PI/180),2));e=A.map((a,i)=>rd(F[i]*Math.sin(a*Math.PI/180),2));
    g1=rd(d[0]+d[1]-d[2]-d[3],2);g2=rd(e[0]-e[1]-e[2]+e[3],2);
  }
  const g5=rd(Math.sqrt(g1*g1+g2*g2),2),g9=rd(Math.asin(g2/g5)*180/Math.PI,2);
  const dir=[[1,-1],[1,1],[-1,1],[-1,-1]],L=[95,120,70,70],C=[160,110];
  let b='<g stroke="currentColor" stroke-width="1"><line x1="20" y1="110" x2="300" y2="110"/><line x1="160" y1="10" x2="160" y2="210"/></g>';
  A.forEach((a,i)=>{const r=a*Math.PI/180,x=C[0]+dir[i][0]*L[i]*Math.cos(r),y=C[1]+dir[i][1]*L[i]*Math.sin(r),ux=(x-C[0])/L[i],uy=(y-C[1])/L[i];
    b+=`<line x1="160" y1="110" x2="${x}" y2="${y}" stroke="currentColor" stroke-width="2"/><path d="M${x} ${y} l${-10*ux-4*uy} ${-10*uy+4*ux} l${8*uy} ${-8*ux} Z" fill="currentColor"/><text x="${x+22*ux}" y="${y+18*uy+5}" text-anchor="middle">${F[i]} N</text>`;
    const m=r/2,R2=40;b+=`<text x="${C[0]+dir[i][0]*(R2+12)*Math.cos(m)}" y="${C[1]+dir[i][1]*(R2+12)*Math.sin(m)+5}" text-anchor="middle" font-size="12">${a}°</text>`});
  const s=x=>nf(x);
  return{q:[{html:svgWrap([0,0,320,220],b)},'Four forces act on a particle as shown in the diagram. Each angle is measured from the horizontal.','Work out the magnitude and direction of the resultant force.'],
  p:[['A','Components',[gridHtml([['\\text{Force}','\\text{Horizontal (N)}','\\text{Vertical (N)}'],
      [`${F[0]}\\text{ N}`,`${F[0]}\\cos ${A[0]}^\\circ = ${s(d[0])}`,`${F[0]}\\sin ${A[0]}^\\circ = ${s(e[0])}`],[`${F[1]}\\text{ N}`,`${F[1]}\\cos ${A[1]}^\\circ = ${s(d[1])}`,`-${F[1]}\\sin ${A[1]}^\\circ = -${s(e[1])}`],
      [`${F[2]}\\text{ N}`,`-${F[2]}\\cos ${A[2]}^\\circ = -${s(d[2])}`,`-${F[2]}\\sin ${A[2]}^\\circ = -${s(e[2])}`],[`${F[3]}\\text{ N}`,`-${F[3]}\\cos ${A[3]}^\\circ = -${s(d[3])}`,`${F[3]}\\sin ${A[3]}^\\circ = ${s(e[3])}`]]),
      `$$\\text{Horizontal: } ${s(d[0])} + ${s(d[1])} - ${s(d[2])} - ${s(d[3])} = ${s(g1)}\\text{ N}$$`,`$$\\text{Vertical: } ${s(e[0])} - ${s(e[1])} - ${s(e[2])} + ${s(e[3])} = ${s(g2)}\\text{ N}$$`]],
     ['B','Resultant',[`$$R = \\sqrt{${s(g1)}^2 + ${s(g2)}^2} = ${g5}\\text{ N}$$`,`$$\\theta = \\tan^{-1}\\left(\\frac{${s(g2)}}{${s(g1)}}\\right) = ${g9}^\\circ$$`,`The resultant is ${g5} N at ${g9}° above the horizontal (to the right).`]]]};
}}
