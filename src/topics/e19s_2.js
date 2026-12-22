{id:'e19s_2',name:'Data (Edexcel 2019 P3 Q2)',sub:'Based on Edexcel June 2019 Paper 3 (Statistics) Q2',gen(){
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

  let q1,md,q3,lf,uf,lows,hi,ok=false;
  while(!ok){q1=RS(17,21,0.5);md=q1+RS(3,5,0.5);q3=md+RS(2.5,4,0.5);const iq=q3-q1;lf=q1-1.5*iq;uf=q3+1.5*iq;lows=[+(lf-RS(0.8,2.5,0.1)).toFixed(1),+(lf-RS(0.2,0.7,0.1)).toFixed(1),+(lf+RS(0.2,1.5,0.1)).toFixed(1)].sort((x,y)=>x-y);hi=+(uf-RS(0.3,2,0.1)).toFixed(1);ok=lows[0]>=7.5&&hi<=30.5&&lows[0]<lows[1]}
  const n=184,mu=RS(21.5,23.5,0.1),sd=RS(4.6,5.6,0.01),Sx=+(n*mu).toFixed(1),Sxx=+(n*sd*sd).toFixed(3),sdc=Math.sqrt(Sxx/n),ipr=2*1.2816*+sdc.toFixed(2),sc=x=>15+(x-7)*16;
  let d=`<line x1="${sc(7)}" y1="70" x2="${sc(31)}" y2="70"/>`;for(let x=7;x<=31;x++)d+=`<line x1="${sc(x)}" y1="70" x2="${sc(x)}" y2="${x%5===0?78:75}"/>`+(x%2===1?TX(sc(x),90,x):'');
  d+=`<rect x="${sc(q1)}" y="30" width="${sc(q3)-sc(q1)}" height="26"/><line x1="${sc(md)}" y1="30" x2="${sc(md)}" y2="56"/>`+TX(sc(19),108,'Temperature (°C)');
  const pl=Pick('Beijing','Perth','Jacksonville');
  return{q:[`The partially completed box plot shows the daily mean air temperatures from the large data set for ${pl} in 2015.`,SV(sc(31)+15,116,d),
   'An outlier is a value more than $1.5\\times$IQR below $Q_1$ or more than $1.5\\times$IQR above $Q_3$.',
   `The three lowest temperatures are ${lows[0]}°C, ${lows[1]}°C and ${lows[2]}°C. The highest is ${hi}°C.`,
   {t:'a) Complete the box plot, showing clearly any outliers.',m:4},
   `Summary statistics for the daily mean temperature, $x$°C, are $n = ${n}$, $\\sum x = ${Sx}$, $S_{xx} = ${Sxx}$.`,
   {t:`b) Show that, to 3 significant figures, the standard deviation is ${Sig(sdc,3)}°C.`,m:1},
   `Simon models the temperatures with $T \\sim N(${F(Sx/n,1)}, ${Sig(sdc,3)}^2)$.`,
   {t:'c) Using this model, find the 10th to 90th interpercentile range.',m:3},
   {t:'d) State two variables in the large data set that are not suitable to be modelled by a normal distribution. Give a reason for each.',m:2}],
  p:[['A','Complete the box plot',[`$Q_1 = ${q1}$, $Q_3 = ${q3}$, IQR $= ${F(q3-q1,1)}$ M1`,`Lower limit $${q1} - 1.5\\times${F(q3-q1,1)} = ${F(lf,2)}$; upper limit $${F(uf,2)}$ M1`,`Outliers at ${lows[0]} and ${lows[1]} (crosses); the lower whisker goes to ${lows[2]} A1`,`No outliers at the top, so the upper whisker goes to ${hi} A1`]],
     ['B','Standard deviation',[`$\\sigma = \\sqrt{\\dfrac{${Sxx}}{${n}}} = ${Sig(sdc,3)}$ * B1`]],
     ['C','Interpercentile range',[`$P(T < x_{90}) = 0.9$ gives $z = 1.2816$ M1`,`$x_{90} - x_{10} = 2\\times1.2816\\times${Sig(sdc,3)}$ M1`,`$= ${F(ipr,2)}$°C A1`]],
     ['D','Not normal',['Daily total rainfall: many days have 0 (or trace), so it is very skewed B1','Cloud cover: it only takes whole-number values from 0 to 8 (discrete) B1','(Also accept wind direction, which is not a measurement on a scale)']],
     ['X','Mistakes and misconceptions',['Drawing the whisker to the outlier instead of to the lowest value that is not an outlier.','Using $\\sqrt{S_{xx}/(n-1)}$ when the question wants $\\sqrt{S_{xx}/n}$.','Finding only $x_{90}$ instead of $x_{90} - x_{10}$.']]]};
}}
