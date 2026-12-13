{id:'y10_office',subj:'y10',name:'Loci: scale drawing of an office',sub:'Closer to one corner, within a distance of another',gen(){
  // corners in metres, y downwards: A top-left, D top-right, B bottom-left, C bottom-right
  let w,h,W,H,P,Q,X,d,K,ok;
  const pairs=[['B','A'],['A','B'],['D','C'],['C','D'],['A','D'],['D','A'],['B','C'],['C','B']];
  do{w=R(3)+6;h=R(2)+4;W=2*w;H=2*h;K={A:[0,0],D:[W,0],B:[0,H],C:[W,H]};[P,Q]=pairs[R(8)];X='ABCD'.replace(P,'').replace(Q,'')[R(2)];d=2*(R(3)+3);
    let n=0;for(let i=0;i<40;i++)for(let j=0;j<40;j++){const x=W*i/39,y=H*j/39,dp=Math.hypot(x-K[P][0],y-K[P][1]),dq=Math.hypot(x-K[Q][0],y-K[Q][1]),dx=Math.hypot(x-K[X][0],y-K[X][1]);if(dp<dq&&dx<d)n++}ok=n>40&&n<900;}while(!ok);
  const s=15,o=30,id='o'+Math.random().toString(36).slice(2,8),f=v=>(v*s+o).toFixed(1);
  const lab=Object.entries(K).map(([k,[x,y]])=>`<text x="${(x*s+o+(x?8:-14)).toFixed(1)}" y="${(y*s+o+(y?14:-4)).toFixed(1)}" font-size="13" font-weight="600">${k}</text>`).join('');
  const rect=`<rect x="${o}" y="${o}" width="${W*s}" height="${H*s}" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
  const vb=[0,0,W*s+2*o,H*s+2*o];
  // half-plane closer to P than Q: pair shares a side so the bisector is a midline
  const vert=K[P][0]===K[Q][0],half=vert?(K[P][1]<K[Q][1]?[0,0,W,H/2]:[0,H/2,W,H/2]):(K[P][0]<K[Q][0]?[0,0,W/2,H]:[W/2,0,W/2,H]);
  const bis=vert?`<line x1="${o}" y1="${f(H/2)}" x2="${f(W)}" y2="${f(H/2)}" stroke="currentColor" stroke-dasharray="5 4"/>`:`<line x1="${f(W/2)}" y1="${o}" x2="${f(W/2)}" y2="${f(H)}" stroke="currentColor" stroke-dasharray="5 4"/>`;
  const ans=svgWrap(vb,`<defs><clipPath id="${id}a"><rect x="${f(half[0])}" y="${f(half[1])}" width="${half[2]*s}" height="${half[3]*s}"/></clipPath><clipPath id="${id}c"><rect x="${o/2}" y="${o/2}" width="${W*s+o}" height="${H*s+o}"/></clipPath><clipPath id="${id}b"><circle cx="${f(K[X][0])}" cy="${f(K[X][1])}" r="${d*s}"/></clipPath></defs><g clip-path="url(#${id}a)"><rect x="${o}" y="${o}" width="${W*s}" height="${H*s}" fill="currentColor" opacity=".35" clip-path="url(#${id}b)"/></g>${rect}${bis}<circle clip-path="url(#${id}c)" cx="${f(K[X][0])}" cy="${f(K[X][1])}" r="${d*s}" fill="none" stroke="currentColor" stroke-dasharray="5 4"/>${lab}`);
  return{q:['Here is a scale drawing of an office. The scale is 1 cm to 2 metres.',{html:svgWrap(vb,rect+lab)},`(On paper the drawing is ${w} cm by ${h} cm.)`,`A photocopier is going to be put in the office. It has to be closer to ${P} than it is to ${Q}, and less than ${d} metres from ${X}.`,'Show, by shading, the region where the photocopier can be put. (3 marks)'],
  p:[['A','Region',[`Closer to ${P} than ${Q}: draw the perpendicular bisector of ${P}${Q}. Here it is the line halfway along side ${P}${Q}, and the region is on ${P}'s side.`,`Less than ${d} m from ${X}: ${d} ÷ 2 = ${d/2} cm, so draw an arc of radius ${d/2} cm centred on ${X}; the region is inside it.`,'The shaded region satisfies both conditions:',{html:ans}]]]};
}}
