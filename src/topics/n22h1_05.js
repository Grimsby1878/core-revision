{id:'n22h1_05',subj:'y11',cls:true,qn:5,name:'Q5: Sharing in a ratio',sub:'Dividing an amount in a ratio with decimal answers (3 marks)',gen(){
  const [p,q]=[[3,7],[1,9],[2,3],[1,4],[7,3],[4,1],[3,2],[9,1],[7,13],[9,11]][R(10)],n=p+q;let T0;do{T0=R(80)+21}while(T0%n===0||(n===20&&T0%2));
  const [pre,un,txt]=[['','',t=>`Divide ${t} in the ratio $\\;${p} : ${q}$`],['£','',t=>`Amy and Ben share £${t} in the ratio $\\;${p} : ${q}$. Work out how much each person gets.`],['',' cm',t=>`A ${t} cm ribbon is cut into two pieces in the ratio $\\;${p} : ${q}$. Work out the length of each piece.`],['',' kg',t=>`${t} kg of sand and cement is mixed in the ratio $\\;${p} : ${q}$. Work out the mass of each.`]][R(4)];
  const f=x=>pre+(pre?x.toFixed(2):nf(x))+un,o=T0/n;
  return{q:[{t:txt(T0),m:3}],
  p:[['A','Answer',[`Total parts: $${p} + ${q} = ${n}$ M1`,`One part: $${T0} \\div ${n} = ${nf(o)}$, then $${nf(o)} \\times ${p}$ or $${nf(o)} \\times ${q}$ M1`,`${f(o*p)} and ${f(o*q)} A1`,`Check: ${f(o*p)} + ${f(o*q)} = ${pre}${T0}${un}`]],
     ['X','Mistakes and misconceptions',[`Dividing ${T0} by ${p} and then by ${q}. Divide by the total number of parts, ${n}.`,`Stopping when the division is not exact. The answers can be decimals: use $${T0}.0 \\div ${n}$.`]]]};
}}
