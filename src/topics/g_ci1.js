{id:'g_ci1',subj:'gcse',name:'Compound Interest and Depreciation 1',sub:'Compound interest and comparing with simple interest',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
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

  const P=RI(10,90)*100,r=Pick(1.5,2,2.5,3,3.5,4,4.5,5),n=RI(3,6),A=P*(1+r/100)**n,S=P*r/100*n;
  const r2=Pick(2,3,4),r3=Pick(1.5,2.5,3.5),n2=RI(2,4),amt=RI(20,60)*100,Aa=amt*(1+r2/100)**n2,Bb=amt*(1+r3/100)**n2*(1+r3/100)**0;
  return{q:[`Give money answers to the nearest penny.`,
   {t:`a) £${Nt(P)} is invested for ${n} years at ${r}% per year compound interest. Work out the value of the investment at the end of the ${n} years.`,m:3},
   {t:`b) How much more is this than ${r}% per year simple interest for ${n} years would give?`,m:2},
   {t:`c) Bank X pays ${r2}% compound interest per year. Bank Y pays ${r3}% compound interest per year. Kai invests £${Nt(amt)} for ${n2} years. How much more interest does the better bank pay?`,m:3}],
  p:[['A','Compound interest',[`Multiplier $= ${Fx(1+r/100)}$ M1`,`$${P}\\times ${Fx(1+r/100)}^{${n}}$ M1`,`£${Nt(F(A,2))} A1`]],
     ['B','Compared with simple interest',[`Simple interest $= ${P}\\times ${r/100}\\times ${n} $ = £${Nt(F(S,2))}, total £${Nt(F(P+S,2))} M1`,`Difference = £${Nt(F(A-P-S,2))} A1`]],
     ['C','Comparing banks',[`X: $${amt}\\times ${Fx(1+r2/100)}^{${n2}} $ = £${Nt(F(Aa,2))} M1`,`Y: $${amt}\\times ${Fx(1+r3/100)}^{${n2}} $ = £${Nt(F(Bb,2))} M1`,`Bank ${Aa>Bb?'X':'Y'} pays £${Nt(F(Math.abs(Aa-Bb),2))} more A1`]],
     ['X','Mistakes and misconceptions',['Using simple interest (the same amount each year) when the question says compound.','Using $1.3$ instead of $1.03$ as the multiplier for 3%.','Giving the interest when the question asks for the total value, or the other way round.']]]};
}}
