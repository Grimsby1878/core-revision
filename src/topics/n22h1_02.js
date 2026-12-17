{id:'n22h1_02',subj:'y11',cls:true,qn:2,name:'Q2: Powers of a surd',sub:'Evaluating a square root raised to an even power (1 mark)',gen(){
  let n,k,v;do{n=[2,3,5,6,7,10,11][R(7)];k=R(3)?4:6;v=[n**(k/2),n*k/2,n+k,Math.sqrt(n*k)]}while(v[0]>1000||new Set(v.map(x=>x.toFixed(6))).size<4);
  const o=mcq(`$${v[0]}$`,[`$${v[1]}$`,`$${v[2]}$`,`$\\sqrt{${n*k}}$`]),w=k/2;
  return{q:[{t:`Choose the value of $\\left(\\sqrt{${n}}\\right)^${k}$`,m:1},{html:o.html}],
  p:[['A','Answer',[`$\\left(\\sqrt{${n}}\\right)^2 = ${n}$`,`$\\left(\\sqrt{${n}}\\right)^${k} = ${Array(w).fill(n).join(' \\times ')} = ${v[0]}$`,`Answer: ${o.l}, $${v[0]}$ B1`]],
     ['X','Mistakes and misconceptions',[`Multiplying instead of using a power: $${n} \\times ${w} = ${n*w}$ is not $${n}^${w}$.`,`Multiplying inside the root to get $\\sqrt{${n*k}}$.`]]]};
}}
