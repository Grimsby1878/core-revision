{id:'g_rat1',subj:'gcse',name:'Rationalising Denominators',sub:'Removing a single surd from the denominator',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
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

  const simp=n=>{let k=1;for(let i=2;i*i<=n;i++)while(n%(i*i)===0){n/=i*i;k*=i}return[k,n]};
  const SRf=(num,den,m)=>{const [n,d]=Fn(num,den);const s=m===1?`${n}`:`${n===1?'':n}\\sqrt{${m}}`;return d===1?s:`\\dfrac{${s}}{${d}}`};
  const b=Pick(2,3,5,6,7,10,11),a=Math.random()<0.5?b*RI(1,4):RI(1,9);
  const b2=Pick(2,3,5,7),c=RI(2,5),a2=RI(1,12);
  let x,y;do{x=Pick(2,3,5,6,7,10);y=Pick(2,3,5,6,7,8,10,12)}while(x===y||simp(x*y)[1]===1);const [ks,ms]=simp(x*y);
  return{q:['Rationalise the denominator of each expression and simplify fully.',
   {t:`a) $\\dfrac{${a}}{\\sqrt{${b}}}$`,m:2},
   {t:`b) $\\dfrac{${a2}}{${c}\\sqrt{${b2}}}$`,m:2},
   {t:`c) $\\dfrac{\\sqrt{${x}}}{\\sqrt{${y}}}$`,m:2}],
  p:[['A','Single surd',[`$\\dfrac{${a}}{\\sqrt{${b}}}\\times\\dfrac{\\sqrt{${b}}}{\\sqrt{${b}}} = \\dfrac{${a}\\sqrt{${b}}}{${b}}$ M1`,`$= ${SRf(a,b,b)}$ A1`]],
     ['B','Surd with a number in front',[`$\\times\\dfrac{\\sqrt{${b2}}}{\\sqrt{${b2}}}$: $\\dfrac{${a2===1?'':a2}\\sqrt{${b2}}}{${c*b2}}$ M1`,`$= ${SRf(a2,c*b2,b2)}$ A1`]],
     ['C','Surd over surd',[`$\\dfrac{\\sqrt{${x}}\\sqrt{${y}}}{${y}} = \\dfrac{\\sqrt{${x*y}}}{${y}}$ M1`,`$= ${SRf(ks,y,ms)}$ A1`]],
     ['X','Mistakes and misconceptions',['Multiplying only the bottom by $\\sqrt{b}$. Top and bottom must both be multiplied.','Thinking $\\sqrt{5}\\times\\sqrt{5} = 25$. It is 5.','Not simplifying at the end, e.g. leaving $\\tfrac{6\\sqrt{3}}{3}$ instead of $2\\sqrt{3}$.']]]};
}}
