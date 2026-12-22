{id:'p_connected1',subj:'phys',name:'Connected 1',sub:'Two particles pulled along a rough plane',gen(){
  let a1,a2,a3,a4,a5;do{a1=R(30)+50;a2=R(40)+20;a3=R(25)+30;a4=R(3)+5;a5=R(4)+2}while(!(a1>a2&&a4>a5));a1/=10;a2/=10;
  const b1=a3-(a4+a5),b2=rd(a1+a2,1),b4=rd(b1/b2,2),b5=rd(a2*b1/b2,3),b7=rd(a2*b1/b2+a5,2);
  const ar=(x1,x2,y)=>{const d=x2>x1?1:-1;return`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/><path d="M${x2-8*d} ${y-5} L${x2} ${y} L${x2-8*d} ${y+5} Z"/>`};
  const pic=svgWrap([0,0,320,130],`<line x1="10" y1="80" x2="310" y2="80" stroke="currentColor" stroke-width="2"/><rect x="40" y="50" width="60" height="30" fill="none" stroke="currentColor" stroke-width="2"/><rect x="170" y="50" width="60" height="30" fill="none" stroke="currentColor" stroke-width="2"/><line x1="100" y1="65" x2="170" y2="65" stroke="currentColor" stroke-width="1.6"/>
  <text x="70" y="70" text-anchor="middle" font-size="12">Q ${a2} kg</text><text x="200" y="70" text-anchor="middle" font-size="12">P ${a1} kg</text>
  <g stroke="currentColor" stroke-width="2" fill="currentColor">${ar(230,290,65)}${ar(60,25,92)}${ar(190,155,92)}</g>
  <text x="292" y="60" font-size="12">${a3} N</text><text x="20" y="108" font-size="12">${a5} N</text><text x="150" y="108" font-size="12">${a4} N</text><text x="135" y="60" text-anchor="middle" font-size="12">T</text>`);
  return{q:[{html:pic},`Two particles P and Q, of masses ${a1} kg and ${a2} kg respectively, are connected by a light inextensible string.`,`P is pulled by a horizontal force of ${a3} N along a rough horizontal plane. P experiences a frictional force of ${a4} N and Q experiences a frictional force of ${a5} N.`,'a) Find the acceleration of the particles.','b) Find the tension in the string.','c) Explain how the modelling assumptions that the string is light and inextensible have been used.'],
  p:[['A','Acceleration',['Whole system, F = ma:',`$$${a3} - ${a4} - T + T - ${a5} = (${a1} + ${a2})a$$`,`$$${b2}a = ${b1}$$`,`$$a = ${b4}\\text{ m s}^{-2}$$`]],
     ['B','Tension',['Particle Q, F = ma:',`$$T - ${a5} = ${a2}\\times${b4}$$`,`$$T = ${b5} + ${a5} = ${b7}\\text{ N}$$`]],
     ['C','Modelling assumptions',['Inextensible: the particles have the same acceleration.','Light: the tension is the same throughout the string (the mass of the string is negligible).']]]};
}}
