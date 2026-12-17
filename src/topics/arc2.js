{id:'arc2',name:'Arcs and Sectors 2',sub:'Arc length, perimeter and area of a sector',gen(){
  const r=RI(3,15),deg=R(2)===0;let th,thS,thQ,lines=[];
  if(deg){const D=[30,40,45,60,72,80,100,108,120,135,150,160][R(12)];th=D*Math.PI/180;thS=piFr(D,180);thQ=`${D}^\\circ`;
    lines=['Convert to radians: multiply by $\\frac{\\pi}{180}$',`$$\\theta = ${D} \\times \\frac{\\pi}{180} = ${thS}$$`]}
  else{th=RI(5,28)/10;thS=`${th}`;thQ=`${th}\\text{ radians}`}
  const L=r*th,P=2*r+L,A=r*r*th/2,M=Math.PI*r*r-A;
  const ex=(n,d)=>deg?` = ${piFr(n*Math.round(th*180/Math.PI),d*180)}`:'';
  const fig=secFig(r,th,{rTxt:`${r} cm`,tTxt:deg?`${Math.round(th*180/Math.PI)}°`:`${th} rad`});
  return{q:[`The diagram shows a sector OAB of a circle with centre O and radius ${r} cm.`,`The angle AOB is $${thQ}$.`,{html:fig},
    {t:'a) Find the length of the arc AB.',m:deg?2:1},{t:'b) Find the perimeter of the sector.',m:1},{t:'c) Find the area of the sector.',m:2},
    {t:'d) The sector is cut from a circular card of radius '+r+' cm. Find the area of card left over.',m:2},'Give answers correct to 2 decimal places.'],
  p:[['A','Arc length',[...lines,'$$\\text{Arc length} = r\\theta$$',`$$= ${r} \\times ${thS}${ex(r,1)} = ${fmtD(L)}\\text{ cm}$$`]],
   ['B','Perimeter',['Perimeter = two radii + arc',`$$= 2 \\times ${r} + ${fmtD(L)} = ${fmtD(P)}\\text{ cm}$$`]],
   ['C','Area',['$$\\text{Area} = \\tfrac{1}{2}r^2\\theta$$',`$$= \\tfrac{1}{2} \\times ${r}^2 \\times ${thS}${ex(r*r,2)} = ${fmtD(A)}\\text{ cm}^2$$`]],
   ['D','Card left over',['Area of the whole circle minus the sector:',`$$\\pi \\times ${r}^2 - ${fmtD(A)} = ${fmtD(Math.PI*r*r)} - ${fmtD(A)} = ${fmtD(M)}\\text{ cm}^2$$`]]]};
}}
