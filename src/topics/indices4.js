{id:'indices4',name:'Indices 4',sub:'Equations with powers of the same base',gen(){
  const b=[2,3,5][R(3)],L=b===5?3:4;let i,j,a1,c1,a2,c2;do{i=RI(1,L);j=RI(1,L);a1=RI(1,4);c1=RI(-5,5);a2=RI(1,4);c2=RI(-5,5)}while(!(i!==j&&i*a1!==j*a2&&c1!==0&&c2!==0));
  const lin=(a,c)=>poly([[a,'x'],[c,'']]),x=frc(j*c2-i*c1,i*a1-j*a2);
  let r1,r2,s;do{r1=RI(-3,4);r2=RI(-3,4);s=r1+r2}while(!(r1<r2&&s>=1&&s<=L&&r1*r2!==0));const p=r1*r2,bs=b**s,bp=b**ab(p);
  return{q:[{t:`a) Solve $${b**i}^{${lin(a1,c1)}} = ${b**j}^{${lin(a2,c2)}}$`,m:3},{t:`b) Solve $${b}^{x^2} = ${p>0?`\\dfrac{${bs}^x}{${bp}}`:`${bs}^x \\times ${bp}`}$`,m:4}],
  p:[['A','Same base',[`Write both sides as powers of ${b}: $${b**i} = ${b}^{${i}}$, $${b**j} = ${b}^{${j}}$`,`$$${b}^{${i===1?lin(a1,c1):`${i}(${lin(a1,c1)})`}} = ${b}^{${j===1?lin(a2,c2):`${j}(${lin(a2,c2)})`}}$$`,'Equate the powers:',
    `$$${lin(i*a1,i*c1)} = ${lin(j*a2,j*c2)}$$`,`$$${poly([[i*a1-j*a2,'x']])} = ${j*c2-i*c1}$$`,`$$x = ${fTx(x)}$$`]],
   ['B','Hidden quadratic',[`$$${p>0?`\\frac{${bs}^x}{${bp}}`:`${bs}^x \\times ${bp}`} = ${b}^{${s===1?'':s}x} \\times ${b}^{${-p}} = ${b}^{${poly([[s,'x'],[-p,'']])}}$$`,'Equate the powers:',
    `$$x^2 = ${poly([[s,'x'],[-p,'']])}$$`,`$$${poly([[1,'x^2'],[-s,'x'],[p,'']])} = 0$$`,`$$(${poly([[1,'x'],[-r1,'']])})(${poly([[1,'x'],[-r2,'']])}) = 0$$`,`$$x = ${r1}\\quad\\text{or}\\quad x = ${r2}$$`]]]};
}}
