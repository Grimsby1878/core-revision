{id:'e24m_5',name:'Projectiles (Edexcel 2024 P3 Q5)',sub:'Based on Edexcel June 2024 Paper 3 (Mechanics) Q5',gen(){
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

  const [s,c,h]=Pick([3,4,5],[4,3,5],[5,12,13],[12,5,13]),V=Pick(14,21,28,35,42),num=49*h*h,den=10*V*V*c*c,k=num/den,tn=s/c,OA=tn/k,H=tn*tn/(4*k),dk=gcd(num,den);
  const d=`<line x1="20" y1="120" x2="300" y2="120"/><path d="M30 120 Q160 ${120-200*s/(s+c)} 290 120"/><line x1="30" y1="120" x2="${30+40*c/h}" y2="${120-40*s/h}"/>`+TX(26,134,'O',1)+TX(290,134,'A',1)+TX(58,112,'α',1)+TX(60,80,V+' m/s');
  return{q:[`At time $t = 0$ a small stone is projected with speed ${V} m s⁻¹ from a point $O$ on horizontal ground, at an angle $\\alpha$ above the horizontal where $\\tan\\alpha = \\tfrac{${s}}{${c}}$. In an initial model the stone is a particle moving freely under gravity, and it lands at the point $A$ on the ground. At time $t$ seconds the stone is $x$ metres horizontally from $O$ and $y$ metres above the ground.`,SV(320,145,d),
   {t:`a) Using the model, show that $y = ${Fq(s,c)}x - ${Fq(num/dk,den/dk)}x^2$.`,m:6},
   {t:'b) Use your answer to (a), or otherwise, to find the length $OA$.',m:2},
   {t:'c) Find the greatest height $H$ metres of the stone above the ground.',m:2},
   'The model is refined to include air resistance, and the greatest height is now $K$ metres.',
   {t:'d) State which is greater, $H$ or $K$, giving a reason.',m:1},
   {t:'e) State one limitation of this refined model.',m:1}],
  p:[['A','Trajectory',[`$\\cos\\alpha = \\tfrac{${c}}{${h}}$, $\\sin\\alpha = \\tfrac{${s}}{${h}}$ B1`,`$x = ${V}\\times\\tfrac{${c}}{${h}}t = ${Sig(V*c/h,4)}t$ M1`,`$y = ${Sig(V*s/h,4)}t - 4.9t^2$ M1 A1`,`Substitute $t = \\dfrac{x}{${Sig(V*c/h,4)}}$ M1`,`$y = ${Fq(s,c)}x - ${Fq(num/dk,den/dk)}x^2$ * A1`]],
     ['B','Range',[`$y = 0$: $x\\left(${Fq(s,c)} - ${Fq(num/dk,den/dk)}x\\right) = 0$ M1`,`$OA = ${Sig(OA,3)}\\text{ m}$ A1`]],
     ['C','Greatest height',[`Maximum at $x = \\tfrac12 \\times ${Sig(OA,3)}$ (or $\\dfrac{dy}{dx} = 0$) M1`,`$H = ${Sig(H,3)}$ A1`]],
     ['D','Air resistance',['$H$ is greater: air resistance slows the stone as it rises, so it does not rise as high B1']],
     ['E','Limitation',['For example: it ignores wind, or the spin and shape of the stone, or treats air resistance as constant B1']],
     ['X','Mistakes and misconceptions',['Using $\\sin$ for the horizontal component.','Using $g$ instead of $\\tfrac12 g$ in $s = ut + \\tfrac12 at^2$.','Giving the time of flight instead of the distance $OA$.']]]};
}}
