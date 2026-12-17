{id:'arc3',name:'Arcs and Sectors 3',sub:'Find the angle from the area, then perimeter and segment',gen(){
  const r=RI(4,14),th=RI(6,26)/10,A=r*r*th/2,P=2*r+r*th,T=r*r*Math.sin(th)/2,S=A-T,u=['cm','m'][R(2)];
  const fig=secFig(r,th,{chord:true,rTxt:`${r} ${u}`,tTxt:'θ'});
  return{q:[`The sector OAB of a circle has centre O, radius ${r} ${u} and angle AOB $= \\theta$ radians.`,{html:fig},`The area of the sector is ${fmtD(A,3).replace(/\.?0+$/,'')} ${u}$^2$.`,
    {t:'a) Find the value of $\\theta$.',m:2},{t:'b) Find the perimeter of the sector.',m:2},{t:'c) The segment is the region between the chord AB and the arc AB. Find the area of the segment, to 2 decimal places.',m:3}],
  p:[['A','Angle',['$$\\text{Area} = \\tfrac{1}{2}r^2\\theta$$',`$$${fmtD(A,3).replace(/\.?0+$/,'')} = \\tfrac{1}{2} \\times ${r}^2 \\times \\theta = ${r*r/2}\\theta$$`,`$$\\theta = \\frac{${fmtD(A,3).replace(/\.?0+$/,'')}}{${r*r/2}} = ${th}$$`]],
   ['B','Perimeter',['Perimeter = two radii + arc',`$$= 2 \\times ${r} + ${r} \\times ${th} = ${fmtD(P,2).replace(/\.?0+$/,'')}\\text{ ${u}}$$`]],
   ['C','Segment',['Segment = sector − triangle OAB',`$$\\text{Triangle} = \\tfrac{1}{2}r^2\\sin\\theta = \\tfrac{1}{2} \\times ${r}^2 \\times \\sin ${th} = ${fmtD(T,3)}$$`,'(calculator in radians)',
    `$$\\text{Segment} = ${fmtD(A,3).replace(/\.?0+$/,'')} - ${fmtD(T,3)} = ${fmtD(S)}\\text{ ${u}}^2$$`]]]};
}}
