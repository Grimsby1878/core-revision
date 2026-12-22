{id:'g_rev1',subj:'gcse',name:'Reverse Percentages',sub:'Finding the original amount',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const Shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>a/gcd(a,b)*b;
  const RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5+1e-9)/10**d;
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?'-':'')+Math.abs(v).toFixed(d)};
  const Fx=(x,d=6)=>{let s=F(x,d);if(s.includes('.'))s=s.replace(/0+$/,'').replace(/\.$/,'');return s==='-0'?'0':s};
  const Nc=x=>{const s=String(x),[i,f]=s.split('.');return (i.replace(/^-/,'').length<5?i:i.replace(/\B(?=(\d{3})+(?!\d))/g,'{,}'))+(f!==undefined?'.'+f:'')};
  const Nt=x=>Nc(x).replace(/\{,\}/g,','),Mo=x=>'£'+Nt(F(x,2)),Mz=x=>Math.abs(x-Math.round(x))<1e-9?Nt(String(Math.round(x))):Nt(F(x,2));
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

  const o1=RI(6,60)*20,p=Pick(4,5,8,10,12,15,20,25),n1=o1*(100+p)/100;
  const o2=RI(6,50)*20,q=Pick(10,15,20,25,30,35,40),n2=o2*(100-q)/100;
  const o3=RI(10,90)*5,n3=o3*1.2;
  const [it1,it2,it3]=[Pick('A house rent','A gym membership','A season ticket'),Pick('a coat','a bike','a television'),Pick('a washing machine','a laptop','a sofa')];
  return{q:['Show your working for each part.',
   {t:`a) ${it1} went up by ${p}%. It now costs £${Mz(n1)}. What did it cost before the increase?`,m:3},
   {t:`b) In a sale, prices are reduced by ${q}%. The sale price of ${it2} is £${Mz(n2)}. Work out the price before the sale.`,m:3},
   {t:`c) The price of ${it3} is £${Mz(n3)}, including VAT at 20%. Work out the price without VAT.`,m:2}],
  p:[['A','After an increase',[`£${Mz(n1)} is ${100+p}% of the original M1`,`$${Fx(n1,2)} \\div ${Fx(1+p/100)}$ M1`,`£${Mz(o1)} A1`]],
     ['B','After a decrease',[`£${Mz(n2)} is ${100-q}% of the original M1`,`$${Fx(n2,2)} \\div ${Fx(1-q/100)}$ M1`,`£${Mz(o2)} A1`]],
     ['C','Removing VAT',[`$${Fx(n3,2)} \\div 1.2$ M1`,`£${Mz(o3)} A1`]],
     ['X','Mistakes and misconceptions',['Taking the percentage off the new price. The percentage is of the ORIGINAL amount, so you must divide by the multiplier.','Dividing by 0.2 or 1.02 for a 20% increase. The multiplier is 1.2.','Not checking: increase your answer by the percentage and you should get back to the price given.']]]};
}}
