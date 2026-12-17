{id:'n22h1_09',subj:'y11',cls:true,qn:9,name:'Q9: Integers in an inequality',sub:'Listing the integer solutions of a double inequality (2 marks)',gen(){
  let k,lo,hi,e1,e2,S;do{k=R(5)+2;lo=R(40)-18;hi=lo+k*(R(4)+2)+R(k);e1=R(2);e2=R(2);S=[];for(let x=-40;x<=40;x++)if((e1?lo<=k*x:lo<k*x)&&(e2?k*x<=hi:k*x<hi))S.push(x)}while(S.length<3||S.length>6||lo===0||hi===0||(lo%k&&hi%k&&R(3)));
  const a=e1?'\\leqslant':'<',b=e2?'\\leqslant':'<',g=n=>n%k?`${fr(n,k)}`:`${n/k}`;
  return{q:[{t:`Work out all the integer values of $x$ for which $\\quad ${lo} ${a} ${k}x ${b} ${hi}$`,m:2}],
  p:[['A','Answer',[`Divide every part by ${k}: $\\;${g(lo)} ${a} x ${b} ${g(hi)}$ M1`,`$x = ${S.join(',\\ ')}$ A1`]],
     ['X','Mistakes and misconceptions',[`Mixing up the symbols: $\\leqslant$ includes the end value, $<$ does not.`,`Listing the values of $${k}x$ instead of the values of $x$.`,'Giving only the inequality. The question asks for a list of integers'+(S.includes(0)?', and 0 is an integer.':'.')]]]};
}}
