{id:'g_sim1',subj:'gcse',name:'Simultaneous Equations',sub:'Solving linear simultaneous equations and problems',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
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

  let a,b,d,e,x,y;do{a=RI(2,6);b=NZ(-5,5);d=RI(1,6);e=NZ(-5,5);x=NZ(-6,8);y=NZ(-6,8)}while(a*e-b*d===0||a*e===b*d||Math.abs(b)===Math.abs(e)&&a===d);const c=a*x+b*y,f=d*x+e*y;
  let A1,C1,A2,C2,pa,pc;do{A1=RI(2,5);C1=RI(1,5);A2=RI(1,5);C2=RI(2,6);pa=RI(6,16);pc=RI(3,pa-1)}while(A1*C2-C1*A2===0);
  const [ev,ad,ch]=Pick(['cinema','adult','child'],['theme park','adult','child'],['zoo','adult','student']);
  const L=Math.abs(lcm(Math.abs(b),Math.abs(e))),mb=L/Math.abs(b),me=L/Math.abs(e),same=Math.sign(b)===Math.sign(e);
  return{q:['Show clear algebraic working.',
   {t:`a) Solve the simultaneous equations $\\;${Pl([a,'x'],[b,'y'])} = ${c}\\;$ and $\\;${Pl([d,'x'],[e,'y'])} = ${f}$`,m:4},
   {t:`b) At a ${ev}, ${A1} ${ad} tickets and ${C1} ${ch} ticket${C1>1?'s':''} cost £${A1*pa+C1*pc}. ${A2} ${ad} ticket${A2>1?'s':''} and ${C2} ${ch} tickets cost £${A2*pa+C2*pc}. Work out the cost of each ticket.`,m:4}],
  p:[['A','Elimination',[mb===1&&me===1?'The $y$ coefficients are already the same size M1':`Make the $y$ coefficients equal: multiply the first by ${mb} and the second by ${me} M1`,`${same?'Subtract':'Add'} to eliminate $y$: $${a*mb+(same?-1:1)*d*me}x = ${c*mb+(same?-1:1)*f*me}$ M1`,`$x = ${x}$ A1`,`Substitute: $y = ${y}$ A1`]],
     ['B','Tickets',[`$${A1}a + ${C1===1?'':C1}c = ${A1*pa+C1*pc}$ and $${A2===1?'':A2}a + ${C2}c = ${A2*pa+C2*pc}$ M1`,`Eliminate one letter M1`,`${ad[0].toUpperCase()+ad.slice(1)} ticket £${pa} A1`,`${ch[0].toUpperCase()+ch.slice(1)} ticket £${pc} A1`]],
     ['X','Mistakes and misconceptions',['Adding when the signs are the same (or subtracting when they differ), so nothing cancels.','Multiplying only one term of an equation instead of every term.','Not checking: substitute both values into the OTHER equation.']]]};
}}
