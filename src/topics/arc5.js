{id:'arc5',name:'Arcs and Sectors 5',sub:'Segment from a chord: angle, area and perimeter',gen(){
  const r=RI(5,14),c=RI(Math.ceil(r*0.7),2*r-2),cs=(2*r*r-c*c)/(2*r*r),th=Math.acos(cs),thd=rd(th,4),maj=R(3)===0;
  const seg=r*r*(th-Math.sin(th))/2,area=maj?Math.PI*r*r-seg:seg,arcL=maj?r*(2*Math.PI-th):r*th,per=arcL+c;
  const fig=secFig(r,th,{chord:true,rTxt:`${r} cm`,txt:[[0,r*Math.cos(th/2)-r*0.16,`${c} cm`]]});
  const wd=maj?'major':'minor';
  return{q:[`A circle has centre O and radius ${r} cm. The chord AB has length ${c} cm.`,{html:fig},{t:'a) Show that the angle AOB is '+fmtD(th,3)+' radians, correct to 3 decimal places.',m:2},
    {t:`b) Find the area of the ${wd} segment cut off by the chord AB.`,m:3},{t:`c) Find the perimeter of the ${wd} segment.`,m:2},'Give answers correct to 2 decimal places.'],
  p:[['A','Angle AOB',['Cosine rule in triangle OAB:',`$$\\cos\\theta = \\frac{${r}^2 + ${r}^2 - ${c}^2}{2 \\times ${r} \\times ${r}} = ${fmtD(cs,5)}$$`,`$$\\theta = ${thd} = ${fmtD(th,3)}\\text{ radians (3 d.p.)}$$`]],
   ['B','Segment area',['Minor segment = sector − triangle:',`$$\\tfrac{1}{2}r^2(\\theta - \\sin\\theta) = \\tfrac{1}{2} \\times ${r}^2 \\times (${thd} - \\sin ${thd}) = ${fmtD(seg)}\\text{ cm}^2$$`,
    ...(maj?['Major segment = circle − minor segment:',`$$\\pi \\times ${r}^2 - ${fmtD(seg)} = ${fmtD(area)}\\text{ cm}^2$$`]:[])]],
   ['C','Perimeter',[maj?'Major arc uses the reflex angle $2\\pi - \\theta$:':'Arc length:',maj?`$$${r} \\times (2\\pi - ${thd}) = ${fmtD(arcL)}\\text{ cm}$$`:`$$r\\theta = ${r} \\times ${thd} = ${fmtD(arcL)}\\text{ cm}$$`,
    'Add the chord:',`$$\\text{Perimeter} = ${fmtD(arcL)} + ${c} = ${fmtD(per)}\\text{ cm}$$`]]]};
}}
