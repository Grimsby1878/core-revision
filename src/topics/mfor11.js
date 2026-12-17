{id:'mfor11',name:'Forces 11',sub:'Block on a rough table pulled by two hanging masses',gen(){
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

  const G=9.8;let M,mu,ma,mb,a;
  do{M=RS(4,15,1);mu=RS(0.1,0.4,0.05);ma=RS(2,10,0.5);mb=RS(3,14,0.5);a=(mb-ma-mu*M)*G/(ma+mb+M)}while(a<0.25||a>4);
  const hl=Math.random()<0.5,Lm_=hl?mb:ma,Rm=hl?ma:mb,d=RS(0.5,2.5,0.1),Ta=ma*(G+a),Tb=mb*(G-a),v=Math.sqrt(2*a*d),side=hl?'left':'right',oside=hl?'right':'left';
  const s=x=>Sig(x,3);
  return{q:[`A block $B$ of mass ${M} kg rests on a rough horizontal table. The coefficient of friction between $B$ and the table is ${mu}. A light inextensible string is attached to the left side of $B$, passes over a small smooth pulley at the left edge of the table and carries a particle of mass ${Lm_} kg hanging freely. A second light inextensible string is attached to the right side of $B$, passes over a smooth pulley at the right edge of the table and carries a particle of mass ${Rm} kg hanging freely. The strings are horizontal where they meet $B$.`,
   `The system is released from rest with both strings taut.`,
   SV(360,190,`<rect x="80" y="60" width="200" height="10"/><line x1="95" y1="70" x2="95" y2="185"/><line x1="265" y1="70" x2="265" y2="185"/><rect x="150" y="30" width="60" height="30"/>${TX(180,45,'B',1)}<circle cx="72" cy="58" r="8"/><circle cx="288" cy="58" r="8"/><line x1="72" y1="50" x2="150" y2="50"/><line x1="210" y1="50" x2="288" y2="50"/><line x1="64" y1="58" x2="64" y2="110"/><line x1="296" y1="58" x2="296" y2="${hl?95:120}"/><rect x="49" y="110" width="30" height="${hl?34:26}"/><rect x="281" y="${hl?95:120}" width="30" height="${hl?26:34}"/>${TX(30,127,Lm_+' kg')}${TX(332,hl?108:137,Rm+' kg')}`),
   {t:`a) Show that $B$ moves towards the ${side} and find the magnitude of its acceleration.`,m:6},
   {t:'b) Find the tension in each string.',m:3},
   {t:`c) Find the speed of $B$ when it has moved ${d} m, assuming it has not reached a pulley.`,m:2},
   {t:'d) State how you have used the fact that the strings are inextensible.',m:1}],
  p:[['A','Acceleration',[`Limiting friction on $B$: $R = ${M}g$, $F = ${mu}\\times ${M}g = ${s(mu*M*G)}\\text{ N}$ B1`,`Driving force without friction $(${mb} - ${ma})g = ${s((mb-ma)*G)}\\text{ N} > ${s(mu*M*G)}\\text{ N}$, so $B$ moves towards the ${mb} kg particle (the ${side}) B1`,
     `${mb} kg particle: $${mb}g - T_1 = ${mb}a$ M1`,`${ma} kg particle: $T_2 - ${ma}g = ${ma}a$`,`$B$: $T_1 - T_2 - ${s(mu*M*G)} = ${M}a$ M1 A1`,`Add: $(${mb} - ${ma})g - ${s(mu*M*G)} = ${ma+mb+M}a \\Rightarrow a = ${s(a)}\\text{ m s}^{-2}$ A1`]],
   ['B','Tensions',[`$T_1 = ${mb}(g - a) = ${s(Tb)}\\text{ N}$ (string to the ${mb} kg particle) M1 A1`,`$T_2 = ${ma}(g + a) = ${s(Ta)}\\text{ N}$ (string to the ${ma} kg particle) A1`]],
   ['C','Speed',[`$v^2 = u^2 + 2as = 0 + 2(${s(a)})(${d})$ M1`,`$v = ${s(v)}\\text{ m s}^{-1}$ A1`]],
   ['D','Inextensible',['The acceleration (and speed) of $B$ and both particles is the same B1']],
   ['X','Mistakes and misconceptions',['Using the same tension in both strings: they are different strings, and $B$ needs a resultant force to accelerate.','Putting the friction in the wrong direction: it opposes the motion, so it acts towards the lighter particle.','Using the total mass with only the weight difference and forgetting friction, or using $\\mu \\times$ (total mass) for the friction.','Writing $T = mg$ for a hanging particle that is accelerating.']]]};
}}
