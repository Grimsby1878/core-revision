{id:'dirt13_q7',subj:'maths',name:'Year 13 Test DIRT: Geometric series (Q7)',sub:'Second term and sum to infinity give two possible ratios',gen(){
  let m,k,S,T;
  do{m=[3,4,5,6,8,10][R(6)];k=R(Math.ceil(m/2)-1)+1;S=m*(R(12)+1);T=S*k*(m-k)/(m*m)}while(gcd(k,m)!==1||!Number.isInteger(T)||!Number.isInteger(S*k/m)||S>200);
  const f=x=>x[1]===1?`${x[0]}`:`\\frac{${x[0]}}{${x[1]}}`,r1=frc(k,m),r2=frc(m-k,m),g=gcd(gcd(S,S),T);
  const A=S/g,C=T/g;
  return{q:[{t:`The second term of a geometric series is ${T} and the sum to infinity of the series is ${S}. Find the two possible values of the common ratio, and the corresponding values of the first term.`,m:5}],
  p:[['A','Set up and solve',[
    `$$ar = ${T}\\qquad \\frac{a}{1 - r} = ${S}$$`,
    `So $a = ${S}(1 - r)$, and $${S}(1 - r)r = ${T}$`,
    `$$${S}r^2 - ${S}r + ${T} = 0$$`,
    ...(g>1?[`$$${A}r^2 - ${A}r + ${C} = 0$$`]:[]),
    `$$r = ${f(r1)}\\quad\\text{or}\\quad r = ${f(r2)}$$`,
    `Both satisfy $|r| < 1$, so both are possible.`]],
   ['B','First terms',[
    `$r = ${f(r1)}$: $a = ${S}\\left(1 - ${f(r1)}\\right) = ${S*(m-k)/m}$`,
    `$r = ${f(r2)}$: $a = ${S}\\left(1 - ${f(r2)}\\right) = ${S*k/m}$`]]]};
}}
