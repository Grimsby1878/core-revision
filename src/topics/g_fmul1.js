{id:'g_fmul1',subj:'gcse',name:'Multiplying and Dividing Fractions',sub:'Mixed numbers, multiplying, dividing and sharing lengths',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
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

  const pf=()=>{let d,n;do{d=RI(2,9);n=RI(1,d-1)}while(gcd(n,d)>1);return[n,d]};
  const X=Fa([RI(1,4),1],pf()),Y=Fa([RI(1,3),1],pf()),P=Fm(X,Y);
  let U,V,Q;do{U=Fa([RI(2,6),1],pf());V=Fa([RI(1,3),1],pf());Q=Fd(U,V)}while(Q[1]===1);
  let Ln,pc,k,rem;do{Ln=Fa([RI(4,9),1],pf());pc=pf();k=Math.floor(Ln[0]*pc[1]/(Ln[1]*pc[0]));rem=Fs(Ln,Fm([k,1],pc))}while(rem[0]===0||k<3||k>30);
  return{q:[`Give each answer as a mixed number in its simplest form where possible.`,
   {t:`a) Work out $${Mx(X)} \\times ${Mx(Y)}$`,m:3},
   {t:`b) Work out $${Mx(U)} \\div ${Mx(V)}$`,m:3},
   {t:`c) A plank is $${Mx(Ln)}$ m long. Pieces $${Fl(pc)}$ m long are cut from it. How many pieces can be cut, and what length is left over?`,m:3}],
  p:[['A','Multiplying',[`$${Fl(X)} \\times ${Fl(Y)}$ M1`,`$= \\dfrac{${X[0]*Y[0]}}{${X[1]*Y[1]}}$ M1`,`$= ${Mx(P)}$ A1`]],
     ['B','Dividing',[`$${Fl(U)} \\div ${Fl(V)} = ${Fl(U)} \\times \\dfrac{${V[1]}}{${V[0]}}$ M1`,`$= \\dfrac{${U[0]*V[1]}}{${U[1]*V[0]}}$ M1`,`$= ${Mx(Q)}$ A1`]],
     ['C','Pieces',[`$${Mx(Ln)} \\div ${Fl(pc)} = ${Fl(Ln)} \\times \\dfrac{${pc[1]}}{${pc[0]}} = ${Mx(Fd(Ln,pc))}$ M1`,`${k} whole pieces A1`,`Left over: $${Fl(Ln)} - ${k}\\times ${Fl(pc)} = ${Fl(rem)}$ m A1`]],
     ['X','Mistakes and misconceptions',['Multiplying the whole numbers and the fractions separately: $2\\tfrac{1}{2}\\times 3\\tfrac{1}{3}$ is not $6\\tfrac{1}{6}$.','Flipping the first fraction instead of the second when dividing.','In part c, giving the remainder as a number of pieces instead of a length in metres.']]]};
}}
