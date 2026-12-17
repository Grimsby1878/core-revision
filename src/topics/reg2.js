{id:'reg2',name:'Regression 2',sub:'Power model from a log-log regression line',gen(){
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

  const k=RS(0,2,1),[ctx,xv,yv,xd,yd,cr,nr,xr,xe]=[
   ['A biologist measures the length, $l$ cm, and mass, $m$ g, of some fish.','l','m','length','mass',[-2.10,-1.80],[2.85,3.15],'$10 \\le l \\le 40$',[15,35,1]],
   ['The stopping distance, $d$ m, of a car is measured at different speeds, $v$ m s$^{-1}$.','v','d','speed','stopping distance',[-1.60,-1.30],[1.80,2.10],'$5 \\le v \\le 30$',[10,25,1]],
   ['An astronomer records the orbital radius, $r$ thousand km, and period, $T$ days, of some moons of a planet.','r','T','orbital radius','period',[-3.75,-3.60],[1.45,1.55],'$400 \\le r \\le 1900$',[500,1500,100]]][k];
  const c=RS(cr[0],cr[1],0.01),n=RS(nr[0],nr[1],0.01),a=10**c,x1=RS(...xe),y1=a*x1**n,r=RS(0.970,0.998,0.001);
  return{q:[`${ctx} The data are coded using $X = \\log_{10}${xv}$ and $Y = \\log_{10}${yv}$. The regression line of $Y$ on $X$ is $Y = ${Lm(F(c,2))} + ${F(n,2)}X$. The data cover ${xr}.`,
   {t:`a) Show that the relationship can be written as $${yv} = a${xv}^n$, giving $a$ to 3 significant figures and stating the value of $n$.`,m:3},
   {t:`b) Estimate the ${yd} when the ${xd} is ${x1}.`,m:2},
   {t:`c) The product moment correlation coefficient between $X$ and $Y$ is ${F(r,3)}. Explain what this suggests about the model.`,m:1}],
  p:[['A','Find a and n',[`$\\log_{10}${yv} = ${Lm(F(c,2))} + ${F(n,2)}\\log_{10}${xv}$, so $${yv} = 10^{${Lm(F(c,2))}}\\,${xv}^{${F(n,2)}}$ M1`,`$a = 10^{${Lm(F(c,2))}} = ${L(a,3)}$ A1`,`$n = ${F(n,2)}$ B1`]],
     ['B','Estimate',[`$${yv} = ${L(a,3)}\\times ${x1}^{${F(n,2)}}$ M1`,`$${yv} \\approx ${L(y1,3)}$ A1`]],
     ['C','PMCC',[`${F(r,3)} is very close to 1, so $\\log ${yv}$ and $\\log ${xv}$ have a strong positive linear relationship: a model of the form $${yv} = a${xv}^n$ fits the data well B1`]],
     ['X','Mistakes and misconceptions',['Confusing the two models: $\\log y$ against $x$ gives $y = ab^x$; $\\log y$ against $\\log x$ gives $y = ax^n$.','Forgetting that a negative intercept still gives a positive value of $a$.','Thinking a PMCC near 1 proves the model is correct for values outside the data.']]]};
}}
