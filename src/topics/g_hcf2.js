{id:'g_hcf2',subj:'gcse',name:'HCF and LCM 2',sub:'HCF and LCM problems in context',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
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

  let p,q;do{p=RI(6,20);q=RI(6,20)}while(p===q||gcd(p,q)===1||lcm(p,q)>90||lcm(p,q)===Math.max(p,q));const L=lcm(p,q),h0=RI(7,9),m0=Pick(0,15,30),tm=h0*60+m0+L,tt=`${String(Math.floor(tm/60)).padStart(2,'0')}:${String(tm%60).padStart(2,'0')}`;
  let r,s;do{r=Pick(4,6,8,10,12);s=Pick(6,8,9,10,12,15,16,20)}while(r===s||lcm(r,s)===Math.max(r,s));const M=lcm(r,s);
  let x,y,H;do{H=Pick(6,8,9,12,14,15,18,24);x=H*RI(3,9);y=H*RI(3,9)}while(x===y||gcd(x,y)!==H);
  const [it1,it2]=Pick(['bread rolls','burgers'],['paper plates','paper cups'],['pens','pencils']);
  return{q:[`Answer each question, showing your working.`,
   {t:`a) Bus A leaves the station every ${p} minutes. Bus B leaves every ${q} minutes. Both buses leave at ${String(h0).padStart(2,'0')}:${String(m0).padStart(2,'0')}. When do they next leave at the same time?`,m:3},
   {t:`b) ${it1[0].toUpperCase()+it1.slice(1)} are sold in packs of ${r}. ${it2[0].toUpperCase()+it2.slice(1)} are sold in packs of ${s}. Jo wants exactly the same number of ${it1} and ${it2}. What is the smallest number of packs of each she can buy?`,m:3},
   {t:`c) Two ribbons are ${x} cm and ${y} cm long. Both are cut into pieces that are all the same length, with nothing left over. What is the longest each piece can be, and how many pieces are there altogether?`,m:3}],
  p:[['A','Buses (LCM)',[`Multiples of ${p}: ${[1,2,3,4,5,6].map(i=>p*i).join(', ')}, …; multiples of ${q}: ${[1,2,3,4,5,6].map(i=>q*i).join(', ')}, … M1`,`LCM = ${L} minutes A1`,`${String(h0).padStart(2,'0')}:${String(m0).padStart(2,'0')} + ${L} min = ${tt} A1`]],
     ['B','Packs (LCM)',[`LCM of ${r} and ${s} = ${M} M1`,`${M} ÷ ${r} = ${M/r} packs of ${it1} A1`,`${M} ÷ ${s} = ${M/s} packs of ${it2} A1`]],
     ['C','Ribbons (HCF)',[`HCF of ${x} and ${y}: $${x} = ${PFs(PF(x))}$, $${y} = ${PFs(PF(y))}$ M1`,`Longest piece = ${H} cm A1`,`${x/H} + ${y/H} = ${(x+y)/H} pieces A1`]],
     ['X','Mistakes and misconceptions',['"Same time again" and "same number of items" need the LCM; "cut into equal pieces, largest possible" needs the HCF.','Giving the LCM (the number of items) when the question asks for the number of packs.','Adding the minutes to the clock time wrongly, for example 08:45 + 30 min written as 08:75.']]]};
}}
