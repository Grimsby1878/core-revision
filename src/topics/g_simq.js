{id:'g_simq',subj:'gcse',name:'Simultaneous Equations with a Quadratic',sub:'Solving a linear and a quadratic equation together',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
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

  let m,k,x1,x2;do{m=NZ(-3,3);k=NZ(-6,6);x1=NZ(-5,5);x2=NZ(-5,5)}while(x1===x2);const p=m-(x1+x2),q=k+x1*x2;
  const pts=[[1,2],[2,1],[3,4],[4,3]];let r2=25,P1,P2;[P1,P2]=Pick([[3,4],[-4,-3]],[[4,3],[-3,-4]],[[0,5],[5,0]],[[-3,4],[4,-3]]);const gm=(P2[1]-P1[1])/(P2[0]-P1[0]),gc=P1[1]-gm*P1[0];
  return{q:['Show clear algebraic working.',
   {t:`a) Solve the simultaneous equations $\\;y = ${Pl([1,'x^2'],[p,'x'],[q,''])}\\;$ and $\\;y = ${Pl([m,'x'],[k,''])}$`,m:5},
   {t:`b) Solve the simultaneous equations $\\;x^2 + y^2 = 25\\;$ and $\\;y = ${Pl([gm,'x'],[gc,''])}$`,m:5}],
  p:[['A','Line and parabola',[`$${Pl([1,'x^2'],[p,'x'],[q,''])} = ${Pl([m,'x'],[k,''])}$ M1`,`$${Pl([1,'x^2'],[p-m,'x'],[q-k,''])} = 0$ M1`,`$(x ${Sg(-x1)})(x ${Sg(-x2)}) = 0$, $x = ${x1}$ or $x = ${x2}$ M1`,`$x = ${x1}, y = ${m*x1+k}$ A1`,`$x = ${x2}, y = ${m*x2+k}$ A1`]],
     ['B','Line and circle',[`$x^2 + (${Pl([gm,'x'],[gc,''])})^2 = 25$ M1`,`$${Pl([1+gm*gm,'x^2'],[2*gm*gc,'x'],[gc*gc-25,''])} = 0$ M1`,`$x = ${P1[0]}$ or $x = ${P2[0]}$ M1`,`$(${P1[0]}, ${P1[1]})$ and $(${P2[0]}, ${P2[1]})$ A2`]],
     ['X','Mistakes and misconceptions',['Squaring the bracket as $(mx + c)^2 = m^2x^2 + c^2$, missing the middle term.','Finding the $x$ values but not the matching $y$ values.','Pairing each $x$ with the wrong $y$. Substitute each $x$ into the LINEAR equation.']]]};
}}
