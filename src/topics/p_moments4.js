{id:'p_moments4',subj:'phys',name:'Moments 4',sub:'Beam on two supports with a man standing on it',gen(){
  let aa1,aa2,aa3,aa4,b1,b3,b5,c1,c2,c3,c4,c5,c7,c9;
  do{aa1=R(20)+30;aa2=(R(20)+40)/10;aa3=(R(40)+80)/100;aa4=R(30)+70;
    b1=aa1+aa4;b3=rd(b1/3,1);b5=rd(b3*2,1);c1=+nf(aa2/2-aa3);c2=+nf(aa2-aa3*2);c3=rd(c2*b5,2);c4=+nf(c1*aa1);c5=rd(c3-c4,2);c7=rd(c5/aa4,2);c9=rd(c7+aa3,2);
  }while(c7<=0||c7>=c2); // man stands between the supports
  const S=260/aa2,x0=30,y=60,X=d=>x0+d*S,C=X(aa3),D=X(aa2-aa3),E=X(c9);
  const tri=x=>`<path d="M${x} ${y+3} L${x-12} ${y+25} L${x+12} ${y+25} Z" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
  const pic=svgWrap([0,0,320,110],`<line x1="${x0}" y1="${y}" x2="${X(aa2)}" y2="${y}" stroke="currentColor" stroke-width="3"/>${tri(C)}${tri(D)}
  <circle cx="${E}" cy="${y-40}" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M${E} ${y-34} L${E} ${y-16} M${E-8} ${y-28} L${E+8} ${y-28} M${E} ${y-16} L${E-7} ${y-3} M${E} ${y-16} L${E+7} ${y-3}" stroke="currentColor" stroke-width="1.6" fill="none"/>
  <text x="${x0-6}" y="${y+5}" text-anchor="end" font-style="italic">A</text><text x="${X(aa2)+6}" y="${y+5}" font-style="italic">B</text><text x="${C}" y="${y-8}" text-anchor="middle" font-style="italic">C</text><text x="${D}" y="${y-8}" text-anchor="middle" font-style="italic">D</text><text x="${E}" y="${y+18}" text-anchor="middle" font-style="italic">E</text>
  <text x="${(x0+C)/2}" y="${y+42}" text-anchor="middle">${aa3} m</text><text x="${(D+X(aa2))/2}" y="${y+42}" text-anchor="middle">${aa3} m</text>`);
  return{q:[{html:pic},`A uniform beam AB of mass ${aa1} kg and length ${aa2} m rests horizontally on supports C and D, where AC = DB = ${aa3} m.`,`When a man of mass ${aa4} kg stands on the beam at E, the magnitude of the reaction at D is twice the magnitude of the reaction at C.`,'By modelling the beam as a rod and the man as a particle, find the distance AE.'],
  p:[['A','Find AE',['Resolving vertically:',`$$R + 2R = ${aa1}g + ${aa4}g$$`,`$$3R = ${b1}g \\quad\\Rightarrow\\quad R = ${b3}g,\\; 2R = ${b5}g$$`,'Taking moments about C (the reaction at C has no moment about C):',`$$\\text{Clockwise: } ${c1}\\times${aa1}g + CE\\times${aa4}g$$`,`$$\\text{Anticlockwise: } ${c2}\\times 2R = ${c2}\\times${b5}g$$`,`$$${c1}\\times${aa1} + ${aa4}\\,CE = ${c2}\\times${b5} \\quad(\\div g)$$`,`$$${aa4}\\,CE = ${c3} - ${c4} = ${c5}$$`,`$$CE = ${c5}\\div${aa4} = ${c7}\\text{ m}$$`,`$$AE = CE + ${aa3} = ${c9}\\text{ m}$$`]]]};
}}
