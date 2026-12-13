{id:'p_moments2',subj:'phys',name:'Moments 2',sub:'Trapdoor held open by a perpendicular force',gen(){
  const aa1=(R(50)+30)/10,aa2=R(20)+50,aa5=rd(aa1/2,1),b4=rd(aa5*9.81*Math.cos(aa2*Math.PI/180),2);
  const r=aa2*Math.PI/180,L=170,hx=40,hy=190,ex=hx+L*Math.cos(r),ey=hy-L*Math.sin(r),mx=hx+L/2*Math.cos(r),my=hy-L/2*Math.sin(r);
  const nx=Math.sin(r),ny=Math.cos(r),fx=ex+45*nx,fy=ey+45*ny;
  const pic=svgWrap([0,0,300,215],`<line x1="10" y1="${hy}" x2="290" y2="${hy}" stroke="currentColor" stroke-width="1.5"/><line x1="${hx}" y1="${hy}" x2="${ex}" y2="${ey}" stroke="currentColor" stroke-width="6"/><circle cx="${hx}" cy="${hy}" r="5" fill="currentColor"/>
  <g stroke="currentColor" stroke-width="2" fill="currentColor"><line x1="${mx}" y1="${my}" x2="${mx}" y2="${my+55}"/><path d="M${mx-5} ${my+49} L${mx} ${my+61} L${mx+5} ${my+49} Z"/><line x1="${ex}" y1="${ey}" x2="${fx}" y2="${fy}"/><circle cx="${fx}" cy="${fy}" r="3"/></g>
  <text x="${mx+6}" y="${my+64}">${aa1}g</text><text x="${fx+6}" y="${fy+4}">F</text><text x="${hx+40}" y="${hy-8}">${aa2}°</text>`);
  return{q:[{html:pic},`A uniform rectangular trapdoor of mass ${aa1} kg is hinged at one of its ends.`,`It is held open, making an angle of ${aa2}° to the horizontal, by a force of magnitude F at the open end acting perpendicular to the trapdoor.`,'Find the force F.'],
  p:[['A','Hint: the weight',[`The weight ${aa1}g does not act perpendicular to the trapdoor. Its component perpendicular to the trapdoor is ${aa1}g cos ${aa2}°.`]],
     ['B','Hint: the lengths',['No lengths are given. Call the distance from the hinge to the centre of the trapdoor y, so the whole trapdoor is 2y.']],
     ['C','Find F',['Moments about the hinge:',`$$(${aa1}g\\cos ${aa2}^\\circ)\\,y = 2y\\times F$$`,`$$2F = ${aa1}g\\cos ${aa2}^\\circ$$`,`$$F = ${aa5}g\\cos ${aa2}^\\circ$$`,`$$F = ${b4}\\text{ N}$$`]]]};
}}
