{id:'arc8',name:'Arcs and Sectors 8',sub:'Region between a tangent and an arc',gen(){
  const r=RI(4,12),th=RI(5,12)/10,AT=r*Math.tan(th),OT=r/Math.cos(th),BT=OT-r,sec=r*r*th/2,tri=r*AT/2,area=tri-sec,per=AT+BT+r*th;
  const T=[r,AT],B=[r*Math.cos(th),r*Math.sin(th)],m=r*0.2;
  const fig=geo({axes:false,x:[-m*2,r+m*3],y:[-m*1.5,AT+m*1.2],segs:[[0,0,r,0],[r,0,...T],[0,0,...T],...arcSeg(r,0,th)],
    pts:[[0,0,'O',-8,6,'end'],[r,0,'A',8,14],[...T,'T',8,4],[...B,'B',-6,-8,'end']],txt:[[r/2,-m*0.9,`${r} cm`],[r*0.22,r*0.07,'θ','start'],[r*0.9,AT*0.35,'R','end']]});
  return{q:[`The points A and B lie on a circle with centre O and radius ${r} cm. The line AT is a tangent to the circle at A, and OBT is a straight line.`,{html:fig},
    `The angle AOB is ${th} radian${th===1?"":"s"}.`,{t:'a) Find the length of AT.',m:2},{t:'b) Find the area of the region R, bounded by AT, TB and the arc AB.',m:3},{t:'c) Find the perimeter of R.',m:3},'Give answers correct to 2 decimal places.'],
  p:[['A','Length AT',['A tangent meets the radius at a right angle, so angle OAT $= \\frac{\\pi}{2}$',`$$\\tan ${th} = \\frac{AT}{${r}}$$`,`$$AT = ${r}\\tan ${th} = ${fmtD(AT,4)} = ${fmtD(AT)}\\text{ cm}$$`]],
   ['B','Area of R',['R = triangle OAT − sector OAB',`$$\\text{Triangle} = \\tfrac{1}{2} \\times ${r} \\times ${fmtD(AT,4)} = ${fmtD(tri,4)}$$`,`$$\\text{Sector} = \\tfrac{1}{2} \\times ${r}^2 \\times ${th} = ${fmtD(sec,3).replace(/\.?0+$/,'')}$$`,
    `$$\\text{Area of R} = ${fmtD(tri,4)} - ${fmtD(sec,3).replace(/\.?0+$/,'')} = ${fmtD(area)}\\text{ cm}^2$$`]],
   ['C','Perimeter of R',['Perimeter = AT + TB + arc AB',`$$OT = \\frac{${r}}{\\cos ${th}} = ${fmtD(OT,4)} \\;\\Rightarrow\\; TB = ${fmtD(OT,4)} - ${r} = ${fmtD(BT,4)}$$`,`$$\\text{Arc AB} = ${r} \\times ${th} = ${fmtD(r*th,2).replace(/\.?0+$/,'')}$$`,
    `$$\\text{Perimeter} = ${fmtD(AT,4)} + ${fmtD(BT,4)} + ${fmtD(r*th,2).replace(/\.?0+$/,'')} = ${fmtD(per)}\\text{ cm}$$`]]]};
}}
