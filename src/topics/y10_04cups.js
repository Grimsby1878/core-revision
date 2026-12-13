{id:'y10_cups',subj:'y10',name:'Volume of a cuboid: filling cups',sub:'Fraction of a container, ml and cm³',gen(){
  const FR=[[1,2],[2,3],[3,4],[3,5],[4,5]];let l,w,h,f,V,W;
  do{l=R(21)+20;w=R(8)+5;h=R(16)+10;f=FR[R(5)];V=l*w*h;W=V*f[0]/f[1];}while(!Number.isInteger(W));
  const cup=(R(9)+6)*25,n=Math.floor(W/cup),left=W-n*cup;
  const pic=svgWrap([0,0,240,150],`<g fill="none" stroke="currentColor" stroke-width="1.6"><rect x="30" y="50" width="130" height="80"/><path d="M30 50 L70 20 H200 L160 50 M200 20 V100 L160 130"/></g><text x="95" y="146" font-size="12" text-anchor="middle">${l} cm</text><text x="186" y="126" font-size="12">${w} cm</text><text x="206" y="64" font-size="12">${h} cm</text>`);
  return{q:['A container is in the shape of a cuboid.',{html:pic},`The container is $\\frac{${f[0]}}{${f[1]}}$ full of water. A cup holds ${cup} ml of water.`,'What is the greatest number of cups that can be completely filled with water from the container? (4 marks)'],
  p:[['A','Number of cups',[`Volume of the container $= ${l} \\times ${w} \\times ${h} = ${V}\\text{ cm}^3$`,`Volume of water $= \\frac{${f[0]}}{${f[1]}} \\times ${V} = ${W}\\text{ cm}^3 = ${W}\\text{ ml}$ (1 cm³ = 1 ml)`,`$$${W} \\div ${cup} = ${nf(rd(W/cup,3))}\\ldots$$`,`Only complete cups count, so round down: ${n} cups (with ${left} ml left over).`]]]};
}}
