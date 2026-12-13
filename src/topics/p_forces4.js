{id:'p_forces4',subj:'phys',name:'Forces 4',sub:'Two tugs pulling a ship: angle and resultant',gen(){
  let a1,a2,a3,b4=2;
  while(!(b4<1)){a1=R(15)+25;do{a2=R(10)+15;a3=R(10)+15}while(a2===a3);a2*=1000;a3*=1000;b4=a2*Math.sin(a1*Math.PI/180)/a3}
  const b5=rd(b4,3),b6=Math.asin(b4),b8=rd(b6*180/Math.PI,2),c5=rd(a2*Math.cos(a1*Math.PI/180),2),c6=rd(a3*Math.cos(b6),2),c8=rd(c5+c6,2),c10=Math.floor(Math.floor(c5+c6)/1000+0.5)*1000;
  const ra=a1*Math.PI/180;
  const pic=svgWrap([0,0,330,190],`<rect x="10" y="70" width="120" height="44" rx="8" fill="currentColor" opacity=".35"/><g stroke="currentColor" stroke-width="2" fill="none"><line x1="130" y1="92" x2="${130+130*Math.cos(ra)}" y2="${92-130*Math.sin(ra)}"/><line x1="130" y1="92" x2="${130+130*Math.cos(b6)}" y2="${92+130*Math.sin(b6)}"/><line x1="130" y1="92" x2="300" y2="92" stroke-dasharray="6 4"/><path d="M296 86 L308 92 L296 98 Z" fill="currentColor"/></g>
    <text x="${138+130*Math.cos(ra)}" y="${92-130*Math.sin(ra)}">A: ${a2} N</text><text x="${138+130*Math.cos(b6)}" y="${100+130*Math.sin(b6)}">B: ${a3} N</text><text x="312" y="97">R</text><text x="190" y="${92-14}">${a1}°</text><text x="190" y="${92+24}" font-style="italic">θ</text>`);
  return{q:[{html:pic},'Two tugs, A and B, pull a ship in the direction R, as shown in the diagram.',`Tug A exerts a force on the ship of ${a2} N at an angle of ${a1}° to R.`,`Tug B exerts a force on the ship of ${a3} N at an angle of $\\theta$ to R.`,'a) Find the angle $\\theta$ for the resultant force to be in the direction of R (horizontal).','b) Find the magnitude of this resultant force.'],
  p:[['A','Angle θ',['The forces at right angles to R must cancel:',`$$${a2}\\sin ${a1}^\\circ = ${a3}\\sin\\theta$$`,`$$\\sin\\theta = \\frac{${a2}\\sin ${a1}^\\circ}{${a3}} = ${b5}$$`,`$$\\theta = ${b8}^\\circ$$`]],
     ['B','Resultant',[`$$R = ${a2}\\cos ${a1}^\\circ + ${a3}\\cos ${b8}^\\circ$$`,`$$R = ${c5} + ${c6} = ${c8}\\text{ N}$$`,`$$R \\approx ${c10}\\text{ N (to the nearest 1000 N)}$$`]]]};
}}
