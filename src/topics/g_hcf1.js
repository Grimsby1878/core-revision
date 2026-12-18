{id:'g_hcf1',subj:'gcse',name:'HCF and LCM 1',sub:'Using prime factors (and a Venn diagram) to find HCF and LCM',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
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

  let f1,f2,a,b,h;for(;;){f1={2:RI(1,4),3:RI(0,2),5:RI(0,2),7:RI(0,1)};f2={2:RI(0,3),3:RI(0,3),5:RI(0,1),7:RI(0,1)};a=PFv(f1);b=PFv(f2);h=gcd(a,b);if(a>=40&&a<=600&&b>=40&&b<=600&&a!==b&&h>1&&h!==a&&h!==b)break}
  const fh={},fl={};for(const p of [2,3,5,7]){fh[p]=Math.min(f1[p],f2[p]);fl[p]=Math.max(f1[p],f2[p])}const l=lcm(a,b);
  const both=[],oa=[],ob=[];for(const p of [2,3,5,7]){for(let i=0;i<fh[p];i++)both.push(p);for(let i=fh[p];i<f1[p];i++)oa.push(p);for(let i=fh[p];i<f2[p];i++)ob.push(p)}
  return{q:[`Here are two numbers: ${a} and ${b}.`,
   {t:'a) Write each number as a product of its prime factors.',m:2},
   {t:`b) Find the highest common factor (HCF) of ${a} and ${b}.`,m:2},
   {t:`c) Find the lowest common multiple (LCM) of ${a} and ${b}.`,m:2}],
  p:[['A','Prime factors',[`$${a} = ${PFs(f1)}$ B1`,`$${b} = ${PFs(f2)}$ B1`]],
     ['B','HCF',[`Venn diagram: ${a} only: ${oa.join(', ')||'none'};  both: ${both.join(', ')};  ${b} only: ${ob.join(', ')||'none'} M1`,`HCF = product of the shared primes (lowest powers) $= ${PFs(fh)} = ${h}$ A1`]],
     ['C','LCM',[`LCM = product of every prime in the diagram (highest powers) $= ${PFs(fl)}$ M1`,`$= ${l}$ A1`]],
     ['X','Mistakes and misconceptions',['Mixing up HCF and LCM. The HCF is never bigger than the smaller number; the LCM is never smaller than the bigger number.','Multiplying the two numbers to get the LCM. That only works when they share no prime factors.','Putting a shared prime in both outer regions of the Venn diagram as well as the middle.']]]};
}}
