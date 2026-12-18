{id:'g_par1',subj:'gcse',name:'Perpendicular Lines',sub:'Gradients and equations of parallel and perpendicular lines',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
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

  const m=Pick(2,3,4,-2,-3,-4,0.5,-0.5),c=NZ(-6,6),pm=-1/m,mt=v=>Number.isInteger(v)?`${v}`:(v<0?'-':'')+'\\frac{1}{'+Math.abs(Math.round(1/v))+'}';
  let px,py;do{px=RI(-6,6);py=RI(-6,6)}while(!Number.isInteger(py-pm*px));const c2=py-pm*px;
  const a1=RI(1,5),b1=NZ(-5,5),k=Pick(1,2,3),perp=Math.random()<0.5,a2=perp?k*b1:k*a1,b2=perp?-k*a1:k*b1;
  const g1=-a1/b1,g2=-a2/b2;
  const eq=(mm,cc)=>`y = ${Number.isInteger(mm)?Pl([mm,'x'],[cc,'']):(mm<0?'-':'')+'\\frac{1}{'+Math.abs(1/mm)+'}x '+(cc===0?'':Sg(cc))}`;
  return{q:[`Line $L$ has equation $${eq(m,c)}$`,
   {t:'a) Write down the gradient of a line perpendicular to $L$.',m:1},
   {t:`b) Find the equation of the line perpendicular to $L$ that passes through $(${px}, ${py})$.`,m:3},
   {t:`c) Are the lines $${Pl([a1,'x'],[b1,'y'])} = 5$ and $${Pl([a2,'x'],[b2,'y'])} = 1$ parallel, perpendicular or neither? Show how you decide.`,m:2}],
  p:[['A','Perpendicular gradient',[`Negative reciprocal of $${mt(m)}$: $${mt(pm)}$ B1`]],
     ['B','Equation',[`$${py} = ${mt(pm)}\\times(${px}) + c$ M1`,`$c = ${c2}$ M1`,`$${eq(pm,c2)}$ A1`]],
     ['C','Comparing gradients',[`Gradients: $${Fr(-a1,b1)}$ and $${Fr(-a2,b2)}$ M1`,Math.abs(g1*g2+1)<1e-9?'They multiply to $-1$, so the lines are perpendicular C1':Math.abs(g1-g2)<1e-9?'The gradients are equal, so the lines are parallel C1':'Neither C1']],
     ['X','Mistakes and misconceptions',['Only taking the reciprocal (or only changing the sign). Perpendicular gradients multiply to $-1$.','Reading the gradient of $2x + 3y = 5$ as 2. Rearrange to $y = \\ldots$ first.','Using the original gradient instead of the perpendicular one when finding $c$.']]]};
}}
