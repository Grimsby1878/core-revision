{id:'g_proof',subj:'gcse',name:'Algebraic Proof',sub:'Proving results about integers, odd and even numbers',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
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

  const k=RI(2,6),c=RI(2,5);
  const bank=[
   [`Prove that the sum of any three consecutive integers is a multiple of 3.`,['Let the integers be $n$, $n + 1$, $n + 2$ M1','Sum $= 3n + 3$ M1','$= 3(n + 1)$, which is a multiple of 3 C1']],
   [`Prove that $(n + ${k})^2 - (n - ${k})^2$ is a multiple of ${4*k} for all integers $n$.`,[`$n^2 + ${2*k}n + ${k*k} - (n^2 - ${2*k}n + ${k*k})$ M1`,`$= ${4*k}n$ M1`,`${4*k}n is ${4*k} times an integer, so a multiple of ${4*k} C1`]],
   [`Prove that the difference between the squares of any two consecutive odd numbers is a multiple of 8.`,['Let the odd numbers be $2n + 1$ and $2n + 3$ M1','$(2n + 3)^2 - (2n + 1)^2 = 4n^2 + 12n + 9 - 4n^2 - 4n - 1$ M1','$= 8n + 8 = 8(n + 1)$, a multiple of 8 C1']],
   [`Prove that the product of two odd numbers is always odd.`,['Let the odd numbers be $2m + 1$ and $2n + 1$ M1','$(2m + 1)(2n + 1) = 4mn + 2m + 2n + 1$ M1','$= 2(2mn + m + n) + 1$, which is one more than an even number, so odd C1']],
   [`Prove that $(${c}n + 1)^2 - (${c}n - 1)^2$ is a multiple of 4 for all integers $n$.`,[`$${c*c}n^2 + ${2*c}n + 1 - (${c*c}n^2 - ${2*c}n + 1)$ M1`,`$= ${4*c}n$ M1`,`$= 4\\times ${c}n$, a multiple of 4 C1`]],
   [`Prove that the sum of the squares of two consecutive integers is always odd.`,['Let the integers be $n$ and $n + 1$ M1','$n^2 + (n + 1)^2 = 2n^2 + 2n + 1$ M1','$= 2(n^2 + n) + 1$, which is odd C1']],
   [`Prove that $${k}(n + ${c}) + ${k}(n - ${c})$ is always even when $n$ is an integer.`,[`$${k}n + ${k*c} + ${k}n - ${k*c}$ M1`,`$= ${2*k}n$ M1`,`$= 2(${k}n)$, a multiple of 2, so even C1`]]];
  const ch=Shuf(bank).slice(0,2);
  return{q:['Use algebra in each proof.',...ch.map(([t],i)=>({t:`${'ab'[i]}) ${t}`,m:3}))],
  p:[...ch.map(([t,w],i)=>['AB'[i],'Proof',w]),
     ['X','Mistakes and misconceptions',['Testing a few numbers. Examples are not a proof: you must use algebra for ALL integers.','Using $n$ and $n$ for two different odd numbers, which proves it only for two equal numbers.','Not writing a conclusion: show the factor (e.g. $8(n + 1)$) and say why that proves the statement.']]]};
}}
