{id:'p_moments6',subj:'phys',name:'Moments 6',sub:'Torque on a spanner',gen(){
  const a1=(R(10)+4)*10,a2=(R(10)+5)*5,b1=a2/100,b3=rd(a1/b1,2);
  const pic=svgWrap([0,0,320,130],`<path d="M40 60 L280 52 Q300 60 280 70 L40 78 Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="42" cy="69" r="26" fill="var(--bg,#fff)" stroke="currentColor" stroke-width="2"/><path d="M30 69 L36 58 L48 58 L54 69 L48 80 L36 80 Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="42" cy="69" r="3" fill="currentColor"/><text x="20" y="115">O</text>
  <g stroke="currentColor" stroke-width="2" fill="currentColor"><line x1="280" y1="61" x2="280" y2="12"/><path d="M275 18 L280 6 L285 18 Z"/></g><text x="290" y="20" font-style="italic" font-weight="bold">F</text>
  <line x1="42" y1="28" x2="280" y2="28" stroke="currentColor"/><text x="160" y="23" text-anchor="middle">${a2} cm</text>`);
  return{q:[{html:pic},'The figure shows a nut on a vertical bolt being tightened by a spanner.',`The distance between the centre of the nut and the point where the force F is applied to the spanner is ${a2} cm. The torque applied to the spanner is ${a1} N m.`,'Calculate the magnitude of F.'],
  p:[['A','Find F',['Torque is a measure of the turning effect of a force about an axis.',`$$${a2}\\text{ cm} = ${b1}\\text{ m}$$`,'Taking moments about O:',`$$${b1}\\times F = ${a1}$$`,`$$F = ${a1}\\div${b1} = ${b3}\\text{ N}$$`]]]};
}}
