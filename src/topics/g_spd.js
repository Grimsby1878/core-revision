{id:'g_spd',subj:'gcse',name:'Speed, Distance and Time',sub:'Using speed = distance ÷ time with mixed units',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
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

  const t=Pick(0.5,0.75,1.25,1.5,2,2.5,3),s=RI(30,70),d=s*t,sp=RI(12,30),tm=Pick(20,30,40,45,50,75,90),d2=sp*tm/60,d3=RI(8,30)*5,s3=Pick(40,50,60,80);
  const hm=x=>{const h=Math.floor(x),m=Math.round((x-h)*60);return `${h?h+' hour'+(h>1?'s':''):''}${h&&m?' ':''}${m?m+' minutes':''}`};
  return{q:['Show your working.',
   {t:`a) A car travels ${d} km in ${hm(t)}. Work out its average speed in km/h.`,m:2},
   {t:`b) A cyclist rides at ${sp} km/h for ${tm} minutes. How far do they travel?`,m:2},
   {t:`c) A train travels ${d3} miles at an average speed of ${s3} mph. How long does the journey take? Give your answer in hours and minutes.`,m:2}],
  p:[['A','Speed',[`${hm(t)} = ${t} hours M1`,`${d} ÷ ${t} = ${Fx(s,2)} km/h A1`]],
     ['B','Distance',[`${tm} minutes = ${Fx(tm/60,4)} hours M1`,`$${sp}\\times ${Fx(tm/60,4)} = ${Fx(d2,2)}$ km A1`]],
     ['C','Time',[`${d3} ÷ ${s3} = ${Fx(d3/s3,4)} hours M1`,`${hm(d3/s3)||'0 minutes'}${Number.isInteger(d3/s3*60)?'':' (to the nearest minute)'} A1`]],
     ['X','Mistakes and misconceptions',['Writing 1 hour 30 minutes as 1.3 hours. It is 1.5 hours.','Using minutes with a speed in km/h. Change the time into hours first.','Writing 2.25 hours as 2 hours 25 minutes. 0.25 hours is 15 minutes.']]]};
}}
