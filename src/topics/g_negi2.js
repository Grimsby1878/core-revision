{id:'g_negi2',subj:'gcse',name:'Negative and Fractional Indices 2',sub:'Harder fractional powers and writing numbers as powers',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const Shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>a/gcd(a,b)*b;
  const RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5+1e-9)/10**d;
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?'-':'')+Math.abs(v).toFixed(d)};
  const Fx=(x,d=6)=>{let s=F(x,d);if(s.includes('.'))s=s.replace(/0+$/,'').replace(/\.$/,'');return s==='-0'?'0':s};
  const Nc=x=>{const s=String(x),[i,f]=s.split('.');return (i.replace(/^-/,'').length<5?i:i.replace(/\B(?=(\d{3})+(?!\d))/g,'{,}'))+(f!==undefined?'.'+f:'')};
  const Nt=x=>Nc(x).replace(/\{,\}/g,','),Mo=x=>'£'+Nt(F(x,2));
  const PF=n=>{const f={};for(let p=2;p*p<=n;p++)while(n%p===0){f[p]=(f[p]||0)+1;n/=p}if(n>1)f[n]=(f[n]||0)+1;return f};
  const PFs=f=>Object.keys(f).map(Number).sort((a,b)=>a-b).filter(p=>f[p]>0).map(p=>f[p]>1?`${p}^{${f[p]}}`:`${p}`).join(' \\times ');
  const PFv=f=>Object.keys(f).reduce((s,p)=>s*Number(p)**f[p],1);
  const Fn=(n,d)=>{if(d<0){n=-n;d=-d}const k=gcd(n,d)||1;return[n/k,d/k]};
  const Fa=(a,b)=>Fn(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),Fs=(a,b)=>Fn(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),Fm=(a,b)=>Fn(a[0]*b[0],a[1]*b[1]),Fd=(a,b)=>Fn(a[0]*b[1],a[1]*b[0]);
  const Fr=(n,d)=>{[n,d]=Fn(n,d);return d===1?`${n}`:(n<0?'-':'')+`\\dfrac{${Math.abs(n)}}{${d}}`},Fl=a=>Fr(a[0],a[1]);
  const Mx=a=>{let [n,d]=Fn(a[0],a[1]);if(d===1)return`${n}`;const s=n<0?'-':'';n=Math.abs(n);const w=Math.floor(n/d);return s+(w?w:'')+`\\dfrac{${n%d}}{${d}}`};
  const Sci=(m,e)=>`${m}\\times 10^{${e}}`;
  const SciX=(x,sf)=>{let e=Math.floor(Math.log10(Math.abs(x))+1e-9),m=RDv(x/10**e,sf-1);if(Math.abs(m)>=10){m/=10;e++}return Sci(Fx(m,sf-1),e)};
  const SigN=(x,sf)=>{if(x===0)return 0;const e=Math.floor(Math.log10(Math.abs(x))+1e-9),k=10**(e-sf+1);return RDv(Math.round(x/k)*k,Math.max(0,sf-1-e))};
  const Sig=(x,sf)=>{const v=SigN(x,sf),e=Math.floor(Math.log10(Math.abs(v||1))+1e-9);return Nc(F(v,Math.max(0,sf-1-e)))};
  const TB=(head,rows)=>({html:'<table style="border-collapse:collapse;margin:6px 0;font-size:15px">'+(head?'<tr>'+head.map(h=>'<th style="border:1px solid currentColor;padding:4px 10px">'+h+'</th>').join('')+'</tr>':'')+rows.map(r=>'<tr>'+r.map(c=>'<td style="border:1px solid currentColor;padding:4px 10px;text-align:center">'+c+'</td>').join('')+'</tr>').join('')+'</table>'});
  const SV=(w,h,body)=>({html:`<svg viewBox="0 0 ${w} ${h}" style="width:${w}px;max-width:100%;display:block;margin:6px 0" fill="none" stroke="currentColor" stroke-width="1.6" font-family="inherit" font-size="16">${body}</svg>`});
  const TX=(x,y,s,o='middle')=>`<text x="${x}" y="${y}" fill="currentColor" stroke="none" text-anchor="${o}">${s}</text>`;

  let k,r,m;do{k=Pick(2,3,4);r=RI(2,5);m=RI(2,3)}while(r**k>625||m===k);
  let k2,a,b,m2;do{k2=Pick(2,3);a=RI(2,5);b=RI(2,5);m2=RI(1,3)}while(gcd(a,b)>1||m2===k2||(k2===3&&(a>4||b>4)));
  const x=RI(2,5),y=RI(1,4),B=Pick(2,3),nn=B===2?RI(2,5):RI(2,4);
  return{q:['Answer each part, showing your working.',
   {t:`a) Work out $${r**k}^{-\\frac{${m}}{${k}}}$`,m:2},
   {t:`b) Work out $\\left(\\dfrac{${a**k2}}{${b**k2}}\\right)^{-\\frac{${m2}}{${k2}}}$`,m:2},
   {t:`c) Write $4^{${x}}\\times 8^{${y}}$ as a single power of 2.`,m:2},
   {t:`d) Write $\\dfrac{\\sqrt{${B}}}{${B**nn}}$ as a single power of ${B}.`,m:2}],
  p:[['A','Negative fractional power',[`$${k===2?'\\sqrt':'\\sqrt['+k+']'}{${r**k}}=${r}$, so $${r**k}^{\\frac{${m}}{${k}}} = ${r}^{${m}} = ${r**m}$ M1`,`Negative power: $\\dfrac{1}{${r**m}}$ A1`]],
     ['B','Fraction to a power',[`Flip for the negative: $\\left(\\dfrac{${b**k2}}{${a**k2}}\\right)^{\\frac{${m2}}{${k2}}}$ and root: $\\dfrac{${b}}{${a}}$ M1`,`$\\left(\\dfrac{${b}}{${a}}\\right)^{${m2}} = ${Fr(b**m2,a**m2)}$ A1`]],
     ['C','Powers of 2',[`$4 = 2^2$ and $8 = 2^3$: $2^{${2*x}}\\times 2^{${3*y}}$ M1`,`$= 2^{${2*x+3*y}}$ A1`]],
     ['D',`Powers of ${B}`,[`$\\sqrt{${B}} = ${B}^{\\frac{1}{2}}$ and $${B**nn} = ${B}^{${nn}}$ M1`,`$${B}^{\\frac{1}{2}-${nn}} = ${B}^{${Fr(1-2*nn,2).replace('dfrac','frac')}}$ A1`]],
     ['X','Mistakes and misconceptions',['Dealing with the negative sign by making the answer negative instead of taking the reciprocal.','Leaving 4 and 8 as bases: they must be rewritten as powers of 2 before the index laws can be used.','Writing $\\sqrt{2}$ as $2^2$ or $2^{-2}$. A square root is a power of one half.']]]};
}}
