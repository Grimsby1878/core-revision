{id:'e24s_2',name:'Regression and Correlation (Edexcel 2024 P3 Q2)',sub:'Based on Edexcel June 2024 Paper 3 (Statistics) Q2',gen(){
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

  let ts,hs,b,a,r,kk,A0,c0,ok=false;
  while(!ok){kk=RS(2.5,4.5,0.5);A0=RS(36,46,1);c0=RS(0.8,1.4,0.1);ts=[1,1.5,2,2.5,3.5,4.5,5,6.5,7,8.5].map(t=>RDv(t+Pick(0,0,0.5)*0,1));hs=ts.map(t=>Math.round(A0-c0*(t-kk)**2+RS(-1.5,1.5,0.5)));
    const n=ts.length,mt=ts.reduce((s,x)=>s+x,0)/n,mh=hs.reduce((s,x)=>s+x,0)/n,Sxy=ts.reduce((s,x,i)=>s+(x-mt)*(hs[i]-mh),0),Sxx=ts.reduce((s,x)=>s+(x-mt)**2,0),Syy=hs.reduce((s,y)=>s+(y-mh)**2,0);
    b=Sxy/Sxx;a=mh-b*mt;r=Sxy/Math.sqrt(Sxx*Syy);ok=r<-0.25&&r>-0.85&&Math.min(...hs)>3&&Math.max(...hs)<50}
  const n=10,us=ts.map(t=>(t-kk)**2),mu_=us.reduce((s,x)=>s+x,0)/n,mh=hs.reduce((s,x)=>s+x,0)/n,Suh=us.reduce((s,x,i)=>s+(x-mu_)*(hs[i]-mh),0),Suu=us.reduce((s,x)=>s+(x-mu_)**2,0),b2=Suh/Suu,a2=mh-b2*mu_;
  const cv=rcrit(n,0.05),rr=+r.toFixed(3),sig=Math.abs(rr)>cv,[who,thing,hv]=Pick(['Amar','the flight of a bird from its nest','height above the ground'],['Bea','the path of a ball thrown in a sports hall','height above the floor'],['Chen','a drone flying a test route','height above the ground']);
  const W=320,Hh=220,sx=t=>40+t*30,sy=h=>Hh-25-h*3.6;let d=`<line x1="40" y1="${Hh-25}" x2="${W}" y2="${Hh-25}"/><line x1="40" y1="${Hh-25}" x2="40" y2="10"/>`;
  for(let t=1;t<=9;t++)d+=`<line x1="${sx(t)}" y1="${Hh-25}" x2="${sx(t)}" y2="${Hh-20}"/>${TX(sx(t),Hh-10,t)}`;for(let h=10;h<=50;h+=10)d+=`<line x1="36" y1="${sy(h)}" x2="40" y2="${sy(h)}"/>${TX(24,sy(h),h)}`;
  ts.forEach((t,i)=>{const x=sx(t),y=sy(hs[i]);d+=`<path d="M${x-4} ${y-4} L${x+4} ${y+4} M${x-4} ${y+4} L${x+4} ${y-4}"/>`});d+=TX(W-6,Hh-10,'t',1)+TX(52,14,'h',1);
  return{q:[`${who} is studying ${thing}. The ${hv}, $h$ metres, is measured at time $t$ seconds for ${n} values of $t$. The regression line of $h$ on $t$ is $h = ${F(a,1)} - ${F(-b,2)}t$.`,
   {t:'a) Interpret the gradient of this line.',m:1},
   `The product moment correlation coefficient between $h$ and $t$ is $${Lm(F(rr,3))}$.`,
   {t:'b) Test whether there is evidence of a negative correlation between $h$ and $t$. State your hypotheses clearly, use a 5% level of significance and state the critical value used.',m:3},
   'A scatter diagram of the data is shown.',SV(W+10,Hh,d),
   {t:`c) With reference to the scatter diagram, state, giving a reason, whether the line $h = ${F(a,1)} - ${F(-b,2)}t$ is a suitable model for these data.`,m:1},
   `An improved model uses $u = (t - k)^2$, where $k$ is a constant, giving $h = ${F(a2,1)} - ${F(-b2,2)}u$.`,
   {t:'d) Choose a suitable value for $k$ and write the improved model for $h$ in terms of $t$ only.',m:1}],
  p:[['A','Gradient',[`For each extra second, the ${hv} decreases by ${F(-b,2)} m on average B1`]],
     ['B','PMCC test',[`$H_0: \\rho = 0$, $H_1: \\rho < 0$ B1`,`Critical value $-${F(cv,4)}$ (n = ${n}, 5% one-tail) M1`,sig?`$${Lm(F(rr,3))} < -${F(cv,4)}$, so reject $H_0$: there is evidence of a negative correlation between $h$ and $t$ A1`:`$${Lm(F(rr,3))} > -${F(cv,4)}$, so do not reject $H_0$: there is not enough evidence of a negative correlation between $h$ and $t$ A1`]],
     ['C','Suitability',[`Not suitable: the points follow a curve (the ${hv} rises and then falls), not a straight line B1`]],
     ['D','Improved model',[`The curve is highest at about $t = ${kk}$, so take $k = ${kk}$ (accept a value close to where the points peak): $h = ${F(a2,1)} - ${F(-b2,2)}(t - ${kk})^2$ B1`]],
     ['X','Mistakes and misconceptions',['Writing hypotheses in terms of $r$ instead of $\\rho$.','Using the two-tailed critical value when $H_1$ is one-tailed.','Saying "there is no correlation" instead of "insufficient evidence of correlation".','Thinking a PMCC close to 0 means there is no relationship: there may be a non-linear one.']]]};
}}
