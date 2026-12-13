{id:'seq5',name:'Sequences 5',sub:'Geometric series: ratio, terms and smallest n',gen(){
  let a,r,a1=0,a2=1;while(!(a2<a1)){a=R(30)+80;r=(R(6)+13)*5/100;a1=rd(a/(1-r),2);a2=(R(5)+14)*10}
  const b4=rd(a*r**3,4),b5=rd(a*r**4,4),b6=rd(b4-b5,4),b9=rd(a*(1-r**4)/(1-r),4),b10=rd(a2/a*(1-r),4),b11=rd(1-b10,4),b12=rd(Math.log(1-b10)/Math.log(r),4),b13=Math.floor(b12)+1;
  return{q:[`The first term of a geometric series is ${a}. The sum to infinity of the series is ${a1}.`,{t:'a) Find the common ratio $r$.',m:2},{t:'b) Find the difference between the 4th term and the 5th term.',m:2},
    {t:'c) Calculate the sum of the first four terms.',m:2},`The sum of the first $n$ terms of the series is greater than ${a2}.`,{t:'d) Calculate the smallest possible value of $n$.',m:3}],
  p:[['A','Common ratio',[`$$\\frac{${a}}{1 - r} = ${a1}$$`,`$$${a} = ${a1}(1 - r)$$`,`$$1 - r = \\frac{${a}}{${a1}} = ${rd(a/a1,4)}$$`,`$$r = ${r}$$`]],
   ['B','Difference',[`$$u_4 = ${a} \\times ${r}^3 = ${b4}$$`,`$$u_5 = ${a} \\times ${r}^4 = ${b5}$$`,`$$u_4 - u_5 = ${b4} - ${b5} = ${b6}$$`]],
   ['C','Sum of four terms',[`$$S_4 = \\frac{${a}(1 - ${r}^4)}{1 - ${r}} = ${b9}$$`]],
   ['D','Smallest n',[`$$\\frac{${a}(1 - ${r}^n)}{1 - ${r}} > ${a2}$$`,`$$1 - ${r}^n > ${b10}$$`,`$$${r}^n < ${b11}$$`,`$$n\\log ${r} < \\log ${b11}$$`,
    `$$n > \\log ${b11} \\div \\log ${r}\\quad(\\text{dividing by a negative reverses the sign})$$`,`$$n > ${b12}$$`,`$$n = ${b13}$$`]]]};
}}
