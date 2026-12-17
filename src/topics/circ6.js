{id:'circ6',name:'Circles 6',sub:'Circle from a diameter; angle in a semicircle',gen(){
  const tr=[[5,[[3,4],[4,3],[5,0],[0,5]]],[10,[[6,8],[8,6],[10,0],[0,10]]],[13,[[5,12],[12,5],[13,0],[0,13]]]],[r,L]=tr[R(3)];
  const off=[];for(const[u,v]of L)for(const s of[1,-1])for(const t of[1,-1])off.push([u*s,v*t]);const uq=[...new Map(off.map(o=>[o.join(),o])).values()];
  let h,k,A,P;do{h=RI(-5,5);k=RI(-5,5);A=uq[R(uq.length)];P=uq[R(uq.length)]}while(!(!(P[0]===A[0]&&P[1]===A[1])&&!(P[0]===-A[0]&&P[1]===-A[1])&&P[0]!==A[0]&&P[0]!==-A[0]&&P[1]!==A[1]&&P[1]!==-A[1]));
  const Ap=[h+A[0],k+A[1]],Bp=[h-A[0],k-A[1]],Pp=[h+P[0],k+P[1]],xh=poly([[1,'x'],[-h,'']]),yk=poly([[1,'y'],[-k,'']]),m1=frc(Pp[1]-Ap[1],Pp[0]-Ap[0]),m2=frc(Pp[1]-Bp[1],Pp[0]-Bp[0]);
  return{q:[`The points A$(${Ap.join(', ')})$ and B$(${Bp.join(', ')})$ are the ends of a diameter of a circle C.`,{t:'a) Find the centre and radius of C.',m:2},{t:'b) Find an equation for C.',m:1},
    {t:`c) Show that the point P$(${Pp.join(', ')})$ lies on C.`,m:1},{t:'d) Show that angle APB is a right angle.',m:3}],
  p:[['A','Centre and radius',['The centre is the midpoint of AB:',`$$\\left(\\frac{${Ap[0]} + ${neg(Bp[0])}}{2}, \\frac{${Ap[1]} + ${neg(Bp[1])}}{2}\\right) = (${h}, ${k})$$`,`Radius = distance from the centre to A: $\\sqrt{${neg(A[0])}^2 + ${neg(A[1])}^2} = \\sqrt{${r*r}} = ${r}$`]],
   ['B','Equation',[`$$(${xh})^2 + (${yk})^2 = ${r*r}$$`]],
   ['C','P on the circle',[`$$(${Pp[0]} ${-h<0?'-':'+'} ${ab(h)})^2 + (${Pp[1]} ${-k<0?'-':'+'} ${ab(k)})^2 = ${P[0]**2} + ${P[1]**2} = ${r*r}\\ ✓$$`]],
   ['D','Right angle',[`Gradient of AP $= \\frac{${Pp[1]} - ${neg(Ap[1])}}{${Pp[0]} - ${neg(Ap[0])}} = ${fTx(m1)}$`,`Gradient of BP $= \\frac{${Pp[1]} - ${neg(Bp[1])}}{${Pp[0]} - ${neg(Bp[0])}} = ${fTx(m2)}$`,
    `$$${fTx(m1)} \\times ${fTx(m2).replace(/^-.*/,'($&)')} = -1$$`,'So AP is perpendicular to BP, and angle APB = 90°. (This is the angle in a semicircle.)']]]};
}}
