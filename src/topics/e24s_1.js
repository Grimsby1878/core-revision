{id:'e24s_1',name:'Normal Distribution (Edexcel 2024 P3 Q1)',sub:'Based on Edexcel June 2024 Paper 3 (Statistics) Q1',gen(){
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

  const [obj,ev,pn,pd]=Pick(['rolls a fair six-sided die','the die lands on a six',1,6],['spins a fair five-sided spinner','the spinner lands on 5',1,5],['spins a fair spinner numbered 1 to 4','the spinner lands on 4',1,4],['rolls a fair eight-sided die','the die lands on 8',1,8]);
  const who=Pick('Xian','Priya','Tom','Leah'),p=pn/pd,n=RS(8,12,1),r=Math.max(2,Math.round(n*p)+RS(0,1,1)),q1=binP(n,p,r),q2=binC(n,p,r-1),D=RS(40,80,10),ey=D*q1,k=Math.round(ey)+RS(1,3,1),py=1-binC(D,q1,k-1),N=D*n,mu=N*p,sd=Math.sqrt(N*p*(1-p)),T=Math.round(mu+sd*RS(0.6,1.4,0.1)),z=(T+0.5-mu)/sd,pz=1-Phi(z);
  return{q:[`${who} ${obj} ${n} times. The random variable $X$ is the number of times ${ev}.`,
   {t:`a) Using a suitable distribution for $X$, find (i) $P(X = ${r})$, (ii) $P(X < ${r})$.`,m:3},
   `${who} repeats this experiment every day for ${D} days and records the number of days on which $X = ${r}$.`,
   {t:`b) Find the probability that there were at least ${k} days on which $X = ${r}$.`,m:3},
   {t:`c) Find an estimate for the total number of times ${ev} during these ${D} days.`,m:1},
   {t:`d) Use a normal approximation to estimate the probability that the total number of times ${ev} during these ${D} days is more than ${T}.`,m:4}],
  p:[['A','Binomial probabilities',[`$X \\sim B(${n}, \\tfrac{${pn}}{${pd}})$ M1`,`(i) $P(X = ${r}) = \\binom{${n}}{${r}}\\left(\\tfrac{1}{${pd}}\\right)^{${r}}\\left(\\tfrac{${pd-1}}{${pd}}\\right)^{${n-r}} = ${F(q1,4)}$ A1`,`(ii) $P(X < ${r}) = P(X \\le ${r-1}) = ${F(q2,4)}$ A1`]],
     ['B','Number of days',[`$Y \\sim B(${D}, ${F(q1,4)})$, where $Y$ is the number of days with $X = ${r}$ M1`,`$P(Y \\ge ${k}) = 1 - P(Y \\le ${k-1})$ M1`,`$= ${F(py,4)}$ A1`]],
     ['C','Estimate',[`$${N} \\times \\tfrac{1}{${pd}} = ${Sig(mu,4)}$ B1`]],
     ['D','Normal approximation',[`$S \\sim B(${N}, \\tfrac{1}{${pd}})$, approximated by $N(${Sig(mu,4)}, ${Sig(sd*sd,4)})$ M1 A1`,`$P(S > ${T}) \\approx P(W > ${T}.5)$ using a continuity correction M1`,`$= P\\left(Z > \\dfrac{${T}.5 - ${Sig(mu,4)}}{${Sig(sd,4)}}\\right) = ${F(pz,4)}$ A1`]],
     ['X','Mistakes and misconceptions',['Finding $P(X \\le r)$ when the question asks for $P(X < r)$.',`Using ${D} days as the number of trials in part (d) instead of ${N} rolls.`,'Forgetting the continuity correction, or using it the wrong way ("more than T" means $T + 0.5$).','Using the standard deviation where the variance goes in $N(\\mu, \\sigma^2)$.']]]};
}}
