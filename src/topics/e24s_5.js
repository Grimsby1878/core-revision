{id:'e24s_5',name:'Normal Distribution (Edexcel 2024 P3 Q5)',sub:'Based on Edexcel June 2024 Paper 3 (Statistics) Q5',gen(){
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

  const mh=RS(1.30,1.50,0.05),sh=RS(0.10,0.18,0.01),hh=RDv(mh+sh*RS(0.8,1.6,0.1),2),ph=1-Phi((hh-mh)/sh);
  const mt=RS(300,360,5),st=RS(15,30,1),tt=RS(270,330,15),pt=Phi((tt-mt)/st),both=ph*pt;
  const [ev,un]=Pick(['throw the discus','metres'],['throw the javelin','metres'],['put the shot','metres']),M=RS(15,30,0.5),S=RS(2,6,0.5),p1=Pick(0.1,0.2,0.25,0.3,0.35),p2=Pick(0.05,0.1,0.15,0.2),z1=invN(p1),z2=invN(1-p2),a=RDv(M+S*z1,1),b=RDv(M+S*z2,1),Z1=+z1.toFixed(4),Z2=+z2.toFixed(4),sig=(b-a)/(Z2-Z1),mu=a-Z1*sig;
  return{q:[`The height, $H$ metres, that students in an athletics club achieve in the high jump is normally distributed with mean ${mh} m and standard deviation ${sh} m.`,
   {t:`a) Find the proportion of these students who achieve a height of more than ${hh} m.`,m:1},
   `The time, $T$ seconds, to run 1500 m is normally distributed with mean ${mt} s and standard deviation ${st} s. The coach wants to estimate the proportion of students who can jump higher than ${hh} m and run 1500 m in less than ${tt} s.`,
   {t:'b) State a necessary assumption about $H$ and $T$ for the coach to make this estimate.',m:1},
   {t:'c) Find the coach\'s estimate of this proportion.',m:3},
   `The distance, $D$ ${un}, that a student can ${ev} is modelled by $D \\sim N(\\mu, \\sigma^2)$. Given that $P(D < ${a}) = ${p1}$ and $P(D > ${b}) = ${p2}$,`,
   {t:'d) find the value of $\\mu$ and the value of $\\sigma$.',m:5}],
  p:[['A','High jump',[`$P(H > ${hh}) = ${F(ph,4)}$ B1`]],
     ['B','Assumption',['$H$ and $T$ are independent B1']],
     ['C','Combined proportion',[`$P(T < ${tt}) = ${F(pt,4)}$ M1`,`$${F(ph,4)} \\times ${F(pt,4)}$ M1`,`$= ${F(both,4)}$ A1`]],
     ['D','Find μ and σ',[`$\\dfrac{${a} - \\mu}{\\sigma} = ${Lm(F(Z1,4))}$ M1 B1`,`$\\dfrac{${b} - \\mu}{\\sigma} = ${F(Z2,4)}$ B1`,`Subtract: $${Sig(b-a,4)} = ${F(Z2-Z1,4)}\\sigma$ M1`,`$\\sigma = ${F(sig,2)}$, $\\mu = ${F(mu,2)}$ A1`]],
     ['X','Mistakes and misconceptions',['Using $P(Z < z) = 0.3$ with a positive $z$: values below the mean have negative $z$.','Using $z$ for 0.1 instead of 0.9 when the upper tail is given.','Adding probabilities for two independent events instead of multiplying.','Rounding $z$ values too early.']]]};
}}
