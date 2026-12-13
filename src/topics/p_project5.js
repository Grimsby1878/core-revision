{id:'p_project5',subj:'phys',name:'Projectiles 5',sub:'Golf ball hit from a raised tee',gen(){
  const aa1=(R(20)+30)/10,aa2=(R(100)+250)/10,aa3=(R(100)+550)/10,t=aa3*Math.PI/180,b3=aa2*Math.sin(t),b6=rd(b3*b3/19.6,1),b8=rd(b6+aa1,1);
  const c4=Math.sqrt(b3*b3+4*4.9*aa1),c7=rd((b3+c4)/9.8,2),c8=rd((b3-c4)/9.8,2),d3=c7*aa2*Math.cos(t),d4=rd(d3,2),d5=Math.floor(d3+0.5);
  let d='';const T=(b3+c4)/9.8,ux=aa2*Math.cos(t),sx=250/(ux*T),sy=100/(b6+aa1);for(let i=0;i<=40;i++){const tt=T*i/40;d+=(i?'L':'M')+(40+ux*tt*sx)+' '+(140-(aa1+b3*tt-4.9*tt*tt)*sy)}
  const y0=140-aa1*sy;
  const pic=svgWrap([0,0,320,160],`<path d="M10 ${y0} L40 ${y0} L40 140 L310 140" fill="none" stroke="currentColor" stroke-width="2"/><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 4"/><g stroke="currentColor" stroke-width="2"><line x1="40" y1="${y0}" x2="${40+40*Math.cos(t)}" y2="${y0-40*Math.sin(t)}"/></g>
  <text x="${46+40*Math.cos(t)}" y="${y0-40*Math.sin(t)}" font-size="12">${aa2} m s⁻¹</text><text x="50" y="${y0-4}" font-size="12">${aa3}°</text><line x1="25" y1="${y0}" x2="25" y2="140" stroke="currentColor" stroke-dasharray="3 3"/><text x="20" y="${(y0+140)/2+12}" text-anchor="end" font-size="11">${aa1} m</text>`);
  return{q:[{html:pic},`A golf ball is hit from a position ${aa1} m higher than the horizontal area where the ball lands.`,`The initial velocity of the ball is ${aa2} m s⁻¹ at an angle of ${aa3}° above the horizontal.`,'a) Find the maximum height of the ball above the landing area.','b) How long after it is hit does the ball hit the ground?','c) Calculate the horizontal range of the ball, to the nearest metre.'],
  p:[['A','Maximum height',[`Vertically u = ${aa2} sin ${aa3}°, and v = 0 at the top:`,'$$v^2 = u^2 + 2as$$',`$$0 = (${aa2}\\sin ${aa3}^\\circ)^2 - 19.6s$$`,`$$s = \\frac{(${aa2}\\sin ${aa3}^\\circ)^2}{19.6} = ${b6}\\text{ m}$$`,`$$\\text{Height above landing area} = ${b6} + ${aa1} = ${b8}\\text{ m}$$`]],
     ['B','Time of flight',['$$s = ut + \\tfrac12at^2$$',`$$-${aa1} = ${aa2}\\sin ${aa3}^\\circ\\,t - 4.9t^2$$`,`$$4.9t^2 - ${aa2}\\sin ${aa3}^\\circ\\,t - ${aa1} = 0$$`,`$$t = ${c7}\\text{ s}\\quad(t \\ne ${c8})$$`]],
     ['C','Range',['Horizontally a = 0:',`$$s = ${aa2}\\cos ${aa3}^\\circ\\times${c7} = ${d4}$$`,`The range is ${d5} m to the nearest metre.`]]]};
}}
