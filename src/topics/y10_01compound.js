{id:'y10_compound',subj:'y10',name:'Compound interest',sub:'Savings growing by a percentage each year',gen(){
  const nm=['Toby','Amira','Jack','Priya','Leo','Chloe'][R(6)],P=(R(15)+4)*500,r=R(5)+2,n=R(4)+2,m=1+r/100,A=P*m**n;
  const yrs=Array.from({length:n},(_,i)=>P*m**(i+1));
  return{q:[`${nm} invests £${P} for ${n} years in a savings account.`,`The account pays ${r}% per annum compound interest.`,`How much money is in the account at the end of ${n} years? (2 marks)`],
  p:[['A','Amount after '+n+' years',[`Multiplier for a ${r}% increase: $1 + \\frac{${r}}{100} = ${nf(m)}$`,`$$${P} \\times ${nf(m)}^{${n}} = ${A.toFixed(2)}$$`,`Year by year: ${yrs.map(v=>'£'+v.toFixed(2)).join(', ')}`,`Answer: £${A.toFixed(2)}`]]]};
}}
