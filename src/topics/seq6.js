{id:'seq6',name:'Sequences 6',sub:'Arithmetic sequence with an unknown k',gen(){
  let a1=0,a2=0;while(a1===a2){a1=R(4)+3;a2=R(8)+3}
  const a3=(R(3)+3)*10,t1=6*a2,t2=4*a2,t3=2*a2,b1=2*t2,b2=-2*a2,b8=a3/2*(2*t1+(a3-1)*b2);
  return{q:['The first three terms of an arithmetic sequence are',`$$6k,\\ ${t2},\\ 2k$$`,'where $k$ is a constant.',{t:'a) Find the value of $k$.',m:2},{t:`b) Hence find the sum of the first ${a3} terms of the sequence.`,m:3}],
  p:[['A','Value of k',['The difference between each term is the same, so',`$$${t2} - 6k = 2k - ${t2}$$`,`$$8k = ${b1}$$`,`$$k = ${a2}$$`]],
   ['B','Sum',[`Terms are: ${t1}, ${t2}, ${t3}`,`$a = ${t1}$, $d = ${b2}$`,`$$S = \\frac{${a3}}{2}(2 \\times ${t1} + (${a3} - 1) \\times (${b2}))$$`,`$$S = ${b8}$$`]]]};
}}
