{id:'g_bnd1',subj:'gcse',name:'Upper and Lower Bounds 1',sub:'Bounds of perimeters, areas and differences',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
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

  const [acc,h,dp]=Pick(['the nearest cm',0.5,1],['the nearest mm',0.05,2]),Lr=dp===1?RI(8,40):RI(50,200)/10,Wr=dp===1?RI(3,Math.floor(Lr)-1):RI(20,Math.floor(Lr*10)-5)/10;
  const LU=Lr+h,LL=Lr-h,WU=Wr+h,WL=Wr-h,x=RI(150,400)/10,y=RI(20,140)/10;
  return{q:[`A rectangle has length ${F(Lr,dp-1)} cm and width ${F(Wr,dp-1)} cm, both measured to ${acc}.`,
   {t:'a) Work out the upper bound for the perimeter of the rectangle.',m:2},
   {t:'b) Work out the lower bound for the area of the rectangle.',m:2},
   {t:`c) $a = ${F(x,1)}$ and $b = ${F(y,1)}$, both correct to 1 decimal place. Work out the upper bound for $a - b$.`,m:2}],
  p:[['A','Upper bound of perimeter',[`Upper bounds: length ${Fx(LU)} cm, width ${Fx(WU)} cm B1`,`$2\\times(${Fx(LU)} + ${Fx(WU)}) = ${Fx(2*(LU+WU),3)}$ cm B1`]],
     ['B','Lower bound of area',[`Lower bounds: length ${Fx(LL)} cm, width ${Fx(WL)} cm M1`,`$${Fx(LL)}\\times ${Fx(WL)} = ${Fx(LL*WL,4)}$ cm² A1`]],
     ['C','Upper bound of a difference',[`Upper bound of $a$ minus LOWER bound of $b$: $${Fx(x+0.05)} - ${Fx(y-0.05)}$ M1`,`$= ${Fx(x-y+0.1,2)}$ A1`]],
     ['X','Mistakes and misconceptions',['Using the upper bound of both numbers for a subtraction. To make $a - b$ as big as possible, subtract the smallest $b$.','Using the full unit (1 cm) either side instead of half (0.5 cm).','Rounding the bounds before calculating. Keep the exact bounds until the end.']]]};
}}
