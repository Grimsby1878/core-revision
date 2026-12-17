{id:'n22h1_01',subj:'y11',cls:true,qn:1,name:'Q1: Multiplying a fraction',sub:'An integer times a fraction, with negatives (1 mark)',gen(){
  let a,b,c;do{a=R(7)+2;c=R(8)+3;b=R(c-1)+1}while(b<2||gcd(a*b,c)!==1);
  const s=R(3),s1=s===1?1:-1,s2=s===2?1:-1,sg=s1*s2,f=(k,d)=>`${k<0?'-':''}\\dfrac{${a*b}}{${d}}`;
  const o=mcq(`$${f(sg,c)}$`,[`$${f(-sg,c)}$`,`$${f(1,a*c)}$`,`$${f(-1,a*c)}$`]);
  return{q:[`Work out $\\quad ${s1*a} \\times ${s2<0?'-':''}\\dfrac{${b}}{${c}}$`,{t:'Choose the correct answer.',m:1},{html:o.html}],
  p:[['A','Answer',[sg>0?'Negative × negative = positive.':'One negative sign, so the answer is negative.',`Multiply the numerator only: $${a} \\times ${b} = ${a*b}$`,`Answer: ${o.l}, $${f(sg,c)}$ B1`]],
     ['X','Mistakes and misconceptions',[`Multiplying the denominator as well. $${a} = \\dfrac{${a}}{1}$, so the denominator stays as ${c}.`,'Losing track of the signs: two negatives multiplied make a positive.']]]};
}}
