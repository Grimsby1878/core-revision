{id:'seq3',name:'Sequences 3',sub:'Infinite geometric series',gen(){
  const a=(R(24)+10)*2,r=(R(4)+6)/10,b1=rd(a*r*r,3),b2=rd(a/(1-r),3),b3=rd(a*r,3),b4=rd(a+b3+b1,3),b5=rd(b2-b4,3);
  return{q:[`The first term of an infinite geometric series is ${a} and the common ratio is ${r}.`,{t:'a) Find the 3rd term of the series.',m:2},{t:'b) Find the sum to infinity of the series.',m:2},
    {t:'c) The $n$th term of the series is $u_n$. Find the value of $\\displaystyle\\sum_{n=4}^{\\infty} u_n$',m:3}],
  p:[['A','3rd term',['$$u_n = ar^{n-1}$$',`$$u_3 = ${a} \\times ${r}^2 = ${b1}$$`]],
   ['B','Sum to infinity',[`$$S_\\infty = \\frac{${a}}{1 - ${r}} = ${b2}$$`]],
   ['C','Sum from n = 4',[`$$u_2 = ${b3}$$`,`$$S_3 = ${a} + ${b3} + ${b1} = ${b4}$$`,`$$\\sum_{n=4}^{\\infty} u_n = ${b2} - ${b4} = ${b5}$$`]]]};
}}
