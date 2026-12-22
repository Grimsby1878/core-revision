{id:'o20s_2',name:'Correlation (Edexcel Oct 2020 P3 Q2)',sub:'Based on Edexcel October 2020 Paper 3 (Statistics) Q2',gen(){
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

  const neg=Pick(true,false),n=Pick(20,25,30,35,40),cv=rcrit(n,0.025),r=+(Pick(1,-1)*(Math.random()<0.6?cv+RS(0.03,0.2,0.001):cv-RS(0.03,0.12,0.001))).toFixed(3),sg=Math.abs(r)>cv,pl=Pick('Heathrow','Hurn','Leeming','Camborne');
  let d=`<line x1="30" y1="170" x2="300" y2="170"/><line x1="30" y1="170" x2="30" y2="10"/>`;for(let i=0;i<15;i++){const x=RS(0,1,0.01),y=Math.max(0.03,Math.min(0.97,(neg?1-x:x)*0.8+0.1+RS(-0.12,0.12,0.01))),px=40+x*250,py=165-y*150;d+=`<path d="M${px-4} ${py-4} L${px+4} ${py+4} M${px-4} ${py+4} L${px+4} ${py-4}"/>`}d+=TX(305,172,'x',1)+TX(30,6,'y',1);
  return{q:['A random sample of 15 days is taken from the large data set. The scatter diagram shows two of the variables for these days.',SV(320,185,d),
   {t:'a) Describe the correlation.',m:1},
   `Stav believes that there is a correlation between Daily Total Sunshine and Daily Maximum Relative Humidity at ${pl}. For a random sample of ${n} days he finds the product moment correlation coefficient is $r = ${Lm(r)}$.`,
   {t:'b) State the units used in the large data set for (i) Daily Total Sunshine, (ii) Daily Maximum Relative Humidity.',m:1},
   {t:'c) Carry out a suitable test of Stav\'s belief at the 5% level of significance. State your hypotheses and your critical value.',m:3},
   `On a random day at ${pl} the Daily Maximum Relative Humidity was ${r<0?RS(94,99,1):RS(60,70,1)}%.`,
   {t:'d) Comment on the number of hours of sunshine you would expect on that day, giving a reason.',m:1}],
  p:[['A','Describe',[`${neg?'Negative':'Positive'} correlation B1`]],
     ['B','Units',['(i) hours (to 1 d.p.) (ii) percentage (%) B1']],
     ['C','Test',['$H_0: \\rho = 0$, $H_1: \\rho \\ne 0$ B1',`Critical values $\\pm ${F(cv,4)}$ M1`,sg?`$|${Lm(r)}| > ${F(cv,4)}$: reject $H_0$; there is evidence of a correlation, so Stav's belief is supported A1`:`$|${Lm(r)}| < ${F(cv,4)}$: do not reject $H_0$; insufficient evidence of a correlation A1`]],
     ['D','Comment',[sg?(r<0?'Few hours of sunshine: there is evidence of negative correlation, so high humidity goes with less sunshine B1':'More hours of sunshine than usual would be expected, as the correlation found is positive (but humidity here is low, so expect fewer hours) B1'):'No prediction can be made: there is no evidence of correlation, so humidity tells us nothing about sunshine B1']],
     ['X','Mistakes and misconceptions',['Using a one-tailed critical value when the belief is just "a correlation".','Writing hypotheses in terms of $r$ instead of $\\rho$.','Making a prediction when the test found no evidence of correlation.']]]};
}}
