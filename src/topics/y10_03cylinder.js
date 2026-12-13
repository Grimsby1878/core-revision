{id:'y10_cylinder',subj:'y10',name:'Surface area of a cylinder',sub:'Curved and total surface area, to 3 s.f.',gen(){
  const s3=x=>{const e=Math.floor(Math.log10(x));return nf(rd(x/10**(e-2),0)*10**(e-2))};
  const h=(R(18)+8)/10,r=(R(15)+20)/100,c=2*Math.PI*r*h,t=c+2*Math.PI*r*r;
  const pic=svgWrap([0,0,200,170],`<g fill="none" stroke="currentColor" stroke-width="1.6"><ellipse cx="90" cy="30" rx="50" ry="14"/><path d="M40 30 V140 M140 30 V140 M40 140 A50 14 0 0 0 140 140"/><path d="M40 140 A50 14 0 0 1 140 140" stroke-dasharray="4 3"/><line x1="90" y1="30" x2="140" y2="30"/></g><circle cx="90" cy="30" r="2" fill="currentColor"/><text x="104" y="24" font-size="12">${r} m</text><text x="148" y="90" font-size="12">${h} m</text>`);
  return{q:[{html:pic},`A cylinder has height ${h} m and radius ${r} m.`,'a) Work out the curved surface area of the cylinder. Give your answer in m² correct to 3 significant figures. (2 marks)','b) Work out the total surface area of the cylinder (including both ends), to 3 significant figures. (2 marks)'],
  p:[['A','Curved surface area',['Curved surface area $= 2\\pi rh$',`$$2 \\times \\pi \\times ${r} \\times ${h} = ${c.toFixed(4)}\\ldots$$`,`$$= ${s3(c)}\\text{ m}^2 \\text{ (3 s.f.)}$$`]],
     ['B','Total surface area',['Add the two circular ends, each $\\pi r^2$:',`$$${c.toFixed(4)} + 2 \\times \\pi \\times ${r}^2 = ${t.toFixed(4)}\\ldots$$`,`$$= ${s3(t)}\\text{ m}^2 \\text{ (3 s.f.)}$$`]]]};
}}
