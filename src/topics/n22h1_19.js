{id:'n22h1_19',subj:'y11',cls:true,qn:19,name:'Q19: Negative and fractional indices',sub:'Powers of fractions without a calculator (4 marks)',gen(){
  const fx=(n,d)=>d===1?`${n}`:`\\dfrac{${n}}{${d}}`;let a,b,k,m,n;do{a=R(9)+2;b=R(9)+2;k=R(4)?2:3}while(gcd(a,b)>1||(k===3&&(a>5||b>5)));
  const t=R(3);let rt,num;do{m=R(6)+1;n=[2,3,4,5,10][R(5)]}while(m===n||gcd(m,n)>1||(t===1&&(m>5)));
  const [u,d]=[[3,2],[2,3],[3,2]][t],B=[m**d,n**d],A=[m**u,n**u],root=d===2?'square root':'cube root',pw=u===2?'square':'cube';
  return{q:[{t:`a) Work out the value of $\\left(${fx(a,b)}\\right)^{-${k}}$`,m:2},{t:`b) Work out the value of $\\left(${fx(...B)}\\right)^{\\frac{${u}}{${d}}}$`,m:2}],
  p:[['A','Negative power',[`The negative sign means "reciprocal": $\\left(${fx(a,b)}\\right)^{-${k}} = \\left(${fx(b,a)}\\right)^{${k}}$ M1`,`$= ${fx(b**k,a**k)}$ A1`]],
     ['B','Fractional power',[`The ${d} means ${root}: $\\;${d===2?'\\sqrt':'\\sqrt[3]'}{${fx(...B)}} = ${fx(m,n)}$`,`The ${u} means ${pw}: $\\;\\left(${fx(m,n)}\\right)^${u}$ M1`,`$= ${fx(...A)}$ A1`]],
     ['X','Mistakes and misconceptions',['Making the answer negative. A negative power gives a reciprocal, not a negative number.',`Multiplying by the power, for example $${fx(...B)} \\times \\dfrac{${u}}{${d}}$.`,'Applying the power to the numerator only. Root and power both parts of the fraction.']]]};
}}
