{id:'g_fadd1',subj:'gcse',name:'Adding and Subtracting Fractions',sub:'Mixed numbers and fraction problems',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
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

  const pf=()=>{let d,n;do{d=RI(2,12);n=RI(1,d-1)}while(gcd(n,d)>1);return[n,d]};
  let A,B;do{A=pf();B=pf()}while(A[1]===B[1]||lcm(A[1],B[1])>60);const w1=RI(1,5),w2=RI(1,4),X=Fa([w1,1],A),Y=Fa([w2,1],B),S=Fa(X,Y);
  let C,D;do{C=pf();D=pf()}while(C[1]===D[1]||lcm(C[1],D[1])>60||C[0]/C[1]>=D[0]/D[1]);const w3=RI(4,8),w4=RI(1,w3-2),U=Fa([w3,1],C),V=Fa([w4,1],D),Df=Fs(U,V);
  let E,G;do{E=pf();G=pf()}while(E[1]===G[1]||E[0]/E[1]+G[0]/G[1]>=0.95||lcm(E[1],G[1])>40);const left=Fs([1,1],Fa(E,G)),[who,on1,on2]=Pick(['Sam','rent','food'],['Priya','a phone','clothes'],['Leon','travel','games']);
  const lc=(a,b)=>lcm(a[1],b[1]),eq=(a,m)=>`\\dfrac{${a[0]*m/a[1]}}{${m}}`;
  const m1=lc(X,Y),m2=lc(U,V),m3=lc(E,G);
  return{q:[`Give each answer as a fraction or mixed number in its simplest form.`,
   {t:`a) Work out $${Mx(X)} + ${Mx(Y)}$`,m:3},
   {t:`b) Work out $${Mx(U)} - ${Mx(V)}$`,m:3},
   {t:`c) ${who} spends $${Fl(E)}$ of their money on ${on1} and $${Fl(G)}$ on ${on2}. What fraction of the money is left?`,m:2}],
  p:[['A','Adding',[`Improper fractions: $${Fl(X)} + ${Fl(Y)}$ M1`,`Common denominator ${m1}: $${eq(X,m1)} + ${eq(Y,m1)} = ${eq(S,m1)}$ M1`,`$= ${Mx(S)}$ A1`]],
     ['B','Subtracting',[`Improper fractions: $${Fl(U)} - ${Fl(V)}$ M1`,`Common denominator ${m2}: $${eq(U,m2)} - ${eq(V,m2)} = ${eq(Df,m2)}$ M1`,`$= ${Mx(Df)}$ A1`]],
     ['C','Fraction left',[`$${Fl(E)} + ${Fl(G)} = ${eq(E,m3)} + ${eq(G,m3)} = ${Fl(Fa(E,G))}$ M1`,`$1 - ${Fl(Fa(E,G))} = ${Fl(left)}$ A1`]],
     ['X','Mistakes and misconceptions',['Adding the denominators as well as the numerators: $\\tfrac{1}{3} + \\tfrac{1}{4}$ is not $\\tfrac{2}{7}$.','Changing the denominator without multiplying the numerator by the same number.','With mixed numbers, subtracting the fraction parts the wrong way round when the second fraction is bigger. Converting to improper fractions avoids this.']]]};
}}
