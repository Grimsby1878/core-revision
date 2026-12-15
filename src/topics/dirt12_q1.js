{id:'dirt12_q1',subj:'maths',name:'Year 12 Test DIRT: Rationalising surds (Q1)',sub:'Express a fraction with a surd denominator in the form a + b√n',gen(){
  let n,a,b,c,d,D,P,Q;
  do{n=[2,3,5,6,7][R(5)];c=R(6)+1;d=R(3)+1;a=R(8)+1;b=(R(4)+1)*(R(2)?1:-1);D=c*c-n*d*d;
    P=a*c+b*d*n;Q=a*d+b*c}while(D===0||P%D||Q%D||Math.abs(D)>4||P===0||Q===0);
  const sb=b<0?'-':'+',num=`${a} ${sb} ${ab(b)===1?'':ab(b)}\\sqrt{${n}}`,den=`${c} - ${d===1?'':d}\\sqrt{${n}}`,conj=`${c} + ${d===1?'':d}\\sqrt{${n}}`;
  const A=P/D,B=Q/D,ans=`${A} ${B<0?'-':'+'} ${ab(B)===1?'':ab(B)}\\sqrt{${n}}`;
  const k=v=>v===1?'':v;
  return{q:[{t:`Express $\\dfrac{${num}}{${den}}$ in the form $a + b\\sqrt{${n}}$, where $a$ and $b$ are integers.`,m:3}],
  p:[['A','Rationalise the denominator',[
    `Multiply top and bottom by $${conj}$:`,
    `$$\\frac{(${num})(${conj})}{(${den})(${conj})}$$`,
    `Top: $${a*c} + ${a*d===1?'':a*d}\\sqrt{${n}} ${b<0?'-':'+'} ${ab(b*c)===1?'':ab(b*c)}\\sqrt{${n}} ${b<0?'-':'+'} ${ab(b*d*n)} = ${P} ${Q<0?'-':'+'} ${ab(Q)===1?'':ab(Q)}\\sqrt{${n}}$`,
    `Bottom: $${c*c} - ${d*d*n} = ${D}$`,
    `$$\\frac{${P} ${Q<0?'-':'+'} ${k(ab(Q))}\\sqrt{${n}}}{${D}} = ${ans}$$`,
    `So $a = ${A}$ and $b = ${B}$`]]]};
}}
