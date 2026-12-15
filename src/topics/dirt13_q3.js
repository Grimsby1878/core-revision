{id:'dirt13_q3',subj:'maths',name:'Year 13 Test DIRT: Partial fractions and integration (Q3)',sub:'Split into partial fractions, then integrate to a single logarithm',gen(){
  let A,B,p,b,m,k;
  do{A=R(3)+1;B=R(3)+1;p=R(3)+1;b=R(2)+2;m=2*A+B;k=B*p-A}while(k===0);
  const f=x=>x[1]===1?`${x[0]}`:`\\frac{${x[0]}}{${x[1]}}`,num=poly([[m,'x'],[k,'']]),den=`(x + ${p})(2x - 1)`;
  const X=frc(b+p,1+p),Y=2*b-1,h=Math.floor(B/2);
  const Rr=frc(X[0]**A*Y**h,X[1]**A),odd=B%2===1;
  const inside=odd?(Rr[1]===1?`${Rr[0]===1?'':Rr[0]}\\sqrt{${Y}}`:`\\frac{${Rr[0]===1?'':Rr[0]}\\sqrt{${Y}}}{${Rr[1]}}`):f(Rr);
  const half=B===1?'\\frac{1}{2}':`\\frac{${B}}{2}`;
  return{q:[{t:`a) Express $\\dfrac{${num}}{${den}}$ in partial fractions.`,m:3},
    {t:`b) Hence show that $\\displaystyle\\int_1^{${b}} \\frac{${num}}{${den}}\\,dx = \\ln\\left(${inside}\\right)$`,m:4}],
  p:[['A','Partial fractions',[
    `$$\\frac{${num}}{${den}} \\equiv \\frac{A}{x + ${p}} + \\frac{B}{2x - 1}$$`,
    `$$${num} \\equiv A(2x - 1) + B(x + ${p})$$`,
    `$x = -${p}$: $${-m*p+k} = ${-2*p-1}A$, so $A = ${A}$`,
    `$x = \\tfrac{1}{2}$: $${f(frc(m+2*k,2))} = ${f(frc(2*p+1,2))}B$, so $B = ${B}$`,
    `$$\\frac{${num}}{${den}} = \\frac{${A}}{x + ${p}} + \\frac{${B}}{2x - 1}$$`]],
   ['B','Integrate',[
    `$$\\int_1^{${b}} \\frac{${A}}{x + ${p}} + \\frac{${B}}{2x - 1}\\,dx = \\left[${A===1?'':A}\\ln|x + ${p}| + ${half}\\ln|2x - 1|\\right]_1^{${b}}$$`,
    `$$= \\left(${A===1?'':A}\\ln ${b+p} + ${half}\\ln ${Y}\\right) - \\left(${A===1?'':A}\\ln ${1+p} + ${half}\\ln 1\\right)$$`,
    `$$= ${A===1?'':A}\\ln\\frac{${b+p}}{${1+p}} + ${half}\\ln ${Y}$$`,
    `$$= \\ln\\left(${A===1?f(X):`\\left(${f(X)}\\right)^{${A}}`}\\right) + \\ln\\left(${Y}^{${half}}\\right) = \\ln\\left(${inside}\\right)$$`]]]};
}}
