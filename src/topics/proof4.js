{id:'proof4',name:'Proof 4',sub:'Algebraic proof and disproof',gen(){
  const typ=R(2),k=[3,5,7][R(3)],a=RI(2,5),b=RI(1,5),p=[5,11,17,41][R(4)];
  const qa=typ?`Prove that the sum of any ${k} consecutive integers is a multiple of ${k}.`:`Prove that $(${a}n + ${b})^2 - (${a}n - ${b})^2$ is a multiple of ${4*a*b} for all integers $n$.`;
  const pa=typ?[`Let the integers be $n, n + 1, \\dots, n + ${k-1}$.`,`$$\\text{Sum} = ${k}n + (1 + 2 + \\dots + ${k-1}) = ${k}n + ${k*(k-1)/2}$$`,`$$= ${k}(n + ${(k-1)/2})$$`,`$n + ${(k-1)/2}$ is an integer, so the sum is a multiple of ${k}. $\\blacksquare$`]:
    [`$$(${a}n + ${b})^2 = ${a*a}n^2 + ${2*a*b}n + ${b*b}$$`,`$$(${a}n - ${b})^2 = ${a*a}n^2 - ${2*a*b}n + ${b*b}$$`,`$$\\text{Difference} = ${4*a*b}n$$`,`$n$ is an integer, so ${4*a*b}n is a multiple of ${4*a*b}. $\\blacksquare$`];
  return{q:[{t:'a) '+qa,m:3},{t:`b) Disprove the statement: "$n^2 + n + ${p}$ is prime for every positive integer $n$."`,m:2}],
  p:[['A','Proof',pa],['B','Counter-example',[`Try $n = ${p-1}$:`,`$$${p-1}^2 + ${p-1} + ${p} = ${(p-1)**2+p-1+p} = ${p}^2$$`,`${(p-1)**2+p-1+p} is not prime, so the statement is false.`]]]};
}}
