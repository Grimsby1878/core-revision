{id:'circ8',name:'Circles 8',sub:'Chord: perpendicular bisector and triangle area',gen(){
  const tr=[[5,[[3,4],[4,3],[5,0],[0,5]]],[10,[[6,8],[8,6],[10,0],[0,10]]],[13,[[5,12],[12,5],[13,0],[0,13]]]],[r,L]=tr[R(3)];
  const off=[];for(const[u,v]of L)for(const s of[1,-1])for(const t of[1,-1])off.push([u*s,v*t]);const uq=[...new Map(off.map(o=>[o.join(),o])).values()];
  let h,k,U,V;do{h=RI(-5,5);k=RI(-5,5);U=uq[R(uq.length)];V=uq[R(uq.length)]}while(!(U[0]!==V[0]&&U[1]!==V[1]&&!(U[0]===-V[0]&&U[1]===-V[1])));
  const A=[h+U[0],k+U[1]],B=[h+V[0],k+V[1]],M=[frc(A[0]+B[0],2),frc(A[1]+B[1],2)],g=frc(B[1]-A[1],B[0]-A[0]),pg=frc(-g[1],g[0]),AB2=(B[0]-A[0])**2+(B[1]-A[1])**2,area=ab(U[0]*V[1]-U[1]*V[0])/2;
  const c=fAdd(M[1],fMul(fMul(pg,[-1,1]),M[0])),line=`y = ${poly([[pg,'x'],[c,'']])}`;
  return{q:[`The circle C has centre $(${h}, ${k})$ and radius ${r}. The points A$(${A.join(', ')})$ and B$(${B.join(', ')})$ lie on C.`,{t:'a) Find an equation of the perpendicular bisector of AB.',m:4},
    {t:'b) Show that the perpendicular bisector passes through the centre of C.',m:1},{t:'c) Find the exact length of the chord AB.',m:2},{t:'d) Find the area of the triangle formed by A, B and the centre of C.',m:2}],
  p:[['A','Perpendicular bisector',[`Midpoint of AB: $\\left(${fTx(M[0])}, ${fTx(M[1])}\\right)$`,`Gradient of AB $= \\frac{${B[1]} - ${neg(A[1])}}{${B[0]} - ${neg(A[0])}} = ${fTx(g)}$`,`Perpendicular gradient $= ${fTx(pg)}$`,
    `$$y - ${fTx(M[1]).replace(/^-.*/,'($&)')} = ${fTx(pg)}\\left(x - ${fTx(M[0]).replace(/^-.*/,'($&)')}\\right)$$`,`$$${line}$$`]],
   ['B','Through the centre',[`When $x = ${h}$: $y = ${fTx(fAdd(fMul(pg,[h,1]),c))}$`,`So $(${h}, ${k})$ lies on the line. (The perpendicular bisector of any chord passes through the centre.)`]],
   ['C','Length AB',[`$$AB = \\sqrt{${neg(B[0]-A[0])}^2 + ${neg(B[1]-A[1])}^2} = \\sqrt{${AB2}}${sqS(AB2)[0]>1?' = '+surdTx(AB2):''}$$`]],
   ['D','Area',['Use $\\frac{1}{2}ab\\sin C$ with the two radii, or base × height:',`Distance from the centre to the midpoint: $\\sqrt{${r*r} - \\frac{${AB2}}{4}}$`,`$$\\text{Area} = \\tfrac{1}{2} \\times \\sqrt{${AB2}} \\times \\sqrt{${r*r} - \\tfrac{${AB2}}{4}} = ${String(area)}$$`]]]};
}}
