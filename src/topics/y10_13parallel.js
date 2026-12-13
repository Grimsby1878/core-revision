{id:'y10_parallel',subj:'y10',name:'Parallel line through a point',sub:'Same gradient, find the new intercept',gen(){
  const m=(R(6)+1)*(R(3)?1:-1),c=R(11)-5,p=R(9)-2,q=R(13)-4,k=q-m*p;
  const eq=(m,c)=>`y = ${m===1?'':m===-1?'-':m}x${c===0?'':c>0?' + '+c:' - '+(-c)}`;
  return{q:['L₁ and L₂ are parallel lines.',`The equation of L₁ is $${eq(m,c)}$.`,`L₂ passes through the point (${p}, ${q}).`,'Find an equation for L₂. (3 marks)'],
  p:[['A','Equation of L₂',[`Parallel lines have the same gradient, so L₂ has gradient ${m}: $y = ${m===1?'':m===-1?'-':m}x + c$`,`Substitute (${p}, ${q}):`,`$$${q} = ${m} \\times ${p<0?'('+p+')':p} + c \\;\\Rightarrow\\; c = ${q} - ${m*p<0?'('+m*p+')':m*p} = ${k}$$`,`$$${eq(m,k)}$$`]]]};
}}
