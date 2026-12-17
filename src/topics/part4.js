{id:'part4',name:'Partial Fractions 4',sub:'Partial fractions, then a definite integral',gen(){
  let A,B,a,b,x1,x2;do{A=RI(1,5)*(R(3)?1:-1);B=RI(1,5)*(R(3)?1:-1);a=RI(0,5);b=RI(0,5);x1=RI(0,2);x2=x1+RI(1,4)}while(!(a!==b&&a&&b&&A+B!==0&&x1+Math.min(a,b)>0));
  const p=A+B,q=A*b+B*a,xa=poly([[1,'x'],[a,'']]),xb=poly([[1,'x'],[b,'']]),num=poly([[p,'x'],[q,'']]),r1=frc(x2+a,x1+a),r2=frc(x2+b,x1+b),val=A*Math.log((x2+a)/(x1+a))+B*Math.log((x2+b)/(x1+b));
  const L=r=>r[1]===1?`\\ln ${r[0]}`:`\\ln\\left(${fTx(r)}\\right)`;
  return{q:[`$$f(x) = \\frac{${num}}{(${xa})(${xb})}$$`,{t:'a) Express $f(x)$ in partial fractions.',m:3},{t:`b) Hence find the exact value of $\\displaystyle\\int_{${x1}}^{${x2}} f(x)\\,dx$, giving your answer in the form $p\\ln a + q\\ln b$.`,m:4}],
  p:[['A','Partial fractions',[`$$${num} \\equiv A(${xb}) + B(${xa})$$`,`$x = ${-a}$: $\\; ${p*(-a)+q} = ${b-a}A \\Rightarrow A = ${A}$`,`$x = ${-b}$: $\\; ${p*(-b)+q} = ${a-b}B \\Rightarrow B = ${B}$`,
    `$$f(x) = \\frac{${A}}{${xa}} + \\frac{${B}}{${xb}}$$`.replace('+ \\frac{-','- \\frac{')]],
   ['B','Integrate',[`$$\\int_{${x1}}^{${x2}} f(x)\\,dx = \\Big[${poly([[A,`\\ln(${xa})`],[B,`\\ln(${xb})`]])}\\Big]_{${x1}}^{${x2}}$$`,
    `$$= ${A===1?'':A===-1?'-':A}(\\ln ${x2+a} - \\ln ${x1+a}) ${B<0?'-':'+'} ${ab(B)===1?'':ab(B)}(\\ln ${x2+b} - \\ln ${x1+b})$$`,
    `$$= ${joinT([`${A===1?'':A===-1?'-':A}${L(r1)}`,`${B===1?'':B===-1?'-':B}${L(r2)}`])}$$`,`$$\\approx ${fmtD(val,4)}$$`]]]};
}}
