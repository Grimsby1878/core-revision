{id:'vect5',name:'Vectors 5',sub:'Parallelogram: fourth vertex, sides and angle',gen(){
  let A,B,C,D;do{A=[RI(-5,3),RI(-5,3)];B=[A[0]+RI(2,7),A[1]+RI(-3,3)];C=[B[0]+RI(-3,4),B[1]+RI(2,7)];D=[A[0]+C[0]-B[0],A[1]+C[1]-B[1]]}while(!((B[0]-A[0])*(D[1]-A[1])-(B[1]-A[1])*(D[0]-A[0])!==0));
  const ij=(x,y)=>poly([[x,'\\mathbf{i}'],[y,'\\mathbf{j}']]),v=(P,Q)=>[Q[0]-P[0],Q[1]-P[1]],AB=v(A,B),AD=v(A,D),BD=v(B,D),sq=u=>u[0]**2+u[1]**2;
  const ab2=sq(AB),ad2=sq(AD),bd2=sq(BD),cs=(ab2+ad2-bd2)/(2*Math.sqrt(ab2*ad2)),ang=Math.acos(cs)*180/Math.PI,area=Math.sqrt(ab2*ad2)*Math.sin(Math.acos(cs));
  return{q:['ABCD is a parallelogram. Relative to an origin O, the position vectors of A, B and C are',`$$\\mathbf{a} = ${ij(...A)},\\quad \\mathbf{b} = ${ij(...B)},\\quad \\mathbf{c} = ${ij(...C)}$$`,
    {t:'a) Find the position vector of D.',m:2},{t:'b) Find the exact lengths of AB and AD.',m:2},{t:'c) Find the angle DAB, to 1 decimal place.',m:3},{t:'d) Find the area of the parallelogram.',m:2}],
  p:[['A','Point D',['In a parallelogram $\\overrightarrow{AD} = \\overrightarrow{BC}$',`$$\\overrightarrow{BC} = \\mathbf{c} - \\mathbf{b} = ${ij(C[0]-B[0],C[1]-B[1])}$$`,`$$\\mathbf{d} = \\mathbf{a} + \\overrightarrow{BC} = ${ij(...D)}$$`]],
   ['B','Lengths',[`$$\\overrightarrow{AB} = ${ij(...AB)},\\quad |AB| = ${sqS(ab2)[0]===1?`\\sqrt{${ab2}}`:`\\sqrt{${ab2}} = ${surdTx(ab2)}`}$$`,`$$\\overrightarrow{AD} = ${ij(...AD)},\\quad |AD| = ${sqS(ad2)[0]===1?`\\sqrt{${ad2}}`:`\\sqrt{${ad2}} = ${surdTx(ad2)}`}$$`]],
   ['C','Angle',[`$$\\overrightarrow{BD} = ${ij(...BD)},\\quad |BD|^2 = ${bd2}$$`,'Cosine rule in triangle ABD:',`$$\\cos A = \\frac{${ab2} + ${ad2} - ${bd2}}{2\\sqrt{${ab2}}\\sqrt{${ad2}}} = ${fmtD(cs,4)}$$`,`$$A = ${fmtD(ang,1)}^\\circ$$`]],
   ['D','Area',[`$$\\text{Area} = |AB||AD|\\sin A = \\sqrt{${ab2}} \\times \\sqrt{${ad2}} \\times \\sin ${fmtD(ang,1)}^\\circ = ${fmtD(area,1)}$$`,'(It is twice the area of triangle ABD.)']]]};
}}
