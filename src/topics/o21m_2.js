{id:'o21m_2',name:'Forces (Edexcel Oct 2021 P3 Q2)',sub:'Based on Edexcel October 2021 Paper 3 (Mechanics) Q2',gen(){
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

  let s,c,h,k,mn2,md2,num,ok=false;while(!ok){[s,c,h]=Pick([3,4,5],[4,3,5],[5,12,13],[12,5,13],[8,15,17]);k=Pick(2,3,4);[mn2,md2]=Pick([1,4],[1,6],[1,8],[1,3],[1,5]);num=k*s*md2-k*mn2*c-h*md2;ok=num>0}
  const den=(k+1)*h*md2,km=k===1?'m':`${k}m`;
  const an=Math.atan2(s,c),Ls=Math.min(240,130/Math.sin(an)),tx=20+Ls*Math.cos(an),ty=160-Ls*Math.sin(an),pxa=20+0.55*Ls*Math.cos(an)-8*Math.sin(an),pya=160-0.55*Ls*Math.sin(an)-8*Math.cos(an),tq=tx+7,d=`<line x1="20" y1="160" x2="${(tx+40).toFixed(1)}" y2="160"/><line x1="${tx.toFixed(1)}" y1="160" x2="${tx.toFixed(1)}" y2="${ty.toFixed(1)}"/><line x1="20" y1="160" x2="${tx.toFixed(1)}" y2="${ty.toFixed(1)}"/><circle cx="${tq.toFixed(1)}" cy="${(ty-5).toFixed(1)}" r="6"/><line x1="${pxa.toFixed(1)}" y1="${pya.toFixed(1)}" x2="${(tx+1).toFixed(1)}" y2="${(ty-11).toFixed(1)}"/><line x1="${(tq+6).toFixed(1)}" y1="${(ty-5).toFixed(1)}" x2="${(tq+6).toFixed(1)}" y2="${(ty+60).toFixed(1)}"/><circle cx="${(tq+6).toFixed(1)}" cy="${(ty+66).toFixed(1)}" r="6" fill="currentColor"/><circle cx="${pxa.toFixed(1)}" cy="${pya.toFixed(1)}" r="7" fill="currentColor"/>`+TX(62,152,'α',1)+TX((pxa-28).toFixed(1),(pya-12).toFixed(1),'A ('+km+')')+TX((tq+28).toFixed(1),(ty+70).toFixed(1),'B (m)')+TX((tq).toFixed(1),(ty-16).toFixed(1),'P',1);
  return{q:[`A small stone $A$ of mass $${km}$ is attached to one end of a light inextensible string and a small stone $B$ of mass $m$ to the other end. $A$ is held at rest on a rough plane inclined at $\\alpha$ to the horizontal, where $\\tan\\alpha = \\tfrac{${s}}{${c}}$. The string passes over a small smooth pulley $P$ at the top of the plane, with $AP$ parallel to a line of greatest slope, and $B$ hangs freely. The coefficient of friction between $A$ and the plane is $\\tfrac{${mn2}}{${md2}}$. $A$ is released and moves down the plane.`,SV(Math.round(tx+70),175,d),
   {t:'a) Write down an equation of motion for $A$.',m:2},
   {t:`b) Show that the acceleration of $A$ is $${Fq(num,den)}g$.`,m:6},
   {t:'c) Describe the velocity-time graph for the motion of $B$ until just before it reaches the pulley, explaining your answer.',m:2},
   'In reality the string is not light.',
   {t:'d) State how this would affect the working in part (b).',m:1}],
  p:[['A','Equation for A',[`$${km}g\\sin\\alpha - F - T = ${km}a$, with $F = \\tfrac{${mn2}}{${md2}}\\times ${km}g\\cos\\alpha$ M1 A1`]],
     ['B','Acceleration',[`For $B$: $T - mg = ma$ M1`,`$R = ${km}g\\times\\tfrac{${c}}{${h}}$, $F = ${Fq(k*mn2*c,md2*h)}mg$ M1 A1`,`Add the equations: $${Fq(k*s,h)}mg - ${Fq(k*mn2*c,md2*h)}mg - mg = ${k+1}ma$ M1 A1`,`$a = ${Fq(num,den)}g$ * A1`]],
     ['C','Velocity-time graph',['A straight line through the origin with positive gradient, because $B$ starts from rest and the acceleration is constant B1 B1']],
     ['D','Heavy string',['The tension would not be the same throughout the string (and the string\'s mass must be included) B1']],
     ['X','Mistakes and misconceptions',['Making friction act down the plane when $A$ slides down.','Using the same tension equation for both particles without checking directions.','Forgetting that $B$ moves up while $A$ moves down.']]]};
}}
