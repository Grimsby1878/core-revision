{id:'e23s_4',name:'Hypothesis Testing (Edexcel 2023 P3 Q4)',sub:'Based on Edexcel June 2023 Paper 3 (Statistics) Q4',gen(){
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

  const mu=RS(170,180,0.1),sg=RS(5.5,8,0.1),h=RDv(mu+sg*RS(0.4,1.2,0.1),0),ph=1-Phi((h-mu)/sg),n=RS(30,70,1),dx=RDv(Pick(1,-1)*sg/Math.sqrt(n)*RS(1.2,2.6,0.1),1),xb=RDv(mu+dx,1),z=(xb-mu)/(sg/Math.sqrt(n)),pv=2*(1-Phi(Math.abs(z))),rej=Math.abs(z)>1.96;
  const [who,thing]=Pick(['adult men','heights'],['adult women','heights'],['newborn calves','masses']);
  return{q:[`The heights of adult men in region A of a country are normally distributed with mean ${mu.toFixed(1)} cm and standard deviation ${sg} cm.`,
   {t:`a) Find the proportion of these men who are taller than ${h} cm.`,m:1},
   `A student claims that the mean height of adult men in region B is different from region A. A random sample of ${n} adult men from region B has mean height ${xb.toFixed(1)} cm. The student assumes the standard deviation in region B is also ${sg} cm.`,
   {t:'b) Use a suitable test, at the 5% level of significance, to assess the student\'s claim. State your hypotheses clearly.',m:5},
   {t:'c) Find the p-value for the test in part (b).',m:1}],
  p:[['A','Proportion',[`$P(H > ${h}) = ${F(ph,4)}$ B1`]],
     ['B','Test for the mean',[`$H_0: \\mu = ${mu.toFixed(1)}$, $H_1: \\mu \\ne ${mu.toFixed(1)}$ B1`,`$\\bar{H} \\sim N\\left(${mu.toFixed(1)}, \\dfrac{${sg}^2}{${n}}\\right)$ M1`,`$z = \\dfrac{${xb.toFixed(1)} - ${mu.toFixed(1)}}{${sg}/\\sqrt{${n}}} = ${Lm(F(z,3))}$ (or $P(\\bar{H} ${xb>mu?'>':'<'} ${xb.toFixed(1)}) = ${F(pv/2,4)}$) M1 A1`,rej?`$|z| > 1.96$ (or $${F(pv/2,4)} < 0.025$), so reject $H_0$: there is evidence that the mean height in region B is different A1`:`$|z| < 1.96$ (or $${F(pv/2,4)} > 0.025$), so do not reject $H_0$: there is insufficient evidence that the mean height in region B is different A1`]],
     ['C','p-value',[`p-value $= 2 \\times ${F(pv/2,4)} = ${F(pv,4)}$ B1`]],
     ['X','Mistakes and misconceptions',['Using $\\sigma$ instead of $\\sigma/\\sqrt{n}$ for the sample mean.','Comparing with 0.05 in one tail for a two-tailed test.','Forgetting to double the tail probability for the p-value.']]]};
}}
