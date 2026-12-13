{id:'vect2',name:'Vectors 2',sub:'Is the triangle right-angled or isosceles?',gen(){
  let a1,a2,a3,b1,b2,b3,c1,c2,c3,d1,d2,d3;
  do{a1=R(10)+2;a2=R(10)+2;a3=-(R(10)+2);b1=R(10)+2;b2=R(10)+2;b3=R(10)+2;
    c1=a1+b1;c2=a2+b2;c3=a3+b3;d1=a1**2+a2**2+a3**2;d2=b1**2+b2**2+b3**2;d3=c1**2+c2**2+c3**2;
  }while(!(d3>d1&&d3>d2));
  const V=(x,y,z)=>poly([[x,'\\mathbf{i}'],[y,'\\mathbf{j}'],[z,'\\mathbf{k}']]);
  const iso=d1===d2||d1===d3||d2===d3,right=d1+d2===d3;
  return{q:['Given that',`$$\\overrightarrow{PQ} = ${V(a1,a2,a3)}$$`,`$$\\overrightarrow{QR} = ${V(b1,b2,b3)}$$`,
    {t:'a) Find $\\overrightarrow{PR}$.',m:2},{t:'b) Hence determine whether the triangle $PQR$ is isosceles or right-angled.',m:4}],
  p:[['A','Find PR',['$$\\overrightarrow{PR} = \\overrightarrow{PQ} + \\overrightarrow{QR}$$',
    `$$\\overrightarrow{PR} = (${V(a1,a2,a3)}) + (${V(b1,b2,b3)})$$`,`$$\\overrightarrow{PR} = ${V(c1,c2,c3)}$$`]],
   ['B','Type of triangle',[`$$|\\overrightarrow{PQ}| = \\sqrt{${a1}^2 + ${a2}^2 + (${a3})^2} = \\sqrt{${d1}}$$`,
    `$$|\\overrightarrow{QR}| = \\sqrt{${b1}^2 + ${b2}^2 + ${b3}^2} = \\sqrt{${d2}}$$`,
    `$$|\\overrightarrow{PR}| = \\sqrt{${c1}^2 + ${c2}^2 + ${neg(c3)}^2} = \\sqrt{${d3}}$$`,
    iso?'Two sides are the same length, so the triangle is isosceles.':'All three sides are different lengths, so the triangle is not isosceles.',
    '$|PR|$ is the longest side. If the triangle is right-angled, then $|PQ|^2 + |QR|^2 = |PR|^2$.',
    `$$|PQ|^2 + |QR|^2 = ${d1} + ${d2} = ${d1+d2}$$`,`$$|PR|^2 = ${d3}$$`,
    right?'These are equal, so the triangle is right-angled (at $Q$).':`$${d1+d2} \\ne ${d3}$, so the triangle is not right-angled.`]]]};
}}
