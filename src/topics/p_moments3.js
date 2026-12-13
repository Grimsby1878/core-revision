{id:'p_moments3',subj:'phys',name:'Moments 3',sub:'Motorcycle and rider: reactions at the tyres',gen(){
  const a1=(R(6)+8)*100,a2=(R(60)+50)*10,a3=(R(20)+120)/100,a4=(R(10)+30)/100,a5=(R(20)+50)/100,a6=a1+a2;
  const b1=nf(a2*a4),b2=nf(a1*a5),b3=nf(b1*1+b2*1),b5=rd(b3/a3,2),b6=Math.round(b3/a3),b7=a6-b6;
  const S=200/a3,Ax=55,Bx=55+a3*S,gy=175,rx=Bx-a4*S,mx=Bx-a5*S;
  const pic=svgWrap([0,0,320,230],`<line x1="15" y1="${gy}" x2="305" y2="${gy}" stroke="currentColor" stroke-width="1.5"/>
  <g stroke="currentColor" stroke-width="2" fill="none"><circle cx="${Ax}" cy="${gy-28}" r="28"/><circle cx="${Bx}" cy="${gy-28}" r="28"/><path d="M${Ax} ${gy-28} L${Ax+40} ${gy-70} L${Bx-30} ${gy-70} L${Bx} ${gy-28}"/><path d="M${Ax+40} ${gy-70} L${Ax+30} ${gy-95}"/></g>
  <g stroke="currentColor" stroke-width="2" fill="currentColor"><line x1="${rx}" y1="${gy-115}" x2="${rx}" y2="${gy-78}"/><path d="M${rx-5} ${gy-84} L${rx} ${gy-72} L${rx+5} ${gy-84} Z"/><line x1="${mx}" y1="${gy-60}" x2="${mx}" y2="${gy-12}"/><path d="M${mx-5} ${gy-18} L${mx} ${gy-6} L${mx+5} ${gy-18} Z"/></g>
  <circle cx="${Ax}" cy="${gy}" r="4" fill="currentColor"/><circle cx="${Bx}" cy="${gy}" r="4" fill="currentColor"/><text x="${Ax}" y="${gy+18}" text-anchor="middle">A</text><text x="${Bx+10}" y="${gy+18}">B</text>
  <text x="${rx-6}" y="${gy-100}" text-anchor="end">${a2} N</text><text x="${mx-6}" y="${gy-40}" text-anchor="end">${a1} N</text>
  <g stroke="currentColor" stroke-dasharray="4 4"><line x1="${Ax}" y1="20" x2="${Ax}" y2="${gy}"/><line x1="${Bx}" y1="20" x2="${Bx}" y2="${gy}"/><line x1="${rx}" y1="45" x2="${rx}" y2="${gy-115}"/><line x1="${mx}" y1="${gy+5}" x2="${mx}" y2="${gy+30}"/></g>
  <g stroke="currentColor"><line x1="${Ax}" y1="25" x2="${Bx}" y2="25"/><line x1="${rx}" y1="50" x2="${Bx}" y2="50"/><line x1="${mx}" y1="${gy+26}" x2="${Bx}" y2="${gy+26}"/></g>
  <text x="${(Ax+Bx)/2}" y="19" text-anchor="middle">${a3} m</text><text x="${(rx+Bx)/2}" y="44" text-anchor="middle">${a4} m</text><text x="${(mx+Bx)/2}" y="${gy+42}" text-anchor="middle">${a5} m</text>`);
  return{q:[{html:pic},`The figure shows a motorcycle and rider. The motorcycle is in contact with the road at A and B. The motorcycle has a weight of ${a1} N and the rider's weight is ${a2} N.`,
    "a) Calculate the moment of the rider's weight about B, giving an appropriate unit.",'b) By taking moments about B, calculate the vertical force that the road exerts on the front tyre at A.','c) Calculate the vertical force that the road exerts on the rear tyre at B.'],
  p:[['A',"Moment of rider's weight",[`$$\\text{Moment} = F\\times d = ${a2}\\times${a4} = ${b1}\\text{ N m}$$`,'The unit is newton metres (N m).']],
     ['B','Force at A',['Moments about B:',`$$\\text{Anticlockwise: } ${a2}\\times${a4} + ${a1}\\times${a5} = ${b1} + ${b2} = ${b3}$$`,`$$\\text{Clockwise: } ${a3}A$$`,`$$${a3}A = ${b3}$$`,`$$A = ${b5}\\text{ N}$$`,`The reaction at A is about ${b6} N.`]],
     ['C','Force at B',[`$$\\text{Downward forces} = ${a1} + ${a2} = ${a6}\\text{ N}$$`,`$$\\text{Upward forces} = ${b6} + B$$`,`$$B = ${a6} - ${b6} = ${b7}\\text{ N}$$`]]]};
}}
