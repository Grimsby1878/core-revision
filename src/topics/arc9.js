{id:'arc9',name:'Arcs and Sectors 9',sub:'Arc length and area given: find radius and angle',gen(){
  const r=RI(3,14),th=RI(4,27)/10,L=+(r*th).toFixed(3),A=+(r*r*th/2).toFixed(3),T=r*r*Math.sin(th)/2,S=A-T,u=['cm','m'][R(2)];
  const fig=secFig(r,th,{chord:true,rTxt:'r',tTxt:'θ'});
  return{q:['The sector OAB has centre O, radius $r$ and angle AOB $= \\theta$ radians.',{html:fig},`The arc AB has length ${L} ${u} and the area of the sector is ${A} ${u}$^2$.`,
    {t:'a) Find the values of $r$ and $\\theta$.',m:4},{t:'b) Find the length of the chord AB.',m:2},{t:'c) Find the area of the segment between the chord AB and the arc AB.',m:2},'Give answers to b) and c) correct to 2 decimal places.'],
  p:[['A','Radius and angle',[`$$r\\theta = ${L}\\quad\\text{and}\\quad \\tfrac{1}{2}r^2\\theta = ${A}$$`,'Write the area as $\\tfrac{1}{2}r(r\\theta)$:',`$$\\tfrac{1}{2}r \\times ${L} = ${A}$$`,`$$r = \\frac{2 \\times ${A}}{${L}} = ${r}\\text{ ${u}}$$`,
    `$$\\theta = \\frac{${L}}{${r}} = ${th}\\text{ radians}$$`]],
   ['B','Chord',['Cosine rule (or split into two right-angled triangles):',`$$AB = 2r\\sin\\tfrac{\\theta}{2} = 2 \\times ${r} \\times \\sin ${th/2} = ${fmtD(2*r*Math.sin(th/2))}\\text{ ${u}}$$`]],
   ['C','Segment',['Segment = sector − triangle',`$$\\text{Triangle} = \\tfrac{1}{2} \\times ${r}^2 \\times \\sin ${th} = ${fmtD(T,3)}$$`,`$$\\text{Segment} = ${A} - ${fmtD(T,3)} = ${fmtD(S)}\\text{ ${u}}^2$$`]]]};
}}
