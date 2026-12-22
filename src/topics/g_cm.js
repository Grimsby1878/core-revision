{id:'g_cm',subj:'gcse',name:'Compound Measures and Rates',sub:'Rates of flow, unit changes and mixed compound measure problems',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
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
  const Pl=(...ts)=>{let s='';for(const [c,v] of ts){if(c===0)continue;const a=Math.abs(c),co=(a===1&&v)?'':Fx(a);s+=(s?(c<0?' - ':' + '):(c<0?'-':''))+co+v}return s||'0'};
  const Sg=v=>v<0?`- ${-v}`:`+ ${v}`,Bk=(a,b,v='x')=>`(${Pl([a,v],[b,''])})`,NZ=(a,b)=>{let v;do{v=RI(a,b)}while(v===0);return v};
  const Od=n=>n+((n%100>=11&&n%100<=13)?'th':({1:'st',2:'nd',3:'rd'}[n%10]||'th'));

  const kmh=Pick(36,54,72,90,108),ms=Pick(5,10,15,20,25),V=RI(12,40)*50,r=Pick(5,8,10,12,15,20,25),mins=Math.round(V/r),hmS=mins<60?`${mins} minutes`:`${Math.floor(mins/60)} hour${Math.floor(mins/60)===1?'':'s'}${mins%60?' '+(mins%60)+' minutes':''}`;
  const sA=RI(40,70),tA=Pick(1,1.5,2),sB=RI(30,60),tB=Pick(0.5,1,1.5),av=(sA*tA+sB*tB)/(tA+tB);
  return{q:['Show your working.',
   {t:`a) Change ${kmh} km/h into m/s.`,m:2},
   {t:`b) Change ${ms} m/s into km/h.`,m:2},
   {t:`c) A tank holds ${V} litres. Water flows in at ${r} litres per minute. How long does it take to fill the empty tank? Give your answer in hours and minutes.`,m:2},
   {t:`d) A car travels at ${sA} km/h for ${tA} hour${tA===1?'':'s'}, then at ${sB} km/h for ${tB} hour${tB===1?'':'s'}. Work out its average speed for the whole journey.`,m:3}],
  p:[['A','km/h to m/s',[`${kmh} km/h = ${kmh*1000} m per 3600 s M1`,`${kmh*1000} ÷ 3600 = ${Fx(kmh/3.6,3)} m/s A1`]],
     ['B','m/s to km/h',[`${ms} × 3600 = ${ms*3600} m per hour M1`,`= ${Fx(ms*3.6)} km/h A1`]],
     ['C','Filling time',[`${V} ÷ ${r} = ${Fx(V/r,3)} minutes M1`,`${hmS}${Number.isInteger(V/r)?'':' (to the nearest minute)'} A1`]],
     ['D','Average speed',[`Distances: ${Fx(sA*tA)} km and ${Fx(sB*tB)} km M1`,`Total ${Fx(sA*tA+sB*tB)} km in ${Fx(tA+tB)} hours M1`,`${Fx(av,2)} km/h A1`]],
     ['X','Mistakes and misconceptions',['Averaging the two speeds. Average speed = TOTAL distance ÷ TOTAL time.','Multiplying by 60 only once when changing km/h to m/s. There are 3600 seconds in an hour.','Writing 1.6 hours as 1 hour 6 minutes.']]]};
}}
