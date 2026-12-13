{id:'p_youngs3',subj:'phys',name:"Young's Modulus 3",sub:'Shrilk or polythene for waste bags?',gen(){
  const aa1=(R(4)+4)*5,aa2=aa1/10;let aa3=R(4)+1;if(aa3===3)aa3=6;aa3*=10;
  const aa4=nf(aa3/10*14),b1=rd(aa4*aa2,1),b2=rd(0.04*aa1,1);
  const ox=55,oy=170,W=240,H=150,X=s=>ox+s/0.06*W,Y=u=>oy-u/3*H;
  let g='';for(let i=0;i<=30;i++){const x=ox+i*W/30;g+=`<line x1="${x}" y1="${oy-H}" x2="${x}" y2="${oy}" stroke="currentColor" stroke-opacity="${i%10?0.12:0.35}"/>`}
  for(let j=0;j<=15;j++){const y=oy-j*H/15;g+=`<line x1="${ox}" y1="${y}" x2="${ox+W}" y2="${y}" stroke="currentColor" stroke-opacity="${j%5?0.12:0.35}"/>`}
  g+=[0,0.02,0.04,0.06].map(s=>`<text x="${X(s)}" y="${oy+14}" text-anchor="middle" font-size="10">${s}</text>`).join('')+[0,1,2,3].map(u=>`<text x="${ox-5}" y="${Y(u)+4}" text-anchor="end" font-size="10">${aa3*u}</text>`).join('');
  const shr=`M${X(0)} ${Y(0)} C${X(0.008)} ${Y(0.05)} ${X(0.012)} ${Y(0.4)} ${X(0.02)} ${Y(1.4)} C${X(0.026)} ${Y(2.15)} ${X(0.034)} ${Y(2.75)} ${X(0.043)} ${Y(3)}`;
  const pol=`M${X(0)} ${Y(0)} C${X(0.006)} ${Y(0.05)} ${X(0.012)} ${Y(0.4)} ${X(0.02)} ${Y(0.8)} L${X(0.05)} ${Y(2.15)}`;
  const pic=svgWrap([0,0,320,210],`${g}<path d="${shr}" fill="none" stroke="currentColor" stroke-width="2"/><path d="${pol}" fill="none" stroke="currentColor" stroke-width="2"/><text x="${X(0.043)+4}" y="${Y(3)+4}" font-size="11">shrilk</text><text x="${X(0.05)+4}" y="${Y(2.15)+4}" font-size="11">polythene</text><text x="${ox+W/2}" y="${oy+30}" text-anchor="middle" font-size="11">strain</text><text x="14" y="${oy-H/2}" font-size="11" transform="rotate(-90 14 ${oy-H/2})" text-anchor="middle">stress / MPa</text>`);
  return{q:['Shrilk is a new material made from discarded shrimp shells. It is biodegradable and easily moulded into different shapes. It is an alternative to polythene and could be used to make waste bags in the future.',`The graph shows stress–strain curves for a ${aa1} cm length of shrilk and a similar length of polythene, up to breaking point.`,{html:pic},`a) Calculate the force applied to the shrilk at a strain of 0.02. The cross-sectional area is ${aa2} × 10⁻⁶ m². (3 marks)`,'b) Determine the extension of the shrilk at a strain of 0.04. (2 marks)','c) Deduce whether shrilk or polythene is better for making waste bags. (3 marks)'],
  p:[['A','Force',['stress = force ÷ area, so force = stress × area',`From the graph, stress = ${aa4} MPa = ${aa4} × 10⁶ Pa.`,`$$F = ${aa4}\\times 10^6\\times${aa2}\\times 10^{-6} = ${b1}\\text{ N}$$`]],
     ['B','Extension',['strain = extension ÷ original length',`$$\\Delta x = 0.04\\times${aa1} = ${b2}\\text{ cm}$$`]],
     ['C','Better material',['Shrilk is better, because:','it has less strain for the same stress (it is stiffer, so it does not stretch as much for a given force);','it breaks at a higher stress (it is stronger, so it can hold a greater load).']]]};
}}
