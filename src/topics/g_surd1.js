{id:'g_surd1',subj:'gcse',name:'Simplifying Surds',sub:'Simplifying, adding, multiplying and expanding surds',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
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

  const simp=n=>{let k=1;for(let i=2;i*i<=n;i++)while(n%(i*i)===0){n/=i*i;k*=i}return[k,n]},SR=([k,m])=>m===1?`${k}`:`${k===1?'':k}\\sqrt{${m}}`;
  const k1=RI(2,6),m1=Pick(2,3,5,6,7),a=RI(2,5),b=RI(2,5),m2=Pick(2,3,5,7),sg=Pick('+','-');let a2=a,b2=b;if(sg==='-'&&a<=b){a2=b+1;b2=a}
  let x,y;do{x=Pick(2,3,5,6,7,8,10,12,14,15);y=Pick(2,3,5,6,7,8,10,12,14,15)}while(x===y||simp(x*y)[0]===1);
  const c=RI(2,7),m3=Pick(2,3,5,7),cf=a2+(sg==='+'?b2:-b2);
  return{q:['Simplify each expression. Give answers in the form $k\\sqrt{m}$ or $a+b\\sqrt{m}$ where possible.',
   {t:`a) $\\sqrt{${k1*k1*m1}}$`,m:1},
   {t:`b) $\\sqrt{${a2*a2*m2}} ${sg} \\sqrt{${b2*b2*m2}}$`,m:2},
   {t:`c) $\\sqrt{${x}}\\times\\sqrt{${y}}$`,m:2},
   {t:`d) Expand $\\sqrt{${m3}}\\,(${c} + \\sqrt{${m3}})$`,m:2}],
  p:[['A','Simplifying',[`$\\sqrt{${k1*k1}\\times ${m1}} = ${k1}\\sqrt{${m1}}$ B1`]],
     ['B','Adding or subtracting',[`$${a2}\\sqrt{${m2}} ${sg} ${b2}\\sqrt{${m2}}$ M1`,`$= ${SR([cf,m2])}$ A1`]],
     ['C','Multiplying',[`$\\sqrt{${x*y}}$ M1`,`$= \\sqrt{${simp(x*y)[0]**2}\\times ${simp(x*y)[1]}} = ${SR(simp(x*y))}$ A1`]],
     ['D','Expanding',[`$${c}\\sqrt{${m3}} + \\sqrt{${m3}}\\times\\sqrt{${m3}}$ M1`,`$= ${m3} + ${c}\\sqrt{${m3}}$ A1`]],
     ['X','Mistakes and misconceptions',['Adding inside the root: $\\sqrt{a}+\\sqrt{b}$ is not $\\sqrt{a+b}$. Only like surds can be collected.','Not using the LARGEST square factor, e.g. $\\sqrt{72} = 2\\sqrt{18}$ is not fully simplified.','Thinking $\\sqrt{3}\\times\\sqrt{3} = 9$ or $\\sqrt{9}$ left as it is. It equals 3.']]]};
}}
