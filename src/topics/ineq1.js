{id:'ineq1',name:'Inequalities 1',sub:'Linear and quadratic inequalities, set notation',gen(){
  const BIG=1e6;let a1,a2,b1,b2,k,dirL,r1,r2,e,f,g,dirQ,iv=[];
  for(;;){a1=RI(2,6);a2=RI(1,a1-1);k=RI(-6,6);b1=RI(-7,7);b2=b1+(a1-a2)*k;dirL=RI(0,1);r1=RI(-6,6);r2=RI(-6,6);if(r1>r2)[r1,r2]=[r2,r1];
    e=RI(-5,5);f=e+(r1+r2);g=-r1*r2;dirQ=RI(0,1);
    const qs=dirQ?[[r1,r2]]:[[-BIG,r1],[r2,BIG]];iv=[];
    for(const [lo,hi] of qs){let L=lo,H=hi;if(dirL){if(k>L)L=k}else{if(k<H)H=k}if(L<H)iv.push([L,H])}
    const usedK=iv.some(([L,H])=>L===k||H===k),usedR=iv.some(([L,H])=>[L,H].some(v=>v===r1||v===r2));
    if(r1!==r2&&k!==r1&&k!==r2&&iv.length&&usedK&&usedR)break}
  const opL=dirL?'>':'<',opQ=dirQ?'<':'>',lin=`${poly([[a1,'x'],[b1,'']])} ${opL} ${poly([[a2,'x'],[b2,'']])}`,quad=`${poly([[1,'x^2'],[e,'x']])} ${opQ} ${poly([[f,'x'],[g,'']])}`;
  const fac=r=>r===0?'x':`(${poly([[1,'x'],[-r,'']])})`,lset=`x ${opL} ${k}`,qset=dirQ?`${r1} < x < ${r2}`:`x < ${r1}\\ \\text{or}\\ x > ${r2}`;
  const aset=iv.map(([L,H])=>L===-BIG?`\\{x : x < ${H}\\}`:H===BIG?`\\{x : x > ${L}\\}`:`\\{x : ${L} < x < ${H}\\}`).join(' \\cup ');
  return{q:['Find the set of values of $x$ for which:',{t:`a) $${lin}$`,m:2},{t:`b) $${quad}$`,m:4},
    {t:`c) both $${lin}$ and $${quad}$, giving your answer using set notation.`,m:2}],
  p:[['A','Linear',['Collect $x$ terms on the left, numbers on the right:',`$$${a1}x - ${a2===1?'':a2}x ${opL} ${b2} ${b1<0?'+':'-'} ${ab(b1)}$$`,
    `$$${poly([[a1-a2,'x']])} ${opL} ${b2-b1}$$`,...(a1-a2!==1?[`Divide by ${a1-a2} (positive, so the sign stays the same)`]:[]),`$$${lset}$$`,`$$\\{x : ${lset}\\}$$`]],
   ['B','Quadratic',['Rearrange to get 0 on one side:',`$$${poly([[1,'x^2'],[-(r1+r2),'x'],[r1*r2,'']])} ${opQ} 0$$`,'Factorise:',`$$${fac(r1)}${fac(r2)} ${opQ} 0$$`,
    `Critical values: $x = ${r1},\\ x = ${r2}$`,`Sketch $y = ${fac(r1)}${fac(r2)}$ (U-shaped)`,`We need the part of the graph that is ${dirQ?'negative, between the roots':'positive, outside the roots'}.`,`$$${qset}$$`]],
   ['C','Both',['Both inequalities must be true at the same time.','Draw both on a number line and find the overlap.',`Part a): $${lset}$`,`Part b): $${qset}$`,'Overlap:',`$$${aset}$$`]]]};
}}
