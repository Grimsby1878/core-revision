{id:'g_pfd2',subj:'gcse',name:'Prime Factor Decomposition 2',sub:'Using prime factor form: products, powers and square roots',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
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

  const a=RI(1,4),b=RI(1,3),c=RI(1,2),A=2**a*3**b*5**c,x=RI(1,3),y=RI(1,2),fA={2:a,3:b,5:c},fB={2:x,3:y,7:1},fAB={2:a+x,3:b+y,5:c,7:1};
  const sp=RI(1,3),sq=RI(0,2),sr=RI(0,1),s=2**sp*3**sq*5**sr,fS={2:2*sp,3:2*sq,5:2*sr},fs={2:sp,3:sq,5:sr},N=s*s;
  const fA2={2:2*a,3:2*b,5:2*c};
  return{q:[`$A = ${PFs(fA)}$ and $B = ${PFs(fB)}$`,
   {t:'a) Write $A$ as an ordinary number.',m:1},
   {t:'b) Write $AB$ as a product of prime factors in index form.',m:1},
   {t:'c) Write $A^2$ as a product of prime factors in index form.',m:1},
   {t:`d) $${Nc(N)} = ${PFs(fS)}$. Use this to find $\\sqrt{${Nc(N)}}$ without a calculator.`,m:2}],
  p:[['A','Ordinary number',[`$${[2**a,3**b,5**c].join(' \\times ')} = ${A}$ B1`]],
     ['B','Product AB',[`Add the powers of each prime: $AB = ${PFs(fAB)}$ B1`]],
     ['C','A squared',[`Double every power: $A^2 = ${PFs(fA2)}$ B1`]],
     ['D','Square root',[`Halve every power: $\\sqrt{${Nc(N)}} = ${PFs(fs)}$ M1`,`$= ${s}$ A1`]],
     ['X','Mistakes and misconceptions',['Multiplying the powers instead of adding them when two numbers are multiplied.','Squaring the primes instead of doubling the powers: $(2^3)^2 = 2^6$, not $4^3$ written as $4^6$.','Halving the primes instead of the powers when finding a square root.']]]};
}}
