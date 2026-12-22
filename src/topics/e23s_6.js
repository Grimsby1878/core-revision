{id:'e23s_6',name:'Normal Distribution (Edexcel 2023 P3 Q6)',sub:'Based on Edexcel June 2023 Paper 3 (Statistics) Q6',gen(){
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

  const Fc=n=>1-(n+1)*Math.exp(-n),N=Pick(80,90,100,120),nn=4,kk=N/Fc(nn),bd=[0,4,7,12,16,20,40],fr=[];
  for(let i=0;i<6;i++){const a=bd[i]/10,b=bd[i+1]/10;fr.push(Math.max(1,Math.round(kk*(Fc(b)-Fc(a)))))}
  let dif=N-fr.reduce((s,x)=>s+x,0);fr[2]+=dif;const fd=fr.map((f,i)=>f/(bd[i+1]-bd[i])),mids=bd.slice(0,6).map((b,i)=>(b+bd[i+1])/2),mean=fr.reduce((s,f,i)=>s+f*mids[i],0)/N,sd=Math.sqrt(fr.reduce((s,f,i)=>s+f*mids[i]**2,0)/N-mean*mean);
  const lo=Pick(4,7,12),hi=Pick(20,40),i0=bd.indexOf(lo),i1=bd.indexOf(hi),ph=fr.slice(i0,i1).reduce((s,x)=>s+x,0)/N,mR=+mean.toFixed(1),sR=+sd.toFixed(1),pn=Phi((hi-mR)/sR)-Phi((lo-mR)/sR),kI=Math.round(kk),px=kI*(Fc(hi/10)-Fc(lo/10))/N;
  const W=330,H=200,sx=t=>40+t*7,ymax=Math.ceil(Math.max(...fd)),sy=v=>H-25-v*(H-45)/ymax;let d=`<line x1="40" y1="${H-25}" x2="${sx(40)+10}" y2="${H-25}"/><line x1="40" y1="${H-25}" x2="40" y2="12"/>`;
  for(let t=0;t<=40;t+=10)d+=TX(sx(t),H-12,t);for(let v=0;v<=ymax;v++)d+=TX(30,sy(v),v)+`<line x1="40" y1="${sy(v)}" x2="${sx(40)}" y2="${sy(v)}" stroke-width="0.4"/>`;
  fr.forEach((f,i)=>d+=`<rect x="${sx(bd[i])}" y="${sy(fd[i]).toFixed(1)}" width="${sx(bd[i+1])-sx(bd[i])}" height="${(H-25-sy(fd[i])).toFixed(1)}" fill="#c8c8c8"/>`);d+=TX(190,H+4,'Time in hours');
  return{q:[`A researcher records the number of hours, $T$, that ${N} patients stay in hospital after an operation. The histogram summarises the results (frequency density on the vertical axis).`,SV(W+20,H+12,d),
   {t:`a) Use the histogram to estimate $P(${lo} < T < ${hi})$.`,m:2},
   `For these patients the mean is ${mR} hours and the standard deviation is ${sR} hours. Tomas suggests $T \\sim N(${mR}, ${sR}^2)$.`,
   {t:'b) With reference to the histogram, state, giving a reason, whether Tomas\' model could be suitable.',m:1},
   `Xiang suggests the frequency polygon could be modelled by $y = kxe^{-x}$, $0 \\le x \\le ${nn}$, where $x$ is measured in tens of hours and $k$ is a constant.`,
   {t:'c) Use algebraic integration to show that $\\displaystyle\\int_0^n xe^{-x}\\,dx = 1 - (n+1)e^{-n}$.',m:4},
   {t:`d) Show that, for Xiang's model, $k = ${kI}$ to the nearest integer.`,m:2},
   {t:`e) Estimate $P(${lo} < T < ${hi})$ using (i) Tomas' model, (ii) Xiang's curve with $k = ${kI}$.`,m:4},
   {t:'f) State one limitation of Xiang\'s model.',m:1}],
  p:[['A','From the histogram',[`Frequencies from ${lo} to ${hi} hours: ${fr.slice(i0,i1).join(' + ')} = ${fr.slice(i0,i1).reduce((s,x)=>s+x,0)} M1`,`$P(${lo} < T < ${hi}) \\approx \\dfrac{${fr.slice(i0,i1).reduce((s,x)=>s+x,0)}}{${N}} = ${F(ph,3)}$ A1`]],
     ['B','Normal model?',['Not suitable: the histogram is not symmetrical (it is positively skewed), and the normal model would give a probability for $T < 0$ B1']],
     ['C','Integration by parts',['$u = x$, $\\dfrac{dv}{dx} = e^{-x}$, so $v = -e^{-x}$ M1','$\\int xe^{-x}dx = -xe^{-x} + \\int e^{-x}dx = -xe^{-x} - e^{-x}$ A1','$\\left[-xe^{-x} - e^{-x}\\right]_0^n = -ne^{-n} - e^{-n} + 1$ M1','$= 1 - (n+1)e^{-n}$ * A1']],
     ['D','Find k',[`Total frequency: $k\\left(1 - ${nn+1}e^{-${nn}}\\right) = ${N}$ M1`,`$k = ${F(kk,2)} = ${kI}$ to the nearest integer * A1`]],
     ['E','Two estimates',[`(i) $P(${lo} < T < ${hi}) = ${F(pn,4)}$ M1 A1`,`(ii) $\\dfrac{${kI}}{${N}}\\left[\\left(1 - ${hi/10+1}e^{-${hi/10}}\\right) - \\left(1 - ${lo/10+1}e^{-${lo/10}}\\right)\\right]$ M1`,`$= ${F(px,3)}$ A1`]],
     ['F','Limitation',[`For example: it gives no patients staying longer than ${nn*10} hours, or $k$ was rounded B1`]],
     ['X','Mistakes and misconceptions',['Reading frequency density as frequency: frequency = frequency density × class width.','Forgetting to change hours into tens of hours for Xiang\'s model.','Choosing $u = e^{-x}$ in integration by parts, which makes the integral harder.']]]};
}}
