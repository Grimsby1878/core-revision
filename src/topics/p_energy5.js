{id:'p_energy5',subj:'phys',name:'Energy 5',sub:'Roller coaster: energy transfers',gen(){
  const a1=R(10)+50,a2=(R(10)+80)*100,a3=R(8)+21,a4=R(20)+130,a5=R(6)+83,t=a3*Math.PI/180;
  const b1=Math.floor(a2*9.8*Math.sin(t)+0.5),b2=Math.floor(0.5*a2*a1*a1+0.5),b3=rd(b2/(a2*9.8),2),b4=rd(2*9.8*a4*a5/100,2),b5=rd(Math.sqrt(b4),2);
  const pic=svgWrap([0,0,320,200],`<path d="M10 180 L80 180 Q130 180 145 120 Q160 20 175 18 Q190 16 205 120 Q220 180 270 180 L310 180" fill="none" stroke="currentColor" stroke-width="3"/>
  <rect x="35" y="170" width="26" height="8" rx="3" fill="currentColor"/><text x="30" y="166">A</text><circle cx="104" cy="172" r="4" fill="currentColor"/><text x="92" y="162">B</text><line x1="104" y1="172" x2="160" y2="140" stroke="currentColor" stroke-dasharray="4 3"/><text x="120" y="176" font-size="12">${a3}°</text>
  <rect x="164" y="8" width="22" height="8" rx="3" fill="currentColor"/><text x="192" y="14">C</text><text x="290" y="172">D</text><line x1="10" y1="186" x2="310" y2="186" stroke="currentColor"/>`);
  return{q:[{html:pic},`A roller coaster car is accelerated from rest to a speed of ${a1} m s⁻¹ on a horizontal track at A, before climbing the steep part of the track. The car comes to rest at C, the highest point of the track.`,`The total mass of the car and passengers is ${a2} kg. The track at B is at ${a3}° to the horizontal.`,
    'a) Calculate the component of the weight of the car and passengers acting along the slope at B. (2 marks)',`b) Calculate the kinetic energy of the car and passengers when travelling at ${a1} m s⁻¹.`,'c) Calculate the maximum height above A that the car could reach if all its kinetic energy were transferred to gravitational potential energy. (2 marks)','d) The car does not reach the height found in part c. Explain the main reason why. (2 marks)',`The car reaches C, which is ${a4} m above A.`,`e) Calculate the speed the car reaches when it descends from rest at C to its original height at D, if ${a5}% of its energy at C is converted to kinetic energy. (2 marks)`],
  p:[['A','Component of weight',['Resolving the weight along the slope (it acts down the slope):',`$$F = ${a2}g\\sin ${a3}^\\circ = ${b1}\\text{ N}$$`]],
     ['B','Kinetic energy',[`$$\\text{KE} = \\tfrac12mv^2 = \\tfrac12\\times${a2}\\times${a1}^2 = ${b2}\\text{ J}$$`]],
     ['C','Maximum height',[`$$mgh = ${b2}$$`,`$$h = ${b2}\\div(${a2}\\times 9.8) = ${b3}\\text{ m}$$`]],
     ['D','Why lower?',['Resistive forces such as friction and air resistance act on the car.','Some of the energy is transferred to thermal energy (heat) in the surroundings, so less is available as GPE.']],
     ['E','Speed at D',[`$$\\tfrac12mv^2 = ${a5}\\%\\times mgh$$`,`$$v^2 = 2g\\times${a4}\\times${a5/100} = ${b4}$$`,`$$v = ${b5}\\text{ m s}^{-1}$$`]]]};
}}
