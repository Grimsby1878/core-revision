{id:'g_rnd2',subj:'gcse',name:'Rounding 2',sub:'Estimating calculations by rounding to 1 significant figure',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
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

  let A,B,C,E;do{A=RI(2,9)*Pick(1,10,100);B=RI(2,9)*Pick(0.1,1,10);C=Pick(2,4,5)*Pick(0.1,1,10);E=A*B/C}while(Math.abs(E*100-Math.round(E*100))>1e-6||E>5000||E<1);
  const over=Math.random()<0.5,nudge=(x,up)=>{const e=Math.floor(Math.log10(x)+1e-9),u=10**e,d=RI(5,35)/100*u;return RDv(up?x+d:x-d,6)};
  const a=nudge(A,!over),b=nudge(B,!over),c=nudge(C,over),ex=a*b/c;
  const s=x=>Fx(x,6);
  return{q:[`$$\\dfrac{${s(a)} \\times ${s(b)}}{${s(c)}}$$`,
   {t:'a) By rounding each number to 1 significant figure, find an estimate for the value of this calculation.',m:3},
   {t:'b) Is your answer to part a an overestimate or an underestimate? Give a reason.',m:1},
   {t:'c) Use a calculator to work out the exact value, correct to 3 significant figures.',m:1}],
  p:[['A','Estimate',[`$${s(a)} \\approx ${s(A)}$, $${s(b)} \\approx ${s(B)}$, $${s(c)} \\approx ${s(C)}$ M1`,`$\\dfrac{${s(A)} \\times ${s(B)}}{${s(C)}} = \\dfrac{${s(A*B)}}{${s(C)}}$ M1`,`$= ${s(E)}$ A1`]],
     ['B','Over or under',[over?'Overestimate: both numbers on the top were rounded up and the number on the bottom was rounded down C1':'Underestimate: both numbers on the top were rounded down and the number on the bottom was rounded up C1']],
     ['C','Exact value',[`$${Sig(ex,3)}$ B1`]],
     ['X','Mistakes and misconceptions',['Rounding to 1 decimal place instead of 1 significant figure.','Rounding 0.48 to 0 or 0.4. To 1 s.f. it is 0.5.','Thinking that rounding the bottom of a fraction up makes the answer bigger. Dividing by a bigger number gives a smaller answer.']]]};
}}
