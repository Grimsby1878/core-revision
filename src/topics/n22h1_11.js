{id:'n22h1_11',subj:'y11',cls:true,qn:11,name:'Q11: Index laws in a ratio',sub:'Writing a ratio of powers in the form n : 1 (3 marks)',gen(){
  const b=[2,3,3,5,10,4,7][R(7)],mx={2:6,3:4,5:3,10:5,4:3,7:2}[b],r=R(mx-1)+2,t=R(3);let m,n,p,top,tot,ln;
  if(t===0){do{m=R(7)+2;n=R(7)+2;tot=m+n}while(tot-r<2);top=`(${b}^{${m}} \\times ${b}^{${n}})`;ln=`${b}^{${m}} \\times ${b}^{${n}} = ${b}^{${tot}}`}
  else if(t===1){do{m=R(9)+8;n=R(5)+2;tot=m-n}while(tot-r<2);top=`(${b}^{${m}} \\div ${b}^{${n}})`;ln=`${b}^{${m}} \\div ${b}^{${n}} = ${b}^{${tot}}`}
  else{do{m=R(4)+2;n=R(3)+2;tot=m*n}while(tot-r<2);top=`(${b}^{${m}})^{${n}}`;ln=`(${b}^{${m}})^{${n}} = ${b}^{${tot}}`}
  p=tot-r;const v=b**r;
  return{q:[{t:`Write $\\quad ${top} : ${b}^{${p}} \\quad$ in the form $\\;n : 1\\;$ where $n$ is an integer.`,m:3}],
  p:[['A','Answer',[`$${ln}$ M1`,`Divide both sides by $${b}^{${p}}$: $\\;${b}^{${tot}} \\div ${b}^{${p}} = ${b}^{${r}}$ M1`,`$${b}^{${r}} = ${v}$, so the ratio is $${v} : 1$ A1`]],
     ['X','Mistakes and misconceptions',[t===0?'Multiplying the powers. When you multiply, add the powers.':t===1?'Dividing the powers. When you divide, subtract the powers.':'Adding the powers. For a power of a power, multiply them.',`Leaving the answer as $${b}^{${r}} : 1$. The question asks for an integer.`,`Working out $${b}^{${r}}$ as $${b} \\times ${r}$.`]]]};
}}
