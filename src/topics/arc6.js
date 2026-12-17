{id:'arc6',name:'Arcs and Sectors 6',sub:'Region between two arcs (flower bed)',gen(){
  const r=RI(2,8),w=RI(2,6),Rr=r+w,th=RI(4,25)/10,A=(Rr*Rr-r*r)*th/2,P=Rr*th+r*th+2*w,cost=RI(4,15);
  const t0=Math.PI/2-th/2,t1=Math.PI/2+th/2,C=Math.cos,S=Math.sin;
  const fig=secFig(Rr,th,{segs:arcSeg(r,t0,t1),pts:[[r*C(t0),r*S(t0),'D',8,4],[r*C(t1),r*S(t1),'C',-8,4,'end']],tTxt:'θ'});
  const As=fmtD(A,3).replace(/\.?0+$/,'');
  return{q:['A flower bed ABCD is the region between two arcs. Arcs AB and DC are arcs of circles with the same centre O.',{html:fig},
    `OD = OC = ${r} m, OA = OB = ${Rr} m and the angle AOB is $\\theta$ radians.`,`The area of the flower bed is ${As} m$^2$.`,{t:'a) Find the value of $\\theta$.',m:3},
    {t:'b) Find the perimeter of the flower bed.',m:2},{t:`c) Edging costs £${cost} per metre. Find the cost of edging the whole perimeter.`,m:1}],
  p:[['A','Angle',['Area = large sector − small sector',`$$\\tfrac{1}{2} \\times ${Rr}^2\\theta - \\tfrac{1}{2} \\times ${r}^2\\theta = ${As}$$`,`$$\\tfrac{1}{2}(${Rr*Rr} - ${r*r})\\theta = ${As}$$`,
    `$$${(Rr*Rr-r*r)/2}\\theta = ${As}$$`,`$$\\theta = ${th}$$`]],
   ['B','Perimeter',['Two arcs and two straight edges AD and BC:',`$$\\text{Arc AB} = ${Rr} \\times ${th} = ${fmtD(Rr*th,2).replace(/\.?0+$/,'')}$$`,`$$\\text{Arc DC} = ${r} \\times ${th} = ${fmtD(r*th,2).replace(/\.?0+$/,'')}$$`,
    `$$\\text{AD} = \\text{BC} = ${Rr} - ${r} = ${w}$$`,`$$\\text{Perimeter} = ${fmtD(Rr*th,2).replace(/\.?0+$/,'')} + ${fmtD(r*th,2).replace(/\.?0+$/,'')} + 2 \\times ${w} = ${fmtD(P,2).replace(/\.?0+$/,'')}\\text{ m}$$`]],
   ['C','Cost',[`$$${fmtD(P,2).replace(/\.?0+$/,'')} \\times ${cost} = £${fmtD(P*cost)}$$`]]]};
}}
