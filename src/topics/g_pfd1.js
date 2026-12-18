{id:'g_pfd1',subj:'gcse',name:'Prime Factor Decomposition 1',sub:'Product of primes, index form, making a square number',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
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

  const mk=()=>{for(;;){const f={2:RI(0,4),3:RI(0,3),5:RI(0,2),7:RI(0,1)};if(Math.random()<0.25)f[11]=1;const v=PFv(f),k=Object.values(f).filter(e=>e>0).length;if(k>=2&&v>=60&&v<=1500)return[f,v]}};
  let f1,n1,f2,n2,k;do{[f1,n1]=mk();k=Object.keys(f1).filter(p=>f1[p]%2).reduce((s,p)=>s*p,1)}while(k===1);do{[f2,n2]=mk()}while(n2===n1);
  const steps=n=>{const r=[];let m=n;for(const p of [2,3,5,7,11])while(m%p===0){r.push(`${m}\\div ${p} = ${m/p}`);m/=p}return r.join(',\\; ')};
  const fk={...f1};for(const p of Object.keys(f1))if(f1[p]%2)fk[p]++;const half={};for(const p of Object.keys(fk))half[p]=fk[p]/2;
  return{q:[`Give each answer as a product of prime factors where asked.`,
   {t:`a) Write ${n1} as a product of its prime factors. Give your answer in index form.`,m:2},
   {t:`b) Write ${n2} as a product of its prime factors. Give your answer in index form.`,m:2},
   {t:`c) Find the smallest positive whole number $k$ such that $${n1}k$ is a square number.`,m:2}],
  p:[['A',`Prime factors of ${n1}`,[`Divide by primes (or draw a factor tree): $${steps(n1)}$ M1`,`$${n1} = ${PFs(f1)}$ A1`]],
     ['B',`Prime factors of ${n2}`,[`$${steps(n2)}$ M1`,`$${n2} = ${PFs(f2)}$ A1`]],
     ['C','Making a square',[`A square number has every prime power even. The odd powers in $${PFs(f1)}$ need one more of each prime M1`,`$k = ${k}$, giving $${n1}\\times ${k} = ${n1*k} = ${PFs(fk)} = (${PFs(half)})^2 = ${PFv(half)}^2$ A1`]],
     ['X','Mistakes and misconceptions',['Including 1 as a prime factor. 1 is not prime.','Stopping the factor tree at a number that is not prime, such as 9 or 15.','Writing the answer as a sum (2 + 2 + 3) or as a list instead of a product.','For part c, multiplying by the whole number again instead of only the primes with odd powers.']]]};
}}
