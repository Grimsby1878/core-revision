{id:'g_dpe',subj:'gcse',name:'Direct Proportion Equations',sub:'Forming and using equations for y ∝ x, x², x³ or √x',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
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

  const [pw,lab,f]=Pick([2,'the square of $x$',x=>x*x],[3,'the cube of $x$',x=>x**3],[0.5,'the square root of $x$',x=>Math.sqrt(x)],[1,'$x$',x=>x]);
  const x1=pw===0.5?Pick(4,9,16,25):RI(2,5),k=RI(2,9)*Pick(1,1,0.5),y1=k*f(x1),x2=pw===0.5?Pick(36,49,64,81,100):RI(6,10),y3=k*f(pw===0.5?Pick(...[4,9,16,25,36].filter(v=>v!==x1)):Pick(...[2,3,4,5,6].filter(v=>v!==x1)));
  const ex=pw===1?'x':pw===0.5?'\\sqrt{x}':`x^{${pw}}`,inv=v=>pw===1?v/k:pw===2?Math.sqrt(v/k):pw===3?Math.cbrt(v/k):(v/k)**2;
  return{q:[`$y$ is directly proportional to ${lab}. When $x = ${x1}$, $y = ${Fx(y1)}$.`,
   {t:'a) Find a formula for $y$ in terms of $x$.',m:3},
   {t:`b) Find $y$ when $x = ${x2}$.`,m:1},
   {t:`c) Find $x$ when $y = ${Fx(y3)}$ (with $x > 0$).`,m:2}],
  p:[['A','Formula',[`$y = k${ex}$ M1`,`$${Fx(y1)} = k\\times ${pw===0.5?'\\sqrt{'+x1+'}':pw===1?x1:x1+'^{'+pw+'}'}$, $k = ${Fx(k)}$ M1`,`$y = ${Fx(k)}${ex}$ A1`]],
     ['B','Finding y',[`$y = ${Fx(k)}\\times ${pw===0.5?'\\sqrt{'+x2+'}':pw===1?x2:x2+'^{'+pw+'}'} = ${Fx(k*f(x2),3)}$ B1`]],
     ['C','Finding x',[`$${pw===1?'x':pw===0.5?'\\sqrt{x}':`x^{${pw}}`} = ${Fx(y3)}\\div ${Fx(k)} = ${Fx(y3/k,4)}$ M1`,`$x = ${Fx(inv(y3),3)}$ A1`]],
     ['X','Mistakes and misconceptions',['Writing $y = x^2 + k$ instead of $y = kx^2$.','Forgetting to square (or cube) the value of $x$ when finding $k$.','In part c, forgetting to undo the power at the end (take the square root or cube root).']]]};
}}
