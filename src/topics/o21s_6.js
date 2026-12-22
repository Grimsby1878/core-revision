{id:'o21s_6',name:'Probability (Edexcel Oct 2021 P3 Q6)',sub:'Based on Edexcel October 2021 Paper 3 (Statistics) Q6',gen(){
  const RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);let E=Ex(x);if(Math.abs(RDv(x,sf-1-E))>=10**(E+1))E++;const dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const L=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000){let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1).replace(mn,'-')+'\\times 10^{'+E+'}'}return Sig(x,sf).replace(mn,'-')};
  const P=(x,s)=>+(+x).toPrecision(s);
  const RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const KC=8.99e9,QE=1.60e-19,ME=9.11e-31,MP=1.67e-27,GG=6.67e-11,g=9.81;
  const TB=(head,rows)=>({html:'<table style="border-collapse:collapse;margin:6px 0;font-size:15px">'+'<tr>'+head.map(h=>'<th style="border:1px solid currentColor;padding:4px 10px">'+h+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(c=>'<td style="border:1px solid currentColor;padding:4px 10px;text-align:center">'+c+'</td>').join('')+'</tr>').join('')+'</table>'});
  const Phi=z=>{const t=1/(1+0.2316419*Math.abs(z)),d=0.3989422804014327*Math.exp(-z*z/2),q=d*t*(0.319381530+t*(-0.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return z>=0?1-q:q};
  const invN=p=>{let lo=-9,hi=9;for(let j=0;j<70;j++){const m=(lo+hi)/2;if(Phi(m)<p)lo=m;else hi=m}return (lo+hi)/2};
  const lnC=(n,r)=>{let s=0;for(let i=1;i<=r;i++)s+=Math.log(n-r+i)-Math.log(i);return s};
  const binP=(n,p,x)=>x<0||x>n?0:Math.exp(lnC(n,x)+x*Math.log(p)+(n-x)*Math.log(1-p)),binC=(n,p,x)=>{let s=0;for(let i=0;i<=x;i++)s+=binP(n,p,i);return Math.min(1,s)};
  const rcrit=(n,al)=>{const k=(n-4)/2,f=r=>Math.pow(Math.max(0,1-r*r),k),I=(a,b)=>{const N=2000,h=(b-a)/N;let s=f(a)+f(b);for(let i=1;i<N;i++)s+=(i%2?4:2)*f(a+i*h);return s*h/3},tot=I(0,1);let lo=0,hi=1;for(let j=0;j<40;j++){const m=(lo+hi)/2;if(I(m,1)/tot>2*al)lo=m;else hi=m}return (lo+hi)/2};
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),Fq=(n,d)=>{const k=gcd(n,d);return d/k===1?String(n/k):`\\dfrac{${n/k}}{${d/k}}`};
  const D4=x=>F(x,4),Lm=s=>String(s).split(mn).join('-');
  const SV=(w,h,body)=>({html:`<svg viewBox="0 0 ${w} ${h}" style="width:${w}px;max-width:100%;display:block;margin:6px 0" fill="none" stroke="currentColor" stroke-width="1.6" font-family="inherit" font-size="16">${body}</svg>`});
  const TX=(x,y,s,o)=>`<text x="${x}" y="${y}" fill="currentColor" stroke="none" text-anchor="middle" dominant-baseline="middle"${o?' font-style="italic"':''}>${s}</text>`;
  const venn2=(la,lb,v)=>SV(400,220,`<rect x="10" y="10" width="380" height="200"/><circle cx="150" cy="112" r="82"/><circle cx="245" cy="112" r="82"/>${TX(70,30,la,1)}${TX(325,30,lb,1)}${TX(110,112,v[0])}${TX(197,112,v[1])}${TX(285,112,v[2])}${TX(360,190,v[3])}`);
  const venn3=(la,lb,lc,v)=>SV(400,290,`<rect x="10" y="10" width="380" height="270"/><circle cx="150" cy="110" r="78"/><circle cx="245" cy="110" r="78"/><circle cx="197" cy="185" r="78"/>${TX(70,30,la,1)}${TX(325,30,lb,1)}${TX(300,262,lc,1)}${TX(118,90,v[0])}${TX(277,90,v[1])}${TX(197,225,v[2])}${TX(197,80,v[3])}${TX(150,160,v[4])}${TX(245,160,v[5])}${TX(197,135,v[6])}${TX(360,262,v[7])}`);
  const Tidy=o=>{const f=x=>typeof x==='string'?x.replace(/(^|[^\d.])1(\\mathbf|t\b)/g,'$1$2'):Array.isArray(x)?x.map(f):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,f(v)])):x;return f(o)};

  const ok=N=>{const s=[];for(let a=2;a<N;a++)for(let b=a+1;b<N;b++)if(N%(a*b)===0){const c=N/(a*b);if(c>b)s.push([a,b,c])}return s.length===1?s[0]:null};
  let N,abc;do{N=Pick(24,30,36,42,66,70,78,102,105,110);abc=ok(N)}while(!abc);const [a,b,c]=abc,lg=x=>Math.log(x)/Math.log(N),pe=lg(a)**2+lg(b)**2+lg(c)**2;
  return{q:['The discrete random variable $X$ has the probability distribution',{html:`<table style="border-collapse:collapse;margin:6px 0;font-size:15px"><tr><th style="border:1px solid currentColor;padding:4px 10px">x</th><td style="border:1px solid currentColor;padding:4px 10px">a</td><td style="border:1px solid currentColor;padding:4px 10px">b</td><td style="border:1px solid currentColor;padding:4px 10px">c</td></tr><tr><th style="border:1px solid currentColor;padding:4px 10px">P(X = x)</th><td style="border:1px solid currentColor;padding:4px 10px">log<sub>${N}</sub> a</td><td style="border:1px solid currentColor;padding:4px 10px">log<sub>${N}</sub> b</td><td style="border:1px solid currentColor;padding:4px 10px">log<sub>${N}</sub> c</td></tr></table>`},
   'where $a$, $b$ and $c$ are distinct integers with $a < b < c$, and all the probabilities are greater than zero.',
   {t:'a) Find the values of $a$, $b$ and $c$. Show your working clearly.',m:4},
   'The independent random variables $X_1$ and $X_2$ each have the same distribution as $X$.',
   {t:'b) Find $P(X_1 = X_2)$.',m:2}],
  p:[['A','Find a, b and c',[`$\\log_{${N}} a + \\log_{${N}} b + \\log_{${N}} c = 1$ M1`,`$\\log_{${N}}(abc) = 1$, so $abc = ${N}$ M1`,'All probabilities are positive, so each of $a$, $b$, $c$ is greater than 1 B1',`The only way to write ${N} as a product of three different integers greater than 1 is $${a}\\times${b}\\times${c}$, so $a = ${a}$, $b = ${b}$, $c = ${c}$ A1`]],
     ['B','Same value',[`$P(X_1 = X_2) = (\\log_{${N}} ${a})^2 + (\\log_{${N}} ${b})^2 + (\\log_{${N}} ${c})^2$ M1`,`$= ${F(pe,4)}$ A1`]],
     ['X','Mistakes and misconceptions',['Forgetting that probabilities must add to 1.','Allowing 1 as a value: $\\log 1 = 0$, which is not greater than zero.','Adding the probabilities instead of squaring each and adding in (b).']]]};
}}
