{id:'e23s_3',name:'Data (Edexcel 2023 P3 Q3)',sub:'Based on Edexcel June 2023 Paper 3 (Statistics) Q3',gen(){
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

  const plc=Pick('Leeming','Heathrow','Hurn','Camborne','Leuchars'),yr=Pick(1987,2015),cls=[['0',0],['0.1–0.5',0.3],['0.6–1.0',0.8],['1.1–1.9',1.5],['2.0–4.0',3],['4.1–6.9',5.5],['7.0–12.0',9.5],['12.1–20.9',16.5],['21.0–32.0',26.5]];
  let fr,tr,ok=false;while(!ok){fr=[RS(40,65,1),RS(12,22,1),RS(12,22,1),RS(14,24,1),RS(12,20,1),RS(6,12,1),RS(5,11,1),RS(3,8,1),RS(1,3,1)];tr=184-fr.reduce((s,x)=>s+x,0);ok=tr>=15&&tr<=35}
  const Sx=Math.round(fr.reduce((s,f,i)=>s+f*cls[i][1],0)),Sxx=Math.round(fr.reduce((s,f,i)=>s+f*cls[i][1]**2,0)),mean=Sx/184,sd=Math.sqrt(Sxx/184-mean*mean);
  return{q:[`Ben is studying the Daily Total Rainfall, $x$ mm, in ${plc} for ${yr}. He uses all the data from the large data set and summarises it in a table.`,TB(['x (mm)','Frequency'],[...cls.map((c,i)=>[c[0],fr[i]]),['tr',tr]]),
   {t:'a) Explain how the data need to be cleaned before Ben can calculate statistics such as the mean and standard deviation.',m:1},
   `Using all 184 values, Ben estimates $\\sum x = ${Sx}$ and $\\sum x^2 = ${Sxx}$.`,
   {t:'b) Calculate estimates for (i) the mean Daily Total Rainfall, (ii) the standard deviation of the Daily Total Rainfall.',m:3},
   `Ben suggests using the mean from (b)(i) to estimate the mean Daily Total Rainfall in ${plc} for the whole of ${yr}.`,
   {t:'c) Using your knowledge of the large data set, (i) give a reason why these data would not be suitable, (ii) state, giving a reason, how you would expect the estimate in (b)(i) to differ from the actual annual mean.',m:2}],
  p:[['A','Cleaning',['The "tr" (trace) values must be replaced with a number, for example 0 (trace means less than 0.05 mm) B1']],
     ['B','Mean and s.d.',[`(i) $\\bar{x} = \\dfrac{${Sx}}{184} = ${F(mean,2)}$ mm B1`,`(ii) $\\sigma = \\sqrt{\\dfrac{${Sxx}}{184} - ${F(mean,3)}^2}$ M1`,`$\\sigma = ${F(sd,2)}$ mm A1`]],
     ['C','Using the large data set',['(i) The large data set only covers May to October, so it does not represent the whole year B1','(ii) The UK is usually wetter in the winter months, so the estimate is likely to be lower than the actual annual mean B1']],
     ['X','Mistakes and misconceptions',['Leaving out the trace values instead of replacing them, which changes $n$.','Forgetting to square the mean when finding the variance.','Thinking the large data set covers a whole year.']]]};
}}
