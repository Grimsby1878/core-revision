{id:'g_expeq',subj:'gcse',name:'Equations with Powers',sub:'Solving equations where the unknown is a power',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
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

  const [b,b2]=Pick([2,4],[3,9],[5,25]);let p,x0,r,q;do{p=Pick(3,4,5);x0=RI(-3,4);r=RI(-3,3);q=2*x0+2*r-p*x0}while(q===0||r===0);
  const [B,mm,nn]=Pick([2,3,2],[2,3,1],[2,4,3],[2,5,2],[3,3,2],[3,2,3],[3,4,1],[2,2,5]);
  const C=Pick(2,3),cn=Pick(1,3,5),cm=RI(1,3);
  const sgn=v=>v>0?`+ ${v}`:`- ${-v}`;
  return{q:['Solve each equation. Show your working.',
   {t:`a) $${b}^{${p}x ${sgn(q)}} = ${b2}^{x ${sgn(r)}}$`,m:3},
   {t:`b) $${B**mm}^{x} = \\dfrac{1}{${B**nn}}$`,m:2},
   {t:`c) $${C}^{x} = \\sqrt{${C}^{${cn}}}\\times ${C**cm}$`,m:2}],
  p:[['A','Same base',[`$${b2} = ${b}^2$, so $${b2}^{x ${sgn(r)}} = ${b}^{2x ${sgn(2*r)}}$ M1`,`$${p}x ${sgn(q)} = 2x ${sgn(2*r)}$ M1`,`$x = ${x0}$ A1`]],
     ['B','Negative power',[`$${B}^{${mm}x} = ${B}^{-${nn}}$ M1`,`$${mm}x = -${nn}$, $x = ${Fr(-nn,mm)}$ A1`]],
     ['C','Fractional power',[`$${C}^{\\frac{${cn}}{2}}\\times ${C}^{${cm}} = ${C}^{${Fr(cn+2*cm,2).replace('dfrac','frac')}}$ M1`,`$x = ${Fr(cn+2*cm,2).replace('dfrac','frac')}$ A1`]],
     ['X','Mistakes and misconceptions',['Equating the powers before the bases are the same.','Forgetting to multiply the WHOLE power by 2 when writing $9^{x+1}$ as $3^{2(x+1)}$.','Thinking $\\tfrac{1}{8} = 2^{3}$ or $2^{-\\frac{1}{3}}$. It is $2^{-3}$.']]]};
}}
