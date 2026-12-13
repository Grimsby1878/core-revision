{id:'p_moments1',subj:'phys',name:'Moments 1',sub:'Resultant moment of two forces about a point',gen(){
  let a1,a2;do{a1=R(50)+40;a2=R(30)+20}while(a1===a2);a1/=10;a2/=10;
  const a3=(R(60)+60)/10,a4=R(10)+20;let a5=R(10)+30;if(a5===a4)a5=45;
  const s=d=>Math.sin(d*Math.PI/180),b4=rd(a3*s(a4)*a1,2),b8=rd(a3*s(a5)*a2,2),b9=rd(b4-b8,2),w1=b9>0?'clockwise':'anticlockwise';
  const ox=30,oy=110,L1=150,L2=120,r=d=>d*Math.PI/180;
  const e1x=ox+L1*Math.cos(r(a4)),e1y=oy-L1*Math.sin(r(a4)),e2x=ox+L2*Math.cos(r(a5)),e2y=oy+L2*Math.sin(r(a5));
  const head=(x,y,d)=>{const t=r(d),c=Math.cos(t),s2=Math.sin(t);return`<path d="M${x} ${y} L${x-12*c-5*s2} ${y+12*s2-5*c} L${x-12*c+5*s2} ${y+12*s2+5*c} Z"/>`};
  const pic=svgWrap([0,0,340,200],`<line x1="${ox}" y1="${oy}" x2="300" y2="${oy}" stroke="currentColor" stroke-dasharray="6 5"/><circle cx="300" cy="${oy}" r="4" fill="currentColor"/><text x="300" y="${oy+20}" text-anchor="middle" font-style="italic">P</text><text x="230" y="${oy-8}" text-anchor="middle">${a3} m</text>
  <g stroke="currentColor" stroke-width="2" fill="currentColor"><line x1="${ox}" y1="${oy}" x2="${e1x}" y2="${e1y}"/><line x1="${ox}" y1="${oy}" x2="${e2x}" y2="${e2y}"/>${head(e1x,e1y,a4)}${head(e2x,e2y,-a5)}</g>
  <text x="${e1x+8}" y="${e1y+4}">${a1} N</text><text x="${e2x+8}" y="${e2y+5}">${a2} N</text>
  <text x="${ox+70}" y="${oy-10}" fill="#c00">${a4}°</text><text x="${ox+62}" y="${oy+24}" fill="#c00">${a5}°</text>`);
  return{q:[{html:pic},'The diagram shows two forces acting on a lamina at the same point.',`Calculate the resultant moment about the point P, which is ${a3} m from the point where the forces act.`],
  p:[['A','Resultant moment',['Moments about P (clockwise positive):',`$$\\text{Clockwise: } ${a3}\\times${a1}\\sin ${a4}^\\circ = ${b4}\\text{ N m}$$`,`$$\\text{Anticlockwise: } ${a3}\\times${a2}\\sin ${a5}^\\circ = ${b8}\\text{ N m}$$`,`$$R = ${b4} - ${b8} = ${b9}\\text{ N m}$$`,`The resultant moment is ${Math.abs(b9)} N m ${w1}.`]]]};
}}
