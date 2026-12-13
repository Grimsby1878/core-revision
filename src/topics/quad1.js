{id:'quad1',name:'Quadratics 1',sub:'Discriminant with an unknown k',gen(){
  let a1,a2,a3;do{a1=R(7)+3;a2=R(7)+2;a3=R(4)+2}while(!(a1!==a2&&a1!==a3&&a2!==a3));
  const b1=a1**2,b2=4*a2,b3=4*a2*a3,c1=b2**2+4*b1*b3,c2=Math.sqrt(c1);
  const c3=rd((b2-c2)/(2*b1),2),c4=rd((b2+c2)/(2*b1),2);
  const r1=R(3);
  const kind=['has distinct real roots','has real roots','has no real roots'][r1];
  const head=['Distinct real roots: $b^2 - 4ac > 0$','Real roots: $b^2 - 4ac \\ge 0$','No real roots: $b^2 - 4ac < 0$'][r1];
  const rel=['>','\\ge','<'][r1];
  const fin=[`k < ${c3}\\ \\text{ or }\\ k > ${c4}`,`k \\le ${c3}\\ \\text{ or }\\ k \\ge ${c4}`,`${c3} < k < ${c4}`][r1];
  return{q:['The quadratic equation',`$$x^2 + ${a1}kx + ${a2}(k + ${a3}) = 0$$`,`${kind}.`,{t:'Find the possible values of $k$.',m:4}],
  p:[['A','Values of k',[head,
    `$$(${a1}k)^2 - 4\\times 1\\times ${a2}(k + ${a3}) ${rel} 0$$`,
    `$$${b1}k^2 - ${b2}k - ${b3} ${rel} 0$$`,
    'Find the critical values:',
    `$$k = \\frac{${b2} \\pm \\sqrt{(-${b2})^2 - 4\\times ${b1}\\times (-${b3})}}{2\\times ${b1}}$$`,
    `$$k = ${c3},\\quad k = ${c4}$$`,
    `$$${fin}$$`]]]};
}}
