{id:'p_energy8',subj:'phys',name:'Energy 8',sub:'Fairground carriage: work against resistive forces',gen(){
  let a1,a2,a3,a4,a6,b1,b2;
  do{a1=(R(8)+10)*50;a2=(R(20)+85)/10;a3=R(10)+25;a4=(R(10)+35)/10;a6=Math.sin(a3*Math.PI/180);b1=Math.floor(0.5*a1*a2*a2+0.5);b2=Math.floor(a1*9.81*a4+0.5)}while(b1<=b2);
  const b3=b1-b2,b4=rd(a4/a6,3),b5=rd(b3/b4,1);
  const t=a3*Math.PI/180,L=170,ex=110+L*Math.cos(t),ey=150-L*Math.sin(t);
  const pic=svgWrap([0,0,320,170],`<path d="M10 150 L110 150 L${ex} ${ey}" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="110" y1="150" x2="310" y2="150" stroke="currentColor" stroke-dasharray="4 3"/><rect x="30" y="136" width="36" height="12" rx="4" fill="none" stroke="currentColor" stroke-width="2"/>
  <g stroke="currentColor" stroke-width="2" fill="currentColor"><line x1="72" y1="128" x2="100" y2="128"/><path d="M95 124 L105 128 L95 132 Z"/></g><text x="60" y="120" font-size="12">${a2} m s⁻¹</text><text x="150" y="144" font-size="12">${a3}°</text>
  <line x1="${ex-20}" y1="${ey+8}" x2="${ex-20}" y2="150" stroke="currentColor"/><text x="${ex-14}" y="${(ey+150)/2+12}" font-size="12">${a4} m</text>`);
  return{q:[{html:pic},'The figure shows part of a fairground ride with a carriage on rails.',`The carriage and passengers have a total mass of ${a1} kg. The carriage travels at ${a2} m s⁻¹ towards a slope inclined at ${a3}° to the horizontal. It comes to rest after travelling up the slope to a vertical height of ${a4} m.`,'a) Define what is meant by work done and power. (2 marks)','b) Calculate the kinetic energy of the carriage and passengers as they travel towards the slope. (3 marks)','c) Calculate the gain in potential energy of the carriage and passengers. (2 marks)','d) Calculate the work done against the resistive forces as the carriage moves up the slope. (1 mark)','e) Use your answer to part d to calculate the resistive force acting on the carriage as it moves up the slope. (2 marks)'],
  p:[['A','Definitions',['Work done = force × distance moved in the direction of the force.','Power is the rate of doing work, or the energy transferred per unit time.']],
     ['B','Kinetic energy',[`$$\\text{KE} = \\tfrac12\\times${a1}\\times${a2}^2 = ${b1}\\text{ J}$$`]],
     ['C','Gain in GPE',[`$$\\text{GPE} = mgh = ${a1}\\times 9.81\\times${a4} = ${b2}\\text{ J}$$`]],
     ['D','Work against resistance',[`$$W = ${b1} - ${b2} = ${b3}\\text{ J}$$`]],
     ['E','Resistive force',[`$$\\text{Distance along slope} = ${a4}\\div\\sin ${a3}^\\circ = ${b4}\\text{ m}$$`,`$$F = ${b3}\\div${b4} = ${b5}\\text{ N}$$`]]]};
}}
