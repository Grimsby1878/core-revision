{id:'proof3',name:'Proof 3',sub:'Completing the square to prove an inequality',gen(){
  let b,c,d;do{b=RI(-8,8);c=RI(-5,20);d=RI(-10,8)}while(!(b!==0&&4*c>b*b&&4*d<b*b));
  const h=frc(b,2),k=fAdd([c,1],frc(-b*b,4)),hx=poly([[1,'x'],[h,'']]),mx=fMul(frc(-b,2),[1,1]);
  return{q:[{t:`a) Prove that $${poly([[1,'x^2'],[b,'x'],[c,'']])} > 0$ for all real values of $x$.`,m:3},{t:`b) Hence find the maximum value of $\\dfrac{1}{${poly([[1,'x^2'],[b,'x'],[c,'']])}}$ and the value of $x$ where it occurs.`,m:2},
    {t:`c) Show by counter-example that the statement "$${poly([[1,'x^2'],[b,'x'],[d,'']])} > 0$ for all real $x$" is false.`,m:2}],
  p:[['A','Complete the square',[`$$${poly([[1,'x^2'],[b,'x'],[c,'']])} = (${hx})^2 - ${fTx(fMul(h,h))} + ${neg(c)}$$`.replace('+ (-','- (').replace(/- \((\d+)\)/,'- $1'),`$$= (${hx})^2 + ${fTx(k)}$$`,
    `$(${hx})^2 \\ge 0$ for all $x$, and $${fTx(k)} > 0$`,`So the expression is always at least $${fTx(k)}$, hence $> 0$ for all real $x$. $\\blacksquare$`]],
   ['B','Maximum',['The fraction is largest when the denominator is smallest.',`$$\\text{Minimum of the denominator} = ${fTx(k)}\\text{ when }x = ${fTx(mx)}$$`,`$$\\text{Maximum} = ${k[1]===1?`\\frac{1}{${fTx(k)}}`:`\\frac{1}{${fTx(k)}} = ${fTx([k[1],k[0]])}`}$$`]],
   ['C','Counter-example',[`Try $x = ${fTx(mx)}$ (the minimum point):`,`$$(${fTx(mx)})^2 ${b*mx[0]/mx[1]<0?'-':'+'} ${fTx([ab(b*mx[0]),mx[1]])} ${d<0?'-':'+'} ${ab(d)} = ${fTx(fAdd([d,1],frc(-b*b,4)))}$$`,'This is not greater than 0, so the statement is false.']]]};
}}
