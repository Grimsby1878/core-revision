{id:'o20s_5',name:'Normal Distribution (Edexcel Oct 2020 P3 Q5)',sub:'Based on Edexcel October 2020 Paper 3 (Statistics) Q5',gen(){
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

  const mu=Pick(8,10,12,15),sg=Pick(3,4,5),xa=mu+RS(4,7,1),n=Pick(16,20,25,30),xb=RDv(mu+sg/Math.sqrt(n)*RS(1.2,2.4,0.1),1),pv=1-Phi((xb-mu)/(sg/Math.sqrt(n))),rej=pv<0.05;
  const m2=Pick(4,5,6),s2=Pick(3,3.5,4),lo=Pick(1,2),pl=Phi((lo-m2)/s2),p0=Phi((0-m2)/s2),cond=(pl-p0)/(1-p0),tgt=pl+0.5*(1-pl),med=m2+s2*invN(tgt);
  return{q:[`A health centre claims that the time a doctor spends with a patient can be modelled by a normal distribution with mean ${mu} minutes and standard deviation ${sg} minutes.`,
   {t:`a) Find the probability that a randomly chosen appointment lasts more than ${xa} minutes.`,m:1},
   `Some patients say the mean time is more than ${mu} minutes. A random sample of ${n} appointments has mean ${xb} minutes.`,
   {t:'b) Test, at the 5% significance level, whether there is evidence to support the patients\' claim. State your hypotheses clearly.',m:4},
   `The time a dentist spends on a routine appointment, $T$ minutes, is modelled by $T \\sim N(${m2}, ${s2}^2)$.`,
   {t:`c) (i) Find $P(T < ${lo})$. (ii) Find $P(T < ${lo} \\mid T > 0)$. (iii) Hence explain why this model may not be suitable.`,m:5},
   `The dentist suggests a refined model which only includes values of $T > ${lo}$.`,
   {t:'d) Find the median time for a routine appointment using this new model, to 1 decimal place.',m:5}],
  p:[['A','Probability',[`$P(X > ${xa}) = ${F(1-Phi((xa-mu)/sg),4)}$ B1`]],
     ['B','Test',[`$H_0: \\mu = ${mu}$, $H_1: \\mu > ${mu}$ B1`,`$\\bar{X} \\sim N\\left(${mu}, \\dfrac{${sg}^2}{${n}}\\right)$ M1`,`$P(\\bar{X} \\ge ${xb}) = ${F(pv,4)}$ A1`,rej?`$${F(pv,4)} < 0.05$: reject $H_0$; there is evidence to support the claim A1`:`$${F(pv,4)} > 0.05$: do not reject $H_0$; insufficient evidence to support the claim A1`]],
     ['C','Dentist model',[`(i) $P(T < ${lo}) = ${F(pl,4)}$ B1`,`(ii) $\\dfrac{P(0 < T < ${lo})}{P(T > 0)} = \\dfrac{${F(pl-p0,4)}}{${F(1-p0,4)}}$ M1 M1`,`$= ${F(cond,4)}$ A1`,`(iii) The model gives $P(T < 0) = ${F(p0,4)}$, but a time cannot be negative B1`]],
     ['D','Median',[`Need $P(T < m \\mid T > ${lo}) = 0.5$ M1`,`$P(${lo} < T < m) = 0.5\\times${F(1-pl,4)}$ M1`,`$P(T < m) = ${F(pl,4)} + ${F(0.5*(1-pl),4)} = ${F(tgt,4)}$ A1`,`$\\dfrac{m - ${m2}}{${s2}} = ${F(invN(tgt),4)}$ M1`,`$m = ${F(med,1)}$ minutes A1`]],
     ['X','Mistakes and misconceptions',['Using $\\sigma$ rather than $\\sigma/\\sqrt{n}$ for the sample mean.','Finding the median of the original model ($'+m2+'$) rather than of the refined model.','Using $P(T < '+lo+')$ in the numerator of (c)(ii) without removing the negative part.']]]};
}}
