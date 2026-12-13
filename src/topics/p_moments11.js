{id:'p_moments11',subj:'phys',name:'Moments 11',sub:'Will the paving slab step tip?',gen(){
  const a1=(R(10)+27)*10,a2=R(10)+85,a3=R(10)+70,a4=R(15)+65,a5=a2/100,a6=a3/100,a7=+nf(a5-a6),a8=+nf(a5/2-a7);
  const b1=rd(a7*a4*9.81,2),b2=rd(a8*a1,2),tip=b1>b2;
  const S=270/a2,x0=25,y=60,P=x0+(a2-a3)*S,Q=x0+a2*S;
  const tri=x=>`<path d="M${x} ${y+12} L${x-11} ${y+32} L${x+11} ${y+32} Z" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
  const pic=svgWrap([0,0,320,130],`<rect x="${x0}" y="${y}" width="${a2*S}" height="12" fill="none" stroke="currentColor" stroke-width="2"/>${tri(P)}${tri(Q)}<text x="${P}" y="${y+48}" text-anchor="middle">P</text><text x="${Q}" y="${y+48}" text-anchor="middle">Q</text>
  <g stroke="currentColor"><line x1="${x0}" y1="${y-16}" x2="${Q}" y2="${y-16}"/><line x1="${P}" y1="${y+56}" x2="${Q}" y2="${y+56}"/><line x1="${x0}" y1="${y-24}" x2="${x0}" y2="${y+12}" stroke-dasharray="3 3"/></g>
  <text x="${(x0+Q)/2}" y="${y-22}" text-anchor="middle">${a2} cm</text><text x="${(P+Q)/2}" y="${y+70}" text-anchor="middle">${a3} cm</text><text x="${x0}" y="${y-30}" font-size="12">end of slab</text>`);
  return{q:[{html:pic},'A uniform paving slab is to be used as a garden step.','a) State what is meant by the centre of gravity of an extended body. (1 mark)',`The slab has a weight of ${a1} N and a length of ${a2} cm. It is supported at two points P and Q, as shown. The distance between P and Q is ${a3} cm.`,`This might be unsafe, as a person who puts all their weight on the end of the slab might tip it. A person of mass ${a4} kg stands on the end of the slab.`,'b) Deduce whether the slab will tip. (4 marks)'],
  p:[['A','Centre of gravity',['The point at which the whole weight of the body can be taken to act.','(Or: the point about which the mass is evenly distributed; if supported at this point, the body would be in equilibrium.)']],
     ['B','Will it tip?',['Taking moments about P:',`$$\\text{Anticlockwise (person): } ${a7}\\times${a4}g = ${b1}\\text{ N m}$$`,`$$\\text{Clockwise (slab): } ${a8}\\times${a1} = ${b2}\\text{ N m}$$`,`The slab's weight acts at its centre, ${a8} m from P.`,tip?'Yes, the slab will tip, because the anticlockwise moment is greater than the clockwise moment.':'No, the slab will not tip, because the anticlockwise moment is less than the clockwise moment.']]]};
}}
