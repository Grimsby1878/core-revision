{id:'int31',name:'Integration 31',sub:'Substitution t = sin x ± cos x',gen(){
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

  const A=Math.random()<0.6,n=Pick(1,1,2),k=RI(1,6),
   tt=A?'\\sin x + \\cos x':'\\sin x - \\cos x',num=A?'\\cos x - \\sin x':'\\cos x + \\sin x',den=A?'1 + \\sin 2x':'1 - \\sin 2x',sg=A?'+':'-',
   lo=A?'0':'\\tfrac{\\pi}{2}',hi=A?'\\tfrac{\\pi}{4}':'\\tfrac{3\\pi}{4}',
   kk=k===1?'':k,dn=n===1?den:`\\left(${den}\\right)^2`,co=Fq(k,2*n-1),cm=co==='1'?'':co,
   ans=n===1?`-\\dfrac{${k}}{${tt}} + C`:(k%3?`-\\dfrac{${k}}{3\\left(${tt}\\right)^3}`:`-\\dfrac{${k/3}}{\\left(${tt}\\right)^3}`)+' + C',
   ex=n===1?`${Fq(k,2)==='1'?'':Fq(k,2)}\\left(2 - \\sqrt{2}\\right)`:`${Fq(k,12)}\\left(4 - \\sqrt{2}\\right)`,
   num_=k*(n===1?(2-Math.SQRT2)/2:(4-Math.SQRT2)/12);
  return{q:[{t:`a) Show that $${den} \\equiv \\left(${tt}\\right)^2$`,m:2},
   {t:`b) Use the substitution $t = ${tt}$ to find $\\displaystyle\\int \\frac{${kk}\\left(${num}\\right)}{${dn}}\\,dx$`,m:4},
   {t:`c) Hence find the exact value of $\\displaystyle\\int_{${lo}}^{${hi}} \\frac{${kk}\\left(${num}\\right)}{${dn}}\\,dx$`,m:3}],
  p:[['A','Identity',[`$\\left(${tt}\\right)^2 = \\sin^2 x ${sg} 2\\sin x\\cos x + \\cos^2 x$ M1`,`$= 1 ${sg} \\sin 2x$ using $\\sin^2 x + \\cos^2 x = 1$ and $\\sin 2x = 2\\sin x\\cos x$ A1`]],
   ['B','Substitution',[`$\\dfrac{dt}{dx} = ${num}$, so $\\left(${num}\\right)dx = dt$ B1`,`$${dn} = t^{${2*n}}$, so the integral becomes $\\displaystyle\\int \\frac{${k}}{t^{${2*n}}}\\,dt = \\int ${kk}t^{-${2*n}}\\,dt$ M1`,n===1?`$= -${kk}t^{-1} + C = -\\dfrac{${k}}{t} + C$ M1`:`$= \\dfrac{${kk}t^{-3}}{-3} + C = -\\dfrac{${k}}{3t^{3}} + C${k%3?'':` = -\\dfrac{${k/3}}{t^{3}} + C`}$ M1`,`$= ${ans}$ A1`]],
   ['C','Exact value',[`When $x = ${lo}$, $t = 1$; when $x = ${hi}$, $t = \\sqrt{2}$ B1`,`$\\left[-\\dfrac{${k}}{${n===1?'t':'3t^{3}'}}\\right]_1^{\\sqrt2} = ${n===1?`-\\dfrac{${k}}{\\sqrt2} + ${k}`:`-\\dfrac{${k}}{6\\sqrt2} + \\dfrac{${k}}{3}`}$ M1`,`$= ${ex}$ $(\\approx ${Sig(num_,3)})$ A1`]],
   ['X','Mistakes and misconceptions',['Losing the minus sign: $\\int t^{-2}\\,dt = -t^{-1} + C$, so the answer is $-\\dfrac{1}{t}$, not $+\\dfrac{1}{t}$. Differentiate your answer to check it.',`Writing $dx = dt$: the factor $${num}$ is what makes $dt$, so it must be in the numerator.`,'Forgetting to change the limits to $t$ values (or to substitute back) in part c.','Mixing up $\\sin 2x$ with $2\\sin x$.']]]};
}}
