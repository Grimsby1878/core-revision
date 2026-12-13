{id:'seq4',name:'Sequences 4',sub:'Arithmetic series: nth term and sum',gen(){
  const a=R(20)+20,d=R(8)+8,b1=(R(12)+25)*10,b2=b1-1,a5=a+b2*d,b3=a+99*d,b4=b1/2*(2*a+b2*d);
  return{q:['The arithmetic series',`$$${a} + ${a+d} + ${a+2*d} + ${a+3*d} + \\dots + ${a5}$$`,`has ${b1} terms.`,{t:'a) Write down the common difference between the terms.',m:1},{t:'b) Find the 100th term of the sequence.',m:2},{t:`c) Find the sum of the ${b1} terms of the series.`,m:2}],
  p:[['A','Common difference',[`$$d = ${a+d} - ${a} = ${d}$$`]],['B','100th term',['$$u_n = a + (n - 1)d$$',`$$u_{100} = ${a} + 99 \\times ${d} = ${b3}$$`]],
   ['C','Sum',[`$$S = \\frac{${b1}}{2}(2 \\times ${a} + ${b2} \\times ${d})$$`,`$$S = ${b4}$$`]]]};
}}
