{id:'y10_deprec',subj:'y10',name:'Depreciation',sub:'A car losing a percentage of its value each year',gen(){
  const nm=['Hamish','Sara','Owen','Mia','Ravi','Ella'][R(6)],P=(R(19)+12)*1000,r=R(18)+8,n=R(3)+2,m=1-r/100,A=P*m**n;
  return{q:[`${nm} buys a new car for £${P.toLocaleString('en-GB')}.`,`The car depreciates in value by ${r}% each year.`,`Work out the value of the car at the end of ${n} years. Give your answer to the nearest £. (3 marks)`],
  p:[['A','Value after '+n+' years',[`Multiplier for a ${r}% decrease: $1 - \\frac{${r}}{100} = ${nf(m)}$`,`$$${P} \\times ${nf(m)}^{${n}} = ${A.toFixed(2)}$$`,`Answer: £${Math.round(A).toLocaleString('en-GB')} (to the nearest £)`]]]};
}}
