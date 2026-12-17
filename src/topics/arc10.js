{id:'arc10',name:'Arcs and Sectors 10',sub:'Overlap of two equal circles',gen(){
  const r=RI(4,10),d=RI(Math.ceil(r*0.6),2*r-2),hc=d/(2*r),h=Math.acos(hc),th=2*h,thd=rd(th,4),seg=r*r*(thd-Math.sin(thd))/2,area=2*seg,per=2*r*thd;
  const y=r*Math.sin(h),x=d/2,m=r*0.15;
  const fig=geo({axes:false,x:[-r-m,d+r+m],y:[-r-m,r+m],circles:[[0,0,r],[d,0,r]],segs:[[0,0,d,0,1],[0,0,x,y],[0,0,x,-y]],
    pts:[[0,0,'P',-6,16,'end'],[d,0,'Q',6,16],[x,y,'A',0,-10,'middle'],[x,-y,'B',0,22,'middle']],txt:[[d/2,-m*1.2,`${d} cm`]]});
  return{q:[`Two circles, each of radius ${r} cm, have centres P and Q, where PQ = ${d} cm. The circles meet at the points A and B.`,{html:fig},
    {t:`a) Show that the angle APB is ${fmtD(th,3)} radians, correct to 3 decimal places.`,m:3},{t:'b) Find the area of the region that lies inside both circles.',m:4},
    {t:'c) Find the perimeter of the region that lies inside both circles.',m:2},'Give answers to b) and c) correct to 2 decimal places.'],
  p:[['A','Angle APB',['By symmetry, A lies above the midpoint of PQ, so in the right-angled triangle:',`$$\\cos(\\angle APQ) = \\frac{${d/2}}{${r}}$$`,`$$\\angle APQ = ${fmtD(h,4)}$$`,
    `$$\\angle APB = 2 \\times ${fmtD(h,4)} = ${thd} = ${fmtD(th,3)}\\text{ radians}$$`]],
   ['B','Shared area',['The shared region is two equal segments, each cut off by the chord AB.','$$\\text{One segment} = \\tfrac{1}{2}r^2(\\theta - \\sin\\theta)$$',`$$= \\tfrac{1}{2} \\times ${r}^2 \\times (${thd} - \\sin ${thd}) = ${fmtD(seg,4)}$$`,
    `$$\\text{Area} = 2 \\times ${fmtD(seg,4)} = ${fmtD(area)}\\text{ cm}^2$$`]],
   ['C','Perimeter',['The perimeter is two equal arcs AB:',`$$2 \\times r\\theta = 2 \\times ${r} \\times ${thd} = ${fmtD(per)}\\text{ cm}$$`]]]};
}}
