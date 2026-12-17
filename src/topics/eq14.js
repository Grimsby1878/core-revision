{id:'eq14',name:'Equations 14',sub:'Perpendicular bisector and a triangle with the axes',gen(){
  let A,B,C,M,g,pg;do{A=[RI(-6,6),RI(-6,6)];B=[RI(-6,8),RI(-6,8)];M=[frc(A[0]+B[0],2),frc(A[1]+B[1],2)]}while(!(A[0]!==B[0]&&A[1]!==B[1]&&(A[0]+B[0])%2===0&&(A[1]+B[1])%2===0));
  g=frc(B[1]-A[1],B[0]-A[0]);pg=frc(-g[1],g[0]);const mx=M[0][0],my=M[1][0];
  const a=pg[0],b=-pg[1],c=pg[1]*my-pg[0]*mx,sg=a<0?-1:1,eqn=`${poly([[sg*a,'x'],[sg*b,'y'],[sg*c,'']])} = 0`;
  const xi=frc(-c,a),yi=frc(-c,b),area=fMul(fMul(xi,yi),[1,2]),ok=c!==0;
  if(!ok)return this.gen();
  return{q:[`The points A and B have coordinates $(${A.join(', ')})$ and $(${B.join(', ')})$.`,{t:'a) Find the equation of the perpendicular bisector of AB, in the form $ax + by + c = 0$ where $a$, $b$ and $c$ are integers.',m:4},
    {t:'b) The perpendicular bisector meets the $x$-axis at P and the $y$-axis at Q. Find the coordinates of P and Q.',m:2},{t:'c) Find the area of triangle OPQ, where O is the origin.',m:2}],
  p:[['A','Perpendicular bisector',[`Midpoint: $(${mx}, ${my})$`,`Gradient of AB $= ${fTx(g)}$, so the perpendicular gradient is $${fTx(pg)}$`,`$$y - ${neg(my)} = ${fTx(pg)}(x - ${neg(mx)})$$`,`$$${eqn}$$`]],
   ['B','P and Q',[`$y = 0$: $x = ${fTx(xi)}$, so P$(${fTx(xi)}, 0)$`,`$x = 0$: $y = ${fTx(yi)}$, so Q$(0, ${fTx(yi)})$`]],
   ['C','Area',[`$$\\text{Area} = \\tfrac{1}{2} \\times ${fTx([ab(xi[0]),xi[1]])} \\times ${fTx([ab(yi[0]),yi[1]])} = ${fTx([ab(area[0]),area[1]])}$$`]]]};
}}
