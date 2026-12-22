{id:'e22s_2',name:'Normal Distribution (Edexcel 2022 P3 Q2)',sub:'Based on Edexcel June 2022 Paper 3 (Statistics) Q2',gen(){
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

  const mu=RS(6,12,1),sg=Pick(0.04,0.05,0.06,0.08),lo=RDv(mu-1.96*sg,3),b1=RDv(mu-sg*RS(1,1.4,0.1),2),b2=RDv(mu+sg*RS(1.4,2,0.1),2),pl=Phi((b1-mu)/sg),pm=Phi((b2-mu)/sg)-pl,ph=1-Phi((b2-mu)/sg);
  const cost=RS(15,25,1),scr=RS(3,8,1),sell=RS(40,60,5),ext=RS(5,12,1),prof=pl*(scr-cost)+pm*(sell-cost)+ph*(sell-cost-ext),tot=500*prof/100;
  const pf=Pick(0.01,0.015,0.02),nh=Pick(150,200,250),kk=Math.round(pf*nh)+RS(2,4,1),pa=binC(nh,pf,kk-1);
  return{q:[`The length, $L$ cm, of a metal rod is normally distributed with mean ${mu} cm and standard deviation $x$ cm. The proportion of rods shorter than ${lo} cm is 2.5%.`,
   {t:`a) Show that $x = ${sg}$ to 2 decimal places.`,m:2},
   {t:`b) Find the proportion of rods between ${b1} cm and ${b2} cm long.`,m:1},
   `Each rod costs ${cost}p to make. A rod with $L < ${b1}$ is sold for scrap for ${scr}p; a rod with $${b1} \\le L \\le ${b2}$ is sold for ${sell}p; a rod with $L > ${b2}$ is shortened at an extra cost of ${ext}p and then sold for ${sell}p.`,
   {t:'c) Find the expected profit for 500 rods, to the nearest pound.',m:4},
   `Hinges each have probability ${pf} of being faulty. A sample of ${nh} hinges is taken from each batch and the batch is accepted if fewer than ${kk} are faulty. The aim is for 95% of batches to be accepted.`,
   {t:'d) Explain whether the aim is likely to be achieved.',m:3}],
  p:[['A','Find x',[`$\\dfrac{${lo} - ${mu}}{x} = -1.96$ M1`,`$x = ${F((mu-lo)/1.96,4)} = ${sg}$ to 2 d.p. * A1`]],
     ['B','Proportion',[`$P(${b1} \\le L \\le ${b2}) = ${F(pm,4)}$ B1`]],
     ['C','Expected profit',[`$P(L < ${b1}) = ${F(pl,4)}$, $P(L > ${b2}) = ${F(ph,4)}$ M1`,`Profit per rod: ${scr-cost}p, ${sell-cost}p, ${sell-cost-ext}p M1`,`$E = ${F(pl,4)}(${scr-cost}) + ${F(pm,4)}(${sell-cost}) + ${F(ph,4)}(${sell-cost-ext}) = ${F(prof,2)}$p M1`,`For 500 rods: £${Math.round(tot)} A1`]],
     ['D','Batches',[`$Y \\sim B(${nh}, ${pf})$ M1`,`$P(Y < ${kk}) = P(Y \\le ${kk-1}) = ${F(pa,4)}$ A1`,pa>=0.95?`This is at least 0.95, so the aim is likely to be achieved A1`:`This is less than 0.95, so the aim is not likely to be achieved A1`]],
     ['X','Mistakes and misconceptions',['Using $z = 1.96$ with the wrong sign for a value below the mean.','Forgetting the cost of making the rod when working out profit.','Using $P(Y \\le k)$ for "fewer than $k$".']]]};
}}
