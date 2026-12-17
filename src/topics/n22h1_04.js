{id:'n22h1_04',subj:'y11',cls:true,qn:4,name:'Q4: Identities',sub:'Choosing the statement that is true for every value of x (1 mark)',gen(){
  const a=R(5)+3,b=R(a-1)+1,c=R(7)+2,v=['x','y','n','t'][R(4)],cf=k=>k===1?'':k;
  const [g,why]=[[`${a}${v} \\equiv ${cf(b)}${v} + ${cf(a-b)}${v}`,`$${cf(b)}${v} + ${cf(a-b)}${v} = ${a}${v}$`],[`${a}(${v} + ${c}) \\equiv ${a}${v} + ${a*c}`,`Expanding $${a}(${v} + ${c})$ gives $${a}${v} + ${a*c}$`],[`${a+b}${v} - ${cf(b)}${v} \\equiv ${a}${v}`,`$${a+b}${v} - ${cf(b)}${v} = ${a}${v}$`],[`${v} \\times ${a}${v} \\equiv ${a}${v}^2`,`$${v} \\times ${a}${v} = ${a}${v}^2$`]][R(4)];
  const w=shuf([`${a}${v} \\equiv ${c}`,`${a}${v} + ${v} \\equiv ${c} - ${v}`,`${a}${v} + ${v} - ${c} \\equiv 0`,`${a}(${v} + ${c}) \\equiv ${a}${v} + ${c}`,`${a}${v} + ${c} \\equiv ${a+c}${v}`]).slice(0,3);
  const o=mcq(`$${g}$`,w.map(x=>`$${x}$`));
  return{q:[{t:'Choose the correct statement.',m:1},{html:o.html}],
  p:[['A','Answer',['$\\equiv$ means "is identical to": both sides are equal for every value of the letter.',why+', whatever the value of $'+v+'$.',`Answer: ${o.l}, $${g}$ B1`]],
     ['X','Mistakes and misconceptions',['Treating an equation as an identity. An equation is only true for certain values.',`Test a value: put $${v} = 1$ and then $${v} = 2$ into both sides. An identity works every time.`]]]};
}}
