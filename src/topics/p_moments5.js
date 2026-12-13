{id:'p_moments5',subj:'phys',name:'Moments 5',sub:'Lighting bar hanging from two supports',gen(){
  const a1=R(6)+12,a2=(R(40)+40)/10,a3=(R(10)+12)/10,a4=(R(30)+65)/100,a5=(R(20)+30)/10;
  const b1=+nf(a1+2*a2),c1=rd(a5/2,2),c2=+nf(a5+a3-a4),d4=rd(c1*a1*9.8+c2*a2*9.8,3),d6=rd(d4/a5,2),d7=Math.floor(d6+0.5),d9=Math.floor(b1*9.8-d7+0.5);
  const L=a5+2*a3,S=290/L,x0=15,X=d=>x0+d*S,A=X(a3),B=X(a3+a5),P2=X(L-a4),by=60;
  const hang=(x,m)=>`<line x1="${x}" y1="${by+14}" x2="${x}" y2="${by+40}" stroke="currentColor" stroke-width="1.6"/><rect x="${x-20}" y="${by+40}" width="40" height="22" fill="none" stroke="currentColor" stroke-width="1.6"/><text x="${x}" y="${by+56}" text-anchor="middle" font-size="12">${m} kg</text>`;
  const pic=svgWrap([0,0,320,150],`<line x1="5" y1="10" x2="315" y2="10" stroke="currentColor" stroke-width="2"/><g stroke="currentColor" stroke-width="1.6"><line x1="${A}" y1="10" x2="${A}" y2="${by}"/><line x1="${B}" y1="10" x2="${B}" y2="${by}"/></g>
  <rect x="${x0}" y="${by}" width="${L*S}" height="14" fill="none" stroke="currentColor" stroke-width="2"/><text x="${A+5}" y="26">A</text><text x="${B+5}" y="26">B</text>${hang(A,a2)}${hang(P2,a2)}
  <g stroke="currentColor"><line x1="${x0}" y1="40" x2="${A}" y2="40"/><line x1="${A}" y1="46" x2="${B}" y2="46"/><line x1="${P2}" y1="${by+110-30}" x2="${X(L)}" y2="${by+110-30}"/></g>
  <text x="${(x0+A)/2}" y="36" text-anchor="middle">${a3} m</text><text x="${(A+B)/2}" y="42" text-anchor="middle">${a5} m</text><text x="${(P2+X(L))/2}" y="${by+96}" text-anchor="middle">${a4} m</text><text x="${(A+B)/2}" y="${by+11}" text-anchor="middle" font-size="12">${a1} kg</text>`);
  return{q:[{html:pic},`The figure shows a uniform theatre lighting bar of mass ${a1} kg, suspended from the ceiling by two metal supports A and B.`,`Two lamps, each of mass ${a2} kg, hang from the bar: one ${a3} m from one end (directly below A) and the other ${a4} m from the other end.`,`The distance between the supports A and B is ${a5} m. Take g = 9.8 m s⁻².`,'Calculate the tension in each of the supports A and B.'],
  p:[['A','Resolve vertically',[`$$T_1 + T_2 = ${a1}g + ${a2}g + ${a2}g = ${b1}g$$`]],
     ['B','Tension at B',['Take moments about A (T₁ and the lamp below A have no moment about A):',`$$\\text{Clockwise: } ${c1}\\times${a1}g + ${c2}\\times${a2}g$$`,`$$\\text{Anticlockwise: } ${a5}\\,T_2$$`,`$$${a5}\\,T_2 = ${d4}$$`,`$$T_2 = ${d6}\\text{ N} \\approx ${d7}\\text{ N}$$`]],
     ['C','Tension at A',[`$$T_1 = ${b1}g - ${d7} = ${d9}\\text{ N}$$`]]]};
}}
