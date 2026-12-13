{id:'part1',name:'Partial Fractions 1',sub:'Two distinct linear factors',gen(){
  let a1,a2,a3,a4,b1,b2;
  do{do{a1=R(5)+3;a2=R(5)+3;a3=R(5)+3;a4=R(5)+3}while(!(a1!==a2&&a3!==a4));
    if(R(3)===0)a1=-a1;if(R(3)===0)a2=-a2;b1=a3+a4;b2=a3*a2+a1*a4}while(b2===0);
  const L=a=>poly([[1,'x'],[a,'']]),N=poly([[b1,'x'],[b2,'']]),D=`(${L(a1)})(${L(a2)})`;
  const c1=-a2*b1+b2,c2=a1-a2,c3=-a1*b1+b2,c4=a2-a1;
  return{q:['Express as partial fractions',`$$\\frac{${N}}{${D}}$$`,{t:'',m:3}],
  p:[['A','Partial fractions',[
    `$$\\frac{${N}}{${D}} \\equiv \\frac{A}{${L(a1)}} + \\frac{B}{${L(a2)}}$$`,
    `$$\\frac{${N}}{${D}} \\equiv \\frac{A(${L(a2)}) + B(${L(a1)})}{${D}}$$`,
    'Now the denominators are the same, we can equate numerators.',
    `$$${N} \\equiv A(${L(a2)}) + B(${L(a1)})$$`,
    `Let $x = ${-a2}$`,`$$${c2}B = ${c1}$$`,`$$B = ${a4}$$`,
    `Let $x = ${-a1}$`,`$$${c4}A = ${c3}$$`,`$$A = ${a3}$$`,
    `$$\\frac{${N}}{${D}} = \\frac{${a3}}{${L(a1)}} + \\frac{${a4}}{${L(a2)}}$$`]]]};
}}
