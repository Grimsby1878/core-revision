{id:'fact6',name:'Factor Theorem 6',sub:'Algebraic division with a remainder',gen(){
  let k,p,al,be,Rm;do{k=RI(1,3);p=RI(-4,4);al=RI(-6,6);be=RI(-8,8);Rm=RI(-12,12)}while(!(p!==0&&Rm!==0&&be!==0));
  const c3=k,c2=al-k*p,c1=be-al*p,c0=Rm-be*p,lx=poly([[1,'x'],[-p,'']]),fx=poly([[c3,'x^3'],[c2,'x^2'],[c1,'x'],[c0,'']]),Q=poly([[k,'x^2'],[al,'x'],[be,'']]);
  return{q:[`$$f(x) = ${fx}$$`,{t:`a) Divide $f(x)$ by $(${lx})$, stating the quotient and the remainder.`,m:4},{t:'b) Check your remainder using the remainder theorem.',m:1},
    {t:`c) Find the value of the constant $d$ so that $(${lx})$ is a factor of $f(x) + d$.`,m:1}],
  p:[['A','Division',[`Write $f(x) \\equiv (${lx})(${k===1?'':k}x^2 + Ax + B) + R$ and compare coefficients:`,`$x^2$: $\\; A ${-k*p<0?'-':'+'} ${ab(k*p)} = ${c2} \\Rightarrow A = ${al}$`,
    `$x$: $\\; B ${-p*al<0?'-':'+'} ${ab(p*al)} = ${c1} \\Rightarrow B = ${be}$`,`constant: $\\; ${neg(-p)} \\times ${neg(be)} + R = ${c0} \\Rightarrow R = ${Rm}$`,`Quotient $${Q}$, remainder $${Rm}$`]],
   ['B','Remainder theorem',[`$$f(${p}) = ${joinT([`${c3===1?'':c3}(${p})^3`,c2?`${c2}(${p})^2`:'',c1?`${c1}(${p})`:'',`${c0}`])} = ${Rm}\\ ✓$$`]],
   ['C','Make it a factor',['We need the remainder to be zero:',`$$${Rm} + d = 0 \\;\\Rightarrow\\; d = ${-Rm}$$`]]]};
}}
