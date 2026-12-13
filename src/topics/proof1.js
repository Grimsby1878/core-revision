{id:'proof1',name:'Proof 1',sub:'Counter-example, deduction and exhaustion',gen(){
  const p=[3,5,11,17,41][R(5)],n0=p-1,a=RI(2,9),m=4*a,b=RI(1,6),bb=2*b+1,c=2*RI(0,7)+1,kk=(bb+c)/2;
  const ex=`n^2 + ${bb}n + ${c}`;
  return{q:['a) Show that the statement',`"$n^2 + n + ${p}$ is prime for all positive integers $n$"`,{t:'is false.',m:2},
    'b) Prove that, for all integers $n$,',`$$(n + ${a})^2 - (n - ${a})^2$$`,{t:`is a multiple of ${m}.`,m:3},
    'c) Prove, by considering odd and even values of $n$, that',`$$${ex}$$`,{t:'is odd for all integers $n$.',m:4}],
  p:[['A','Counter-example',['One counter-example disproves a statement.',`Try $n = ${n0}$:`,`$$${n0}^2 + ${n0} + ${p} = ${n0*n0} + ${n0} + ${p} = ${p*p} = ${p} \\times ${p}$$`,
    `${p*p} is not prime, so the statement is false.`]],
   ['B','Deduction',[`$$(n + ${a})^2 = n^2 + ${2*a}n + ${a*a}$$`,`$$(n - ${a})^2 = n^2 - ${2*a}n + ${a*a}$$`,'Subtract:',
    `$$(n^2 + ${2*a}n + ${a*a}) - (n^2 - ${2*a}n + ${a*a}) = ${m}n = ${m} \\times n$$`,`$n$ is an integer, so $${m}n$ is a multiple of ${m}.`]],
   ['C','Exhaustion',['Case 1: $n$ is even, so let $n = 2m$',`$$(2m)^2 + ${bb}(2m) + ${c} = 4m^2 + ${2*bb}m + ${c}$$`,`$$= 2(${poly([[2,'m^2'],[bb,'m'],[(c-1)/2,'']])}) + 1$$`,
    '$= 2 \\times$ integer $+ 1$, which is odd','Case 2: $n$ is odd, so let $n = 2m + 1$',`$$(2m + 1)^2 + ${bb}(2m + 1) + ${c}$$`,
    `$$= 4m^2 + 4m + 1 + ${2*bb}m + ${bb} + ${c}$$`,`$$= 4m^2 + ${4+2*bb}m + ${1+bb+c}$$`,`$$= 2(2m^2 + ${2+bb}m + ${kk}) + 1$$`,
    '$= 2 \\times$ integer $+ 1$, which is odd',`Every integer is odd or even, so $${ex}$ is odd for all integers $n$.`]]]};
}}
