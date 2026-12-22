{id:'o20s_3',name:'Data (Edexcel Oct 2020 P3 Q3)',sub:'Based on Edexcel October 2020 Paper 3 (Statistics) Q3',gen(){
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

  let mn0,q1,md,q3,mx,me,sd,Sx,Sxx,ok=false;const n=27;
  while(!ok){mn0=RS(4,10,1);q1=mn0+RS(5,10,1);md=q1+RS(3,8,1);q3=md+RS(6,14,1);mx=q3+RS(10,25,1);me=RS(md+2,md+6,0.5);Sx=n*me;sd=RS(8,14,0.5);Sxx=Math.round(n*(sd*sd+me*me)*4)/4;sd=Math.sqrt(Sxx/n-me*me);ok=mx<me+3*sd&&mx>q3+5}
  const bb=Math.ceil(md)+1,aa=2*me-bb,ns=(mx-mn0),sc=x=>20+x*4;let d=`<line x1="20" y1="80" x2="${sc(80)}" y2="80"/>`;for(let x=0;x<=80;x+=10)d+=`<line x1="${sc(x)}" y1="80" x2="${sc(x)}" y2="85"/>`+TX(sc(x),98,x);
  d+=`<line x1="${sc(mn0)}" y1="45" x2="${sc(q1)}" y2="45"/><rect x="${sc(q1)}" y="30" width="${sc(q3)-sc(q1)}" height="30"/><line x1="${sc(md)}" y1="30" x2="${sc(md)}" y2="60"/><line x1="${sc(q3)}" y1="45" x2="${sc(mx)}" y2="45"/><line x1="${sc(mn0)}" y1="38" x2="${sc(mn0)}" y2="52"/><line x1="${sc(mx)}" y1="38" x2="${sc(mx)}" y2="52"/>`+TX(sc(40),114,'Time (x minutes)');
  return{q:[`Each of ${n} people was timed completing a puzzle. The times, $x$ minutes, are summarised in the box plot.`,SV(sc(80)+20,122,d),
   {t:'a) Find the range of the times.',m:1},{t:'b) Find the interquartile range of the times.',m:1},
   `For these ${n} people $\\sum x = ${Sx}$ and $\\sum x^2 = ${Sxx}$.`,
   {t:'c) Calculate the mean time.',m:1},{t:'d) Calculate the standard deviation of the times.',m:2},
   'Taruni defines an outlier as a value more than 3 standard deviations above the mean.',
   {t:'e) State how many outliers Taruni would say there are, giving a reason.',m:1},
   `Two more people also complete the puzzle, in $a$ minutes and $b$ minutes, where $a > b$. When their times are included with the other ${n}, the median increases but the mean does not change.`,
   {t:'f) Suggest possible values for $a$ and $b$, explaining how they satisfy these conditions.',m:3},
   {t:`g) Without further calculation, explain why the standard deviation of all ${n+2} times will be lower than your answer to (d).`,m:1}],
  p:[['A','Range',[`$${mx} - ${mn0} = ${ns}$ minutes B1`]],
     ['B','IQR',[`$${q3} - ${q1} = ${q3-q1}$ minutes B1`]],
     ['C','Mean',[`$\\bar{x} = \\dfrac{${Sx}}{${n}} = ${F(me,2)}$ minutes B1`]],
     ['D','Standard deviation',[`$\\sigma = \\sqrt{\\dfrac{${Sxx}}{${n}} - ${F(me,2)}^2}$ M1`,`$= ${F(sd,2)}$ minutes A1`]],
     ['E','Outliers',[`None: $${F(me,2)} + 3\\times${F(sd,2)} = ${F(me+3*sd,1)}$ and the maximum is only ${mx} B1`]],
     ['F','a and b',[`The mean is unchanged if $a + b = 2\\times ${F(me,2)} = ${F(2*me,1)}$ M1`,`The median rises if both $a$ and $b$ are above the median ${md} M1`,`For example $b = ${bb}$ and $a = ${F(aa,1)}$ A1`]],
     ['G','Spread',['Both new times are close to the mean, so they add little to $\\sum (x - \\bar{x})^2$ while $n$ increases B1']],
     ['X','Mistakes and misconceptions',['Using the range of the box (the IQR) as the range.','Dividing $\\sum x^2$ by $n$ and forgetting to subtract $\\bar{x}^2$.','Choosing $a$ and $b$ either side of the median, which does not raise the median.']]]};
}}
