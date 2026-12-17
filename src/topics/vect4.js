{id:'vect4',name:'Vectors 4',sub:'Resultant force, angle and acceleration',gen(){
  let p,q,r,s,M;do{p=RI(-8,8);q=RI(-8,8);r=RI(-8,8);s=RI(-8,8);M=RI(2,8)}while(!(p+r!==0&&q+s!==0&&p!==0&&r!==0));
  const X=p+r,Y=q+s,ij=(x,y)=>poly([[x,'\\mathbf{i}'],[y,'\\mathbf{j}']]),mag=Math.hypot(X,Y),ang=Math.atan2(Y,X)*180/Math.PI,ref=Math.atan(ab(Y)/ab(X))*180/Math.PI;
  return{q:[`Two forces $\\mathbf{F}_1 = (${ij(p,q)})$ N and $\\mathbf{F}_2 = (${ij(r,s)})$ N act on a particle of mass ${M} kg.`,{t:'a) Find the resultant force $\\mathbf{R}$.',m:1},
    {t:'b) Find the magnitude of $\\mathbf{R}$.',m:2},{t:`c) Find the angle between $\\mathbf{R}$ and the vector $\\mathbf{i}$.`,m:2},{t:'d) Find the magnitude of the acceleration of the particle.',m:2},
    {t:'e) A third force $\\mathbf{F}_3$ is added so that the particle is in equilibrium. Find $\\mathbf{F}_3$.',m:1}],
  p:[['A','Resultant',[`$$\\mathbf{R} = (${p} + ${neg(r)})\\mathbf{i} + (${q} + ${neg(s)})\\mathbf{j} = ${ij(X,Y)}\\text{ N}$$`]],
   ['B','Magnitude',[`$$|\\mathbf{R}| = \\sqrt{${neg(X)}^2 + ${neg(Y)}^2} = \\sqrt{${X*X+Y*Y}} = ${fmtD(mag,2)}\\text{ N}$$`]],
   ['C','Angle',['Sketch the vector to see which quadrant it is in.',`$$\\tan^{-1}\\left(\\frac{${ab(Y)}}{${ab(X)}}\\right) = ${fmtD(ref,1)}^\\circ$$`,
    `R points ${Y>0?'up':'down'} and to the ${X>0?'right':'left'}, so the angle with $\\mathbf{i}$ is $${fmtD(ab(ang),1)}^\\circ$ ${Y<0?'(measured below the i direction)':''}`]],
   ['D','Acceleration',['$$\\mathbf{F} = m\\mathbf{a}$$',`$$a = \\frac{${fmtD(mag,4)}}{${M}} = ${fmtD(mag/M,2)}\\text{ m s}^{-2}$$`]],
   ['E','Equilibrium',['The forces must add to zero:',`$$\\mathbf{F}_3 = -\\mathbf{R} = (${ij(-X,-Y)})\\text{ N}$$`]]]};
}}
