{id:'g_std1',subj:'gcse',name:'Standard Form 1',sub:'Converting and ordering numbers in standard form',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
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

  const m1=RI(11,99)/10,e1=-RI(3,6),m2=RI(101,999)/100,e2=RI(4,7),k=RI(12,95),e3=RI(3,6);
  const ord=x=>Fx(x,12),vals=Shuf([[RI(11,99)/10,RI(-4,-2)],[RI(11,99)/10,RI(-4,-2)],[RI(11,99)/10,RI(2,4)],[RI(11,99)/10,RI(2,4)]]);
  const shows=vals.map(([m,e],i)=>i%2?`${ord(m*10**e)}`:Sci(Fx(m),e)),sorted=vals.map((v,i)=>[v[0]*10**v[1],shows[i]]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  return{q:['Answer each part.',
   {t:`a) Write $${ord(m1*10**e1)}$ in standard form.`,m:1},
   {t:`b) Write $${Sci(Fx(m2),e2)}$ as an ordinary number.`,m:1},
   {t:`c) Write $${k}\\times 10^{${e3}}$ in standard form.`,m:1},
   {t:`d) Write these numbers in order of size, starting with the smallest: $${shows.join(',\\quad ')}$`,m:2}],
  p:[['A','To standard form',[`$${Sci(Fx(m1),e1)}$ B1`]],
     ['B','Ordinary number',[`$${Nc(ord(m2*10**e2))}$ B1`]],
     ['C','Proper standard form',[`$${k} = ${Fx(k/10)}\\times 10^1$, so $${Sci(Fx(k/10),e3+1)}$ B1`]],
     ['D','Ordering',[`Compare the powers of 10 first, then the numbers in front M1`,`$${sorted.join(',\\quad ')}$ A1`]],
     ['X','Mistakes and misconceptions',['Leaving a number like $36\\times 10^4$. The first number must be at least 1 and less than 10.','Getting the sign of the power wrong: small numbers (less than 1) have negative powers.','Ordering by the first number only and ignoring the powers of 10.']]]};
}}
