{id:'y10_trig',subj:'y10',name:'Trigonometry: missing side',sub:'SOH CAH TOA in a right-angled triangle',gen(){
  const s3=x=>{const e=Math.floor(Math.log10(x));return nf(rd(x/10**(e-2),0)*10**(e-2))};
  const a=R(46)+25,t=a*Math.PI/180,k=R(4),g=R(31)+8;
  // k: 0 opp from hyp (sin), 1 adj from hyp (cos), 2 opp from adj (tan), 3 hyp from opp (sin)
  const C=[{giv:'hyp',find:'opp',f:'\\sin',v:g*Math.sin(t),eq:`\\sin ${a}^\\circ = \\frac{x}{${g}}`,sol:`x = ${g}\\sin ${a}^\\circ`},
           {giv:'hyp',find:'adj',f:'\\cos',v:g*Math.cos(t),eq:`\\cos ${a}^\\circ = \\frac{x}{${g}}`,sol:`x = ${g}\\cos ${a}^\\circ`},
           {giv:'adj',find:'opp',f:'\\tan',v:g*Math.tan(t),eq:`\\tan ${a}^\\circ = \\frac{x}{${g}}`,sol:`x = ${g}\\tan ${a}^\\circ`},
           {giv:'opp',find:'hyp',f:'\\sin',v:g/Math.sin(t),eq:`\\sin ${a}^\\circ = \\frac{${g}}{x}`,sol:`x = \\frac{${g}}{\\sin ${a}^\\circ}`}][k];
  const W=170,H=170*Math.tan(Math.min(t,1.2)),x0=30,y0=H+20;const lab=s=>s===C.giv?`${g} cm`:s===C.find?'x cm':'';
  const pic=svgWrap([0,0,300,y0+30],`<path d="M${x0} ${y0} H${x0+W} V${y0-H} Z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M${x0+W-10} ${y0} v-10 h10" fill="none" stroke="currentColor"/><path d="M${x0+32} ${y0} A32 32 0 0 0 ${(x0+32*Math.cos(Math.atan(H/W))).toFixed(1)} ${(y0-32*Math.sin(Math.atan(H/W))).toFixed(1)}" fill="none" stroke="currentColor"/><text x="${x0+38}" y="${y0-6}" font-size="12">${a}°</text><text x="${x0+W/2-36}" y="${y0-H/2-6}" font-size="13" text-anchor="end">${lab('hyp')}</text><text x="${x0+W+8}" y="${y0-H/2}" font-size="13">${lab('opp')}</text><text x="${x0+W/2}" y="${y0+18}" font-size="13" text-anchor="middle">${lab('adj')}</text><text x="250" y="30" font-size="11">Not drawn</text><text x="250" y="44" font-size="11">accurately</text>`);
  const nm={hyp:'hypotenuse',opp:'opposite',adj:'adjacent'};
  return{q:[{html:pic},'Calculate the value of x. Give your answer correct to 3 significant figures. (3 marks)'],
  p:[['A','Value of x',[`The ${nm[C.giv]} is given and x is the ${nm[C.find]}, so use $${C.f}$.`,`$$${C.eq}$$`,`$$${C.sol} = ${C.v.toFixed(4)}\\ldots$$`,`$$x = ${s3(C.v)}\\text{ (3 s.f.)}$$`]]]};
}}
