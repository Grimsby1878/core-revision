{id:'vect3',name:'Vectors 3',sub:'Position vectors: length, unit vector, dividing a line',gen(){
  let a1,a2,b1,b2,m,n;do{a1=RI(-6,6);a2=RI(-6,6);b1=RI(-6,9);b2=RI(-6,9);m=RI(1,4);n=RI(1,4)}while(!((b1-a1)!==0&&(b2-a2)!==0&&m!==n&&gcd(m,n)===1));
  const d1=b1-a1,d2=b2-a2,N=d1*d1+d2*d2,L=sqS(N)[0]===1?`\\sqrt{${N}}`:`\\sqrt{${N}} = ${surdTx(N)}`,ij=(x,y)=>poly([[x,'\\mathbf{i}'],[y,'\\mathbf{j}']]),c1=fAdd([a1,1],frc(m*d1,m+n)),c2=fAdd([a2,1],frc(m*d2,m+n));
  return{q:['Relative to a fixed origin O, the points A and B have position vectors',`$$\\overrightarrow{OA} = ${ij(a1,a2)},\\quad \\overrightarrow{OB} = ${ij(b1,b2)}$$`,
    {t:'a) Find $\\overrightarrow{AB}$.',m:1},{t:'b) Find the exact length of AB, in its simplest form.',m:2},{t:'c) Find a unit vector in the direction of $\\overrightarrow{AB}$.',m:1},
    {t:`d) The point C lies on AB with AC : CB = ${m} : ${n}. Find the position vector of C.`,m:3}],
  p:[['A','Vector AB',['$$\\overrightarrow{AB} = \\overrightarrow{OB} - \\overrightarrow{OA}$$',`$$= ${ij(d1,d2)}$$`]],
   ['B','Length',[`$$|\\overrightarrow{AB}| = \\sqrt{${neg(d1)}^2 + ${neg(d2)}^2} = ${L}$$`]],
   ['C','Unit vector',['Divide by the length:',`$$\\frac{1}{${surdTx(N)}}(${ij(d1,d2)})$$`]],
   ['D','Point C',[`C is $\\frac{${m}}{${m+n}}$ of the way from A to B:`,`$$\\overrightarrow{OC} = \\overrightarrow{OA} + \\tfrac{${m}}{${m+n}}\\overrightarrow{AB}$$`,
    `$$= ${ij(a1,a2)} + \\tfrac{${m}}{${m+n}}(${ij(d1,d2)})$$`,`$$= ${ij(c1,c2)}$$`]]]};
}}
