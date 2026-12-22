{id:'e19s_4',name:'Binomial Distribution (Edexcel 2019 P3 Q4)',sub:'Based on Edexcel June 2019 Paper 3 (Statistics) Q4',gen(){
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

  const p=Pick(0.72,0.74,0.76,0.78,0.8),pl=Pick('Leuchars','Leeming','Heathrow','Camborne'),yr=Pick(1987,2015),N=184;
  const ex=[...Array(9)].map((_,k)=>N*binP(8,p,k));let fr,nx,ok=false;while(!ok){fr=ex.map(e=>Math.max(0,Math.round(e*RS(0.5,1.5,0.05))));fr[8]=0;const s0=fr.reduce((s,v)=>s+v,0);fr[8]=N-s0;nx=[0,0,RS(0,1,1),RS(0,2,1),RS(1,3,1),RS(1,3,1),RS(3,6,1),RS(6,10,1)];const sn=nx.reduce((s,v)=>s+v,0);nx.push(fr[8]-sn);ok=fr[8]>=20&&fr[8]<=45&&nx[8]>=1}
  const g6=fr[6]+fr[7]+fr[8],p6=1-binC(8,p,5),e7=N*binP(8,p,7);const tot=nx.reduce((s,v)=>s+v,0),n6=nx[6]+nx[7]+nx[8];
  const tb=(fs)=>({html:`<table style="border-collapse:collapse;margin:6px 0;font-size:14px"><tr><th style="border:1px solid currentColor;padding:3px 6px">Cloud cover (oktas)</th>${[0,1,2,3,4,5,6,7,8].map(v=>`<td style="border:1px solid currentColor;padding:3px 6px">${v}</td>`).join('')}</tr><tr><th style="border:1px solid currentColor;padding:3px 6px">Frequency</th>${fs.map(v=>`<td style="border:1px solid currentColor;padding:3px 6px">${v}</td>`).join('')}</tr></table>`});
  return{q:[`Magali is studying the daily mean total cloud cover, in oktas, for ${pl} in ${yr}, using the large data set. The data for all ${N} days are summarised below.`,tb(fr),
   'One of these days is chosen at random.',{t:'a) Find the probability that it has a daily mean total cloud cover of 6 or more.',m:1},
   `Magali models the daily mean total cloud cover by $X \\sim B(8, ${p})$.`,
   {t:'b) Using her model, (i) find $P(X \\ge 6)$, (ii) find, to 1 decimal place, the expected number of days out of '+N+' with a cloud cover of 7.',m:4},
   {t:'c) Explain whether or not your answers to (b) support Magali\'s model.',m:1},
   `There were ${tot} days with a cloud cover of 8. For each of these days, the cloud cover on the <b>following</b> day is shown below.`.replace(/<\/?b>/g,''),tb(nx),
   {t:'d) Find the proportion of these days when the cloud cover was 6 or more.',m:1},
   {t:'e) Comment on Magali\'s model in the light of your answer to (d).',m:2}],
  p:[['A','Probability',[`$\\dfrac{${g6}}{${N}} = ${F(g6/N,4)}$ B1`]],
     ['B','Model',[`(i) $P(X \\ge 6) = 1 - P(X \\le 5) = ${F(p6,4)}$ M1 A1`,`(ii) $${N}\\times P(X = 7) = ${N}\\times${F(binP(8,p,7),4)} = ${F(e7,1)}$ days M1 A1`]],
     ['C','Support?',[Math.abs(p6-g6/N)<0.06&&Math.abs(e7-fr[7])<12?`Yes: ${F(p6,3)} is close to ${F(g6/N,3)} and ${F(e7,1)} is close to ${fr[7]} B1`:`Not well: compare ${F(p6,3)} with ${F(g6/N,3)} and ${F(e7,1)} with ${fr[7]}; these are not close B1`]],
     ['D','Proportion',[`$\\dfrac{${n6}}{${tot}} = ${F(n6/tot,4)}$ B1`]],
     ['E','Comment',[`The proportion after a day with cover 8 (${F(n6/tot,3)}) is different from the overall ${F(g6/N,3)} B1`,'So cloud cover on one day seems to depend on the day before: the trials are not independent, so a binomial model may not be suitable B1']],
     ['X','Mistakes and misconceptions',['Using $P(X > 6)$ for "6 or more".','Giving a probability instead of an expected number of days in (b)(ii).','Forgetting that a binomial model needs independent trials.']]]};
}}
