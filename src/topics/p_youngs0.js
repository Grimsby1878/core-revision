{id:'p_youngs0',subj:'phys',name:"Young's Modulus 0",sub:'Reading a stress–strain graph',gen(){
  let a1=R(4)+2;if(a1===3)a1=10;a1/=10;let a2=R(4)+2;if(a2===3)a2=10;a2/=10;
  const b1=rd(9.5*a1,3),c1=rd(5.8*a1,2),c2=rd(2*a2,2),c3=rd(5.8*a1/(2*a2),4);
  const d1=rd(6*a2,2),d2=rd(2.6*a2,2),d3=rd(7.2*a1,2),d5=rd(9*a1,2),d4=rd((6*a2-2.6*a2)*7.2*a1,4),d6=rd(0.5*(6*a2-2.6*a2)*(9*a1-7.2*a1),4),d7=rd(0.5*2.6*a2*7.2*a1,4),d8=rd(d4+d6+d7,4);
  const ox=50,oy=200,W=240,H=180,X=u=>ox+u/12*W,Y=v=>oy-v/10*H;
  let g='';for(let i=0;i<=60;i++){const x=ox+i*W/60;g+=`<line x1="${x}" y1="${oy-H}" x2="${x}" y2="${oy}" stroke="currentColor" stroke-opacity="${i%5?0.12:0.35}"/>`}
  for(let j=0;j<=50;j++){const y=oy-j*H/50;g+=`<line x1="${ox}" y1="${y}" x2="${ox+W}" y2="${y}" stroke="currentColor" stroke-opacity="${j%5?0.12:0.35}"/>`}
  for(let i=0;i<=12;i++)g+=`<text x="${X(i)}" y="${oy+13}" text-anchor="middle" font-size="9">${nf(a2*i)}</text>`;for(let j=0;j<=10;j++)g+=`<text x="${ox-4}" y="${Y(j)+3}" text-anchor="end" font-size="9">${nf(a1*j)}</text>`;
  const P=[[2,5.8],[2.6,7.2],[3.5,8.05],[6,9],[9,9.35],[10.9,9.5]];let d=`M${X(0)} ${Y(0)} L${X(2)} ${Y(5.8)}`;
  for(let i=0;i<P.length-1;i++){const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(P.length-1,i+2)];const c1x=p1[0]+(p2[0]-p0[0])/6,c1y=p1[1]+(p2[1]-p0[1])/6,c2x=p2[0]-(p3[0]-p1[0])/6,c2y=p2[1]-(p3[1]-p1[1])/6;d+=` C${X(c1x)} ${Y(c1y)} ${X(c2x)} ${Y(c2y)} ${X(p2[0])} ${Y(p2[1])}`}
  const pic=svgWrap([0,0,310,235],`${g}<path d="${d}" fill="none" stroke="currentColor" stroke-width="2"/><text x="${X(10.9)}" y="${Y(9.5)-6}" text-anchor="end" font-size="10">fracture</text><text x="${ox+W/2}" y="${oy+28}" text-anchor="middle" font-size="11">strain / 10⁻³</text><text x="12" y="${oy-H/2}" font-size="11" transform="rotate(-90 12 ${oy-H/2})" text-anchor="middle">stress / 10⁸ Pa</text>`);
  return{q:[{html:pic},'The graph shows a stress–strain graph for an unknown material.','a) Define tensile strain. (1 mark)','b) State the breaking stress of the material. (1 mark)','c) Mark a point A on the line where you think plastic deformation may start. (1 mark)',"d) Use the graph to calculate the Young modulus of the material, stating a suitable unit. (3 marks)",`The area under a stress–strain graph is the work done per unit volume to stretch the wire.`,`e) Use the graph to find the work done per unit volume in stretching the wire to a strain of ${d1} × 10⁻³. (2 marks)`],
  p:[['A','Tensile strain',['Tensile strain is the extension divided by the original length.']],
     ['B','Breaking stress',[`$$\\text{breaking stress} = ${b1}\\times 10^8\\text{ Pa}$$`]],
     ['C','Point A',[`Any point where the line stops being straight: between a strain of about ${nf(a2*2)} × 10⁻³ and ${nf(a2*7)} × 10⁻³.`]],
     ['D','Young modulus',["Young modulus = gradient of the straight (Hooke's law) part of the line. From (0, 0):",`$$\\Delta y = ${c1}\\times 10^8,\\quad \\Delta x = ${c2}\\times 10^{-3}$$`,`$$E = \\frac{${c1}\\times 10^8}{${c2}\\times 10^{-3}} = ${c3}\\times 10^{11}\\text{ Pa}$$`]],
     ['E','Work done per unit volume',['Split the area into a triangle C, a rectangle A and a triangle B (units: 10⁸ × 10⁻³ = 10⁵ J m⁻³):',`$$\\text{A} = (${d1} - ${d2})\\times${d3} = ${d4}$$`,`$$\\text{B} = \\tfrac12(${d1} - ${d2})\\times(${d5} - ${d3}) = ${d6}$$`,`$$\\text{C} = \\tfrac12\\times${d2}\\times${d3} = ${d7}$$`,`$$\\text{work done per unit volume} \\approx ${d8}\\times 10^5\\text{ J m}^{-3}$$`]]]};
}}
