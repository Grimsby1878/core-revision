{id:'n22h1_07',subj:'y11',cls:true,qn:7,name:'Q7: Column vectors',sub:'Reading, multiplying and subtracting column vectors (4 marks)',gen(){
  let a,b,k,c,w;const nz=n=>(R(n)+1)*(R(2)?1:-1),cv=(v)=>`\\begin{pmatrix}${v[0]}\\\\${v[1]}\\end{pmatrix}`;
  do{a=[R(4)+1,nz(3)];b=[nz(5),nz(3)];k=R(4)+2;const z=R(3);c=[z===0?0:nz(4),z===1?0:nz(4)];w=[[-c[0],-c[1]],[c[1],c[0]],[-c[1],-c[0]],[c[0]+2*a[0],c[1]+2*a[1]]];
    const seen=[String(c.map(x=>x+0))];w=w.map(v=>v.map(x=>x===0?0:x)).filter(v=>!seen.includes(String(v))&&seen.push(String(v)))}while(w.length<3||String(a)===String(b));
  c=c.map(x=>x===0?0:x);const s=[a[0]+c[0],a[1]+c[1]],o=mcq(`$${cv(c)}$`,w.slice(0,3).map(v=>`$${cv(v)}$`));
  const u=36,gw=Math.abs(a[0])+Math.abs(b[0])+3,gh=Math.max(Math.abs(a[1]),Math.abs(b[1]))+2,Y=y=>(gh-y)*u;let g='';
  for(let i=0;i<=gw;i++)g+=`<line x1="${i*u}" y1="0" x2="${i*u}" y2="${gh*u}"/>`;for(let i=0;i<=gh;i++)g+=`<line x1="0" y1="${i*u}" x2="${gw*u}" y2="${i*u}"/>`;
  const arrow=(x0,y0,v,n)=>{const x=x0*u,y=Y(y0),X=(x0+v[0])*u,Q=Y(y0+v[1]),t=Math.atan2(Q-y,X-x),mx=(x+X)/2,my=(y+Q)/2,h=d=>`${(X-13*Math.cos(t+d)).toFixed(1)},${(Q-13*Math.sin(t+d)).toFixed(1)}`;
    return`<line x1="${x}" y1="${y}" x2="${X}" y2="${Q}" stroke-width="2.6"/><polygon points="${X},${Q} ${h(.4)} ${h(-.4)}" fill="currentColor"/><text x="${mx+13*Math.sin(t)}" y="${my-13*Math.cos(t)+5}" font-size="18" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">${n}</text>`};
  const fig=`<svg viewBox="-4 -4 ${gw*u+8} ${gh*u+8}" style="width:${gw*u+8}px;max-width:100%;display:block;margin:10px 0" role="img" aria-label="Vectors a and b on a square grid" stroke="currentColor"><g stroke-dasharray="4 3" opacity=".4">${g}</g>${arrow(1,a[1]<0?1-a[1]:1,a,'a')}${arrow(2+a[0]+(b[0]<0?-b[0]:0),b[1]<0?1-b[1]:1,b,'b')}</svg>`;
  const kb=[k*a[0],k*a[1]],sg=x=>x<0?`(${x})`:x;
  return{q:['The diagram shows the vectors $\\mathbf{a}$ and $\\mathbf{b}$ on a square grid.',`$\\mathbf{a} = ${cv(a)}$`,{html:fig},{t:'a) Write $\\mathbf{b}$ as a column vector.',m:2},{t:`b) Work out $${k}\\mathbf{a}$ as a column vector.`,m:1},{t:`c) $\\mathbf{a} + \\mathbf{c} = ${cv(s)}$. Choose the column vector $\\mathbf{c}$.`,m:1},{html:o.html}],
  p:[['A','Reading a vector',[`From the start to the arrow head: ${Math.abs(b[0])} ${b[0]>0?'right':'left'} and ${Math.abs(b[1])} ${b[1]>0?'up':'down'}.`,`$\\mathbf{b} = ${cv(b)}$ B2 (B1 for one correct component)`]],
     ['B','Multiplying by a number',[`$${k}\\mathbf{a} = ${cv([`${k} \\times ${sg(a[0])}`,`${k} \\times ${sg(a[1])}`])} = ${cv(kb)}$ B1`]],
     ['C','Subtracting vectors',[`$\\mathbf{c} = ${cv(s)} - ${cv(a)} = ${cv(c)}$`,`Answer: ${o.l} (B1)`]],
     ['X','Mistakes and misconceptions',['Writing the vertical number on top. Across goes on top, up or down goes underneath.','Missing the negative sign for left or down. Follow the direction of the arrow.','Writing a fraction line: a column vector is not a fraction.']]]};
}}
